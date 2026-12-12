import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  applyAutomaticWorkOrderIds,
  applyWorkExpenseCostCenterSnapshots,
  defaultProfiles,
  formatWorkOrderId,
  hasModuleAccess,
  mergeLegacyState,
  stateModuleByKey,
  upgradeState,
  validateCostCenters,
  validateWorkExpenseCostCenterPermission,
  validateWorkExpenseCostCenters,
  visibleStateForUser,
  workOrderDateAndSequence
} from '../server.mjs';

test('cost centers are a Financeiro and Administrator module by default', () => {
  const profiles = defaultProfiles();
  assert.equal(stateModuleByKey.costCenters, 'costCenters');
  assert.ok(profiles.find(profile => profile.id === 'administrador').permissions.includes('costCenters'));
  assert.ok(profiles.find(profile => profile.id === 'financeiro').permissions.includes('costCenters'));
  for (const profile of profiles.filter(item => !['administrador', 'financeiro'].includes(item.id))) {
    assert.equal(profile.permissions.includes('costCenters'), false, `${profile.id} should not receive cost center access by default`);
  }
});

test('state migration preserves custom Financeiro permissions and adds cost center access to the unchanged default', () => {
  const legacyState = {
    schemaVersion: 6,
    profiles: [
      { id: 'administrador', name: 'Administrador', permissions: ['access'] },
      { id: 'financeiro', name: 'Financeiro', permissions: ['reports', 'workExpenses'] },
      { id: 'operacoes', name: 'Operações', permissions: ['maintenance'] }
    ],
    costCenters: [{ id: 'CC-LEGACY', costCenterRef: 'LEG-01', project: 'Projeto antigo', province: 'Luanda', discipline: 'Site FM' }],
    workExpenses: [
      { id: 'legacy-expense', project: 'Projeto antigo' },
      { id: 'legacy-linked-expense', project: 'Projeto antigo', costCenterId: 'CC-LEGACY' }
    ],
    _server: { revision: 18, bootstrapComplete: true }
  };

  const migrated = upgradeState(legacyState);
  const restrictedFinanceUser = { id: 'USR-FIN-RESTRICTED', profile_id: 'financeiro' };
  assert.equal(migrated.schemaVersion, 8);
  assert.deepEqual(migrated.costCenters, [{ ...legacyState.costCenters[0], phase: 'Fase não informada' }]);
  assert.deepEqual(migrated.profiles.find(profile => profile.id === 'financeiro').permissions, ['reports', 'workExpenses']);
  assert.equal(hasModuleAccess(restrictedFinanceUser, migrated, 'workExpenses'), true);
  assert.equal(hasModuleAccess(restrictedFinanceUser, migrated, 'costCenters'), false, 'a restricted Financeiro user stays restricted');
  assert.throws(
    () => validateWorkExpenseCostCenterPermission([], [{ id: 'EXP-NEW', costCenterId: 'CC-1' }], hasModuleAccess(restrictedFinanceUser, migrated, 'costCenters')),
    error => error.statusCode === 403
  );
  assert.deepEqual(migrated.profiles.find(profile => profile.id === 'operacoes').permissions, ['maintenance']);
  assert.deepEqual(migrated.workExpenses, [
    legacyState.workExpenses[0],
    {
      ...legacyState.workExpenses[1],
      costCenterSnapshot: {
        ref: 'LEG-01', costCenterRef: 'LEG-01', project: 'Projeto antigo', phase: 'Fase não informada', province: 'Luanda', discipline: 'Site FM'
      }
    }
  ]);
  assert.equal(migrated._server.revision, 18);
  assert.equal(migrated._server.bootstrapComplete, true);
  assert.deepEqual(upgradeState(migrated), migrated);

  const oldDefaultFinancePermissions = defaultProfiles().find(profile => profile.id === 'financeiro').permissions
    .filter(permission => permission !== 'costCenters');
  const standardFinance = upgradeState({
    schemaVersion: 6,
    profiles: [
      { id: 'administrador', name: 'Administrador', permissions: ['access'] },
      { id: 'financeiro', name: 'Financeiro', permissions: oldDefaultFinancePermissions }
    ]
  });
  assert.ok(standardFinance.profiles.find(profile => profile.id === 'financeiro').permissions.includes('costCenters'));
});

