import { createHash } from 'node:crypto';
import nodemailer from 'nodemailer';

const TIME_ZONE = 'Africa/Luanda';
const ALERT_RECIPIENT_DEFAULT = 'pauloazevedo@engenhariarf.com';
const ALERT_DAYS_DEFAULT = 2;
const ALERT_LOCK_ID = 73120462;
const CHECK_INTERVAL_MS = 15 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

function dateParts(date) {
  return Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(date).filter(part => part.type !== 'literal').map(part => [part.type, part.value]));
}

function isoDate(year, month, day) { return `${year}-${month}-${day}`; }

function parseIsoDate(value) {
  const text = String(value || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return null;
  const date = new Date(`${text}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== text ? null : date;
}

function addDays(date, days) { return new Date(date.getTime() + days * DAY_MS); }

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function paidCompositionMember(member) {
  const paper = String(member.paper || '').trim().toLocaleLowerCase('pt-AO');
  return paper === 'titular' || (paper === 'reserva' && (member.activated === true || String(member.status || '').toLocaleLowerCase('pt-AO') === 'ativada'));
}

function buildAlertCandidates(state, today, warningDays) {
  const teams = new Map((Array.isArray(state.teams) ? state.teams : []).map(team => [String(team.id || ''), team]));
  const routesByTeam = new Map();
  for (const route of Array.isArray(state.routes) ? state.routes : []) {
    const teamId = String(route.team || '');
    const departure = parseIsoDate(route.departure);
    const stay = Number(route.stay);
    const status = String(route.status || '').trim().toLocaleLowerCase('pt-AO');
    if (!teamId || !departure || !Number.isInteger(stay) || stay < 1 || ['cancelada', 'cancelado', 'rejeitada', 'rejeitado'].includes(status)) continue;
    const routes = routesByTeam.get(teamId) || [];
    routes.push({ ...route, departureDate: departure, routeEnd: addDays(departure, stay - 1) });
    routesByTeam.set(teamId, routes);
  }

  const peopleByTeam = new Map();
  for (const member of Array.isArray(state.composition) ? state.composition : []) {
    const teamId = String(member.team || '');
    const employee = String(member.employee || '').trim();
    if (!teamId || !employee || !paidCompositionMember(member)) continue;
    const people = peopleByTeam.get(teamId) || [];
    people.push({ employee, allottedDays: Number(member.days) });
    peopleByTeam.set(teamId, people);
  }

  const todayDate = parseIsoDate(today);
  const candidates = [];
  if (!todayDate) return candidates;

  for (const [teamId, routes] of routesByTeam) {
    const tripRoutes = routes.filter(route => route.departureDate <= todayDate).sort((a, b) => a.departureDate - b.departureDate || Number(a.stage || 0) - Number(b.stage || 0));
    if (!tripRoutes.length) continue;
    const firstDeparture = tripRoutes[0].departureDate;
    const completedStatuses = ['concluída', 'concluida', 'concluído', 'concluido'];
    const activeRoutes = routes.filter(route => !completedStatuses.includes(String(route.status || '').trim().toLocaleLowerCase('pt-AO')) && route.departureDate <= todayDate && route.routeEnd >= todayDate)
      .sort((a, b) => b.departureDate - a.departureDate || Number(b.stage || 0) - Number(a.stage || 0));
    const activeRoute = activeRoutes[0] || routes
      .filter(route => route.departureDate <= todayDate && String(route.status || '').trim().toLocaleLowerCase('pt-AO') === 'em vigor')
      .sort((a, b) => b.departureDate - a.departureDate || Number(b.stage || 0) - Number(a.stage || 0))[0];
    if (!activeRoute) continue;
    const team = teams.get(teamId) || {};
    const people = peopleByTeam.get(teamId) || [];
    for (const person of people) {
      const allottedDays = Number.isInteger(person.allottedDays) && person.allottedDays > 0
        ? person.allottedDays
        : Number(team.days);
      if (!Number.isInteger(allottedDays) || allottedDays < 1) continue;
      const allowanceEnd = addDays(firstDeparture, allottedDays - 1);
      const remainingDays = Math.floor((allowanceEnd.getTime() - todayDate.getTime()) / DAY_MS) + 1;
      if (remainingDays < 1 || remainingDays > warningDays) continue;
      const alertKey = createHash('sha256').update([teamId, person.employee.toLocaleLowerCase('pt-AO'), firstDeparture.toISOString().slice(0, 10), allottedDays].join('\0')).digest('hex');
      candidates.push({
        alertKey,
        employee: person.employee,
        teamId,
        teamMission: String(team.mission || ''),
        destination: String(activeRoute.destination || ''),
        allowanceEnd: allowanceEnd.toISOString().slice(0, 10),
        remainingDays
      });
    }
  }

  const hotelRecords = Array.isArray(state.hotelDaily) ? state.hotelDaily : [];
  for (const stay of hotelRecords) {
    const employee = String(stay.employee || '').trim();
    const checkIn = parseIsoDate(stay.checkIn);
    const checkOut = parseIsoDate(stay.checkOut);
    const status = String(stay.status || '').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    if (!employee || !checkIn || !checkOut || checkIn > todayDate || checkOut <= todayDate || ['cancelada', 'cancelado', 'concluida', 'concluido'].includes(status)) continue;
    const remainingDays = Math.floor((checkOut.getTime() - todayDate.getTime()) / DAY_MS);
    if (remainingDays < 1 || remainingDays > warningDays) continue;
    const nights = Math.max(1, Math.round((checkOut.getTime() - checkIn.getTime()) / DAY_MS));
    const nightlyRate = Number(stay.nightlyRate || 0) || Number(stay.total || 0) / nights;
    const teamId = String(stay.team || '—');
    const team = teams.get(teamId) || {};
    const alertKey = createHash('sha256').update(['hotel', String(stay.id || ''), employee.toLocaleLowerCase('pt-AO'), stay.checkIn, stay.checkOut, nightlyRate].join('\0')).digest('hex');
    candidates.push({
      alertKey,
      type: 'hotel',
      employee,
      teamId,
      teamMission: String(team.mission || ''),
      destination: String(stay.destination || stay.hotel || ''),
      hotel: String(stay.hotel || ''),
      allowanceEnd: addDays(checkOut, -1).toISOString().slice(0, 10),
      remainingDays,
      nightlyRate,
      plannedTotal: Number(stay.total || nightlyRate * nights),
      remainingAmount: Math.round(nightlyRate * remainingDays)
    });
  }

  return [...new Map(candidates.map(item => [item.alertKey, item])).values()]
    .sort((a, b) => a.remainingDays - b.remainingDays || a.teamId.localeCompare(b.teamId) || a.employee.localeCompare(b.employee));
}

function emailSettings() {
  const host = String(process.env.SMTP_HOST || '').trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const user = String(process.env.SMTP_USER || '').trim();
  const pass = String(process.env.SMTP_PASS || '');
  const from = String(process.env.EMAIL_FROM || user).trim();
  const to = String(process.env.PER_DIEM_ALERT_TO || ALERT_RECIPIENT_DEFAULT).trim();
  const days = Number.parseInt(process.env.PER_DIEM_ALERT_DAYS || String(ALERT_DAYS_DEFAULT), 10);
  const validAddress = value => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value) && !/[\r\n]/.test(value);
  if (!host || !Number.isInteger(port) || port < 1 || port > 65535 || !validAddress(user) || !pass || !validAddress(to) || !from || /[\r\n]/.test(from)) return null;
  return { host, port, user, pass, from, to, warningDays: Number.isInteger(days) ? Math.max(1, Math.min(days, 30)) : ALERT_DAYS_DEFAULT };
}

function emailContent(candidates, warningDays) {
  const earliest = Math.min(...candidates.map(item => item.remainingDays));
  const subject = earliest === 1 ? 'FlowRoute · diária termina hoje' : `FlowRoute · diárias terminando em até ${earliest} dias`;
  const formatAoa = value => `${Number(value || 0).toLocaleString('pt-AO', { maximumFractionDigits: 0 })} Kz`; const rows = candidates.map(item => item.type === 'hotel' ? `• HOTEL: ${item.employee} — ${item.hotel || 'Hotel não informado'} (${item.teamId}${item.teamMission ? ` · ${item.teamMission}` : ''}); destino ${item.destination || 'não informado'}; ${item.remainingDays} diária(s) restante(s); saldo estimado ${formatAoa(item.remainingAmount)} de ${formatAoa(item.plannedTotal)} previstos; valor por diária ${formatAoa(item.nightlyRate)}; último dia ${item.allowanceEnd}.` : `• ${item.employee} — ${item.teamId}${item.teamMission ? ` (${item.teamMission})` : ''}; destino ${item.destination || 'não informado'}; ${item.remainingDays} dia(s) restante(s); último dia ${item.allowanceEnd}.`).join('\n');
  const text = [
    'As diárias dos integrantes abaixo estão próximas do fim.',
    `Aviso configurado para até ${warningDays} dias restantes.`,
    '', rows, '',
    'Confira o planeamento e, se necessário, atualize a duração da missão no FlowRoute.'
  ].join('\n');
  const htmlRows = candidates.map(item => item.type === 'hotel' ? `<li><strong>Hotel · ${escapeHtml(item.employee)}</strong> — ${escapeHtml(item.hotel || 'Hotel não informado')} · ${escapeHtml(item.teamId)}; destino ${escapeHtml(item.destination || 'não informado')}; restam ${item.remainingDays} diária(s); saldo estimado ${formatAoa(item.remainingAmount)} de ${formatAoa(item.plannedTotal)} previstos (${formatAoa(item.nightlyRate)}/dia); último dia ${escapeHtml(item.allowanceEnd)}.</li>` : `<li><strong>${escapeHtml(item.employee)}</strong> — ${escapeHtml(item.teamId)}${item.teamMission ? ` (${escapeHtml(item.teamMission)})` : ''}; destino ${escapeHtml(item.destination || 'não informado')}; ${item.remainingDays} dia(s) restante(s); último dia ${escapeHtml(item.allowanceEnd)}.</li>`).join('');
  const html = `<div style="font-family:Arial,sans-serif;color:#172033;line-height:1.6"><h2 style="color:#d96950">Diárias próximas do fim</h2><p>O aviso está configurado para até ${warningDays} dias restantes.</p><ul>${htmlRows}</ul><p>Confira o planeamento e, se necessário, atualize a duração da missão no FlowRoute.</p><p style="font-size:12px;color:#778198">Notificação automática do FlowRoute Finance.</p></div>`;
  return { subject, text, html };
}

async function sendDuePerDiemAlerts(pool) {
  const settings = emailSettings();
  if (!settings) {
    console.warn('Alertas de diárias: SMTP não configurado; nenhum e-mail foi enviado.');
    return;
  }

  await pool.query(`CREATE TABLE IF NOT EXISTS per_diem_notification_log (
    alert_key TEXT PRIMARY KEY,
    sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);

  const client = await pool.connect();
  let locked = false;
  try {
    const lock = await client.query('SELECT pg_try_advisory_lock($1) AS locked', [ALERT_LOCK_ID]);
    locked = Boolean(lock.rows[0]?.locked);
    if (!locked) return;

    const saved = await client.query('SELECT data FROM app_state WHERE id = 1');
    if (!saved.rows[0]?.data || typeof saved.rows[0].data !== 'object') return;
    const parts = dateParts(new Date());
    const today = isoDate(parts.year, parts.month, parts.day);
    const candidates = buildAlertCandidates(saved.rows[0].data, today, settings.warningDays);
    if (!candidates.length) return;

    const keys = candidates.map(item => item.alertKey);
    const sent = await client.query('SELECT alert_key FROM per_diem_notification_log WHERE alert_key = ANY($1::text[])', [keys]);
    const alreadySent = new Set(sent.rows.map(row => row.alert_key));
    const pending = candidates.filter(item => !alreadySent.has(item.alertKey));
    if (!pending.length) return;

    const mailer = nodemailer.createTransport({
      host: settings.host,
      port: settings.port,
      secure: settings.port === 465,
      requireTLS: settings.port !== 465,
      auth: { user: settings.user, pass: settings.pass },
      connectionTimeout: 15000,
      greetingTimeout: 10000,
      socketTimeout: 30000
    });
    try {
      const content = emailContent(pending, settings.warningDays);
      await mailer.sendMail({ from: settings.from, to: settings.to, subject: content.subject, text: content.text, html: content.html });
    } finally { mailer.close(); }

    await client.query('BEGIN');
    try {
      for (const item of pending) await client.query('INSERT INTO per_diem_notification_log (alert_key) VALUES ($1) ON CONFLICT (alert_key) DO NOTHING', [item.alertKey]);
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK').catch(() => {});
      throw error;
    }
    console.log(`Alertas de diárias enviados: ${pending.length} pessoa(s).`);
  } finally {
    if (locked) await client.query('SELECT pg_advisory_unlock($1)', [ALERT_LOCK_ID]).catch(() => {});
    client.release();
  }
}

export function startPerDiemAlertScheduler(pool) {
  if (!pool) return;
  let lastRunDate = '';
  let retryAfter = 0;
  const check = async () => {
    const parts = dateParts(new Date());
    const today = isoDate(parts.year, parts.month, parts.day);
    if (Number(parts.hour) < 8 || lastRunDate === today || Date.now() < retryAfter) return;
    try {
      await sendDuePerDiemAlerts(pool);
      lastRunDate = today;
      retryAfter = 0;
    } catch (error) {
      retryAfter = Date.now() + 30 * 60 * 1000;
      console.error('Falha ao processar alertas de diárias:', error.message);
    }
  };
  const interval = setInterval(() => { void check(); }, CHECK_INTERVAL_MS);
  interval.unref();
  void check();
}
