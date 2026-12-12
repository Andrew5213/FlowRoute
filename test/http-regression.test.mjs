import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { request as httpRequest } from 'node:http';
import { after, before, test } from 'node:test';

const workspace = new URL('../', import.meta.url);
const listenHost = '127.0.0.1';
const allowedOrigin = 'http://localhost:3000';
const rejectedOrigin = 'https://untrusted.example';

let serverProcess;
let serverPort;
let serverStderr = '';

function testEnvironment() {
  const env = {};
  for (const key of ['PATH', 'SystemRoot', 'WINDIR', 'TEMP', 'TMP', 'PATHEXT', 'ComSpec']) {
    if (process.env[key]) env[key] = process.env[key];
  }
  return {
    ...env,
    NODE_ENV: 'test',
    PORT: '0',
    FLOWROUTE_HOST: listenHost
  };
}

function waitForServer(child) {
  return new Promise((resolve, reject) => {
    let output = '';
    const timeout = setTimeout(() => {
      reject(new Error(`Servidor não iniciou em 10s. stdout=${output}\nstderr=${serverStderr}`));
    }, 10_000);

    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', chunk => {
      output += chunk;
      const listening = output.match(/FlowRoute Finance listening on 127\.0\.0\.1:(\d+)/);
      if (listening) {
        clearTimeout(timeout);
        resolve(Number(listening[1]));
      }
    });
    child.stderr.on('data', chunk => { serverStderr += chunk; });
    child.once('error', error => {
      clearTimeout(timeout);
      reject(error);
    });
    child.once('exit', (code, signal) => {
      clearTimeout(timeout);
      reject(new Error(`Servidor encerrou antes de escutar (code=${code}, signal=${signal}). stderr=${serverStderr}`));
    });
  });
}

function request(path, { method = 'GET', headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const outgoing = httpRequest({
      hostname: listenHost,
      port: serverPort,
      method,
      path,
      headers: { Connection: 'close', ...headers }
    }, incoming => {
      const chunks = [];
      incoming.on('data', chunk => chunks.push(chunk));
      incoming.once('error', reject);
      incoming.once('end', () => resolve({
        status: incoming.statusCode,
        headers: incoming.headers,
        body: Buffer.concat(chunks).toString('utf8')
      }));
    });
    outgoing.setTimeout(5_000, () => outgoing.destroy(new Error(`Timeout HTTP em ${method} ${path}`)));
    outgoing.once('error', reject);
    outgoing.end(body);
  });
}

function jsonBody(response) {
  return JSON.parse(response.body);
}

before(async () => {
  serverProcess = spawn(process.execPath, ['server.mjs'], {
    cwd: workspace,
    env: testEnvironment(),
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true
  });
  serverPort = await waitForServer(serverProcess);
});

after(async () => {
  if (!serverProcess || serverProcess.exitCode !== null || serverProcess.signalCode !== null) return;
  await new Promise(resolve => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(forceTimer);
      resolve();
    };
    serverProcess.once('close', finish);
    serverProcess.kill();
    const forceTimer = setTimeout(() => {
      serverProcess.kill('SIGKILL');
      finish();
    }, 5_000);
  });
});

test('health reports missing database without failing server startup', async () => {
  const response = await request('/api/health');
  assert.equal(response.status, 503);
  assert.deepEqual(jsonBody(response), {
    ok: false,
    database: false,
    service: 'flowroute-finance'
  });
});

test('root serves the application shell', async () => {
  const response = await request('/');
  assert.equal(response.status, 200);
  assert.match(response.headers['content-type'], /^text\/html; charset=utf-8$/);
  assert.match(response.body, /<html(?:\s|>)/i);
});

test('static asset is served with its declared content type', async () => {
  const response = await request('/styles.css');
  assert.equal(response.status, 200);
  assert.match(response.headers['content-type'], /^text\/css; charset=utf-8$/);
  assert.ok(response.body.length > 0);
});

test('malformed percent encoding returns 400 and the process remains healthy', async () => {
  const malformed = await request('/invalid%ZZpath');
  assert.equal(malformed.status, 400);
  assert.match(jsonBody(malformed).error, /codificação inválida/i);

  const health = await request('/api/health');
  assert.equal(health.status, 503);
  assert.equal(serverProcess.exitCode, null);
  assert.equal(serverProcess.signalCode, null);
});

test('request target above the 8192 character limit returns 414', async () => {
  const response = await request(`/${'a'.repeat(8192)}`);
  assert.equal(response.status, 414);
  assert.match(jsonBody(response).error, /demasiado longo/i);
});

test('database backed API reports unavailable when DATABASE_URL is absent', async () => {
  const response = await request('/api/state');
  assert.equal(response.status, 503);
  assert.match(jsonBody(response).error, /banco de dados não configurado/i);
});

test('mutation without Origin is rejected before database handling', async () => {
  const response = await request('/api/auth/logout', { method: 'POST' });
  assert.equal(response.status, 403);
  assert.match(jsonBody(response).error, /origin ausente ou não permitido/i);
  assert.equal(response.headers['access-control-allow-origin'], undefined);
});

test('mutation with an unlisted Origin is rejected without reflecting that origin', async () => {
  const response = await request('/api/auth/logout', {
    method: 'POST',
    headers: { Origin: rejectedOrigin }
  });
  assert.equal(response.status, 403);
  assert.match(jsonBody(response).error, /origin.*não permitido/i);
  assert.equal(response.headers['access-control-allow-origin'], undefined);
  assert.equal(response.headers['access-control-allow-credentials'], undefined);
});

test('CORS does not reflect an unknown Origin on read or preflight requests', async () => {
  const read = await request('/api/health', { headers: { Origin: rejectedOrigin } });
  assert.equal(read.status, 503);
  assert.equal(read.headers['access-control-allow-origin'], undefined);
  assert.equal(read.headers['access-control-allow-credentials'], undefined);

  const preflight = await request('/api/health', {
    method: 'OPTIONS',
    headers: {
      Origin: rejectedOrigin,
      'Access-Control-Request-Method': 'POST'
    }
  });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers['access-control-allow-origin'], undefined);
  assert.equal(preflight.headers['access-control-allow-credentials'], undefined);
});

test('listed Origin is reflected for browser access', async () => {
  const response = await request('/api/health', { headers: { Origin: allowedOrigin } });
  assert.equal(response.status, 503);
  assert.equal(response.headers['access-control-allow-origin'], allowedOrigin);
  assert.equal(response.headers['access-control-allow-credentials'], 'true');
  assert.equal(response.headers.vary, 'Origin');
});