test('work expense linkage permission allows status edits but rejects adding, changing, removing or replacing a linked record', () => {
  const previous = [{ id: 'EXP-1', reference: 'REF-1', costCenterId: 'CC-1', status: 'Em análise' }];
  assert.doesNotThrow(() => validateWorkExpenseCostCenterPermission(
    previous,
    [{ ...previous[0], status: 'Paga' }],
    false
  ));

  const changes = [
    [{ ...previous[0], costCenterId: 'CC-2' }],
    [{ ...previous[0], costCenterId: '' }],
    [{ id: 'EXP-2', reference: 'REF-2', costCenterId: 'CC-2' }],
    [{ id: 'EXP-2', reference: 'REF-1', costCenterId: 'CC-2' }],
    []
  ];
  for (const next of changes) {
    assert.throws(
      () => validateWorkExpenseCostCenterPermission(previous, next, false),
      error => error.statusCode === 403
    );
  }
  assert.doesNotThrow(() => validateWorkExpenseCostCenterPermission(previous, [{ ...previous[0], costCenterId: 'CC-2' }], true));
});

test('legacy snapshot merge links a gasto to a newly merged cost center and snapshots that center', () => {
  const current = upgradeState({ schemaVersion: 8, profiles: defaultProfiles(), costCenters: [], workExpenses: [] });
  const center = {
    id: 'CC-NEW', costCenterRef: 'NEW-01', project: 'Projeto novo', phase: 'Fase 1', province: 'Luanda',
    discipline: 'Site FM', responsible: 'Ana Silva', currency: 'AOA', status: 'Ativo'
  };
  const merged = mergeLegacyState(current, {
    costCenters: [center],
    workExpenses: [{ id: 'EXP-NEW', reference: 'REF-NEW', project: 'Projeto novo', costCenterId: center.id }]
  });

  assert.equal(merged.imported, 2);
  assert.deepEqual(merged.state.workExpenses[0].costCenterSnapshot, {
    ref: 'NEW-01', costCenterRef: 'NEW-01', project: 'Projeto novo', phase: 'Fase 1', province: 'Luanda', discipline: 'Site FM'
  });
});

test('state access exposes cost centers only to profiles with permission', () => {
  const state = upgradeState({
    schemaVersion: 7,
    profiles: defaultProfiles(),
    costCenters: [{ id: 'CC-1', province: 'Luanda' }],
    workExpenses: [{ id: 'EXP-1', costCenterId: 'CC-1', project: 'Projeto', costCenterSnapshot: { project: 'Projeto', phase: 'Fase 1', province: 'Luanda' } }]
  });
  state.profiles.push({ id: 'expense-reader', name: 'Leitor de gastos', permissions: ['workExpenses'] });
  const administrator = { profile_id: 'administrador' };
  const finance = { profile_id: 'financeiro' };
  const leader = { profile_id: 'lider' };
  const expenseReader = { profile_id: 'expense-reader' };

  assert.equal(hasModuleAccess(administrator, state, 'costCenters'), true);
  assert.equal(hasModuleAccess(finance, state, 'costCenters'), true);
  assert.equal(hasModuleAccess(leader, state, 'costCenters'), false);
  assert.deepEqual(visibleStateForUser(state, finance).costCenters, state.costCenters);
  assert.deepEqual(visibleStateForUser(state, leader).costCenters, []);
  assert.deepEqual(visibleStateForUser(state, expenseReader).costCenters, []);
  assert.deepEqual(visibleStateForUser(state, expenseReader).workExpenses, state.workExpenses);
});

test('work expense cost center references are optional for historical rows and validated when supplied', () => {
  const center = { id: 'CC-1', project: 'Projeto 1' };
  assert.doesNotThrow(() => validateWorkExpenseCostCenters({
    costCenters: [center],
    workExpenses: [
      { id: 'historic-without-link' },
      { id: 'linked-expense', project: 'Projeto 1', costCenterId: 'CC-1' },
      { id: 'optional-null-link', costCenterId: null }
    ]
  }, [center], [center]));

  assert.throws(
    () => validateWorkExpenseCostCenters({ workExpenses: [{ id: 'bad-link', project: 'Projeto 1', costCenterId: 'CC-missing' }] }, []),
    error => error.statusCode === 400 && /centro de custo inexistente/i.test(error.message)
  );
  assert.throws(
    () => validateWorkExpenseCostCenters({ workExpenses: [{ id: 'bad-type', project: 'Projeto 1', costCenterId: 1 }] }, [center]),
    error => error.statusCode === 400
  );
  assert.throws(
    () => validateWorkExpenseCostCenters({ costCenters: [{ id: 'CC-LOCAL' }], workExpenses: [{ id: 'unpersisted-link', project: 'Projeto 1', costCenterId: 'CC-LOCAL' }] }, []),
    error => error.statusCode === 400,
    'client or local cost centers must not authorize a reference before they exist in PostgreSQL'
  );
  assert.throws(
    () => validateWorkExpenseCostCenters({ workExpenses: [{ id: 'linked-expense', project: 'Projeto 1', costCenterId: 'CC-1' }] }, [center], []),
    error => error.statusCode === 409 && /excluir um centro de custo/i.test(error.message),
    'a persisted center cannot be deleted while a work expense still references it'
  );

  assert.doesNotThrow(() => validateWorkExpenseCostCenters({
    workExpenses: [{ id: 'normalized-project', project: '  PROJÉTO   LUANDA ', costCenterId: 'CC-1' }]
  }, [{ ...center, project: 'Projeto Luanda' }], [{ ...center, project: 'Projeto Luanda' }]));
  assert.throws(
    () => validateWorkExpenseCostCenters({ workExpenses: [{ id: 'mismatched-project', project: 'Outro projeto', costCenterId: 'CC-1' }] }, [center], [center]),
    error => error.statusCode === 400 && /projeto.*centro de custo vinculado/i.test(error.message)
  );
});

test('cost center validation enforces IDs, references, required fields, dimensions and supported values', () => {
  const valid = {
    id: 'CC-001',
    costCenterRef: 'LU-001',
    project: 'Projeto Luanda',
    phase: 'Fase 1',
    province: 'Luanda',
    discipline: 'Site FM',
    responsible: 'Ana Silva',
    budget: 250000,
    currency: 'AOA',
    status: 'Ativo'
  };
  assert.doesNotThrow(() => validateCostCenters([valid]));
  assert.doesNotThrow(() => validateCostCenters([{ ...valid, budget: undefined }]));

  const invalidCases = [
    [valid, { ...valid, id: 'cc-001', costCenterRef: 'LU-002' }],
    [valid, { ...valid, id: 'CC-002', costCenterRef: 'lu-001' }],
    [valid, { ...valid, id: 'CC-002', costCenterRef: 'LU-002', project: ' projeto   lUÁNDA ', province: 'LUANDA' }],
    [{ ...valid, id: '   ' }],
    [{ ...valid, costCenterRef: '  ' }],
    [{ ...valid, project: '  ' }],
    [{ ...valid, phase: '  ' }],
    [{ ...valid, responsible: '  ' }],
    [{ ...valid, province: '' }],
    [{ ...valid, discipline: 'Redação' }],
    [{ ...valid, budget: -1 }],
    [{ ...valid, budget: Number.POSITIVE_INFINITY }],
    [{ ...valid, budget: Number.NaN }],
    [{ ...valid, budget: '250000' }],
    [{ ...valid, currency: 'GBP' }],
    [{ ...valid, currency: '' }],
    [{ ...valid, status: 'Em curso' }],
    [{ ...valid, status: '' }]
  ];
  for (const value of invalidCases) assert.throws(() => validateCostCenters(value), error => error.statusCode === 400);

  assert.doesNotThrow(() => validateCostCenters([
    valid,
    { ...valid, id: 'CC-002', costCenterRef: 'LU-002', phase: 'Fase 2' }
  ]), 'a different phase is a distinct project/province/discipline combination');
  assert.throws(() => validateCostCenters([
    valid,
    { ...valid, id: 'CC-002', costCenterRef: 'LU-002', phase: ' fase   1 ', project: ' PROJETO LUANDA ' }
  ]), error => error.statusCode === 400, 'phase dimensions compare case, accents and repeated spaces consistently');
});

test('work expense snapshots are created, preserved after center edits, replaced on relink, and absent without a link', () => {
  const centerA = { id: 'CC-A', costCenterRef: 'REF-A', project: 'Projeto A', phase: 'Fase 1', province: 'Luanda', discipline: 'Site FM' };
  const centerB = { id: 'CC-B', costCenterRef: 'REF-B', project: 'Projeto B', phase: 'Fase 2', province: 'Benguela', discipline: 'ATP' };
  const [created] = applyWorkExpenseCostCenterSnapshots([], [{
    id: 'EXP-1', project: 'Projeto A', costCenterId: centerA.id,
    costCenterSnapshot: { project: 'client-forgery', province: 'inventada' }
  }], [centerA]);
  assert.deepEqual(created.costCenterSnapshot, {
    ref: 'REF-A', costCenterRef: 'REF-A', project: 'Projeto A', phase: 'Fase 1', province: 'Luanda', discipline: 'Site FM'
  });

  const editedCenterA = { ...centerA, costCenterRef: 'REF-A-NOVO', project: 'Projeto A atualizado', phase: 'Fase 3', province: 'Huambo' };
  const historicalSnapshot = structuredClone(created);
  delete historicalSnapshot.costCenterSnapshot.costCenterRef;
  const [preserved] = applyWorkExpenseCostCenterSnapshots([historicalSnapshot], [{ ...historicalSnapshot }], [editedCenterA]);
  assert.deepEqual(preserved.costCenterSnapshot, created.costCenterSnapshot, 'editing the center does not reclassify a historical expense');

  const [relinked] = applyWorkExpenseCostCenterSnapshots([preserved], [{ ...preserved, costCenterId: centerB.id, project: 'Projeto B' }], [editedCenterA, centerB]);
  assert.deepEqual(relinked.costCenterSnapshot, {
    ref: 'REF-B', costCenterRef: 'REF-B', project: 'Projeto B', phase: 'Fase 2', province: 'Benguela', discipline: 'ATP'
  });
  assert.throws(
    () => validateWorkExpenseCostCenters({ workExpenses: [{ ...relinked, project: 'Projeto A' }] }, [editedCenterA, centerB], [editedCenterA, centerB]),
    error => error.statusCode === 400 && /projeto.*centro de custo vinculado/i.test(error.message),
    'after a relink, the project is validated against the new center snapshot'
  );
  assert.doesNotThrow(() => validateWorkExpenseCostCenters({ workExpenses: [relinked] }, [editedCenterA, centerB], [editedCenterA, centerB]));

  const [unlinked] = applyWorkExpenseCostCenterSnapshots([relinked], [{ id: 'EXP-1', project: 'Projeto sem vínculo' }], [centerA, centerB]);
  assert.equal(Object.hasOwn(unlinked, 'costCenterSnapshot'), false, 'an unlinked expense does not receive an invented province or center snapshot');
});

test('client supplied cost center snapshot aliases are stripped for linked and unlinked expenses', () => {
  const center = { id: 'CC-1', costCenterRef: 'REF-1', project: 'Projeto 1', phase: 'Fase 1', province: 'Luanda', discipline: 'Site FM' };
  const aliasFields = [
    'costCenter', 'costCenterData', 'snapshots', 'snapshot', 'costCenterRefSnapshot',
    'costCenterProjectSnapshot', 'costCenterPhaseSnapshot', 'costCenterProvinceSnapshot',
    'costCenterDisciplineSnapshot', 'costCenterSnapshots', 'costCenterProjectData',
    'center', 'centerData', 'centerSnapshot', 'snapshotCostCenter', 'dataCostCenterRef'
  ];
  const maliciousAliases = Object.fromEntries(aliasFields.map(field => [field, { province: 'Província forjada' }]));
  const clientSnapshot = { ref: 'FORGED', costCenterRef: 'FORGED', project: 'Projeto falso', province: 'Província falsa' };

  const [linked] = applyWorkExpenseCostCenterSnapshots([], [{
    id: 'EXP-LINKED', project: 'Projeto 1', costCenterId: center.id,
    costCenterSnapshot: clientSnapshot, ...maliciousAliases
  }], [center]);
  assert.equal(linked.costCenterId, center.id);
  assert.deepEqual(linked.costCenterSnapshot, {
    ref: 'REF-1', costCenterRef: 'REF-1', project: 'Projeto 1', phase: 'Fase 1', province: 'Luanda', discipline: 'Site FM'
  });
  for (const field of aliasFields) assert.equal(Object.hasOwn(linked, field), false, `${field} must not survive a linked save`);

  const [unlinked] = applyWorkExpenseCostCenterSnapshots([], [{
    id: 'EXP-UNLINKED', project: 'Projeto sem vínculo',
    costCenterSnapshot: clientSnapshot, ...maliciousAliases
  }], [center]);
  assert.equal(Object.hasOwn(unlinked, 'costCenterSnapshot'), false);
  for (const field of aliasFields) assert.equal(Object.hasOwn(unlinked, field), false, `${field} must not survive an unlinked save`);
});

test('new work orders get daily IDs while historical IDs remain unchanged', () => {
  const previous = upgradeState({
    schemaVersion: 7,
    maintenance: [
      { id: 'LEGACY-OS-42', date: '' },
      { id: 'OS-0041208-2026', date: '2026-12-08', description: 'OS histórica' },
      { id: '003-12-08-2026', date: '2026-12-08', description: 'OS antiga no formato anterior' }
    ],
    _server: { revision: 3 }
  });
  assert.deepEqual(previous._server.workOrderSequences, { '2026-12-08': 4 });
  assert.deepEqual(upgradeState(previous), previous, 'persisted daily counters remain idempotent across upgrades');
  const next = structuredClone(previous);
  next.maintenance = [...previous.maintenance, { id: 'client-value', date: '2026-12-08', description: 'Nova OS' }];

  applyAutomaticWorkOrderIds(previous, next);
  assert.equal(next.maintenance[0].id, 'LEGACY-OS-42');
  assert.equal(next.maintenance[1].id, 'OS-0041208-2026');
  assert.equal(next.maintenance[2].id, '003-12-08-2026');
  assert.equal(next.maintenance[3].id, 'OS-0051208-2026');
  assert.equal(next._server.workOrderSequences['2026-12-08'], 5);
});

test('daily work order IDs advance after deletion and restart at one on a new date', () => {
  const initial = upgradeState({ schemaVersion: 7, maintenance: [], _server: { revision: 0 } });
  const firstSave = structuredClone(initial);
  firstSave.maintenance = [{ id: 'form-id', date: '2026-12-08' }];
  applyAutomaticWorkOrderIds(initial, firstSave);
  assert.equal(firstSave.maintenance[0].id, 'OS-0011208-2026');

  const afterDeletion = structuredClone(firstSave);
  afterDeletion.maintenance = [];
  applyAutomaticWorkOrderIds(firstSave, afterDeletion);
  const nextSave = structuredClone(afterDeletion);
  nextSave.maintenance = [{ id: 'another-form-id', date: '2026-12-08' }, { id: 'third-form-id', date: '2026-12-09' }];
  applyAutomaticWorkOrderIds(afterDeletion, nextSave);

  assert.deepEqual(nextSave.maintenance.map(row => row.id), ['OS-0021208-2026', 'OS-0011209-2026']);
});

test('a new work order requires a valid date and exhausted daily sequences fail closed', () => {
  const initial = upgradeState({ schemaVersion: 7, maintenance: [] });
  const missingDate = structuredClone(initial);
  missingDate.maintenance = [{ description: 'Sem data' }];
  assert.throws(() => applyAutomaticWorkOrderIds(initial, missingDate), error => error.statusCode === 400);

  const exhausted = upgradeState({
    schemaVersion: 7,
    maintenance: [],
    _server: { workOrderSequences: { '2026-12-08': 999 } }
  });
  const attempted = structuredClone(exhausted);
  attempted.maintenance = [{ date: '2026-12-08' }];
  assert.throws(() => applyAutomaticWorkOrderIds(exhausted, attempted), error => error.statusCode === 409);
});

test('work order IDs parse and format the documented month-day-year form', () => {
  assert.deepEqual(workOrderDateAndSequence('OS-0011208-2026'), { date: '2026-12-08', sequence: 1 });
  assert.deepEqual(workOrderDateAndSequence('OS-0041208-2026'), { date: '2026-12-08', sequence: 4 });
  assert.deepEqual(workOrderDateAndSequence('004-12-08-2026'), { date: '2026-12-08', sequence: 4 }, 'migration still accounts for persisted historical IDs from the earlier format');
  assert.equal(workOrderDateAndSequence('OS-0010230-2026'), null);
  assert.equal(workOrderDateAndSequence('OS-011208-2026'), null);
  assert.equal(formatWorkOrderId('2026-12-08', 1), 'OS-0011208-2026');
  assert.throws(() => formatWorkOrderId('2026-02-30', 1), error => error.statusCode === 400);
  assert.throws(() => formatWorkOrderId('2026-12-08', 1000), error => error.statusCode === 409);
});
