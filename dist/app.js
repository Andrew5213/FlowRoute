const seed = {
  schemaVersion: 6,
  budget: { total: 0, subtotal: 0, contingency: 0, personnelReserve: 0, savings: 0, categories: [
    { label: 'Diárias', expected: 0 }, { label: 'Passagens aéreas', expected: 0 }, { label: 'Combustível', expected: 0 }, { label: 'Manutenção', expected: 0 }, { label: 'Outras despesas', expected: 0 }
  ] },
  profiles: [],
  users: [],
  parameters: [
    { name: 'Diária hospedagem · América', value: '40 000 Kz/noite' }, { name: 'Diária alimentação · América', value: '0 Kz/dia' }, { name: 'Diária hospedagem · África', value: '40 000 Kz/noite' }, { name: 'Diária alimentação · África', value: '10 000 Kz/dia' }, { name: 'Contingência financeira', value: '5% sobre combustível, manutenção, passagens e outras despesas' }, { name: 'Prazo de reembolso', value: '7 dias após comprovativo aprovado' }
  ],
  distances: [],
  employees: [],
  costCenters: [],
  teams: [],
  composition: [],
  routes: [],
  changes: [],
  flights: [],
  maintenance: [],
  mileage: [],
  fleet: [],
  purchases: [],
  workExpenses: [],
  hotelDaily: [],
  bank: [],
  paymentRegister: [],
  payments: [],
  expenses: []
};

const moduleDefs = [
  { id: 'summary', label: 'Dashboard', icon: '◫', kind: 'summary' }, { id: 'instructions', label: 'Instruções / Ajuda', icon: '?', kind: 'help' }, { id: 'parameters', label: 'Parâmetros', icon: '⚙', stateKey: 'parameters' }, { id: 'hotelDaily', label: 'Diárias de Hotel', icon: '▤', stateKey: 'hotelDaily' }, { id: 'access', label: 'Perfis e acessos', icon: '♙', kind: 'access', stateKey: 'profiles' }, { id: 'distances', label: 'Distâncias', icon: '⌁', stateKey: 'distances' }, { id: 'employees', label: 'Funcionários', icon: '♙', stateKey: 'employees' }, { id: 'teams', label: 'Equipes', icon: '♧', stateKey: 'teams' }, { id: 'composition', label: 'Composição', icon: '⊞', stateKey: 'composition' }, { id: 'routes', label: 'Rotas', icon: '↝', stateKey: 'routes' }, { id: 'changes', label: 'Alterações', icon: '↻', stateKey: 'changes' }, { id: 'flights', label: 'Passagens Aéreas', icon: '✈', stateKey: 'flights' }, { id: 'maintenance', label: 'Manutenção Frota', icon: '⚒', stateKey: 'maintenance' }, { id: 'mileage', label: 'Quilometragem', icon: '⌗', stateKey: 'mileage' }, { id: 'fleet', label: 'Controle Frota', icon: '▣', stateKey: 'fleet' }, { id: 'purchases', label: 'Compras Extras', icon: '＋', stateKey: 'purchases' }, { id: 'workExpenses', label: 'Gastos de Obra', icon: '🏗', kind: 'workExpenses' }, { id: 'bank', label: 'Dados Bancários', icon: '▤', stateKey: 'bank' }, { id: 'paymentRegister', label: 'Registro Pagamentos', icon: '⇄', stateKey: 'paymentRegister' }, { id: 'payments', label: 'Pagamentos', icon: '＄', stateKey: 'payments' }, { id: 'cashflow', label: 'Fluxo de Caixa', icon: '↘', kind: 'cashflow' }, { id: 'accounting', label: 'Prestação de Contas', icon: '✓', stateKey: 'expenses', kind: 'expenses' }, { id: 'reports', label: 'Relatórios', icon: '↗', kind: 'reports' }
];

moduleDefs.splice(moduleDefs.findIndex(item => item.id === 'workExpenses') + 1, 0, { id: 'costCenters', label: 'Centros de custo', icon: '⌗', stateKey: 'costCenters' });

const specs = {
  hotelDaily: { title: 'Diárias de Hotel', description: 'Registre hospedagens por pessoa, equipe, local e período. As noites e o total são calculados automaticamente com base na diária configurada em Parâmetros.', columns: [['employee', 'Funcionário'], ['team', 'Equipe'], ['hotel', 'Hotel'], ['destination', 'Localidade'], ['checkIn', 'Entrada'], ['checkOut', 'Saída'], ['nights', 'Noites'], ['region', 'Região'], ['nightlyRate', 'Valor/noite'], ['total', 'Total (AOA)'], ['hotelPaid', 'Pago ao funcionário'], ['hotelBalance', 'Saldo a pagar'], ['status', 'Estado']], fields: [['team', 'Equipe', 'select'], ['employee', 'Funcionário', 'select'], ['hotel', 'Hotel', 'text'], ['destination', 'Localidade', 'text'], ['checkIn', 'Entrada', 'date'], ['checkOut', 'Saída', 'date'], ['nights', 'Noites', 'number'], ['region', 'Região', 'select'], ['nightlyRate', 'Valor por noite (AOA)', 'number'], ['total', 'Total (AOA)', 'number'], ['status', 'Estado', 'select']] },
  parameters: { title: 'Parâmetros', description: 'Regras editáveis para diárias, contingências, reembolsos e listas operacionais.', columns: [['name', 'Parâmetro'], ['value', 'Valor']], fields: [['name', 'Parâmetro', 'text'], ['value', 'Valor', 'text']] },
  distances: { title: 'Distâncias entre capitais', description: 'Calcule rotas gratuitas com mapa OpenStreetMap, incluindo uma ou mais paradas, antes de guardar o percurso.', columns: [['origin', 'Origem'], ['stop', 'Parada(s)'], ['destination', 'Destino'], ['km', 'Km'], ['mode', 'Modo']], fields: [['origin', 'Origem', 'text'], ['stop', 'Parada(s)', 'text'], ['destination', 'Destino', 'text'], ['km', 'Km', 'number'], ['mode', 'Modo', 'text']] },
  employees: { title: 'Funcionários', description: 'Cadastro de pessoas, empresa e frente para composição das equipes.', columns: [['id', 'ID'], ['name', 'Nome'], ['role', 'Função'], ['company', 'Empresa'], ['front', 'Frente']], fields: [['id', 'ID', 'text'], ['name', 'Nome', 'text'], ['role', 'Função', 'text'], ['company', 'Empresa', 'text'], ['front', 'Frente', 'text']] },
  teams: { title: 'Equipes', description: 'Missões, líderes, viaturas, combustível e estado de aprovação.', columns: [['id', 'Equipe'], ['mission', 'Missão'], ['leader', 'Líder'], ['vehicle', 'Viatura'], ['fuel', 'Combustível'], ['total', 'Orçamento (AOA)'], ['status', 'Status']], fields: [['id', 'ID da equipe', 'text'], ['mission', 'Missão / descrição', 'text'], ['leader', 'Líder', 'text'], ['vehicle', 'Viatura', 'text'], ['fuel', 'Combustível', 'text'], ['total', 'Orçamento da equipe (AOA)', 'number'], ['status', 'Status', 'text']] },
  composition: { title: 'Composição das equipes', description: 'Titulares são pagos. Reservas entram no custo apenas quando ativadas.', columns: [['team', 'Equipe'], ['employee', 'Funcionário'], ['role', 'Função'], ['paper', 'Papel'], ['days', 'Diárias']], fields: [['team', 'Equipe', 'text'], ['employee', 'Funcionário', 'text'], ['role', 'Função', 'text'], ['paper', 'Papel', 'text'], ['days', 'Diárias', 'number']] },
  routes: { title: 'Rotas por etapas', description: 'Visualize o percurso rodoviário real de cada etapa no mapa, com distância, duração e paradas.', columns: [['team', 'Equipe'], ['stage', 'Etapa'], ['origin', 'Origem'], ['stop', 'Paradas'], ['destination', 'Destino'], ['mode', 'Modo'], ['departure', 'Partida'], ['stay', 'Permanência'], ['status', 'Estado']], fields: [['team', 'Equipe', 'text'], ['stage', 'Etapa', 'number'], ['origin', 'Origem', 'text'], ['stop', 'Paradas (separe por ponto e vírgula)', 'text'], ['destination', 'Destino', 'text'], ['mode', 'Modo', 'text'], ['departure', 'Partida', 'date'], ['stay', 'Permanência', 'number']] },
  changes: { title: 'Alterações de rota e estadia', description: 'Só uma solicitação aprovada altera datas, rotas e orçamento.', columns: [['id', 'Solicitação'], ['date', 'Data'], ['team', 'Equipe'], ['type', 'Tipo'], ['stage', 'Etapa'], ['days', 'Dias'], ['newDestination', 'Novo destino'], ['status', 'Status'], ['impact', 'Impacto']], fields: [['id', 'Nº solicitação', 'text'], ['date', 'Data', 'date'], ['team', 'Equipe', 'text'], ['type', 'Tipo', 'text'], ['stage', 'Etapa', 'number'], ['days', 'Dias', 'number'], ['newDestination', 'Novo destino', 'text']] },
  flights: { title: 'Passagens aéreas', description: 'Solicitações internacionais e domésticas vinculadas à equipe ou etapa.', columns: [['id', 'Nº'], ['date', 'Data'], ['employee', 'Funcionário'], ['team', 'Equipe'], ['type', 'Tipo'], ['origin', 'Origem'], ['destination', 'Destino'], ['valueUsd', 'USD'], ['status', 'Status']], fields: [['id', 'Nº solicitação', 'text'], ['date', 'Data', 'date'], ['employee', 'Funcionário', 'text'], ['team', 'Equipe', 'text'], ['type', 'Tipo', 'text'], ['origin', 'Origem', 'text'], ['destination', 'Destino', 'text'], ['valueUsd', 'Valor USD', 'number']] },
  maintenance: { title: 'Manutenção da frota', description: 'Ordens de serviço, revisões, pneus e reparos por viatura.', columns: [['id', 'OS'], ['date', 'Data'], ['vehicle', 'Viatura'], ['team', 'Equipe'], ['type', 'Tipo'], ['description', 'Descrição'], ['odometer', 'Km'], ['provider', 'Oficina'], ['planned', 'Valor previsto'], ['status', 'Status']], fields: [['id', 'Nº OS', 'text'], ['date', 'Data', 'date'], ['vehicle', 'Viatura', 'text'], ['team', 'Equipe', 'text'], ['type', 'Tipo', 'text'], ['description', 'Descrição', 'text'], ['odometer', 'Km hodômetro', 'number'], ['provider', 'Local / oficina', 'text'], ['planned', 'Valor previsto', 'number']] },
  mileage: { title: 'Quilometragem', description: 'Uma leitura semanal por viatura alimenta o ciclo de manutenção.', columns: [['date', 'Data'], ['vehicle', 'Viatura'], ['odometer', 'Hodômetro'], ['responsible', 'Responsável'], ['team', 'Equipe'], ['distance', 'Km rodados']], fields: [['date', 'Data da leitura', 'date'], ['vehicle', 'Viatura', 'text'], ['odometer', 'Hodômetro (km)', 'number'], ['responsible', 'Responsável', 'text'], ['team', 'Equipe', 'text']] },
  fleet: { title: 'Controle da frota', description: 'Situação da leitura, hodômetro atual e próxima revisão.', columns: [['vehicle', 'Viatura'], ['fuel', 'Combustível'], ['plate', 'Matrícula'], ['lastReading', 'Última leitura'], ['odometer', 'Hodômetro'], ['status', 'Situação'], ['nextService', 'Próxima revisão']], fields: [['vehicle', 'Viatura', 'text'], ['fuel', 'Combustível', 'text'], ['plate', 'Matrícula', 'text'], ['lastReading', 'Última leitura', 'date'], ['odometer', 'Hodômetro atual', 'number'], ['nextService', 'Próxima revisão', 'date']] },
  purchases: { title: 'Compras extras', description: 'Solicite, aprove, anexe orçamento e programe o reembolso.', columns: [['id', 'Nº'], ['date', 'Data'], ['requester', 'Solicitante'], ['team', 'Equipe'], ['item', 'Material / item'], ['justification', 'Justificativa'], ['estimated', 'Estimado'], ['documentName', 'Orçamento'], ['status', 'Status']], fields: [['id', 'Nº solicitação', 'text'], ['date', 'Data solicitação', 'date'], ['requester', 'Solicitante', 'text'], ['team', 'Equipe', 'text'], ['item', 'Material / item', 'text'], ['justification', 'Justificativa', 'text'], ['estimated', 'Valor estimado', 'number']] },
  workExpenses: { title: 'Gastos de Obra', description: 'Controle cotações, faturas e comprovativos separados das compras extras e do fluxo em kwanzas.', columns: [['reference', 'Referência'], ['documentType', 'Tipo'], ['date', 'Data'], ['supplier', 'Fornecedor'], ['project', 'Obra / projeto'], ['scope', 'Objeto / descrição'], ['currency', 'Moeda'], ['subtotal', 'Subtotal'], ['vat', 'IVA'], ['total', 'Total'], ['status', 'Estado']], fields: [] },
  bank: { title: 'Dados bancários', description: 'Área confidencial: uma conta preferencial validada por beneficiário.', columns: [['employee', 'Beneficiário'], ['bank', 'Banco'], ['currency', 'Moeda'], ['account', 'Conta preferencial'], ['status', 'Validação']], fields: [['employee', 'Funcionário', 'text'], ['bank', 'Banco', 'text'], ['currency', 'Moeda', 'text'], ['account', 'IBAN / conta', 'text'], ['status', 'Status', 'text']] },
  paymentRegister: { title: 'Registro de pagamentos', description: 'Cada transferência efetuada ou devolução recebida atualiza o a pagar.', columns: [['id', 'Nº'], ['date', 'Data'], ['beneficiary', 'Beneficiário'], ['nature', 'Natureza'], ['reference', 'Referência'], ['amount', 'Valor'], ['method', 'Forma']], fields: [['id', 'Nº pagamento', 'text'], ['date', 'Data', 'date'], ['beneficiary', 'Beneficiário', 'text'], ['nature', 'Natureza', 'text'], ['reference', 'Referência', 'text'], ['amount', 'Valor AOA', 'number'], ['method', 'Forma de pagamento', 'text']] },
  payments: { title: 'Pagamentos por beneficiário', description: 'Veja o que é devido, pago e a conta indicada para transferência.', columns: [['beneficiary', 'Beneficiário'], ['company', 'Empresa'], ['front', 'Frente'], ['due', 'Devido'], ['paid', 'Pago'], ['balance', 'A pagar'], ['accountStatus', 'Conta']], fields: [['beneficiary', 'Beneficiário', 'text'], ['company', 'Empresa', 'text'], ['front', 'Frente', 'text'], ['due', 'Devido AOA', 'number'], ['paid', 'Pago AOA', 'number'], ['accountStatus', 'Situação bancária', 'text']] }
};

specs.costCenters = {
  title: 'Centros de custo',
  description: 'Cadastre uma referência por projeto, fase, província e disciplina, com responsável e orçamento para consulta financeira.',
  columns: [['costCenterRef', 'Referência'], ['project', 'Projeto'], ['phase', 'Fase'], ['province', 'Província'], ['discipline', 'Disciplina'], ['responsible', 'Responsável'], ['budget', 'Orçamento'], ['currency', 'Moeda'], ['status', 'Estado'], ['notes', 'Observações']],
  fields: [['id', 'ID', 'hidden'], ['costCenterRef', 'Referência do centro', 'text'], ['project', 'Projeto', 'text'], ['phase', 'Fase', 'text'], ['province', 'Província', 'text'], ['discipline', 'Disciplina', 'select'], ['responsible', 'Responsável', 'text'], ['budget', 'Orçamento', 'number'], ['currency', 'Moeda', 'select'], ['status', 'Estado', 'select'], ['notes', 'Observações', 'textarea']]
};
const angolaProvinces2024 = ['Bengo', 'Benguela', 'Bié', 'Cabinda', 'Cuando', 'Cubango', 'Cuanza Norte', 'Cuanza Sul', 'Cunene', 'Huambo', 'Huíla', 'Icolo e Bengo', 'Luanda', 'Lunda Norte', 'Lunda Sul', 'Malanje', 'Moxico', 'Moxico Leste', 'Namibe', 'Uíge', 'Zaire'];
specs.workExpenses.columns.splice(5, 0, ['costCenterRef', 'Centro de custo'], ['costCenterPhase', 'Fase'], ['costCenterProvince', 'Província'], ['costCenterDiscipline', 'Disciplina']);

const storageKey = 'flowroute-finance-state-v2';
let legacyState = loadLegacyState();
let legacySnapshotExists = localStorage.getItem(storageKey) !== null;
let legacyMigrationMessage = '';
let legacyMigrationConflicts = 0;
let state = structuredClone(seed);
let lastExtractedFile = '';
let distanceMap = null;
let distanceMapElement = null;
let distanceRouteLayer = null;
let distanceMarkersLayer = null;
let selectedDistanceKey = '';
let distanceSelectionRequest = 0;
const distanceRouteCache = new Map();
let routeMap = null;
let routeMapElement = null;
let routeMapLayer = null;
let routeMarkersLayer = null;
let selectedRouteKey = '';
let routeSelectionRequest = 0;
const routeMapCache = new Map();
const sessionKey = 'flowroute-finance-session-v1';
const apiTokenKey = 'flowroute-finance-api-token-v1';
const hotelPaymentIdempotencyStorageKey = 'flowroute-hotel-payment-idempotency-v1';
let currentUser = null;
let apiToken = localStorage.getItem(apiTokenKey) || '';
let csrfToken = '';
let stateRevision = null;
let stateRevisionMessage = '';
let serverSupportsCostCenters = false;
let remoteMode = false;
let syncQueue = Promise.resolve();
const fmt = new Intl.NumberFormat('pt-AO', { maximumFractionDigits: 0 });
const dateFmt = new Intl.DateTimeFormat('pt-AO', { day: '2-digit', month: 'short', year: 'numeric' });
const money = value => `${fmt.format(Number(value || 0))} Kz`;
const shortDate = value => {
  if (!value) return '—';
  const text = String(value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const date = new Date(`${text}T00:00:00`);
  const normalized = Number.isNaN(date.getTime()) ? '' : [
    String(date.getFullYear()).padStart(4, '0'),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('-');
  return normalized !== text ? text : dateFmt.format(date).replace('.', '');
};
const byId = id => document.getElementById(id);
const apiBase = window.location.hostname.endsWith('chatgpt.site') ? 'https://flowroute-finance-production.up.railway.app' : '';
const distanceApiBase = apiBase;
const esc = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function loadLegacyState() { try { const stored = JSON.parse(localStorage.getItem(storageKey)); return stored && typeof stored === 'object' && !Array.isArray(stored) ? structuredClone(stored) : null; } catch { return null; } }
function mergeState(source) {
  const next = structuredClone(seed);
  Object.keys(seed).forEach(key => {
    if (Array.isArray(seed[key])) next[key] = Array.isArray(source?.[key]) ? source[key] : [];
    else if (source?.[key] !== undefined) next[key] = source[key];
  });
  next.schemaVersion = Number(source?.schemaVersion || seed.schemaVersion);
  return next;
}
function profileFor(user = currentUser) { return state.profiles?.find(profile => profile.id === user?.profileId) || (user?.profileName ? { id: user.profileId, name: user.profileName, permissions: Array.isArray(user.permissions) ? user.permissions : [] } : null); }
function canAccess(moduleId) { const permissions = Array.isArray(currentUser?.permissions) ? currentUser.permissions : profileFor()?.permissions; return moduleId === 'summary' || Boolean(permissions?.includes(moduleId)); }
function accessibleModules() { return moduleDefs.filter(item => canAccess(item.id)); }
function updateCurrentUserUi() { const profile = profileFor(); const name = currentUser?.name || 'Visitante'; const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase(); if (byId('currentAccessBadge')) byId('currentAccessBadge').textContent = profile ? `Perfil · ${profile.name}` : 'Acesso'; if (byId('currentUserName')) byId('currentUserName').textContent = name; if (byId('currentUserRole')) byId('currentUserRole').textContent = profile?.name || 'Sem perfil'; if (byId('currentUserAvatar')) byId('currentUserAvatar').textContent = initials || 'AM'; }
function persist() { if (!remoteMode) { toast('Entre no sistema conectado ao banco para guardar as alterações.'); return; } updateSync('A guardar no banco…'); syncQueue = syncQueue.then(() => syncServerState()).catch(error => { if ([409, 428].includes(error.status)) { updateSync(error.status === 409 ? 'Conflito de revisão · alterações locais mantidas' : 'Revisão indisponível · sessão mantida'); toast(error.message || (error.status === 409 ? 'O estado mudou no servidor. Suas alterações permanecem nesta sessão.' : 'O servidor não forneceu uma revisão; as alterações permanecem nesta sessão.')); return; } remoteMode = false; showLogin(error.message || 'Não foi possível guardar no banco. Entre novamente.'); }); }
function updateSync(status = 'Guardado no banco') { const now = new Date(); const t = `${status} · ${now.toLocaleTimeString('pt-AO', { hour: '2-digit', minute: '2-digit' })}`; if (byId('lastSync')) byId('lastSync').textContent = t; if (byId('footerSync')) byId('footerSync').textContent = `${now.toLocaleDateString('pt-AO', { day: '2-digit', month: 'short', year: 'numeric' })}, ${t}`; }
function toast(message) { const el = byId('toast'); el.textContent = message; el.classList.add('show'); window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => el.classList.remove('show'), 3600); }
function showLogin(message = '') { currentUser = null; byId('appShell').hidden = true; byId('loginScreen').hidden = false; byId('loginError').textContent = message; window.setTimeout(() => byId('loginUsername')?.focus(), 0); }
function showApp() { byId('loginScreen').hidden = true; byId('appShell').hidden = false; updateCurrentUserUi(); renderAll(); }
function clearLegacyAuthData() { localStorage.removeItem(sessionKey); localStorage.removeItem(apiTokenKey); apiToken = ''; }
function clearLegacyStateSnapshot() { localStorage.removeItem(storageKey); legacyState = null; legacySnapshotExists = false; legacyMigrationMessage = ''; legacyMigrationConflicts = 0; }
const legacyModuleStateKeys = [['parameters', 'parameters'], ['distances', 'distances'], ['employees', 'employees'], ['teams', 'teams'], ['composition', 'composition'], ['routes', 'routes'], ['changes', 'changes'], ['flights', 'flights'], ['maintenance', 'maintenance'], ['mileage', 'mileage'], ['fleet', 'fleet'], ['purchases', 'purchases'], ['workExpenses', 'workExpenses'], ['costCenters', 'costCenters'], ['hotelDaily', 'hotelDaily'], ['bank', 'bank'], ['paymentRegister', 'paymentRegister'], ['payments', 'payments'], ['accounting', 'expenses']];
function stripLegacySecrets(value) { if (Array.isArray(value)) return value.map(stripLegacySecrets); if (!value || typeof value !== 'object') return value; return Object.fromEntries(Object.entries(value).filter(([key]) => !['users', 'profiles'].includes(key.toLowerCase()) && !/password/i.test(key)).map(([key, item]) => [key, stripLegacySecrets(item)])); }
function legacyStateForMigration() { if (!legacyState) return null; const snapshot = legacyState; const unauthorizedData = legacyModuleStateKeys.some(([moduleId, key]) => Array.isArray(snapshot[key]) && snapshot[key].length && !canAccess(moduleId)); if (unauthorizedData || (snapshot.budget && Number(snapshot.budget.total || 0) && !canAccess('parameters'))) return null; const hotelIds = new Set((Array.isArray(snapshot.hotelDaily) ? snapshot.hotelDaily : []).map(stay => String(stay.id || ''))); const hasHotelPayments = (Array.isArray(snapshot.paymentRegister) ? snapshot.paymentRegister : []).some(payment => { const reference = String(hotelPaymentReference(payment) || ''); const nature = normalizedHotelNature(payment?.nature); return hotelIds.has(reference) || /^hot[-_]/i.test(reference) || /hotel|hosped/.test(nature); }); if (hasHotelPayments) return null; const safe = { schemaVersion: 6 }; legacyModuleStateKeys.forEach(([moduleId, key]) => { if (canAccess(moduleId) && Array.isArray(snapshot[key])) safe[key] = stripLegacySecrets(snapshot[key]); }); if (canAccess('parameters') && snapshot.budget && typeof snapshot.budget === 'object' && !Array.isArray(snapshot.budget)) safe.budget = stripLegacySecrets(snapshot.budget); return Object.keys(safe).length > 1 ? safe : null; }
function legacyImportCounts(snapshot) { const records = legacyModuleStateKeys.reduce((count, [, key]) => count + (Array.isArray(snapshot[key]) ? snapshot[key].length : 0), 0); const categories = Array.isArray(snapshot.budget?.categories) ? snapshot.budget.categories.length : 0; return { records, categories, total: records + categories + (snapshot.budget ? 1 : 0) }; }
function legacyImportCountSummary(snapshot, counts = legacyImportCounts(snapshot)) { const parts = [`${counts.records} ${counts.records === 1 ? 'registo' : 'registos'}`]; if (counts.categories) parts.push(`${counts.categories} ${counts.categories === 1 ? 'categoria' : 'categorias'} de orçamento`); if (snapshot.budget) parts.push('orçamento'); return parts.join(' e '); }
function canManageLegacyMigration() { return currentUser?.profileId === 'administrador' && canAccess('access'); }
async function importLegacyBrowserStateIfSafe() {
  if (!legacySnapshotExists) return { pending: false };
  if (!canManageLegacyMigration()) return { pending: true, message: 'Há um snapshot local antigo preservado neste navegador. Somente um administrador pode revisar e confirmar a migração.' };
  if (!legacyState) return { pending: true, message: 'O snapshot local antigo não pôde ser lido e continua preservado. Solicite revisão administrativa.' };
  const stateToImport = legacyStateForMigration();
  if (!stateToImport) return { pending: true, message: 'O snapshot contém dados fora do escopo seguro de migração ou parcelas de hotel. Ele continua preservado para revisão administrativa.' };
  const counts = legacyImportCounts(stateToImport);
  if (!counts.total) return { pending: true, message: 'O snapshot local continua preservado, mas não contém registros elegíveis para importar.' };
  if (!Number.isSafeInteger(stateRevision) || stateRevision < 0) return { pending: true, message: 'A revisão atual do servidor não está disponível. O snapshot continua preservado; atualize a sessão e tente novamente.' };
  const countSummary = legacyImportCountSummary(stateToImport, counts);
  const confirmed = window.confirm(`Foi encontrado um snapshot local com ${countSummary}. Ele pode conter dados de demonstração. Confirma que revisou os dados e autoriza o administrador a mesclá-los no estado de produção? IDs já existentes serão preservados pelo servidor.`);
  if (!confirmed) return { pending: true, message: `Importação cancelada. O snapshot local com ${countSummary} continua preservado neste navegador.` };
  try {
    const payload = await remoteRequest('/api/state/migrate-local', { method: 'POST', body: JSON.stringify({ state: stateToImport, revision: stateRevision }) });
    const importedValue = payload?.migration?.imported;
    const imported = Number(importedValue);
    const returnedRevision = payload?.revision ?? payload?.state?._server?.revision;
    const revision = Number(returnedRevision);
    const conflictsValue = payload?.migration?.conflicts;
    const conflicts = Number(conflictsValue);
    if (!payload.state || importedValue === undefined || importedValue === null || !Number.isSafeInteger(imported) || imported < 0 || conflictsValue === undefined || conflictsValue === null || !Number.isSafeInteger(conflicts) || conflicts < 0 || !Number.isSafeInteger(revision) || revision < 0) {
      return { pending: true, message: 'O servidor não confirmou a importação, a contagem de conflitos e a revisão resultante. O snapshot local continua preservado.' };
    }
    applyServerState(payload.state);
    stateRevision = revision;
    if (conflicts > 0) {
      legacyMigrationConflicts = conflicts;
      const importedLabel = `${imported} ${imported === 1 ? 'registo importado' : 'registos importados'}`;
      const conflictLabel = `${conflicts} ${conflicts === 1 ? 'conflito' : 'conflitos'}`;
      legacyMigrationMessage = `Migração parcial: ${importedLabel}; ${conflictLabel} de ID foram preservados sem sobrescrever dados. O snapshot local continua guardado para revisão administrativa.`;
      renderAll();
      return { pending: true, imported, conflicts, message: legacyMigrationMessage };
    }
    clearLegacyStateSnapshot();
    renderAll();
    return { pending: false, imported };
  } catch (error) {
    const message = error.status === 410
      ? `${error.message} O snapshot local continua preservado neste navegador.`
      : error.status === 403
        ? 'O servidor recusou a migração para esta conta. O snapshot local continua preservado; entre com uma conta administradora.'
        : error.status === 409
          ? 'O estado mudou no servidor antes da migração. O snapshot local continua preservado; atualize a sessão e peça ao administrador para tentar novamente.'
          : 'O servidor não confirmou uma migração segura. O snapshot local continua preservado neste navegador.';
    return { pending: true, message };
  }
}
function renderLegacySnapshotNotice() {
  const shell = byId('appShell');
  const content = shell?.querySelector('.content-wrap');
  if (!legacySnapshotExists || !currentUser || !content?.parentElement) { byId('legacySnapshotNotice')?.remove(); return; }
  let notice = byId('legacySnapshotNotice');
  if (!notice) {
    notice = document.createElement('section');
    notice.id = 'legacySnapshotNotice';
    notice.className = 'panel';
    notice.setAttribute('role', 'status');
    notice.setAttribute('aria-live', 'polite');
    notice.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;margin:12px 0;background:#fff8e7;border:1px solid #e5bd6a;border-radius:12px;color:#49390f';
    content.parentElement.insertBefore(notice, content);
  }
  const administrator = canManageLegacyMigration();
  const stateToImport = administrator && legacyState ? legacyStateForMigration() : null;
  const counts = stateToImport ? legacyImportCounts(stateToImport) : null;
  let message = legacyMigrationMessage;
  if (!message && !administrator) message = 'Há um snapshot local antigo preservado neste navegador. Somente um administrador pode revisar e confirmar a migração.';
  if (!message && !legacyState) message = 'Há um snapshot local antigo que não pôde ser lido. Ele permanece preservado para revisão administrativa.';
  if (!message && administrator && !stateToImport) message = 'O snapshot local contém dados fora do escopo seguro ou parcelas de hotel; ele permanece preservado para revisão administrativa.';
  if (!message && counts && !counts.total) message = 'O snapshot local está preservado, mas não contém registros elegíveis para importar.';
  if (!message && counts) message = `Snapshot antigo preservado: ${legacyImportCountSummary(stateToImport, counts)}. Pode conter dados de demonstração; revise antes de autorizar a importação.`;
  const label = document.createElement('span');
  label.textContent = message || 'Snapshot local antigo preservado.';
  label.style.flex = '1 1 320px';
  notice.replaceChildren(label);
  if (administrator && counts?.total && !legacyMigrationConflicts) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button secondary';
    button.textContent = 'Revisar e importar';
    button.setAttribute('aria-label', `Revisar e confirmar importação de ${counts.total} itens do snapshot local`);
    button.addEventListener('click', async () => {
      button.disabled = true;
      const result = await importLegacyBrowserStateIfSafe();
      legacyMigrationMessage = result.message || '';
      renderLegacySnapshotNotice();
      if (result.pending) toast(result.message);
      else toast(`Migração confirmada pelo servidor: ${result.imported} registos importados.`);
    });
    notice.append(button);
  }
}
function costCenterForId(id) { return (state.costCenters || []).find(item => String(item.id) === String(id || '')) || null; }
function workExpenseCostCenter(expense, key) {
  const snapshot = expense?.costCenterSnapshot || {};
  const snapshotKeys = { costCenterRef: ['costCenterRef', 'reference', 'ref'], costCenterProject: ['project'], costCenterPhase: ['phase', 'costCenterPhase'], costCenterProvince: ['province', 'costCenterProvince'], costCenterDiscipline: ['discipline', 'costCenterDiscipline'] };
  const snapshotValue = (snapshotKeys[key] || []).map(name => snapshot?.[name]).find(value => value !== undefined && value !== null && String(value).trim() !== '');
  if (snapshotValue !== undefined) return String(snapshotValue);
  const center = costCenterForId(expense?.costCenterId);
  if (!center) return '';
  const centerKeys = { costCenterRef: 'costCenterRef', costCenterProject: 'project', costCenterPhase: 'phase', costCenterProvince: 'province', costCenterDiscipline: 'discipline' };
  return center[centerKeys[key]] || '';
}
function applyServerState(remoteState) { serverSupportsCostCenters = Boolean(remoteState && Object.hasOwn(remoteState, 'costCenters') && Array.isArray(remoteState.costCenters)); state = mergeState(remoteState || {}); if (currentUser && !canAccess('paymentRegister')) state.paymentRegister = []; }
function captureStateRevision(payload) { const value = payload?.revision ?? payload?.state?._server?.revision; if (value === undefined || value === null) return; const revision = Number(value); if (Number.isSafeInteger(revision) && revision >= 0) stateRevision = revision; }
async function ensureStateRevision() { if (Number.isSafeInteger(stateRevision) && stateRevision >= 0) return true; try { const payload = await remoteRequest('/api/state'); if (payload.user) currentUser = payload.user; if (payload.state) applyServerState(payload.state); return Number.isSafeInteger(stateRevision) && stateRevision >= 0; } catch { return false; } }
async function remoteRequest(path, options = {}) { const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }; const method = String(options.method || 'GET').toUpperCase(); if (!['GET', 'HEAD', 'OPTIONS'].includes(method) && csrfToken) headers['X-CSRF-Token'] = csrfToken; if (apiToken) headers.Authorization = `Bearer ${apiToken}`; const response = await fetch(`${apiBase}${path}`, { ...options, headers, credentials: 'include' }); const payload = await response.json().catch(() => ({})); if (!response.ok) { const error = new Error(payload.error || 'Serviço remoto indisponível.'); error.status = response.status; throw error; } captureStateRevision(payload); return payload; }
async function restoreRemoteSession() { try { const payload = await remoteRequest('/api/auth/me'); csrfToken = payload.csrfToken || ''; currentUser = payload.user; applyServerState(payload.state); remoteMode = true; clearLegacyAuthData(); const hasRevision = await ensureStateRevision(); stateRevisionMessage = hasRevision ? '' : 'O servidor não forneceu a revisão atual. As alterações locais serão mantidas até sincronizar com uma revisão válida.'; legacyMigrationMessage = ''; legacyMigrationConflicts = 0; return true; } catch (error) { if (error.status === 401) { apiToken = ''; localStorage.removeItem(apiTokenKey); } return false; } }
async function loginRemote(username, password) { try { const response = await fetch(`${apiBase}/api/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify({ username, password }) }); const payload = await response.json().catch(() => ({})); if (!response.ok) return { error: payload.error || (response.status === 503 ? 'Banco de dados indisponível. Os dados locais foram preservados.' : 'Usuário ou senha inválidos.') }; captureStateRevision(payload); apiToken = ''; csrfToken = payload.csrfToken || ''; remoteMode = true; currentUser = payload.user; applyServerState(payload.state); clearLegacyAuthData(); const hasRevision = await ensureStateRevision(); stateRevisionMessage = hasRevision ? '' : 'O servidor não forneceu a revisão atual. As alterações locais serão mantidas até sincronizar com uma revisão válida.'; legacyMigrationMessage = ''; legacyMigrationConflicts = 0; return { ok: true, migrationMessage: stateRevisionMessage }; } catch { return { error: 'Não foi possível conectar ao banco. Verifique a conexão e tente novamente; os dados locais foram preservados.' }; } }
async function syncServerState() { if (!remoteMode) return; try { if (!Number.isSafeInteger(stateRevision) || stateRevision < 0) { const error = new Error('O servidor não forneceu uma revisão válida; as alterações permanecem nesta sessão.'); error.status = 428; throw error; } const stateForSync = structuredClone(state); if (!serverSupportsCostCenters) { if ((stateForSync.costCenters || []).length) { const error = new Error('Centros de custo não foram enviados: o servidor ainda não suporta essa lista. Os registos permanecem apenas nesta sessão.'); error.status = 428; throw error; } delete stateForSync.costCenters; } if (currentUser?.profileId !== 'administrador') { delete stateForSync.users; delete stateForSync.profiles; } stateForSync.paymentRegister = (stateForSync.paymentRegister || []).filter(payment => !isHotelPayment(payment)); const payload = await remoteRequest('/api/state', { method: 'PUT', body: JSON.stringify({ state: stateForSync, revision: stateRevision }) }); if (payload.user) currentUser = payload.user; applyServerState(payload.state); remoteMode = true; stateRevisionMessage = ''; updateSync('Guardado no banco'); } catch (error) { if ([409, 428].includes(error.status)) throw error; remoteMode = false; if (error.status === 401) { apiToken = ''; localStorage.removeItem(apiTokenKey); stateRevision = null; } showLogin(error.status === 401 ? 'Sua sessão expirou. Entre novamente; as alterações não sincronizadas não foram guardadas.' : 'Falha ao guardar no banco. Verifique a conexão e entre novamente.'); throw error; } }
const syncServerStateBeforeWorkOrderRefresh = syncServerState;
syncServerState = async function() {
  const hasUnassignedWorkOrder = (state.maintenance || []).some(row => !row?.id);
  await syncServerStateBeforeWorkOrderRefresh();
  const activeModule = document.querySelector('.nav-item.active')?.dataset.moduleTarget;
  if (hasUnassignedWorkOrder && activeModule === 'maintenance') renderModule('maintenance');
};

function bindAuth() { byId('loginForm')?.addEventListener('submit', async event => { event.preventDefault(); const loginForm = event.currentTarget; const submit = loginForm.querySelector('button[type="submit"]'); if (submit) { submit.disabled = true; submit.textContent = 'A entrar…'; } const form = new FormData(loginForm); const username = String(form.get('username') || '').trim().toLowerCase(); const password = String(form.get('password') || ''); const remoteResult = await loginRemote(username, password); if (remoteResult?.ok) { loginForm.reset(); showApp(); if (remoteResult.migrationMessage) toast(remoteResult.migrationMessage); } else byId('loginError').textContent = remoteResult?.error || 'Não foi possível entrar no sistema.'; if (submit) { submit.disabled = false; submit.textContent = 'Entrar'; } }); byId('logoutButton')?.addEventListener('click', async () => { try { await remoteRequest('/api/auth/logout', { method: 'POST' }); } catch {} apiToken = ''; csrfToken = ''; stateRevision = null; stateRevisionMessage = ''; remoteMode = false; showLogin(); }); showLogin(); restoreRemoteSession().then(restored => { if (restored) { showApp(); const notices = [stateRevisionMessage, legacyMigrationMessage].filter(Boolean); if (notices.length) toast(notices.join(' ')); } else if (apiToken) showLogin('Sua sessão expirou. Entre novamente para consultar os dados do banco.'); }); }
function defFor(id) { return moduleDefs.find(item => item.id === id); }
function renderNav() { byId('moduleNav').innerHTML = `<ul class="nav-list">${accessibleModules().map(item => `<li><button class="nav-item ${item.id === 'summary' ? 'active' : ''}" data-module-target="${item.id}"><span class="nav-icon">${item.icon}</span><span>${item.label}</span>${item.id === 'accounting' ? `<span class="nav-badge" id="expenseBadge">${state.expenses.length}</span>` : ''}</button></li>`).join('')}</ul>`; document.querySelectorAll('[data-module-target]').forEach(btn => btn.addEventListener('click', () => switchModule(btn.dataset.moduleTarget))); updateCurrentUserUi(); }
function switchModule(id) { const item = defFor(id) || defFor('summary'); if (!canAccess(item.id)) { toast('Seu perfil não tem acesso a este módulo.'); return switchModule('summary'); } const isSummary = item.id === 'summary'; byId('view-dashboard').classList.toggle('active', isSummary); byId('view-module').classList.toggle('active', !isSummary); document.querySelectorAll('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.moduleTarget === item.id)); byId('pageTitle').textContent = item.label; if (!isSummary) renderModule(item.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function renderAll() { renderNav(); renderLegacySnapshotNotice(); renderSummary(); const active = document.querySelector('.nav-item.active')?.dataset.moduleTarget || 'summary'; if (active !== 'summary' && canAccess(active)) renderModule(active); }

function totals() { const expenses = state.expenses.reduce((sum, row) => sum + Number(row.amount || 0), 0); const hotelExpenses = (state.hotelDaily || []).filter(row => ['concluida', 'paga'].includes(String(row.status || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase())).reduce((sum, row) => sum + Number(row.total || 0), 0); const maintenance = state.maintenance.filter(row => ['Paga', 'Executada'].includes(row.status)).reduce((sum, row) => sum + Number(row.planned || 0), 0); const paid = (state.paymentRegister || []).reduce((sum, row) => sum + Number(row.amount || 0), 0); const budgetPaid = (state.paymentRegister || []).filter(row => !isHotelPaymentIncludedInCompletedTotal(row)).reduce((sum, row) => sum + Number(row.amount || 0), 0); const pendingChanges = state.changes.filter(row => row.status === 'Pendente').length; const pendingPurchases = state.purchases.filter(row => row.status !== 'Paga').length; return { expenses, maintenance, paid, budgetPaid, pendingChanges, pendingPurchases, hotelExpenses, realized: expenses + hotelExpenses + maintenance, balance: Math.max(0, state.budget.total - budgetPaid - expenses - hotelExpenses - maintenance) }; }
function renderSummary() { renderEnhancedSummary(); }
function renderBars() { const max = Math.max(...state.budget.categories.map(item => Number(item.expected)), 1); const realized = totals().realized; byId('budgetBars').innerHTML = state.budget.categories.map((item, index) => { const actual = index === 2 ? state.expenses.filter(x => x.type === 'Combustível').reduce((s, x) => s + Number(x.amount || 0), 0) : index === 3 ? totals().maintenance : 0; return `<div class="bar-row"><span class="bar-label">${esc(item.label)}</span><div class="bars"><span class="bar-track"><i class="bar expected" style="width:${Math.max(1, Number(item.expected) / max * 100)}%"></i></span><span class="bar-track"><i class="bar actual" style="width:${actual ? Math.min(100, actual / max * 100) : 0}%"></i></span></div><span class="bar-value">${money(item.expected)}</span></div>`; }).join(''); void realized; }
function renderTeams() { byId('teamList').innerHTML = state.teams.map(team => `<div class="team-item"><div class="team-avatar ${team.color === 'coral' ? 'coral' : ''}">${esc(team.id)}</div><div class="team-main"><strong>${esc(team.mission)}</strong><span>${team.people || '—'} titulares · ${Number(team.km || 0).toLocaleString('pt-AO')} km rodoviários</span></div><div class="team-side"><div class="team-status ${team.status === 'Aprovada' ? 'green' : 'gold'}">${esc(team.status)}</div><div class="team-dates">${team.vehicle || 'Sem viatura'} · ${money(team.total || 0)}</div></div></div>`).join(''); }
function renderLatestExpenses() { byId('latestExpenses').innerHTML = state.expenses.slice().reverse().map(item => `<tr><td><strong>${esc(item.team)}</strong></td><td>${esc(shortDate(item.date))}</td><td>${esc(item.type)}</td><td>${esc(item.supplier || '—')}</td><td class="align-right"><strong>${money(item.amount)}</strong></td></tr>`).join('') || '<tr><td colspan="5">Nenhuma despesa lançada.</td></tr>'; }
function renderAttention() { const rows = []; const pendingChange = state.changes.find(row => row.status === 'Pendente'); if (pendingChange) rows.push(['gold', 'Alteração pendente', `${pendingChange.id} · ${pendingChange.type} · ${pendingChange.team}`, 'changes']); const pendingPurchase = state.purchases.find(row => row.status === 'Aguardando aprovação'); if (pendingPurchase) rows.push(['coral', 'Compra extra aguardando aprovação', `${pendingPurchase.id} · ${pendingPurchase.item}`, 'purchases']); const overdue = state.fleet.find(row => row.status !== 'Em dia'); if (overdue) rows.push(['blue', 'Leitura de frota atrasada', `${overdue.vehicle} · atualize a quilometragem`, 'fleet']); const missing = state.bank.filter(row => row.status !== 'Validada').length; if (missing) rows.push(['blue', `${missing} beneficiário sem conta validada`, 'Complete Dados Bancários antes do pagamento.', 'bank']); byId('alertCount').textContent = rows.length; byId('attentionList').innerHTML = rows.map(row => `<button class="attention-item attention-link" data-module-target="${row[3]}"><span class="attention-icon ${row[0]}">!</span><div><strong>${esc(row[1])}</strong><span>${esc(row[2])}</span></div><span class="arrow">→</span></button>`).join('') || '<div class="empty-state">Nenhuma pendência crítica no momento.</div>'; byId('attentionList').querySelectorAll('[data-module-target]').forEach(btn => btn.addEventListener('click', () => switchModule(btn.dataset.moduleTarget))); }
function renderShortcuts() { byId('moduleShortcuts').innerHTML = accessibleModules().filter(item => item.id !== 'summary').map(item => `<button class="module-shortcut" data-module-target="${item.id}"><span class="shortcut-icon">${item.icon}</span><span><strong>${item.label}</strong><small>${item.kind === 'help' ? 'Fluxo e regras' : item.kind === 'reports' ? 'PDF e Excel' : item.kind === 'cashflow' ? 'Previsão financeira por etapas' : item.kind === 'access' ? 'Usuários e permissões' : 'Abrir módulo'}</small></span><span class="arrow">→</span></button>`).join(''); byId('moduleShortcuts').querySelectorAll('[data-module-target]').forEach(btn => btn.addEventListener('click', () => switchModule(btn.dataset.moduleTarget))); }

function renderModule(id) { if (id === 'instructions') return renderHelp(); if (id === 'cashflow') return renderCashFlow(); if (id === 'reports') return renderReports(); if (id === 'accounting') return renderAccounting(); if (id === 'access') return renderAccessControl(); if (id === 'costCenters' && !serverSupportsCostCenters) { byId('moduleHost').innerHTML = `${moduleHeader(defFor(id))}<article class="panel"><div class="panel-heading"><div><h2>Cadastro aguardando suporte do servidor</h2><p>O servidor atual ainda não devolve nem aceita a lista costCenters em /api/state. O cadastro fica indisponível até essa lista ser persistida no banco.</p></div></div></article>`; return; } if (id === 'workExpenses') { byId('moduleHost').innerHTML = `${moduleHeader(defFor(id), 'Adicionar gasto')}<div class="module-layout" id="workExpenseInsertPoint"></div>`; renderWorkExpensesCategory(); byId('workExpenseInsertPoint')?.remove(); byId('moduleExport')?.addEventListener('click', () => downloadWorkbook('PEMx-RNA_Gastos_de_Obra')); byId('moduleHost').querySelector('[data-scroll-form]')?.addEventListener('click', () => byId('workExpenseFormPanel')?.scrollIntoView({ behavior: 'smooth', block: 'center' })); return; } renderGeneric(id); }
function moduleHeader(def, actionText = 'Novo registo') { return `<div class="page-heading compact-heading"><div><div class="kicker">MÓDULO ADMINISTRATIVO</div><h1>${def.label}</h1><p>${specs[def.id]?.description || 'Área de trabalho do controlo financeiro PEMx-RNA.'}</p></div><div class="heading-actions"><button class="button secondary" id="moduleExport"><span>↓</span> Exportar módulo</button><button class="button primary" data-scroll-form="true"><span>＋</span> ${actionText}</button></div></div>`; }
const moduleHeaderBeforeCostCenterExport = moduleHeader;
moduleHeader = function(def, actionText = 'Novo registo') { const markup = moduleHeaderBeforeCostCenterExport(def, actionText); return def.id === 'costCenters' ? markup.replace('<div class="heading-actions">', '<div class="heading-actions"><button class="button secondary" id="costCentersExportCsv" type="button"><span>↓</span> Exportar CSV</button>') : markup; };
function renderHelp() { byId('moduleHost').innerHTML = `<div class="page-heading compact-heading"><div><div class="kicker">MÓDULO ADMINISTRATIVO</div><h1>Instruções / Ajuda</h1><p>O fluxo da planilha foi organizado em módulos para uso do administrador.</p></div><span class="admin-badge">Base PEMx-RNA</span></div><div class="help-grid"><article class="panel help-intro"><div class="panel-heading"><div><h2>Como usar o sistema</h2><p>Comece no Resumo e avance pelos módulos na ordem da operação.</p></div><span class="file-icon">?</span></div><div class="help-steps">${['Cadastre parâmetros, funcionários e equipes antes de montar as rotas.', 'Componha cada equipe e defina titulares, reservas e viatura.', 'Lance as rotas por etapas. Cabinda deve ser tratada como deslocamento aéreo.', 'Registe alterações. Apenas uma alteração aprovada atualiza o planeamento.', 'Lance compras extras e registe gastos de obra no menu próprio.', 'Valide dados bancários, registre pagamentos e acompanhe o a pagar.', 'Use Prestação de Contas para combustível e despesas pagas pelo adiantamento.', 'Exporte o relatório completo em PDF ou Excel para o administrador e para a direção.'].map((text, i) => `<div class="help-step"><span>${i + 1}</span><p>${text}</p></div>`).join('')}</div></article><article class="panel rules-panel"><div class="panel-heading"><div><h2>Regras principais</h2><p>Conforme a aba Instruções da planilha de referência.</p></div></div><div class="rule-list"><div><strong>Diárias</strong><span>América: 40 000 Kz/noite. África: 40 000 Kz/noite + 10 000 Kz/dia.</span></div><div><strong>Contingências</strong><span>Reservas só são pagas quando ativadas. Contingência financeira fica separada.</span></div><div><strong>Prestação</strong><span>Combustível e outras despesas entram no acerto. Passagens são pagas diretamente pela empresa.</span></div><div><strong>Segurança</strong><span>Dados bancários ficam restritos ao modo administrador e aparecem mascarados nas tabelas.</span></div></div></article></div>`; }

function renderAccessControlLegacy() { if (currentUser?.profileId !== 'administrador') { toast('Somente o administrador pode gerir perfis e acessos.'); return switchModule('summary'); } const managedModules = moduleDefs.filter(item => item.id !== 'summary'); const profileRows = state.profiles.map(profile => `<tr><th><strong>${esc(profile.name)}</strong><small>${esc(profile.description)}</small></th>${managedModules.map(item => `<td><label class="permission-toggle"><input type="checkbox" data-profile-id="${esc(profile.id)}" data-permission="${esc(item.id)}" ${profile.permissions.includes(item.id) ? 'checked' : ''} ${profile.id === 'administrador' && item.id === 'access' ? 'disabled' : ''} /><span>${profile.permissions.includes(item.id) ? '✓' : '—'}</span></label></td>`).join('')}</tr>`).join(''); const userRows = state.users.map(user => `<tr><td><strong>${esc(user.name)}</strong><small>${esc(user.username)} · ${user.active ? 'Ativo' : 'Inativo'}</small></td><td><select class="user-profile-select" data-user-id="${esc(user.id)}">${state.profiles.map(profile => `<option value="${esc(profile.id)}" ${profile.id === user.profileId ? 'selected' : ''}>${esc(profile.name)}</option>`).join('')}</select></td><td><span class="status-chip ${user.active ? '' : 'warning-chip'}">${user.active ? 'Ativo' : 'Inativo'}</span></td><td><button class="mini-action danger-action" data-user-action="delete" data-user-id="${esc(user.id)}" ${user.id === currentUser.id ? 'disabled' : ''}>Excluir</button></td></tr>`).join(''); byId('moduleHost').innerHTML = `<div class="page-heading compact-heading"><div><div class="kicker">ADMINISTRADOR</div><h1>Perfis e acessos</h1><p>Defina o que cada perfil pode abrir e associe cada usuário ao seu perfil.</p></div><span class="admin-badge">${state.users.length} usuários</span></div><div class="access-layout"><article class="panel access-panel"><div class="panel-heading"><div><h2>Matriz de permissões</h2><p>Marque os módulos permitidos para cada perfil.</p></div><span class="panel-tag">Editável</span></div><div class="access-matrix-scroll"><table class="access-matrix"><thead><tr><th>Perfil</th>${managedModules.map(item => `<th title="${esc(item.label)}">${item.icon}<span>${esc(item.label)}</span></th>`).join('')}</tr></thead><tbody>${profileRows}</tbody></table></div></article><article class="panel access-users-panel"><div class="panel-heading"><div><h2>Usuários e perfis</h2><p>Altere a função de acesso de cada usuário.</p></div></div><div class="table-scroll"><table class="data-table"><thead><tr><th>Usuário</th><th>Perfil</th><th>Estado</th><th>Ações</th></tr></thead><tbody>${userRows || '<tr><td colspan="4">Nenhum usuário cadastrado.</td></tr>'}</tbody></table></div><form class="access-user-form" id="accessUserForm"><h3>Adicionar usuário</h3><div class="form-row two"><label>Nome<input name="name" required placeholder="Nome completo" /></label><label>Login<input name="username" required placeholder="usuario" /></label></div><div class="form-row two"><label>Senha inicial<input name="password" required type="password" placeholder="Senha" /></label><label>Perfil<select name="profileId">${state.profiles.map(profile => `<option value="${esc(profile.id)}">${esc(profile.name)}</option>`).join('')}</select></label></div><button class="button primary" type="submit">＋ Criar usuário</button></form></article></div>`; bindAccessControl(); }
function bindAccessControlLegacy() { byId('moduleHost').querySelectorAll('[data-profile-id]').forEach(input => input.addEventListener('change', () => { const profile = state.profiles.find(item => item.id === input.dataset.profileId); if (!profile) return; if (input.dataset.permission === 'access' && profile.id === 'administrador') { input.checked = true; return; } profile.permissions = input.checked ? [...new Set([...profile.permissions, input.dataset.permission])] : profile.permissions.filter(permission => permission !== input.dataset.permission); persist(); input.nextElementSibling.textContent = input.checked ? '✓' : '—'; toast(`Permissão de ${profile.name} atualizada.`); })); byId('moduleHost').querySelectorAll('.user-profile-select').forEach(select => select.addEventListener('change', () => { const user = state.users.find(item => item.id === select.dataset.userId); if (!user) return; user.profileId = select.value; persist(); if (user.id === currentUser.id) updateCurrentUserUi(); toast(`Perfil de ${user.name} atualizado.`); })); byId('moduleHost').querySelectorAll('[data-user-action="delete"]').forEach(button => button.addEventListener('click', () => { const user = state.users.find(item => item.id === button.dataset.userId); if (!user || user.id === currentUser.id || !window.confirm(`Excluir o usuário ${user.name}?`)) return; state.users = state.users.filter(item => item.id !== user.id); persist(); renderAccessControl(); toast('Usuário excluído.'); })); byId('accessUserForm')?.addEventListener('submit', event => { event.preventDefault(); const data = Object.fromEntries(new FormData(event.currentTarget).entries()); if (state.users.some(user => user.username.toLowerCase() === String(data.username).trim().toLowerCase())) return toast('Este login já está cadastrado.'); state.users.push({ id: `USR-${String(Date.now()).slice(-5)}`, name: String(data.name).trim(), username: String(data.username).trim(), password: String(data.password), profileId: data.profileId, active: true }); persist(); renderAccessControl(); toast('Usuário criado.'); }); }
function rowsFor(id) { const spec = specs[id]; return state[defFor(id)?.stateKey || id] || []; }
function normalizedHotelNature(value) { return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase(); }
function hotelPaymentReference(payment) { return payment?.hotelDailyId ?? payment?.hotelStayId ?? payment?.stayId ?? payment?.reference; }
function isHotelPayment(payment) { const nature = normalizedHotelNature(payment?.nature); const reference = hotelPaymentReference(payment); const linkedStay = reference && (state.hotelDaily || []).some(stay => String(stay.id) === String(reference)); return Boolean(linkedStay || payment?.hotelDailyId || payment?.hotelStayId || payment?.stayId || /^hot[-_]/i.test(String(reference || '')) || /hotel|hosped/.test(nature)); }
function hotelPaymentRecords() { return (state.paymentRegister || []).filter(isHotelPayment); }
function isHotelPaymentIncludedInCompletedTotal(payment) { const reference = hotelPaymentReference(payment); const stay = (state.hotelDaily || []).find(item => String(item.id) === String(reference)); return Boolean(stay && ['concluida', 'paga'].includes(normalizedHotelNature(stay.status))); }
function hotelPaid(row) { return hotelPaymentRecords().filter(payment => String(hotelPaymentReference(payment)) === String(row.id)).reduce((sum, payment) => sum + Number(payment.amount || 0), 0); }
function hotelBalance(row) { return Math.max(0, Number(row.total || 0) - hotelPaid(row)); }
function hotelIsCancelled(row) { return normalizedHotelNature(row.status) === 'cancelada'; }
function formatWorkOrderIdForDisplay(value) { const id = String(value ?? ''); if (/^OS-\d{6}-\d{4}$/.test(id)) return id; const match = id.match(/^(\d{3})-(\d{2})-(\d{2})-(\d{4})$/); return match ? `OS-${match[1]}${match[2]}${match[3]}-${match[4]}` : id; }
function moduleCellValue(id, row, key) { if (id === 'hotelDaily' && key === 'hotelPaid') return hotelPaid(row); if (id === 'hotelDaily' && key === 'hotelBalance') return hotelBalance(row); if (id === 'maintenance' && key === 'id') return formatWorkOrderIdForDisplay(row.id); if (id === 'workExpenses' && key === 'project') return workExpenseCostCenter(row, 'costCenterProject') || row.project; if (id === 'workExpenses' && ['costCenterRef', 'costCenterPhase', 'costCenterProvince', 'costCenterDiscipline'].includes(key)) return workExpenseCostCenter(row, key); return row[key]; }
function localTodayISO() { const date = new Date(); return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
function hotelPaymentIdempotencyKey() { let key = localStorage.getItem(hotelPaymentIdempotencyStorageKey) || ''; if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(key)) { key = window.crypto.randomUUID(); localStorage.setItem(hotelPaymentIdempotencyStorageKey, key); } return key; }
function clearHotelPaymentIdempotencyKey(key) { if (localStorage.getItem(hotelPaymentIdempotencyStorageKey) === key) localStorage.removeItem(hotelPaymentIdempotencyStorageKey); }
function cellValue(value, key) { if (value === undefined || value === null || value === '') return '—'; if (['amount', 'due', 'paid', 'balance', 'hotelPaid', 'hotelBalance', 'planned', 'impact', 'estimated', 'total'].includes(key)) return money(value); if (['nightlyRate', 'total'].includes(key)) return money(value); if (['checkIn', 'checkOut'].includes(key)) return shortDate(value); if (['nightlyRate', 'total'].includes(key)) return money(value); if (['checkIn', 'checkOut'].includes(key)) return shortDate(value); if (key === 'valueUsd') return `${Number(value || 0).toLocaleString('pt-AO')} USD`; if (['date', 'departure', 'lastReading', 'nextService'].includes(key)) return shortDate(value); return String(value); }
function compositionPeoplePicker() {
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
  const people = new Map();
  (state.employees || []).forEach(person => {
    const name = String(person.name || '').trim();
    if (!name) return;
    const key = normalize(name);
    if (!people.has(key)) people.set(key, { name, role: person.role || '', company: person.company || '' });
  });
  (state.composition || []).forEach(member => {
    const name = String(member.employee || '').trim();
    if (!name) return;
    const key = normalize(name);
    if (!people.has(key)) people.set(key, { name, role: member.role || '', company: 'Já utilizado na composição' });
  });
  const entries = [...people.values()].sort((a, b) => a.name.localeCompare(b.name, 'pt-AO'));
  if (!entries.length) return '<div class="composition-empty-list"><p>Nenhum funcionário cadastrado ainda.</p><button class="button secondary" type="button" data-module-target="employees">Cadastrar funcionários</button></div>';
  const options = entries.map((person, index) => {
    const detail = [person.role, person.company].filter(Boolean).join(' · ') || 'Funcionário';
    const searchText = normalize(`${person.name} ${detail}`);
    return `<label class="composition-person-option" data-person-search="${esc(searchText)}"><input type="checkbox" name="employees" value="${esc(person.name)}" id="composition-person-${index}" /><span><strong>${esc(person.name)}</strong><small>${esc(detail)}</small></span></label>`;
  }).join('');
  return `<fieldset class="composition-people-picker"><legend>Selecione os funcionários</legend><label class="composition-people-search">Filtrar lista<input id="compositionPeopleSearch" type="search" placeholder="Digite para localizar uma pessoa" autocomplete="off" /></label><div class="composition-people-list">${options}</div><small class="composition-list-hint">Marque uma ou mais pessoas para adicioná-las à equipe selecionada.</small><button class="text-button composition-add-person" type="button" data-module-target="employees">＋ Cadastrar novo funcionário</button><strong class="composition-selection-count" id="compositionSelectionCount">0 selecionados</strong></fieldset>`;
}

function genericField(id, field) { if (id === 'hotelDaily' && field[0] === 'team') return `<label>${field[1]}<select name="team"><option value="">Sem equipe</option>${state.teams.map(team => `<option value="${esc(team.id)}">${esc(team.id)} · ${esc(team.mission)}</option>`).join('')}</select></label>`; if (id === 'hotelDaily' && field[0] === 'employee') return `<label>${field[1]}<select name="employee" required><option value="">Selecione uma pessoa</option>${state.employees.map(person => `<option value="${esc(person.name)}">${esc(person.name)}</option>`).join('')}</select></label>`; if (id === 'hotelDaily' && field[0] === 'region') return `<label>${field[1]}<select name="region"><option>África</option><option>América</option><option>Personalizada</option></select></label>`; if (id === 'hotelDaily' && field[0] === 'status') return `<label>${field[1]}<select name="status"><option>Planejada</option><option>Confirmada</option><option>Em hospedagem</option><option>Concluída</option><option>Paga</option><option>Cancelada</option></select></label>`; if (id === 'hotelDaily' && ['nights', 'total'].includes(field[0])) return `<label class="hotel-calculated-field">${field[1]}<input name="${field[0]}" type="number" readonly value="0" /><span class="field-hint">Calculado pelas datas e pelo valor por noite.</span></label>`; if (id === 'hotelDaily' && ['hotel', 'destination', 'checkIn', 'checkOut'].includes(field[0])) return `<label>${field[1]}<input name="${field[0]}" type="${field[2]}" required /></label>`; if (id === 'hotelDaily' && field[0] === 'nightlyRate') return `<label>${field[1]}<input name="nightlyRate" type="number" min="0" step="any" inputmode="decimal" required /></label>`; if (id === 'composition' && field[0] === 'team') return `<label>${field[1]}<select name="team">${state.teams.map(team => `<option value="${esc(team.id)}">${esc(team.id)} · ${esc(team.mission)}</option>`).join('')}</select></label>`; if (id === 'composition' && field[0] === 'employee') return compositionPeoplePicker(); if (id === 'composition' && field[0] === 'paper') return `<label>${field[1]}<select name="paper"><option>Titular</option><option>Reserva</option></select></label>`; return `<label>${field[1]}<input name="${field[0]}" type="${field[2]}" ${field[2] === 'number' ? 'inputmode="decimal"' : ''} /></label>`; }
const genericFieldBeforeCostCenters = genericField;
genericField = function(id, field) {
  if (id === 'maintenance' && field[0] === 'id') return `<label>${field[1]}<input name="idDisplay" type="text" readonly aria-describedby="maintenanceIdHint" placeholder="Ex.: OS-0011208-2026" /><input name="id" type="hidden" /><span class="field-hint" id="maintenanceIdHint">O servidor atribui OS-NNNMMDD-YYYY ao guardar. Registos históricos mantêm o número original.</span></label>`;
  if (id === 'maintenance' && field[0] === 'date') return `<label>${field[1]}<input name="date" type="date" required /></label>`;
  if (id !== 'costCenters') return genericFieldBeforeCostCenters(id, field);
  if (field[0] === 'id') return '<input name="id" type="hidden" />';
  if (field[0] === 'discipline') return `<label>${field[1]}<select name="discipline" required><option value="">Selecione a disciplina</option>${['Site FM', 'Estúdios', 'ATP', 'Redações'].map(value => `<option>${value}</option>`).join('')}</select></label>`;
  if (field[0] === 'responsible') {
    const people = new Map();
    (state.employees || []).forEach(person => { const name = String(person.name || '').trim(); if (name) people.set(name.toLocaleLowerCase('pt-AO'), name); });
    (state.costCenters || []).forEach(center => { const name = String(center.responsible || '').trim(); if (name) people.set(name.toLocaleLowerCase('pt-AO'), name); });
    if (!people.size) return `<label>${field[1]}<input name="responsible" type="text" autocomplete="name" required /></label>`;
    const options = [...people.values()].sort((a, b) => a.localeCompare(b, 'pt-AO'));
    return `<label>${field[1]}<select name="responsible" required><option value="">Selecione a pessoa responsável</option>${options.map(name => `<option value="${esc(name)}">${esc(name)}</option>`).join('')}</select></label>`;
  }
  if (field[0] === 'currency') return `<label>${field[1]}<select name="currency" required><option>AOA</option><option>USD</option><option>EUR</option><option>BRL</option></select></label>`;
  if (field[0] === 'status') return `<label>${field[1]}<select name="status" required><option>Ativo</option><option>Em planeamento</option><option>Suspenso</option><option>Concluído</option></select></label>`;
  if (field[0] === 'notes') return `<label>${field[1]}<textarea name="notes" rows="3"></textarea></label>`;
  if (field[0] === 'province') return `<label>${field[1]}<input name="province" type="text" list="angolaProvinces2024" autocomplete="address-level1" required /><datalist id="angolaProvinces2024">${angolaProvinces2024.map(province => `<option value="${esc(province)}"></option>`).join('')}</datalist></label>`;
  if (['costCenterRef', 'project', 'phase'].includes(field[0])) return `<label>${field[1]}<input name="${field[0]}" type="text" ${field[0] === 'phase' ? 'autocomplete="off"' : ''} required /></label>`;
  if (field[0] === 'budget') return `<label>${field[1]}<input name="budget" type="number" min="0" step="0.01" inputmode="decimal" /></label>`;
  return genericFieldBeforeCostCenters(id, field);
};
function renderGeneric(id) { const def = defFor(id); const spec = specs[id]; const rows = rowsFor(id); const isComposition = id === 'composition'; const isDistance = id === 'distances'; const isHotelDaily = id === 'hotelDaily'; const columns = isHotelDaily && !canAccess('paymentRegister') ? spec.columns.filter(col => !['hotelPaid', 'hotelBalance'].includes(col[0])) : spec.columns; const displayRows = rows.map((row, index) => ({ row, index })).filter(({ row }) => id !== 'paymentRegister' || !isHotelPayment(row)); byId('moduleHost').innerHTML = `${moduleHeader(def, isComposition ? 'Adicionar membros' : isDistance ? 'Calcular distância' : isHotelDaily ? 'Registrar hospedagem' : 'Novo registo')}<div class="module-layout"><article class="panel module-table"><div class="panel-heading"><div><h2>${isComposition ? 'Membros das equipes' : isDistance ? 'Percursos calculados' : isHotelDaily ? 'Hospedagens registadas' : 'Registos'}</h2><p>${displayRows.length} registos disponíveis neste ambiente.</p></div><span class="panel-tag">Interativo</span></div>${id === 'parameters' ? '<p class="inline-edit-hint">Os valores podem ser editados diretamente na tabela. Pressione Tab ou clique fora do campo para guardar.</p>' : ''}${isComposition ? '<p class="inline-edit-hint">Adicione titulares e reservas às equipes. Cada membro pode ser editado ou excluído depois.</p>' : ''}${isDistance ? '<p class="inline-edit-hint">Informe origem, destino e, se necessário, uma ou mais paradas separadas por ponto e vírgula. O mapa gratuito calcula os quilômetros e o tempo estimado.</p>' : ''}<div class="table-scroll"><table class="data-table module-data-table"><thead><tr>${columns.map(col => `<th>${col[1]}</th>`).join('')}<th>Ações</th></tr></thead><tbody>${displayRows.map(({ row, index }) => `<tr>${columns.map(col => `<td>${id === 'parameters' && col[0] === 'value' ? `<input class="inline-parameter-value" data-parameter-index="${index}" aria-label="Valor de ${esc(row.name)}" value="${esc(row.value)}" />` : col[0] === 'status' || col[0] === 'accountStatus' ? `<span class="status-chip ${String(row[col[0]]).toLowerCase().includes('pend') || String(row[col[0]]).toLowerCase().includes('atras') ? 'warning-chip' : ''}">${esc(cellValue(moduleCellValue(id, row, col[0]), col[0]))}</span>` : esc(cellValue(moduleCellValue(id, row, col[0]), col[0]))}</td>`).join('')}<td class="row-actions">${actionButtons(id, row, index)}</td></tr>`).join('') || `<tr><td colspan="${columns.length + 1}">Nenhum registo. Use o formulário para adicionar.</td></tr>`}</tbody></table></div></article><article class="panel module-form" id="moduleFormPanel"><div class="panel-heading"><div><h2>${isComposition ? 'Adicionar pessoas à equipe' : isDistance ? 'Calcular distância no mapa gratuito' : isHotelDaily ? 'Registrar diária de hotel' : 'Novo registo'}</h2><p>Os lançamentos ficam guardados no banco do sistema.</p></div><span class="file-icon">＋</span></div>${isHotelDaily ? '<p class="inline-edit-hint">Escolha uma pessoa e a região para preencher a diária de Parâmetros. A saída deve ser posterior à entrada; o sistema calcula as noites e o total.</p>' : ''}${isDistance ? '<div class="distance-map-shell"><div class="map-panel-heading"><strong>Mapa da rota</strong><span>OpenStreetMap · OSRM</span></div><div class="distance-map" id="distanceMap" role="img" aria-label="Mapa gratuito da rota"></div><p class="map-attribution">© OpenStreetMap contributors · rotas OSRM</p></div>' : ''}<form class="generic-form" id="genericForm" data-module="${id}">${spec.fields.map(field => genericField(id, field)).join('')}<div class="form-actions"><span class="review-note">${isComposition ? 'Titulares e reservas podem ser editados depois.' : isDistance ? 'Calcule, revise o resultado e depois guarde o percurso.' : isHotelDaily ? 'Noites e total são calculados automaticamente.' : 'Campos podem ser editados depois no fluxo.'}</span><div class="form-button-row"><button class="button secondary" id="cancelGenericEdit" type="button" hidden>Cancelar</button>${isDistance ? '<button class="button secondary" id="calculateDistance" type="button">Calcular no mapa gratuito</button>' : ''}<button class="button primary" type="submit">${isComposition ? 'Adicionar selecionados' : isDistance ? 'Guardar distância' : isHotelDaily ? 'Guardar hospedagem' : 'Adicionar registo'}</button></div></div></form></article></div>${isHotelDaily ? renderHotelPaymentPanel() : ''}`; bindGeneric(id); }
function actionButtons(id, row, index) { const edit = `<button class="mini-action" data-row-action="edit-row" data-index="${index}">Editar</button>`; const remove = `<button class="mini-action danger-action" data-row-action="delete-row" data-index="${index}">Excluir</button>`; const pay = id === 'hotelDaily' && canAccess('paymentRegister') && !hotelIsCancelled(row) && hotelBalance(row) > 0 ? `<button class="mini-action" data-row-action="pay-hotel-row" data-index="${index}">Registrar pagamento</button>` : ''; if (id === 'changes' && row.status === 'Pendente') return `<div class="row-action-stack"><button class="mini-action" data-row-action="approve-change" data-index="${index}">Aprovar</button>${edit}${remove}</div>`; if (id === 'purchases' && row.status === 'Aguardando aprovação') return `<div class="row-action-stack"><button class="mini-action" data-row-action="approve-purchase" data-index="${index}">Aprovar</button>${edit}${remove}</div>`; if (id === 'fleet' && row.status !== 'Em dia') return `<div class="row-action-stack"><button class="mini-action" data-row-action="mark-fleet" data-index="${index}">Marcar em dia</button>${edit}${remove}</div>`; return `<div class="row-action-stack">${pay}${edit}${remove}</div>`; }
function renderHotelPaymentPanel() { if (!canAccess('paymentRegister')) return ''; const stays = state.hotelDaily || []; const payable = stays.filter(row => hotelBalance(row) > 0 && !hotelIsCancelled(row)); const paymentRows = hotelPaymentRecords().map(payment => ({ payment, stay: stays.find(row => String(row.id) === String(hotelPaymentReference(payment))) })).filter(item => item.stay).sort((a, b) => String(b.payment.date || '').localeCompare(String(a.payment.date || ''))); const form = canAccess('paymentRegister') ? `<form class="hotel-payment-form" id="hotelPaymentForm"><label>Hospedagem e funcionário<select name="stayId" id="hotelPaymentStay" required>${payable.length ? '' : '<option value="">Nenhuma hospedagem com saldo</option>'}${payable.map(row => `<option value="${esc(row.id)}">${esc(row.employee)} · ${esc(row.hotel)} · ${esc(shortDate(row.checkIn))}–${esc(shortDate(row.checkOut))} · falta ${esc(money(hotelBalance(row)))}</option>`).join('')}</select></label><div class="form-row three"><label>Data do pagamento<input name="date" type="date" value="${localTodayISO()}" required /></label><label>Valor pago ao funcionário (AOA)<input name="amount" type="number" min="0.01" step="0.01" inputmode="decimal" required ${payable.length ? `max="${hotelBalance(payable[0])}"` : 'disabled'} /></label><label>Forma de pagamento<select name="method" required><option value="Transferência bancária">Transferência bancária</option><option value="Numerário">Numerário</option><option value="Outro">Outro</option></select></label></div><p class="hotel-payment-balance" id="hotelPaymentBalance">${payable.length ? `Saldo desta hospedagem: <strong>${money(hotelBalance(payable[0]))}</strong>` : 'Não há hospedagem com saldo em aberto para pagamento.'}</p><div class="form-actions"><span class="review-note">Registre cada repasse separadamente. Pode lançar várias parcelas até liquidar o saldo.</span><button class="button primary" type="submit" ${payable.length ? '' : 'disabled'}>Registrar pagamento</button></div></form>` : '<p class="inline-edit-hint">Seu perfil não tem permissão para registrar pagamentos. Solicite acesso ao administrador ou ao perfil Financeiro.</p>'; return `<section class="panel hotel-payment-panel" id="hotelPaymentPanel"><div class="panel-heading"><div><h2>Pagamentos ao funcionário</h2><p>Lance o valor realmente repassado. O total pago e o saldo são atualizados por hospedagem.</p></div><span class="panel-tag">Parcelas</span></div>${form}<div class="table-scroll"><table class="data-table hotel-payments-table"><thead><tr><th>Data</th><th>Funcionário</th><th>Hospedagem</th><th>Forma</th><th>Valor pago (AOA)</th></tr></thead><tbody>${paymentRows.map(({ payment, stay }) => `<tr><td>${esc(shortDate(payment.date))}</td><td>${esc(stay.employee)}</td><td>${esc(stay.hotel)} · ${esc(shortDate(stay.checkIn))}–${esc(shortDate(stay.checkOut))}</td><td>${esc(payment.method || '—')}</td><td><strong>${money(payment.amount)}</strong></td></tr>`).join('') || `<tr><td colspan="5">Nenhuma parcela registrada para as hospedagens.</td></tr>`}</tbody></table></div></section>`; }
function formatOriginalCurrency(value, currency) { return `${Number(value || 0).toLocaleString('pt-AO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${esc(currency || '')}`.trim(); }
function workExpenseCostCenterOptions() {
  const projects = [...new Set((state.costCenters || []).map(center => String(center.project || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-AO'));
  return `<datalist id="workExpenseProjectOptions">${projects.map(project => `<option value="${esc(project)}"></option>`).join('')}</datalist><div class="form-row two cost-center-cascade"><label>Fase do centro de custo<select id="workExpensePhase" disabled><option value="">Selecione o projeto primeiro</option></select></label><label>Província do centro de custo<select id="workExpenseProvince" disabled><option value="">Selecione a fase primeiro</option></select></label></div><label>Disciplina do centro de custo<select id="workExpenseDiscipline" disabled><option value="">Selecione a província primeiro</option></select></label><input type="hidden" name="costCenterId" /><div class="field-hint" id="workExpenseCostCenterHint" role="status" aria-live="polite">Escolha Projeto → Fase → Província → Disciplina para associar um centro. O projeto permanece editável enquanto não há vínculo.</div><button class="text-button" id="clearWorkExpenseCostCenter" type="button" hidden>Limpar vínculo do centro de custo</button>`;
}
function bindWorkExpenseCostCenterCascade(form) {
  if (!form) return;
  const project = form.elements.namedItem('project');
  const phase = form.querySelector('#workExpensePhase');
  const province = form.querySelector('#workExpenseProvince');
  const discipline = form.querySelector('#workExpenseDiscipline');
  const centerId = form.elements.namedItem('costCenterId');
  const hint = form.querySelector('#workExpenseCostCenterHint');
  const clearButton = form.querySelector('#clearWorkExpenseCostCenter');
  if (!project || !phase || !province || !discipline || !centerId) return;
  const centers = state.costCenters || [];
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('pt-AO');
  const dimension = value => value === '__NO_PHASE__' ? '' : value;
  const optionValue = value => String(value || '') || '__NO_PHASE__';
  const unique = values => [...new Map(values.map(value => [normalize(value), String(value || '')])).values()].sort((a, b) => a.localeCompare(b, 'pt-AO'));
  const fill = (select, values, placeholder, labelFor = value => value) => {
    select.innerHTML = `<option value="">${placeholder}</option>${values.map(value => `<option value="${esc(optionValue(value))}">${esc(labelFor(value))}</option>`).join('')}`;
    select.disabled = values.length === 0;
  };
  const matchingProject = () => centers.filter(center => normalize(center.project) === normalize(project.value));
  const releaseCostCenterLink = () => {
    centerId.value = '';
    project.readOnly = false;
    if (clearButton) clearButton.hidden = true;
  };
  const updateProvince = () => {
    releaseCostCenterLink();
    const matchingPhase = matchingProject().filter(center => normalize(center.phase) === normalize(dimension(phase.value)));
    fill(province, unique(matchingPhase.map(center => center.province)), matchingPhase.length ? 'Selecione uma província' : 'Nenhuma província disponível');
    fill(discipline, [], 'Selecione a província primeiro'); centerId.value = '';
    if (hint) hint.textContent = matchingPhase.length ? 'O projeto continua editável até a seleção completa do centro.' : 'Escolha Projeto → Fase → Província → Disciplina para associar um centro. O projeto permanece editável enquanto não há vínculo.';
  };
  const updateDiscipline = () => {
    releaseCostCenterLink();
    const matchingProvince = matchingProject().filter(center => normalize(center.phase) === normalize(dimension(phase.value)) && normalize(center.province) === normalize(dimension(province.value)));
    const disciplineCenters = matchingProvince.sort((a, b) => String(a.discipline || '').localeCompare(String(b.discipline || ''), 'pt-AO') || String(a.costCenterRef || '').localeCompare(String(b.costCenterRef || ''), 'pt-AO'));
    discipline.innerHTML = `<option value="">${disciplineCenters.length ? 'Selecione uma disciplina' : 'Nenhuma disciplina disponível'}</option>${disciplineCenters.map(center => `<option value="${esc(center.id)}">${esc(center.discipline)} · ${esc(center.costCenterRef)}</option>`).join('')}`;
    discipline.disabled = disciplineCenters.length === 0; centerId.value = '';
  };
  const setProjectOptions = () => {
    centerId.value = '';
    project.readOnly = false;
    if (clearButton) clearButton.hidden = true;
    fill(phase, unique(matchingProject().map(center => center.phase)), matchingProject().length ? 'Selecione uma fase' : 'Nenhuma fase disponível', value => value || 'Sem fase');
    fill(province, [], 'Selecione a fase primeiro');
    fill(discipline, [], 'Selecione a província primeiro');
    if (hint) hint.textContent = 'Escolha Projeto → Fase → Província → Disciplina para associar um centro. O projeto permanece editável enquanto não há vínculo.';
  };
  project.addEventListener('input', setProjectOptions);
  phase.addEventListener('change', updateProvince);
  province.addEventListener('change', updateDiscipline);
  discipline.addEventListener('change', () => {
    const center = costCenterForId(discipline.value);
    if (!center) return;
    centerId.value = String(center.id);
    project.value = String(center.project || '');
    project.readOnly = true;
    if (clearButton) clearButton.hidden = false;
    if (hint) hint.textContent = `Projeto definido pelo centro de custo ${center.costCenterRef}. Limpe o vínculo para editar o projeto.`;
  });
  clearButton?.addEventListener('click', () => {
    releaseCostCenterLink();
    phase.value = ''; province.value = ''; discipline.value = '';
    setProjectOptions(); project.focus();
  });
}
async function fileToBase64(file) { const bytes = new Uint8Array(await file.arrayBuffer()); let binary = ''; for (let offset = 0; offset < bytes.length; offset += 0x8000) binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000)); return btoa(binary); }
function renderWorkExpensesCategory() {
  const layout = byId('moduleHost').querySelector('.module-layout');
  if (!layout) return;
  const records = Array.isArray(state.workExpenses) ? state.workExpenses : [];
  const totalsByCurrency = Object.entries(records.reduce((totals, expense) => ({ ...totals, [expense.currency]: (totals[expense.currency] || 0) + Number(expense.total || 0) }), {})).map(([currency, total]) => formatOriginalCurrency(total, currency)).join(' · ') || 'Sem valores';
  const rows = records.map(expense => { const options = ['Cotação', 'Contrato'].includes(expense.documentType) ? ['Em análise', 'Adjudicada', 'Cancelada'] : ['Em análise', 'Faturada', 'Paga', 'Cancelada']; return `<tr><td><strong>${esc(expense.reference)}</strong><small>${esc(expense.documentType)}</small></td><td>${esc(shortDate(expense.date))}</td><td>${esc(expense.supplier)}</td><td>${esc(expense.project)}</td><td>${esc(workExpenseCostCenter(expense, 'costCenterRef') || '—')}</td><td>${esc(workExpenseCostCenter(expense, 'costCenterProvince') || '—')}</td><td>${esc(workExpenseCostCenter(expense, 'costCenterDiscipline') || '—')}</td><td>${esc(expense.scope)}</td><td class="align-right"><strong>${formatOriginalCurrency(expense.total, expense.currency)}</strong></td><td>${expense.documentType === 'Cotação' ? (Number(expense.validityDays) > 0 ? `${esc(expense.validityDays)} dias` : 'Não indicada') : '—'}</td><td><select class="work-expense-status" data-work-status="${esc(expense.id)}" aria-label="Estado de ${esc(expense.reference)}">${options.map(status => `<option ${status === expense.status ? 'selected' : ''}>${status}</option>`).join('')}</select></td><td><button class="mini-action" data-work-document="${esc(expense.id)}">Baixar PDF</button></td></tr>`; }).join('');
  layout.insertAdjacentHTML('beforebegin', `<section class="work-expenses-section"><article class="panel work-expenses-ledger"><div class="panel-heading"><div><h2>Gastos de Obra</h2><p>Cotações, faturas e comprovativos ligados às obras.</p></div><span class="panel-tag">${records.length} registos · ${totalsByCurrency}</span></div><p class="work-expenses-note">Os valores ficam na moeda do documento e separados do fluxo de caixa em kwanzas até validação e conversão.</p><div class="table-scroll"><table class="data-table work-expenses-table"><thead><tr><th>Documento</th><th>Data</th><th>Fornecedor</th><th>Obra / projeto</th><th>Centro de custo</th><th>Província</th><th>Disciplina</th><th>Objeto</th><th class="align-right">Total</th><th>Validade</th><th>Estado</th><th>Anexo</th></tr></thead><tbody>${rows || '<tr><td colspan="12">Nenhum gasto de obra cadastrado. Registre cotações e despesas no formulário ao lado.</td></tr>'}</tbody></table></div></article><article class="panel work-expenses-form-panel"><div class="panel-heading"><div><h2>Adicionar gasto de obra</h2><p>Inclua o documento e guarde o PDF no sistema.</p></div><span class="file-icon">＋</span></div><form class="generic-form work-expenses-form" id="workExpenseForm"><div class="form-row two"><label>Referência do documento<input name="reference" required placeholder="Ex.: OR 3489.10.GN.R1" /></label><label>Tipo de documento<select name="documentType"><option>Cotação</option><option>Fatura</option><option>Recibo / comprovativo</option><option>Contrato</option></select></label></div><div class="form-row two"><label>Fornecedor<input name="supplier" required placeholder="Nome do fornecedor" /></label><label>Data do documento<input name="date" type="date" required /></label></div><label>Obra / projeto<input name="project" required placeholder="Ex.: Sala Nacional Lunda Sul" /></label>${workExpenseCostCenterOptions()}<label>Objeto / descrição<textarea name="scope" required placeholder="Materiais, serviços e quantidades incluídos"></textarea></label><div class="form-row two"><label>Moeda<select name="currency"><option>USD</option><option>AOA</option><option>EUR</option><option>BRL</option></select></label><label>Validade da cotação (dias; 0 se não indicada)<input name="validityDays" type="number" min="0" step="1" value="0" /></label></div><div class="form-row three"><label>Subtotal<input name="subtotal" type="number" min="0.01" step="0.01" required /></label><label>IVA / imposto<input name="vat" type="number" min="0" step="0.01" value="0" required /></label><label>Total<input name="total" type="number" min="0.01" step="0.01" required /></label></div><label>Condições de pagamento<input name="paymentTerms" placeholder="Condições indicadas no documento" /></label><div class="form-row two"><label>Estado<select name="status"><option>Em análise</option><option>Adjudicada</option><option>Faturada</option><option>Paga</option><option>Cancelada</option></select></label><label>PDF do documento<input name="document" type="file" accept="application/pdf,.pdf" required /></label></div><div class="form-actions"><span class="review-note">Cotações em USD não alteram saldos em Kz.</span><button class="button primary" id="workExpenseSubmit" type="submit">＋ Guardar gasto e PDF</button></div></form></article></section>`);
  const workExpenseForm = byId('workExpenseForm');
  const documentTypeSelect = workExpenseForm?.elements.namedItem('documentType');
  const statusSelect = workExpenseForm?.elements.namedItem('status');
  const validityInput = workExpenseForm?.elements.namedItem('validityDays');
  const updateWorkExpenseFields = () => { const type = documentTypeSelect?.value; const statuses = ['Cotação', 'Contrato'].includes(type) ? ['Em análise', 'Adjudicada', 'Cancelada'] : ['Em análise', 'Faturada', 'Paga', 'Cancelada']; const current = statusSelect?.value; if (statusSelect) { statusSelect.innerHTML = statuses.map(status => `<option>${status}</option>`).join(''); statusSelect.value = statuses.includes(current) ? current : 'Em análise'; } if (validityInput) { validityInput.required = type === 'Cotação'; validityInput.disabled = type !== 'Cotação'; if (type !== 'Cotação') validityInput.value = '0'; } };
  documentTypeSelect?.addEventListener('change', updateWorkExpenseFields);
  updateWorkExpenseFields();
  byId('moduleHost').querySelectorAll('[data-work-status]').forEach(select => select.addEventListener('change', () => { const record = records.find(item => item.id === select.dataset.workStatus); if (!record) return; record.status = select.value; persist(); renderAll(); switchModule('workExpenses'); toast('Estado do gasto de obra atualizado.'); }));
  byId('workExpenseForm')?.addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form).entries());
    const file = form.elements.namedItem('document')?.files?.[0];
    const button = byId('workExpenseSubmit');
    if (!isSupportedBudgetFile(file)) return toast('Anexe PDF, imagem ou planilha de até 15 MB.');
    if (!remoteMode) return toast('Entre no sistema conectado ao banco para guardar o PDF da obra.');
    const subtotal = Number(fields.subtotal); const vat = Number(fields.vat); const total = Number(fields.total);
    if (Math.abs(subtotal + vat - total) > 0.02) return toast('O subtotal mais o IVA deve ser igual ao total.');

    const referenceSlug = String(fields.reference).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-|-$/g, '');
    const selectedCostCenter = costCenterForId(fields.costCenterId);
    const costCenterSnapshot = selectedCostCenter ? { costCenterRef: String(selectedCostCenter.costCenterRef || ''), project: String(selectedCostCenter.project || ''), phase: String(selectedCostCenter.phase || ''), province: String(selectedCostCenter.province || ''), discipline: String(selectedCostCenter.discipline || '') } : null;
    const expense = { id: `OBR-${referenceSlug}`, reference: String(fields.reference).trim(), documentType: fields.documentType, supplier: String(fields.supplier).trim(), date: fields.date, project: String(fields.project).trim(), costCenterId: String(fields.costCenterId || ''), ...(costCenterSnapshot ? { costCenterSnapshot } : {}), scope: String(fields.scope).trim(), currency: fields.currency, validityDays: Number(fields.validityDays || 0), subtotal, vat, total, paymentTerms: String(fields.paymentTerms || '').trim(), status: fields.status };
    if (button) { button.disabled = true; button.textContent = 'A guardar…'; }
    try {
      await syncQueue;
      if (!Number.isSafeInteger(stateRevision) || stateRevision < 0) throw new Error('O servidor não forneceu uma revisão válida. Atualize os dados antes de gravar.');
      const payload = await remoteRequest('/api/work-expenses', { method: 'POST', body: JSON.stringify({ expense, revision: stateRevision, fileName: file.name, fileBase64: await fileToBase64(file) }) });
      state.workExpenses = [...(state.workExpenses || []), { ...payload.expense, costCenterId: expense.costCenterId, ...(costCenterSnapshot ? { costCenterSnapshot } : {}) }];
      if (expense.costCenterId) persist();
      renderAll(); switchModule('workExpenses'); toast('Gasto de obra e PDF guardados no sistema.');
    } catch (error) { toast(error.message || 'Não foi possível guardar o gasto da obra e o PDF.'); }
    finally { if (button) { button.disabled = false; button.textContent = '＋ Guardar gasto e PDF'; } }
  });
  byId('moduleHost').querySelectorAll('[data-work-document]').forEach(button => button.addEventListener('click', async () => {
    if (!remoteMode) return toast('Sua sessão expirou. Entre novamente para baixar o PDF.');
    try {
      const response = await fetch(`${apiBase}/api/work-expenses/${encodeURIComponent(button.dataset.workDocument)}/document`, { credentials: 'include' });
      if (!response.ok) { const payload = await response.json().catch(() => ({})); throw new Error(payload.error || 'PDF não encontrado.'); }
      const blob = await response.blob(); const url = URL.createObjectURL(blob); const record = records.find(item => item.id === button.dataset.workDocument); const anchor = document.createElement('a'); anchor.href = url; anchor.download = record?.documentName || 'documento-obra.pdf'; anchor.click(); window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (error) { toast(error.message || 'Não foi possível baixar o PDF.'); }
  }));
}
function bindGeneric(id) {
  const form = byId('genericForm');
  const cancel = byId('cancelGenericEdit');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    if (id === 'maintenance') delete data.idDisplay;
    if (id === 'paymentRegister' && (isHotelPayment(data) || (data.reference && (state.hotelDaily || []).some(stay => String(stay.id) === String(data.reference))))) { toast('Registre parcelas de hotel no painel da hospedagem.'); return; }
    if (id === 'hotelDaily') { const start = data.checkIn ? new Date(`${data.checkIn}T00:00:00`) : null; const end = data.checkOut ? new Date(`${data.checkOut}T00:00:00`) : null; const nights = start && end ? Math.round((end - start) / 86400000) : 0; const nightlyRate = Number(String(data.nightlyRate || '').replace(',', '.')); if (!data.employee || !data.hotel?.trim() || !data.destination?.trim()) { toast('Informe funcionário, hotel e localidade.'); return; } if (!Number.isFinite(nights) || nights < 1) { toast('A data de saída deve ser posterior à entrada.'); return; } if (!Number.isFinite(nightlyRate) || nightlyRate <= 0) { toast('Informe um valor por noite maior que zero.'); return; } data.hotel = data.hotel.trim(); data.destination = data.destination.trim(); data.nights = nights; data.nightlyRate = nightlyRate; data.total = Math.round(nights * nightlyRate); data.id = state.hotelDaily[Number(form.dataset.editIndex)]?.id || `HOT-${Date.now()}`; const previousHotel = state.hotelDaily[Number(form.dataset.editIndex)]; if (previousHotel && data.total < hotelPaid(previousHotel)) { toast(`O total da hospedagem não pode ficar abaixo dos pagamentos já feitos (${money(hotelPaid(previousHotel))}).`); return; } data.status = data.status || 'Planejada'; }
    const selectedEmployees = id === 'composition' ? formData.getAll('employees').map(value => String(value || '').trim()).filter(Boolean) : [];
    delete data.employees;
    const spec = specs[id];
    spec.fields.forEach(field => { if (field[2] === 'number' && data[field[0]] !== '') data[field[0]] = Number(String(data[field[0]]).replace(',', '.')); });
    const key = defFor(id).stateKey;
    const editIndex = form.dataset.editIndex;
    let resultMessage = id === 'hotelDaily' ? 'Hospedagem adicionada ao banco.' : 'Registo adicionado ao módulo.';
    if (editIndex !== undefined && editIndex !== '') {
      if (id === 'composition') {
        if (selectedEmployees.length !== 1) { toast('Selecione uma pessoa para guardar a edição.'); return; }
        state[key][Number(editIndex)] = { ...state[key][Number(editIndex)], ...data, employee: selectedEmployees[0] };
      } else state[key][Number(editIndex)] = { ...state[key][Number(editIndex)], ...data };
      resultMessage = id === 'hotelDaily' ? 'Hospedagem atualizada.' : 'Registo atualizado.';
    } else if (id === 'composition') {
      if (!selectedEmployees.length) { toast('Marque pelo menos uma pessoa na lista.'); return; }
      const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
      let added = 0;
      let duplicates = 0;
      selectedEmployees.forEach(name => {
        const exists = state[key].some(row => normalize(row.team) === normalize(data.team) && normalize(row.employee) === normalize(name));
        if (exists) { duplicates += 1; return; }
        const employee = (state.employees || []).find(person => normalize(person.name) === normalize(name));
        const previousMember = (state.composition || []).find(person => normalize(person.employee) === normalize(name));
        state[key].push({ ...data, employee: name, role: String(data.role || '').trim() || employee?.role || previousMember?.role || '' });
        added += 1;
      });
      if (!added) { toast('As pessoas selecionadas já estão nesta equipe.'); return; }
      resultMessage = String(added) + ' membro(s) adicionado(s)' + (duplicates ? '; ' + String(duplicates) + ' repetido(s) ignorado(s).' : ' à equipe.');
    } else state[key].push(data);
    persist();
    renderAll();
    switchModule(id);
    toast(resultMessage);
  });
  cancel?.addEventListener('click', () => resetGenericForm());
  if (id === 'composition') {
    const search = byId('compositionPeopleSearch');
    const options = [...byId('moduleHost').querySelectorAll('.composition-person-option')];
    search?.addEventListener('input', () => {
      const query = search.value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
      options.forEach(option => { option.hidden = !option.dataset.personSearch.includes(query); });
    });
    const updateSelectionCount = () => {
      const count = byId('compositionSelectionCount');
      if (count) count.textContent = `${byId('moduleHost').querySelectorAll('[name="employees"]:checked').length} selecionado(s)`;
    };
    byId('moduleHost').querySelectorAll('[name="employees"]').forEach(input => input.addEventListener('change', updateSelectionCount));
  }
  if (id === 'hotelDaily') { const hotelForm = byId('genericForm'); const nightsField = hotelForm?.elements.namedItem('nights'); const totalField = hotelForm?.elements.namedItem('total'); const rateField = hotelForm?.elements.namedItem('nightlyRate'); const regionField = hotelForm?.elements.namedItem('region'); const updateTotals = () => { const startValue = hotelForm?.elements.namedItem('checkIn')?.value; const endValue = hotelForm?.elements.namedItem('checkOut')?.value; const start = startValue ? new Date(`${startValue}T00:00:00`) : null; const end = endValue ? new Date(`${endValue}T00:00:00`) : null; const nights = start && end && end > start ? Math.round((end - start) / 86400000) : 0; const rate = Number(String(rateField?.value || '').replace(',', '.')) || 0; if (nightsField) nightsField.value = String(nights); if (totalField) totalField.value = String(Math.round(nights * rate)); }; const updateRate = () => { const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); const target = normalize(regionField?.value); const parameter = (state.parameters || []).find(item => normalize(item.name).includes('hospedagem') && normalize(item.name).includes(target)); const raw = String(parameter?.value || '').replace(/[^\d,.-]/g, ''); const parsed = Number(raw.replace(/\.(?=\d{3}(?:\D|$))/g, '').replace(',', '.')); if (rateField) rateField.value = Number.isFinite(parsed) && parsed > 0 ? String(parsed) : ''; updateTotals(); }; ['checkIn', 'checkOut', 'nightlyRate'].forEach(name => hotelForm?.elements.namedItem(name)?.addEventListener('input', updateTotals)); regionField?.addEventListener('change', updateRate); hotelForm?.addEventListener('reset', () => window.setTimeout(updateRate, 0)); updateRate(); bindHotelPaymentForm(); }
  if (id === 'distances') { setupDistanceMap(); byId('calculateDistance')?.addEventListener('click', calculateDistanceWithOpenStreetMap); }
  byId('moduleHost').querySelectorAll('[data-parameter-index]').forEach(input => input.addEventListener('change', () => { const index = Number(input.dataset.parameterIndex); const value = input.value.trim(); if (!Number.isInteger(index) || !state.parameters[index] || !value) return; state.parameters[index].value = value; persist(); toast('Valor do parâmetro atualizado.'); }));
  byId('moduleExport')?.addEventListener('click', () => downloadWorkbook(`PEMx-RNA_${id}`));
  document.querySelector('[data-scroll-form]')?.addEventListener('click', () => byId('moduleFormPanel')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  byId('moduleHost').querySelectorAll('[data-row-action]').forEach(button => button.addEventListener('click', () => handleRowAction(id, Number(button.dataset.index), button.dataset.rowAction)));
}
function setupDistanceMap() { const element = byId('distanceMap'); if (!element || !window.L) return; if (distanceMap && distanceMapElement === element) { window.setTimeout(() => distanceMap.invalidateSize(), 0); return; } if (distanceMap) distanceMap.remove(); distanceMapElement = element; distanceMap = window.L.map(element, { zoomControl: true, scrollWheelZoom: false }).setView([-12.5, 17.5], 5); window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap contributors' }).addTo(distanceMap); distanceMarkersLayer = window.L.layerGroup().addTo(distanceMap); window.setTimeout(() => distanceMap.invalidateSize(), 0); }
function distanceRouteKey(route) { const mode = String(route.mode || '').toLowerCase(); return JSON.stringify([String(route.origin || '').trim().toLowerCase(), String(route.stop || '').trim().toLowerCase(), String(route.destination || '').trim().toLowerCase(), /a[eé]reo/.test(mode) ? 'air' : 'road']); }
function renderDistanceMap(result, mode = '') { setupDistanceMap(); if (!distanceMap || !result?.geometry?.coordinates?.length) return; distanceRouteLayer?.remove(); distanceMarkersLayer?.clearLayers(); const isAir = /a[eé]reo/i.test(String(mode)); const path = result.geometry.coordinates.map(([lon, lat]) => [lat, lon]); distanceRouteLayer = window.L.polyline(path, { color: isAir ? '#d58a22' : '#1d76d2', weight: 5, opacity: 0.9, dashArray: isAir ? '8 8' : null }).addTo(distanceMap); (result.points || []).forEach((point, index) => window.L.marker([point.lat, point.lon]).bindPopup(`${index === 0 ? 'Origem' : index === result.points.length - 1 ? 'Destino' : `Parada ${index}`}<br>${esc(point.query || point.name)}`).addTo(distanceMarkersLayer)); distanceMap.fitBounds(distanceRouteLayer.getBounds(), { padding: [24, 24] }); }
async function selectDistanceRoute(index) { const route = state.distances[index]; if (!route?.origin || !route?.destination) return; selectedDistanceKey = distanceRouteKey(route); const requestId = ++distanceSelectionRequest; byId('moduleHost').querySelectorAll('.distance-select-row').forEach(row => { const selected = Number(row.dataset.distanceIndex) === index; row.classList.toggle('selected-distance-row', selected); row.setAttribute('aria-selected', String(selected)); }); setupDistanceMap(); if (!distanceMap) return; const mapStatus = byId('moduleHost').querySelector('.map-panel-heading span'); const isAir = /a[eé]reo/i.test(String(route.mode || '')); if (mapStatus) mapStatus.textContent = 'A carregar percurso…'; distanceRouteLayer?.remove(); distanceRouteLayer = null; distanceMarkersLayer?.clearLayers(); try { let result = distanceRouteCache.get(selectedDistanceKey); if (!result) { const params = new URLSearchParams({ origin: route.origin, destination: route.destination }); String(route.stop || '').split(/[;\n]/).map(value => value.trim()).filter(Boolean).forEach(stop => params.append('stop', stop)); if (isAir) params.set('mode', 'air'); const response = await fetch(`${distanceApiBase}/api/distance?${params.toString()}`, { credentials: 'include' }); result = await response.json().catch(() => ({})); if (!response.ok) throw new Error(result.error || 'Não foi possível localizar este percurso no mapa.'); distanceRouteCache.set(selectedDistanceKey, result); } if (requestId !== distanceSelectionRequest || byId('genericForm')?.dataset.module !== 'distances') return; renderDistanceMap(result, route.mode); if (mapStatus) mapStatus.textContent = isAir ? 'Aéreo · linha direta aproximada' : 'OpenStreetMap · OSRM'; if (window.matchMedia('(max-width: 900px)').matches) distanceMapElement?.scrollIntoView({ behavior: 'smooth', block: 'center' }); toast(`Percurso ${route.origin} → ${route.destination} selecionado no mapa.`); } catch (error) { if (requestId !== distanceSelectionRequest) return; if (mapStatus) mapStatus.textContent = 'Percurso indisponível'; toast(error.message || 'Não foi possível mostrar este percurso.'); } }
async function calculateDistanceWithOpenStreetMap() { const form = byId('genericForm'); const origin = String(form?.elements.namedItem('origin')?.value || '').trim(); const destination = String(form?.elements.namedItem('destination')?.value || '').trim(); const stopText = String(form?.elements.namedItem('stop')?.value || '').trim(); const button = byId('calculateDistance'); if (!origin || !destination) { toast('Informe a origem e o destino antes de calcular.'); return; } const params = new URLSearchParams({ origin, destination }); stopText.split(/[;\n]/).map(value => value.trim()).filter(Boolean).forEach(stop => params.append('stop', stop)); if (button) { button.disabled = true; button.textContent = 'A calcular…'; } try { const response = await fetch(`${distanceApiBase}/api/distance?${params.toString()}`, { credentials: 'include' }); const result = await response.json().catch(() => ({})); if (!response.ok) throw new Error(result.error || 'Não foi possível calcular a distância.'); const km = form.elements.namedItem('km'); const mode = form.elements.namedItem('mode'); if (km) km.value = result.distanceKm; if (mode) mode.value = `OpenStreetMap · ${result.durationText}`; renderDistanceMap(result); toast(`Distância calculada: ${result.distanceKm} km. Revise e guarde o percurso.`); } catch (error) { toast(error.message || 'Não foi possível calcular a rota gratuita.'); } finally { if (button) { button.disabled = false; button.textContent = 'Calcular no mapa gratuito'; } } }
function nextCostCenterId() { const random = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`; return `CC-${random}`; }
const bindGenericBeforeCostCenterAndMaintenance = bindGeneric;
bindGeneric = function(id) {
  bindGenericBeforeCostCenterAndMaintenance(id);
  if (id !== 'costCenters') return;
  const form = byId('genericForm');
  form?.addEventListener('submit', event => {
    const idField = form.elements.namedItem('id');
    const editIndex = form.dataset.editIndex;
    const values = Object.fromEntries(new FormData(form).entries());
    const normalizeKey = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLocaleLowerCase('pt-AO');
    const duplicate = (state.costCenters || []).some((center, index) => index !== Number(editIndex) && (
      normalizeKey(center.costCenterRef) === normalizeKey(values.costCenterRef) ||
      (normalizeKey(center.project) === normalizeKey(values.project) && normalizeKey(center.phase) === normalizeKey(values.phase) && normalizeKey(center.province) === normalizeKey(values.province) && normalizeKey(center.discipline) === normalizeKey(values.discipline))
    ));
    if (duplicate) { event.preventDefault(); event.stopImmediatePropagation(); toast('Já existe uma referência ou um centro para este projeto, fase, província e disciplina.'); return; }
    if (idField && !idField.value) idField.value = nextCostCenterId();
  }, true);
};

function bindHotelPaymentForm() {
  const form = byId('hotelPaymentForm');
  if (!form) return;
  const staySelect = byId('hotelPaymentStay');
  const amountInput = form.elements.namedItem('amount');
  const balanceNote = byId('hotelPaymentBalance');
  const submit = form.querySelector('button[type="submit"]');
  const selectedStay = () => (state.hotelDaily || []).find(row => String(row.id) === String(staySelect?.value));
  const updateBalance = () => {
    const stay = selectedStay();
    const balance = stay ? hotelBalance(stay) : 0;
    if (amountInput) {
      amountInput.max = String(balance);
      amountInput.disabled = !stay || balance <= 0;
      if (Number(amountInput.value) > balance) amountInput.value = String(balance);
    }
    if (balanceNote) balanceNote.innerHTML = stay ? `Saldo desta hospedagem: <strong>${money(balance)}</strong>` : 'Não há hospedagem com saldo em aberto para pagamento.';
    if (submit) submit.disabled = !stay || balance <= 0;
  };
  staySelect?.addEventListener('change', updateBalance);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    const date = String(data.get('date') || '');
    const method = String(data.get('method') || '');
    if (!date) return toast('Informe a data do pagamento.');
    if (!method) return toast('Selecione a forma de pagamento.');
    if (!remoteMode) return toast('Entre no sistema conectado ao banco para registrar o pagamento.');
    if (submit) { submit.disabled = true; submit.textContent = 'A registar…'; }
    try {
      await syncQueue;
      const stay = selectedStay();
      const balance = stay ? hotelBalance(stay) : 0;
      if (!stay || hotelIsCancelled(stay)) throw new Error('Selecione uma hospedagem válida para pagamento.');
      if (!Number.isFinite(amount) || amount <= 0) throw new Error('Informe um valor de pagamento maior que zero.');
      if (amount > balance) throw new Error(`O valor excede o saldo em aberto de ${money(balance)}.`);
      if (!Number.isSafeInteger(stateRevision) || stateRevision < 0) throw new Error('O servidor não forneceu uma revisão válida. Atualize os dados antes de pagar.');
      const idempotencyKey = hotelPaymentIdempotencyKey();
      const payload = await remoteRequest('/api/hotel-payments', { method: 'POST', body: JSON.stringify({ stayId: String(stay.id), date, amount, method, idempotencyKey, revision: stateRevision }) });
      if (!payload.payment || typeof payload.payment !== 'object') throw new Error('O servidor não devolveu o registo do pagamento.');
      state.paymentRegister = Array.isArray(state.paymentRegister) ? state.paymentRegister : [];
      const payment = { ...payload.payment, reference: String(hotelPaymentReference(payload.payment) || stay.id) };
      const paymentId = payment.id;
      if (paymentId && state.paymentRegister.some(item => String(item.id) === String(paymentId))) state.paymentRegister = state.paymentRegister.map(item => String(item.id) === String(paymentId) ? payment : item);
      else state.paymentRegister.push(payment);
      clearHotelPaymentIdempotencyKey(idempotencyKey);
      renderAll();
      switchModule('hotelDaily');
      toast(`Pagamento de ${money(amount)} registrado para ${stay.employee}.`);
    } catch (error) {
      toast(error.message || 'Não foi possível registrar a parcela do hotel.');
    } finally {
      if (submit?.isConnected) { submit.disabled = false; submit.textContent = 'Registrar pagamento'; updateBalance(); }
    }
  });
  updateBalance();
}
function populateGenericForm(id, index) { const form = byId('genericForm'); const row = rowsFor(id)[index]; if (!form || !row) return; form.dataset.editIndex = String(index); const search = byId('compositionPeopleSearch'); if (search) { search.value = ''; byId('moduleHost').querySelectorAll('.composition-person-option').forEach(option => { option.hidden = false; }); } specs[id].fields.forEach(field => { if (id === 'composition' && field[0] === 'employee') { form.querySelectorAll('[name="employees"]').forEach(input => { input.checked = input.value === String(row.employee || ''); }); return; } const input = form.elements.namedItem(field[0]); if (input) input.value = row[field[0]] ?? ''; }); if (id === 'hotelDaily') { const start = new Date(`${row.checkIn}T00:00:00`); const end = new Date(`${row.checkOut}T00:00:00`); const nights = Number.isFinite(start.getTime()) && Number.isFinite(end.getTime()) && end > start ? Math.round((end - start) / 86400000) : 0; form.elements.namedItem('nights').value = String(nights); form.elements.namedItem('total').value = String(Math.round(nights * Number(row.nightlyRate || 0))); } const count = byId('compositionSelectionCount'); if (count) count.textContent = '1 selecionado'; const title = byId('moduleFormPanel')?.querySelector('h2'); const submit = form.querySelector('button[type="submit"]'); const cancel = byId('cancelGenericEdit'); if (title) title.textContent = id === 'composition' ? 'Editar membro da equipe' : id === 'hotelDaily' ? 'Editar hospedagem' : 'Editar registo'; if (submit) submit.textContent = 'Guardar alterações'; if (cancel) cancel.hidden = false; byId('moduleFormPanel')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
function resetGenericForm() { const form = byId('genericForm'); if (!form) return; form.reset(); delete form.dataset.editIndex; const search = byId('compositionPeopleSearch'); if (search) { search.value = ''; byId('moduleHost').querySelectorAll('.composition-person-option').forEach(option => { option.hidden = false; }); } const count = byId('compositionSelectionCount'); if (count) count.textContent = '0 selecionados'; const title = byId('moduleFormPanel')?.querySelector('h2'); const submit = form.querySelector('button[type="submit"]'); const cancel = byId('cancelGenericEdit'); if (title) title.textContent = 'Novo registo'; if (submit) submit.textContent = 'Adicionar registo'; if (cancel) cancel.hidden = true; }
function handleRowAction(id, index, action) { if (id === 'paymentRegister' && ['edit-row', 'delete-row'].includes(action) && isHotelPayment((state.paymentRegister || [])[index])) { toast('Parcelas de hotel são geridas no painel da hospedagem.'); return; } if (action === 'pay-hotel-row') { const stay = (state.hotelDaily || [])[index]; const select = byId('hotelPaymentStay'); if (stay && select) { select.value = stay.id; select.dispatchEvent(new Event('change')); byId('hotelPaymentPanel')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); } return; } if (action === 'edit-row') { populateGenericForm(id, index); return; } if (action === 'delete-row') { const key = defFor(id)?.stateKey; const record = key ? state[key]?.[index] : null; if (id === 'hotelDaily' && record && hotelPaid(record) > 0) { toast('Esta hospedagem tem pagamentos lançados e não pode ser excluída.'); return; } const label = record?.id || record?.name || record?.vehicle || record?.beneficiary || record?.description || 'selecionado'; if (!key || !record || !window.confirm(`Excluir o registo ${label}?`)) return; state[key].splice(index, 1); persist(); renderAll(); switchModule(id); toast('Registo excluído.'); return; } if (action === 'approve-change') { state.changes[index].status = 'Aprovada'; toast(`${state.changes[index].id} aprovada. Rotas e orçamento podem ser atualizados.`); } else if (action === 'approve-purchase') { state.purchases[index].status = 'Aprovada'; toast(`${state.purchases[index].id} aprovada para compra.`); } else if (action === 'mark-fleet') { state.fleet[index].status = 'Em dia'; toast(`${state.fleet[index].vehicle} marcada como em dia.`); } persist(); renderAll(); switchModule(id); }

function renderAccounting() { const t = totals(); byId('moduleHost').innerHTML = `<div class="page-heading compact-heading"><div><div class="kicker">MÓDULO ADMINISTRATIVO</div><h1>Prestação de Contas</h1><p>Combustível e outras despesas pagas com o adiantamento. Importe o comprovativo e confirme os dados.</p></div><div class="heading-actions"><button class="button secondary" id="accountingExport"><span>↓</span> Exportar módulo</button><span class="admin-badge">${state.expenses.length} lançamentos</span></div></div><div class="expenses-layout"><article class="panel import-panel"><div class="panel-heading"><div><h2>Importar comprovativo</h2><p>Nota fiscal, fatura, recibo ou comprovativo em imagem/PDF.</p></div><span class="ai-pill"><span class="pulse"></span> OCR assistido</span></div><label class="upload-zone" id="dropZone" for="receiptFile"><input type="file" id="receiptFile" accept="image/*,.pdf,application/pdf" /><span class="upload-icon">↑</span><strong>Arraste o comprovativo para aqui</strong><span>ou clique para escolher · PNG, JPG ou PDF</span><small>Os campos extraídos são sempre revistos antes de gravar.</small></label><div class="extraction-state" id="extractionState"><span class="state-icon">✦</span><div><strong>Aguardando documento</strong><span>O sistema preencherá os campos quando fizer a leitura.</span></div></div><div class="manual-divider"><span>lançamento manual ou revisão do OCR</span></div><form class="expense-form" id="expenseForm"><div class="form-row two"><label>Equipe<select id="expenseTeam"><option value="">Sem equipe</option>${(state.teams || []).map(team => `<option value="${esc(team.id)}">${esc(team.id)} · ${esc(team.mission || team.id)}</option>`).join('')}</select></label><label>Data<input id="expenseDate" type="date" value="${localTodayISO()}" required /></label></div><div class="form-row two"><label>Tipo de despesa<select id="expenseType"><option>Combustível</option><option>Portagem / estacionamento</option><option>Táxi / transporte local</option><option>Material / consumíveis</option><option>Outra</option></select></label><label>Valor (AOA)<input id="expenseAmount" inputmode="decimal" placeholder="0" required /></label></div><div class="form-row two"><label>Fornecedor / posto<input id="expenseSupplier" placeholder="Ex.: Sonangol" /></label><label>Nº fatura / recibo<input id="expenseInvoice" placeholder="Ex.: FT A/1001" /></label></div><label>Descrição<input id="expenseDescription" placeholder="Ex.: Gasóleo Luanda–Benguela" /></label><div class="form-row two"><label>Comprovativo anexado<select id="expenseAttachment"><option>Sim</option><option>Não</option></select></label><label>Viatura / observação<input id="expenseNote" placeholder="Ex.: CAM-02" /></label></div><div class="form-actions"><span class="review-note">✦ Campos extraídos ficam editáveis.</span><button type="submit" class="button primary"><span>＋</span> Gravar lançamento</button></div></form></article><article class="panel expense-ledger"><div class="panel-heading"><div><h2>Lançamentos recentes</h2><p>${state.expenses.length} registos · total comprovado ${money(t.expenses)}</p></div><span class="panel-tag">AOA</span></div><div class="table-scroll"><table class="data-table ledger-table"><thead><tr><th>Equipe / data</th><th>Natureza</th><th>Fornecedor</th><th class="align-right">Valor</th><th>Estado</th><th>Ações</th></tr></thead><tbody>${state.expenses.map((item, index) => ({ item, index })).reverse().map(({ item, index }) => `<tr><td><div class="ledger-team"><strong>${esc(item.team)}</strong><span>${esc(shortDate(item.date))} · ${esc(item.description)}</span></div></td><td>${esc(item.type)}</td><td>${esc(item.supplier || '—')}</td><td class="align-right"><strong>${money(item.amount)}</strong></td><td><span class="status-chip">${esc(item.status || 'Para validar')}</span></td><td class="row-actions"><button class="mini-action danger-action" data-row-action="delete-row" data-index="${index}">Excluir</button></td></tr>`).join('')}</tbody></table></div><div class="ledger-footer"><span>Valor total lançado</span><strong>${money(t.expenses)}</strong></div></article></div>`; bindAccounting(); }
function bindAccounting() { byId('accountingExport')?.addEventListener('click', () => downloadWorkbook('Prestacao_Contas')); const dropZone = byId('dropZone'); const fileInput = byId('receiptFile'); dropZone?.addEventListener('dragover', event => { event.preventDefault(); dropZone.classList.add('dragover'); }); dropZone?.addEventListener('dragleave', () => dropZone.classList.remove('dragover')); dropZone?.addEventListener('drop', event => { event.preventDefault(); dropZone.classList.remove('dragover'); if (event.dataTransfer.files[0]) processReceipt(event.dataTransfer.files[0]); }); fileInput?.addEventListener('change', event => { if (event.target.files[0]) processReceipt(event.target.files[0]); }); byId('expenseForm')?.addEventListener('submit', event => { event.preventDefault(); const amount = Number(byId('expenseAmount').value.replace(/[^0-9,.-]/g, '').replace(',', '.')) || 0; if (!amount) return toast('Informe um valor válido antes de gravar.'); state.expenses.push({ id: `EXP-${String(state.expenses.length + 1).padStart(3, '0')}`, team: byId('expenseTeam').value, date: byId('expenseDate').value, type: byId('expenseType').value, description: byId('expenseDescription').value || 'Despesa extra', supplier: byId('expenseSupplier').value, invoice: byId('expenseInvoice').value, amount, attachment: byId('expenseAttachment').value, attachmentName: lastExtractedFile, note: byId('expenseNote').value, status: byId('expenseAttachment').value === 'Sim' ? 'Validado' : 'Para validar' }); persist(); lastExtractedFile = ''; renderAll(); switchModule('accounting'); toast('Lançamento gravado na prestação de contas.'); }); byId('moduleHost').querySelectorAll('[data-row-action]').forEach(button => button.addEventListener('click', () => handleRowAction('accounting', Number(button.dataset.index), button.dataset.rowAction))); }
async function processReceipt(file) { lastExtractedFile = file.name; const stateEl = byId('extractionState'); stateEl.innerHTML = `<span class="state-icon">◌</span><div><strong>A ler ${esc(file.name)}</strong><span>A extração pode levar alguns segundos. Confirme todos os campos.</span></div>`; let text = ''; try { text = await extractText(file); } catch (error) { console.warn(error); } fillExpenseFields(parseReceiptText(text, file.name)); stateEl.innerHTML = `<span class="state-icon">✓</span><div><strong>${text ? 'Dados extraídos — revisão necessária' : 'Documento carregado — preencha os campos'}</strong><span>${text ? 'Confira valor, fornecedor e número do documento antes de gravar.' : 'OCR indisponível neste navegador. O arquivo ficou associado.'}</span></div>`; toast(text ? 'Comprovativo lido. Revise os campos extraídos.' : 'Comprovativo carregado. Preencha os campos.'); }
async function extractText(file) { if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) return extractPdfText(file); if (!window.Tesseract) await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js'); if (!window.Tesseract) return ''; const result = await window.Tesseract.recognize(file, 'por+eng', { logger: data => { if (data.status === 'recognizing text' && byId('extractionState')) byId('extractionState').querySelector('strong').textContent = `A ler comprovativo · ${Math.round(data.progress * 100)}%`; } }); return result.data.text || ''; }
async function extractPdfText(file) { if (!window.pdfjsLib) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'); if (!window.pdfjsLib) return ''; window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; const pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise; let extracted = ''; for (let pageNumber = 1; pageNumber <= Math.min(pdf.numPages, 3); pageNumber += 1) { const page = await pdf.getPage(pageNumber); const content = await page.getTextContent(); const lines = []; let line = ''; let previousY = null; for (const item of content.items) { const value = String(item.str || '').trim(); if (!value) continue; const y = Array.isArray(item.transform) ? Number(item.transform[5]) : NaN; if (line && Number.isFinite(y) && previousY !== null && Math.abs(y - previousY) > 2) { lines.push(line.trim()); line = ''; } line += `${line ? ' ' : ''}${value}`; if (item.hasEOL) { lines.push(line.trim()); line = ''; } if (Number.isFinite(y)) previousY = y; } if (line) lines.push(line.trim()); extracted += lines.join('\n') + '\n'; } return extracted.trim(); }
function loadScript(src) { return new Promise(resolve => { const script = document.createElement('script'); script.src = src; script.onload = resolve; script.onerror = resolve; document.head.appendChild(script); }); }

function renderAccessControl() { if (currentUser?.profileId !== 'administrador') { toast('Somente o administrador pode gerir perfis e acessos.'); return switchModule('summary'); } const managedModules = moduleDefs.filter(item => item.id !== 'summary'); const profileRows = state.profiles.map(profile => `<tr><th><strong>${esc(profile.name)}</strong><small>${esc(profile.description)}</small></th>${managedModules.map(item => `<td><label class="permission-toggle"><input type="checkbox" data-profile-id="${esc(profile.id)}" data-permission="${esc(item.id)}" ${profile.permissions.includes(item.id) ? 'checked' : ''} ${profile.id === 'administrador' && item.id === 'access' ? 'disabled' : ''} /><span>${profile.permissions.includes(item.id) ? '✓' : '—'}</span></label></td>`).join('')}</tr>`).join(''); const userRows = state.users.map(user => `<tr><td><strong>${esc(user.name)}</strong><small>${esc(user.username)} · ${user.active ? 'Ativo' : 'Inativo'}</small></td><td><input class="user-email-input" data-user-id="${esc(user.id)}" type="email" value="${esc(user.email || '')}" placeholder="email@empresa.com" aria-label="E-mail de ${esc(user.name)}" /></td><td><select class="user-profile-select" data-user-id="${esc(user.id)}">${state.profiles.map(profile => `<option value="${esc(profile.id)}" ${profile.id === user.profileId ? 'selected' : ''}>${esc(profile.name)}</option>`).join('')}</select></td><td><span class="status-chip ${user.active ? '' : 'warning-chip'}">${user.active ? 'Ativo' : 'Inativo'}</span></td><td><button class="mini-action danger-action" data-user-action="delete" data-user-id="${esc(user.id)}" ${user.id === currentUser.id ? 'disabled' : ''}>Excluir</button></td></tr>`).join(''); byId('moduleHost').innerHTML = `<div class="page-heading compact-heading"><div><div class="kicker">ADMINISTRADOR</div><h1>Perfis e acessos</h1><p>Defina o que cada perfil pode abrir e associe cada usuário ao seu perfil.</p></div><span class="admin-badge">${state.users.length} usuários</span></div><div class="access-layout"><article class="panel access-panel"><div class="panel-heading"><div><h2>Matriz de permissões</h2><p>Marque os módulos permitidos para cada perfil.</p></div><span class="panel-tag">Editável</span></div><div class="access-matrix-scroll"><table class="access-matrix"><thead><tr><th>Perfil</th>${managedModules.map(item => `<th title="${esc(item.label)}">${item.icon}<span>${esc(item.label)}</span></th>`).join('')}</tr></thead><tbody>${profileRows}</tbody></table></div></article><article class="panel access-users-panel"><div class="panel-heading"><div><h2>Usuários e perfis</h2><p>Altere o perfil e o e-mail de cada usuário.</p></div></div><div class="table-scroll"><table class="data-table"><thead><tr><th>Usuário</th><th>E-mail</th><th>Perfil</th><th>Estado</th><th>Ações</th></tr></thead><tbody>${userRows || '<tr><td colspan="5">Nenhum usuário cadastrado.</td></tr>'}</tbody></table></div><form class="access-user-form" id="accessUserForm"><h3>Adicionar usuário</h3><div class="form-row two"><label>Nome<input name="name" required placeholder="Nome completo" /></label><label>Login<input name="username" required placeholder="usuario" /></label></div><div class="form-row two"><label>E-mail<input name="email" type="email" placeholder="email@empresa.com" /></label><label>Senha inicial<input name="password" required type="password" placeholder="Senha" /></label></div><label>Perfil<select name="profileId">${state.profiles.map(profile => `<option value="${esc(profile.id)}">${esc(profile.name)}</option>`).join('')}</select></label><button class="button primary" type="submit">＋ Criar usuário</button></form></article></div>`; bindAccessControl(); }

function bindAccessControl() { byId('moduleHost').querySelectorAll('[data-profile-id]').forEach(input => input.addEventListener('change', () => { const profile = state.profiles.find(item => item.id === input.dataset.profileId); if (!profile) return; if (input.dataset.permission === 'access' && profile.id === 'administrador') { input.checked = true; return; } profile.permissions = input.checked ? [...new Set([...profile.permissions, input.dataset.permission])] : profile.permissions.filter(permission => permission !== input.dataset.permission); persist(); input.nextElementSibling.textContent = input.checked ? '✓' : '—'; toast(`Permissão de ${profile.name} atualizada.`); })); byId('moduleHost').querySelectorAll('.user-email-input').forEach(input => input.addEventListener('change', () => { const user = state.users.find(item => item.id === input.dataset.userId); if (!user) return; user.email = input.value.trim(); persist(); toast(`E-mail de ${user.name} atualizado.`); })); byId('moduleHost').querySelectorAll('.user-profile-select').forEach(select => select.addEventListener('change', () => { const user = state.users.find(item => item.id === select.dataset.userId); if (!user) return; user.profileId = select.value; persist(); if (user.id === currentUser.id) updateCurrentUserUi(); toast(`Perfil de ${user.name} atualizado.`); })); byId('moduleHost').querySelectorAll('[data-user-action="delete"]').forEach(button => button.addEventListener('click', () => { const user = state.users.find(item => item.id === button.dataset.userId); if (!user || user.id === currentUser.id || !window.confirm(`Excluir o usuário ${user.name}?`)) return; state.users = state.users.filter(item => item.id !== user.id); persist(); renderAccessControl(); toast('Usuário excluído.'); })); byId('accessUserForm')?.addEventListener('submit', event => { event.preventDefault(); const data = Object.fromEntries(new FormData(event.currentTarget).entries()); if (state.users.some(user => user.username.toLowerCase() === String(data.username).trim().toLowerCase())) return toast('Este login já está cadastrado.'); state.users.push({ id: `USR-${String(Date.now()).slice(-5)}`, name: String(data.name).trim(), username: String(data.username).trim(), email: String(data.email || '').trim(), password: String(data.password), profileId: data.profileId, active: true }); persist(); renderAccessControl(); toast('Usuário criado.'); }); }
function parseReceiptText(text, filename) { const raw = text.trim(); const normalized = raw.replace(/\s+/g, ' ').trim(); const amountMatch = normalized.match(/(?:AOA|KZ|Kz|Total|TOTAL)[^\d]{0,20}([\d .]+[,\.]\d{2}|[\d .]{3,})/i); const invoiceMatch = normalized.match(/\b(?:fatura|factura|recibo)\b\s*(?:n[ºo°]?\s*)?[:#-]?\s*([A-Z0-9][A-Z0-9/\-]*(?:\s+[A-Z0-9][A-Z0-9/\-]*){0,2})(?=\s+(?:data|date|total|valor|aoa|kz)\b|$)/i) || normalized.match(/\b(?:n[ºo°]|número)\s*[:#-]?\s*([A-Z0-9][A-Z0-9/\-]{2,})/i); const dateMatch = normalized.match(/(\d{1,2}[/.\-]\d{1,2}[/.\-]\d{2,4})/); const supplier = raw.split(/\n|\r/).map(x => x.trim()).find(x => x.length > 3 && !/fatura|factura|recibo|total|valor|data/i.test(x)) || ''; return { amount: amountMatch ? amountMatch[1].replace(/\s/g, '').replace(/\.(?=\d{3})/g, '').replace(',', '.') : '', invoice: invoiceMatch ? invoiceMatch[1].trim() : '', date: dateMatch ? normalizeDate(dateMatch[1]) : '', supplier: supplier.slice(0, 70), description: filename ? `Documento importado: ${filename}` : '' }; }
function normalizeDate(value) { const parts = value.split(/[/.\-]/); if (parts.length !== 3) return ''; const [d, m, y] = parts; return `${y.length === 2 ? '20' + y : y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`; }
function fillExpenseFields(parsed) { if (parsed.amount) byId('expenseAmount').value = parsed.amount; if (parsed.invoice) byId('expenseInvoice').value = parsed.invoice; if (parsed.date) byId('expenseDate').value = parsed.date; if (parsed.supplier) byId('expenseSupplier').value = parsed.supplier; if (parsed.description) byId('expenseDescription').value = parsed.description; }

function bindAccessControlImproved() { byId('moduleHost').querySelectorAll('[data-profile-id]').forEach(input => input.addEventListener('change', () => { const profile = state.profiles.find(item => item.id === input.dataset.profileId); if (!profile) return; if (input.dataset.permission === 'access' && profile.id === 'administrador') { input.checked = true; return; } profile.permissions = input.checked ? [...new Set([...profile.permissions, input.dataset.permission])] : profile.permissions.filter(permission => permission !== input.dataset.permission); persist(); input.nextElementSibling.textContent = input.checked ? '✓' : '—'; toast(`Permissão de ${profile.name} atualizada.`); })); byId('moduleHost').querySelectorAll('.user-email-input').forEach(input => { let timer = null; const saveEmail = () => { window.clearTimeout(timer); timer = window.setTimeout(() => { const user = state.users.find(item => item.id === input.dataset.userId); if (!user) return; const email = String(input.value || '').trim(); if (user.email === email) return; user.email = email; persist(); toast(`E-mail de ${user.name} atualizado.`); }, 250); }; input.addEventListener('input', saveEmail); input.addEventListener('change', saveEmail); input.addEventListener('blur', saveEmail); }); byId('moduleHost').querySelectorAll('.user-profile-select').forEach(select => select.addEventListener('change', () => { const user = state.users.find(item => item.id === select.dataset.userId); if (!user) return; user.profileId = select.value; persist(); if (user.id === currentUser.id) updateCurrentUserUi(); toast(`Perfil de ${user.name} atualizado.`); })); byId('moduleHost').querySelectorAll('[data-user-action="delete"]').forEach(button => button.addEventListener('click', () => { const user = state.users.find(item => item.id === button.dataset.userId); if (!user || user.id === currentUser.id || !window.confirm(`Excluir o usuário ${user.name}?`)) return; state.users = state.users.filter(item => item.id !== user.id); persist(); renderAccessControl(); toast('Usuário excluído.'); })); byId('accessUserForm')?.addEventListener('submit', event => { event.preventDefault(); const data = Object.fromEntries(new FormData(event.currentTarget).entries()); if (state.users.some(user => user.username.toLowerCase() === String(data.username).trim().toLowerCase())) return toast('Este login já está cadastrado.'); state.users.push({ id: `USR-${String(Date.now()).slice(-5)}`, name: String(data.name).trim(), username: String(data.username).trim(), email: String(data.email || '').trim(), password: String(data.password), profileId: data.profileId, active: true }); persist(); renderAccessControl(); toast('Usuário criado.'); }); }
bindAccessControl = bindAccessControlImproved;
const renderAccessControlWithProtectedPermissions = renderAccessControl;
renderAccessControl = function() {
  renderAccessControlWithProtectedPermissions();
  byId('moduleHost')?.querySelectorAll('[data-profile-id="administrador"], [data-permission="access"]').forEach(input => {
    input.checked = input.dataset.profileId === 'administrador';
    input.disabled = true;
  });
  byId('moduleHost')?.querySelectorAll('[data-permission="costCenters"]').forEach(input => {
    if (!serverSupportsCostCenters) { input.disabled = true; input.title = 'A API ainda não suporta a permissão Centros de custo.'; }
  });
};

function renderReports() { const t = totals(); byId('moduleHost').innerHTML = `<div class="page-heading compact-heading"><div><div class="kicker">ADMINISTRADOR</div><h1>Relatórios financeiros</h1><p>Exporte os demonstrativos financeiros em PDF e Excel com todos os módulos operacionais.</p></div><span class="admin-badge">PDF + Excel</span></div><div class="report-layout"><article class="panel report-config"><div class="panel-heading"><div><h2>Gerar relatório completo</h2><p>O arquivo inclui Resumo, Instruções, Parâmetros, fluxo de caixa por etapas, rotas, frota, pagamentos e prestação.</p></div><span class="file-icon">PDF</span></div><div class="report-fields"><label>Período<select><option>Novembro 2026</option><option>Todos os períodos</option></select></label><label>Escopo<select><option>Todos os módulos</option><option>Somente financeiros</option><option>Somente operação</option></select></label><label>Formato<select disabled><option>PDF + Excel</option></select></label></div><div class="report-includes"><span class="include-title">Demonstrativos incluídos</span><div class="include-grid"><span>✓ Resumo financeiro</span><span>✓ Orçamento por equipe</span><span>✓ Hospedagens, diárias e passagens</span><span>✓ Rotas e alterações</span><span>✓ Frota e quilometragem</span><span>✓ Compras e pagamentos</span><span>✓ Prestação de contas</span><span>✓ Fluxo de caixa por etapa</span><span>✓ Parâmetros e notas</span></div></div><div class="report-actions"><button class="button secondary" id="generateReportPdf"><span>↓</span> Baixar PDF</button><button class="button primary" id="generateReportExcel"><span>↓</span> Baixar Excel</button></div><div class="export-note">A exportação é gerada localmente com os dados deste navegador.</div></article><article class="panel report-history"><div class="panel-heading"><div><h2>Prévia do resumo</h2><p>Valores que serão enviados para PDF e Excel.</p></div><span class="panel-tag">NOV 2026</span></div><div class="preview-grid"><div><span>Total previsto</span><strong>${money(state.budget.total)}</strong></div><div><span>Subtotal previsto</span><strong>${money(state.budget.subtotal)}</strong></div><div><span>Realizado</span><strong>${money(t.realized)}</strong></div><div><span>A pagar</span><strong>${money(t.balance)}</strong></div></div><div class="history-list"><div class="empty-history"><span>↗</span><div><strong>O próximo download ficará disponível no histórico</strong><span>Os registos ficam guardados apenas no seu dispositivo.</span></div></div></div></article></div>`; byId('generateReportPdf').addEventListener('click', () => downloadPdf('PEMx-RNA_Relatorio_Completo')); byId('generateReportExcel').addEventListener('click', () => downloadWorkbook('PEMx-RNA_Relatorio_Completo')); }

function downloadCostCentersCsv() { const columns = specs.costCenters.columns; const rows = [columns.map(col => col[1]), ...(state.costCenters || []).map(row => columns.map(col => moduleCellValue('costCenters', row, col[0]) ?? ''))]; const safeCell = value => { const raw = String(value ?? ''); return /^[\t\r\n ]*[=+\-@]/.test(raw) ? `'${raw}` : raw; }; const quote = value => `"${safeCell(value).replace(/"/g, '""')}"`; const csv = `\uFEFF${rows.map(row => row.map(quote).join(';')).join('\r\n')}`; const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); const anchor = document.createElement('a'); anchor.href = url; anchor.download = `Centros_de_custo_${new Date().toISOString().slice(0, 10)}.csv`; anchor.click(); window.setTimeout(() => URL.revokeObjectURL(url), 1000); toast('Exportação CSV de centros de custo gerada.'); }
function moduleRowsForExport(id) { if (id === 'instructions') return [['Tópico', 'Descrição'], ['Fluxo', 'Cadastre parâmetros, pessoas e equipes antes de rotas.'], ['Regras', 'Apenas alterações aprovadas atualizam o planeamento.'], ['Prestação', 'Combustível e outras despesas pagas com adiantamento.']]; if (id === 'cashflow') return cashFlowRows(); const spec = specs[id]; if (!spec) return []; return [spec.columns.map(col => col[1]), ...rowsFor(id).map(row => spec.columns.map(col => moduleCellValue(id, row, col[0]) ?? ''))]; }
function workbookSheets() { const t = totals(); const sheets = { 'Resumo Financeiro': [['Demonstrativo', 'Valor (AOA)'], ['Total previsto', state.budget.total], ['Previsto por etapas', cashFlowDataset().metrics.distributed], ['Pagamentos registados', cashFlowDataset().metrics.paid], ['Subtotal previsto', state.budget.subtotal], ['Contingência financeira', state.budget.contingency], ['Reserva de pessoal', state.budget.personnelReserve], ['Realizado', t.realized], ['A pagar / regularizar', t.balance], ['Diárias de hotel contabilizadas', t.hotelExpenses], ['Economia por rotas diretas', state.budget.savings]] }; moduleDefs.filter(item => item.id !== 'summary' && item.id !== 'reports').forEach(item => { const safeName = item.label.replace(/[\\/*?:\[\]]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 31); sheets[safeName] = moduleRowsForExport(item.id); }); sheets['Gastos de Obra'] = [['Referência', 'Tipo', 'Data', 'Fornecedor', 'Obra / projeto', 'Centro de custo', 'Província', 'Disciplina', 'Objeto / descrição', 'Moeda', 'Subtotal', 'IVA', 'Total', 'Validade (dias; 0 = não indicada)', 'Condições de pagamento', 'Estado', 'PDF'], ...(state.workExpenses || []).map(expense => [expense.reference, expense.documentType, expense.date, expense.supplier, expense.project, workExpenseCostCenter(expense, 'costCenterRef'), workExpenseCostCenter(expense, 'costCenterProvince'), workExpenseCostCenter(expense, 'costCenterDiscipline'), expense.scope, expense.currency, expense.subtotal, expense.vat, expense.total, expense.validityDays, expense.paymentTerms, expense.status, expense.documentName])]; return sheets; }
function downloadPdf(prefix) { const JsPDF = window.jspdf?.jsPDF; if (!JsPDF) { toast('Biblioteca PDF ainda não carregada.'); return; } const doc = new JsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' }); const t = totals(); doc.setFont('helvetica', 'bold'); doc.setFontSize(18); doc.text('FlowRoute Finance', 40, 40); doc.setFontSize(12); doc.text('Relatório financeiro completo', 40, 60); doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.text(`Gerado em ${new Date().toLocaleString('pt-AO')}`, 40, 76); const summary = [['Total previsto', money(state.budget.total)], ['Previsto por etapas', money(cashFlowDataset().metrics.distributed)], ['Pagamentos registados', money(cashFlowDataset().metrics.paid)], ['Subtotal previsto', money(state.budget.subtotal)], ['Contingência financeira', money(state.budget.contingency)], ['Reserva de pessoal', money(state.budget.personnelReserve)], ['Hospedagem contabilizada', money(t.hotelExpenses)], ['Realizado', money(t.realized)], ['A pagar / regularizar', money(t.balance)], ['Economia por rotas diretas', money(state.budget.savings)]]; doc.autoTable({ startY: 92, head: [['Demonstrativo', 'Valor']], body: summary, theme: 'grid', styles: { fontSize: 8 } }); let y = doc.lastAutoTable.finalY + 24; Object.entries(workbookSheets()).forEach(([name, rows]) => { if (name === 'Resumo Financeiro' || !rows.length) return; if (y > 500) { doc.addPage(); y = 40; } doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.text(name, 40, y); const header = rows[0].map(value => String(value ?? '')); const body = rows.slice(1).map(row => row.map(value => String(value ?? ''))); doc.autoTable({ startY: y + 8, head: [header], body, theme: 'grid', styles: { fontSize: 7 }, margin: { left: 40, right: 40 } }); y = doc.lastAutoTable.finalY + 20; }); doc.save(`${prefix}_${new Date().toISOString().slice(0, 10)}.pdf`); toast('Relatório PDF gerado.'); }
function downloadWorkbook(prefix) { const sheets = workbookSheets(); if (window.XLSX) { const workbook = window.XLSX.utils.book_new(); Object.entries(sheets).forEach(([name, rows]) => window.XLSX.utils.book_append_sheet(workbook, window.XLSX.utils.aoa_to_sheet(rows), name.slice(0, 31))); window.XLSX.writeFile(workbook, `${prefix}_${new Date().toISOString().slice(0, 10)}.xlsx`); toast(`Relatório Excel gerado com ${Object.keys(sheets).length} abas.`); return; } const xml = `<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"></Workbook>`; const blob = new Blob([xml], { type: 'application/vnd.ms-excel' }); const url = URL.createObjectURL(blob); const anchor = document.createElement('a'); anchor.href = url; anchor.download = `${prefix}_${new Date().toISOString().slice(0, 10)}.xls`; anchor.click(); URL.revokeObjectURL(url); toast('Relatório Excel compatível gerado.'); }

let deferredInstallPrompt = null;
function bindPwa() { if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {}); window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferredInstallPrompt = event; const button = byId('installButton'); if (button) button.hidden = false; }); window.addEventListener('appinstalled', () => { deferredInstallPrompt = null; const button = byId('installButton'); if (button) button.hidden = true; toast('FlowRoute instalado como aplicativo.'); }); byId('installButton')?.addEventListener('click', async () => { if (!deferredInstallPrompt) { toast('A instalação ficará disponível no menu do navegador.'); return; } deferredInstallPrompt.prompt(); const choice = await deferredInstallPrompt.userChoice; if (choice.outcome === 'accepted') toast('Instalação do FlowRoute iniciada.'); deferredInstallPrompt = null; byId('installButton').hidden = true; }); }

const renderGenericWithDistanceSelection = renderGeneric;
renderGeneric = function(id) { renderGenericWithDistanceSelection(id); if (id !== 'distances') return; const rows = byId('moduleHost').querySelectorAll('.module-data-table tbody tr'); rows.forEach((row, index) => { const route = state.distances[index]; if (!route) return; row.classList.add('distance-select-row'); row.dataset.distanceIndex = String(index); row.tabIndex = 0; row.setAttribute('aria-label', `Mostrar percurso ${route.origin} para ${route.destination} no mapa`); const selected = distanceRouteKey(route) === selectedDistanceKey; row.classList.toggle('selected-distance-row', selected); row.setAttribute('aria-selected', String(selected)); }); const hint = byId('moduleHost').querySelector('.module-table > .inline-edit-hint'); if (hint && !hint.textContent.includes('Clique num percurso')) hint.textContent += ' Clique num percurso para o exibir no mapa.'; const selectedIndex = state.distances.findIndex(route => distanceRouteKey(route) === selectedDistanceKey); if (selectedIndex >= 0) window.setTimeout(() => selectDistanceRoute(selectedIndex), 0); else if (selectedDistanceKey) selectedDistanceKey = ''; };
document.addEventListener('click', event => { const row = event.target.closest('#moduleHost .distance-select-row'); if (!row || event.target.closest('button') || byId('genericForm')?.dataset.module !== 'distances') return; selectDistanceRoute(Number(row.dataset.distanceIndex)); });
document.addEventListener('keydown', event => { const row = event.target.closest('#moduleHost .distance-select-row'); if (!row || event.target.closest('button') || byId('genericForm')?.dataset.module !== 'distances' || !['Enter', ' '].includes(event.key)) return; event.preventDefault(); selectDistanceRoute(Number(row.dataset.distanceIndex)); });
document.addEventListener('click', event => { const toggle = event.target.closest('[data-password-target]'); if (!toggle) return; const input = byId(toggle.dataset.passwordTarget); if (!input) return; const show = input.type === 'password'; input.type = show ? 'text' : 'password'; toggle.textContent = show ? 'Ocultar' : 'Mostrar'; toggle.setAttribute('aria-label', `${show ? 'Ocultar' : 'Mostrar'} senha`); toggle.setAttribute('aria-pressed', String(show)); });
document.addEventListener('click', event => { if (event.target.closest('#costCentersExportCsv')) downloadCostCentersCsv(); });

document.addEventListener('click', event => { const target = event.target.closest('[data-module-target]'); if (target && !target.closest('#moduleNav') && !target.closest('#moduleShortcuts') && !target.closest('#attentionList')) switchModule(target.dataset.moduleTarget); });
byId('quickReport')?.addEventListener('click', () => switchModule('reports'));
byId('periodChip')?.addEventListener('click', () => toast('Período ativo: Novembro 2026.'));
const populateGenericFormBeforeWorkOrderDisplay = populateGenericForm;
populateGenericForm = function(id, index) {
  populateGenericFormBeforeWorkOrderDisplay(id, index);
  if (id === 'maintenance') {
    const input = byId('genericForm')?.elements.namedItem('idDisplay');
    if (input) input.value = formatWorkOrderIdForDisplay(rowsFor(id)[index]?.id || '');
  }
};
const handleRowActionBeforeCostCenterReferenceGuard = handleRowAction;
handleRowAction = function(id, index, action) {
  if (id === 'costCenters' && action === 'delete-row') {
    const center = state.costCenters?.[index];
    const linkedCount = (state.workExpenses || []).filter(expense => String(expense.costCenterId || '') === String(center?.id || '')).length;
    if (linkedCount) { toast(`Este centro está ligado a ${linkedCount} gasto(s) de obra e não pode ser excluído.`); return; }
  }
  return handleRowActionBeforeCostCenterReferenceGuard(id, index, action);
};
bindPwa(); bindAuth(); updateSync();

const budgetScanAccept = '.pdf,.png,.jpg,.jpeg,.webp,.xlsx,.xls,.csv,application/pdf,image/png,image/jpeg,image/webp,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv';
function isSupportedBudgetFile(file) { return Boolean(file && file.size <= 15 * 1024 * 1024 && /\.(pdf|png|jpe?g|webp|xlsx|xls|csv)$/i.test(file.name)); }
function budgetScanPanel(id, withFileInput = false) { return `<section class="budget-scan-panel"><div class="budget-scan-heading"><span class="budget-scan-icon">✦</span><div><strong>Leitura de orçamento com IA</strong><p>PDF, imagem ou Excel · confirme os campos antes de gravar.</p></div></div>${withFileInput ? `<label class="budget-scan-file">Selecionar orçamento<input id="purchaseScanFile" type="file" accept="${budgetScanAccept}" /></label>` : '<p class="budget-scan-prompt">Selecione o arquivo no campo de documento abaixo.</p>'}<button class="button secondary budget-scan-button" type="button" data-budget-scan="${id}">✦ Ler orçamento com IA</button><div class="budget-scan-status" role="status" aria-live="polite"></div><small>O arquivo será enviado à IA para extração. O orçamento original será anexado ao registo.</small></section>`; }
function setScanStatus(panel, title, detail = '', tone = '') { const target = panel?.querySelector('.budget-scan-status'); if (!target) return; target.className = `budget-scan-status ${tone}`; target.innerHTML = `<strong>${esc(title)}</strong>${detail ? `<span>${esc(detail)}</span>` : ''}`; }
async function extractBudgetWithAi(file, moduleId) {
  if (!file) throw new Error('Selecione um documento antes de iniciar a leitura.');
  if (!isSupportedBudgetFile(file)) throw new Error('Use PDF, imagem ou planilha de até 15 MB.');
  if (!remoteMode) throw new Error('Entre no FlowRoute conectado ao banco para usar a leitura por IA.');
  const payload = await remoteRequest('/api/document-scan', { method: 'POST', body: JSON.stringify({ module: moduleId, fileName: file.name, fileType: file.type, fileBase64: await fileToBase64(file) }) });
  return payload.extracted;
}
function nextPurchaseId() { const max = (state.purchases || []).reduce((value, item) => Math.max(value, Number(String(item.id || '').match(/^CMP-(\d+)$/i)?.[1] || 0)), 0); return `CMP-${String(max + 1).padStart(3, '0')}`; }
function setBudgetField(form, name, value) { const field = form?.elements.namedItem(name); if (field && value !== undefined && value !== null && String(value) !== '') field.value = String(value); }
function scanSummary(data) { return [data.supplier && `Fornecedor: ${data.supplier}`, data.reference && `Referência: ${data.reference}`, data.currency && `Moeda: ${data.currency}`, data.total !== null && data.total !== undefined && `Total identificado: ${Number(data.total).toLocaleString('pt-AO', { maximumFractionDigits: 2 })}`, `Confiança ${data.confidence || 'baixa'}`, data.notes].filter(Boolean).join(' · '); }
async function scanAndFillPurchase(panel) {
  const form = byId('genericForm'); const file = byId('purchaseScanFile')?.files?.[0]; const button = panel.querySelector('[data-budget-scan]');
  if (button) { button.disabled = true; button.textContent = 'A ler documento…'; }
  setScanStatus(panel, `A analisar ${file?.name || 'documento'}…`, 'A leitura pode levar alguns segundos.');
  try {
    const data = await extractBudgetWithAi(file, 'purchases');
    setBudgetField(form, 'id', form?.elements.namedItem('id')?.value || nextPurchaseId());
    setBudgetField(form, 'date', data.date);
    setBudgetField(form, 'item', data.item || data.description);
    const justification = [data.supplier && `Fornecedor: ${data.supplier}`, data.reference && `Orçamento: ${data.reference}`, data.description].filter(Boolean).join(' · ');
    setBudgetField(form, 'justification', justification);
    if (data.total !== null && data.total !== undefined && ['AOA', ''].includes(data.currency)) setBudgetField(form, 'estimated', data.total);
    const currencyHint = data.currency && data.currency !== 'AOA' ? ` O documento está em ${data.currency}; o valor não foi lançado em Kz.` : '';
    setScanStatus(panel, 'Leitura concluída — revise os campos e complete solicitante/equipe.', `${scanSummary(data)}${currencyHint}`, data.confidence === 'baixa' ? 'warning' : 'success');
    toast('Orçamento lido. Revise os dados antes de adicionar a compra.');
  } catch (error) { setScanStatus(panel, 'Não foi possível ler o orçamento.', error.message, 'warning'); toast(error.message); }
  finally { if (button) { button.disabled = false; button.textContent = '✦ Ler orçamento com IA'; } }
}
async function scanAndFillWorkExpense(panel, form) {
  const file = form.elements.namedItem('document')?.files?.[0]; const button = panel.querySelector('[data-budget-scan]');
  if (button) { button.disabled = true; button.textContent = 'A ler documento…'; }
  setScanStatus(panel, `A analisar ${file?.name || 'documento'}…`, 'A leitura pode levar alguns segundos.');
  try {
    const data = await extractBudgetWithAi(file, 'workExpenses');
    const set = (name, value) => setBudgetField(form, name, value);
    set('reference', data.reference); set('supplier', data.supplier); set('date', data.date); set('project', data.project);
    set('scope', [data.item, data.description].filter(Boolean).join(' · '));
    if (['AOA', 'USD', 'EUR', 'BRL'].includes(data.currency)) set('currency', data.currency); else set('currency', '');
    if (data.validityDays !== null && data.validityDays !== undefined) set('validityDays', data.validityDays);
    if (data.subtotal !== null && data.subtotal !== undefined) set('subtotal', data.subtotal);
    if (data.vat !== null && data.vat !== undefined) set('vat', data.vat);
    if (data.total !== null && data.total !== undefined) set('total', data.total);
    set('paymentTerms', data.paymentTerms);
    const type = form.elements.namedItem('documentType');
    if (type && ['Cotação', 'Fatura', 'Recibo / comprovativo', 'Contrato'].includes(data.documentType)) { type.value = data.documentType; type.dispatchEvent(new Event('change', { bubbles: true })); }
    setScanStatus(panel, 'Leitura concluída — confirme cada campo antes de guardar.', scanSummary(data), data.confidence === 'baixa' ? 'warning' : 'success');
    toast('Orçamento lido. Revise os valores e o IVA antes de guardar.');
  } catch (error) { setScanStatus(panel, 'Não foi possível ler o orçamento.', error.message, 'warning'); toast(error.message); }
  finally { if (button) { button.disabled = false; button.textContent = '✦ Ler orçamento com IA'; } }
}
const renderGenericBeforeBudgetScan = renderGeneric;
renderGeneric = function(id) {
  renderGenericBeforeBudgetScan(id);
  if (id !== 'purchases') return;
  const panel = byId('moduleFormPanel'); const form = byId('genericForm');
  panel?.querySelector('.panel-heading')?.insertAdjacentHTML('afterend', budgetScanPanel('purchases', true));
  const idInput = form?.elements.namedItem('id'); if (idInput) idInput.required = true;
  byId('purchaseScanFile')?.addEventListener('change', event => { const file = event.target.files?.[0]; const scanPanel = panel?.querySelector('.budget-scan-panel'); setScanStatus(scanPanel, file ? `Selecionado: ${file.name}` : 'Nenhum arquivo selecionado.'); });
  panel?.querySelector('[data-budget-scan]')?.addEventListener('click', () => scanAndFillPurchase(panel.querySelector('.budget-scan-panel')));
  const columns = specs.purchases.columns; const docIndex = columns.findIndex(column => column[0] === 'documentName');
  byId('moduleHost').querySelectorAll('.module-data-table tbody tr').forEach((row, index) => {
    const purchase = state.purchases[index]; const cell = row.children[docIndex];
    if (cell && purchase?.documentName) cell.innerHTML = `<button class="mini-action" type="button" data-purchase-document="${esc(purchase.id)}">Baixar orçamento</button>`;
  });
  byId('moduleHost').querySelectorAll('[data-purchase-document]').forEach(button => button.addEventListener('click', async () => {
    if (!remoteMode) return toast('Sua sessão expirou. Entre novamente para baixar o orçamento.');
    try { const response = await fetch(`${apiBase}/api/purchases/${encodeURIComponent(button.dataset.purchaseDocument)}/document`, { credentials: 'include' }); if (!response.ok) { const payload = await response.json().catch(() => ({})); throw new Error(payload.error || 'Documento não encontrado.'); } const blob = await response.blob(); const url = URL.createObjectURL(blob); const anchor = document.createElement('a'); anchor.href = url; anchor.download = state.purchases.find(item => item.id === button.dataset.purchaseDocument)?.documentName || 'orcamento'; anchor.click(); window.setTimeout(() => URL.revokeObjectURL(url), 60000); } catch (error) { toast(error.message || 'Não foi possível baixar o orçamento.'); }
  }));
  form?.addEventListener('submit', async () => {
    const file = byId('purchaseScanFile')?.files?.[0]; if (!file) return;
    const purchaseId = String(form.elements.namedItem('id')?.value || '').trim();
    const purchase = state.purchases.find(item => String(item.id) === purchaseId);
    if (!purchase || !remoteMode) { toast('A compra foi gravada, mas o anexo exige uma sessão conectada ao banco.'); return; }
    try {
      await syncQueue;
      const document = await remoteRequest(`/api/purchases/${encodeURIComponent(purchaseId)}/document`, { method: 'POST', body: JSON.stringify({ fileName: file.name, fileType: file.type, fileBase64: await fileToBase64(file) }) });
      const saved = state.purchases.find(item => String(item.id) === purchaseId); if (saved) saved.documentName = document.document.fileName;
      persist(); renderAll(); switchModule('purchases'); toast('Compra extra e orçamento guardados no sistema.');
    } catch (error) { toast(`Compra gravada; falhou o anexo: ${error.message}`); }
  });
};
const renderWorkExpensesBeforeBudgetScan = renderWorkExpensesCategory;
renderWorkExpensesCategory = function() {
  renderWorkExpensesBeforeBudgetScan();
  const form = byId('workExpenseForm'); if (!form) return;
  const projectInput = form.elements.namedItem('project');
  if (projectInput) {
    projectInput.setAttribute('list', 'workExpenseProjectOptions');
    const projectHint = document.createElement('span'); projectHint.className = 'field-hint';
    projectHint.textContent = 'Ao associar um centro, o projeto será preenchido por ele e ficará bloqueado até limpar o vínculo.';
    projectInput.insertAdjacentElement('afterend', projectHint);
  }
  bindWorkExpenseCostCenterCascade(form);
  const expenseRows = [...byId('moduleHost').querySelectorAll('.work-expenses-table tbody tr')];
  const headerCells = [...(byId('moduleHost').querySelector('.work-expenses-table thead tr')?.cells || [])];
  const provinceHeader = headerCells.find(cell => cell.textContent.trim() === 'Província');
  if (provinceHeader) { const phaseHeader = document.createElement('th'); phaseHeader.textContent = 'Fase'; provinceHeader.before(phaseHeader); }
  expenseRows.forEach((row, index) => {
    const expense = state.workExpenses?.[index];
    if (!expense) { const emptyCell = row.querySelector('[colspan]'); if (emptyCell) emptyCell.colSpan = 13; return; }
    const provinceCell = row.cells[5];
    if (!provinceCell) return;
    const phaseCell = document.createElement('td'); phaseCell.textContent = workExpenseCostCenter(expense, 'costCenterPhase') || '—'; provinceCell.before(phaseCell);
    if (row.cells[3]) row.cells[3].textContent = workExpenseCostCenter(expense, 'costCenterProject') || expense.project || '—';
  });
  const input = form.elements.namedItem('document'); input.accept = budgetScanAccept;
  const currencySelect = form.elements.namedItem('currency');
  if (currencySelect) { currencySelect.insertAdjacentHTML('afterbegin', '<option value="">Selecione a moeda</option>'); currencySelect.required = true; currencySelect.value = ''; }
  const label = input.closest('label'); if (label?.firstChild?.nodeType === Node.TEXT_NODE) label.firstChild.textContent = 'Documento (PDF, imagem ou planilha)';
  form.insertAdjacentHTML('afterbegin', budgetScanPanel('workExpenses'));
  const panel = form.querySelector('.budget-scan-panel');
  form.querySelector('[data-budget-scan]')?.addEventListener('click', () => scanAndFillWorkExpense(panel, form));
  input.addEventListener('change', () => setScanStatus(panel, input.files?.[0] ? `Selecionado: ${input.files[0].name}` : 'Nenhum arquivo selecionado.'));
  byId('moduleHost').querySelectorAll('[data-work-document]').forEach(button => { button.textContent = 'Baixar documento'; });
};
const renderGenericBeforeCostCenterFilters = renderGeneric;
renderGeneric = function(id) {
  renderGenericBeforeCostCenterFilters(id);
  if (id !== 'costCenters') return;
  const panel = byId('moduleHost').querySelector('.module-table');
  const tableScroll = panel?.querySelector('.table-scroll');
  if (!panel || !tableScroll) return;
  const centers = state.costCenters || [];
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('pt-AO');
  const fields = [['project', 'Projeto'], ['phase', 'Fase'], ['province', 'Província']];
  const filterMarkup = fields.map(([key, label]) => {
    const values = [...new Map(centers.map(center => [normalize(center[key]), String(center[key] || '').trim()])).values()].sort((a, b) => a.localeCompare(b, 'pt-AO'));
    return `<label>Filtrar por ${label.toLocaleLowerCase('pt-AO')}<select id="costCenterFilter${key[0].toUpperCase()}${key.slice(1)}"><option value="">Todos</option>${values.map(value => `<option value="${esc(value || '__EMPTY__')}">${esc(value || 'Sem fase')}</option>`).join('')}</select></label>`;
  }).join('');
  tableScroll.insertAdjacentHTML('beforebegin', `<div class="form-row three cost-center-filters">${filterMarkup}</div>`);
  const tableRows = [...panel.querySelectorAll('.module-data-table tbody tr')];
  tableRows.forEach((row, index) => {
    const center = centers[index];
    if (!center) return;
    row.dataset.project = normalize(center.project);
    row.dataset.phase = normalize(center.phase);
    row.dataset.province = normalize(center.province);
  });
  const resultCount = panel.querySelector('.panel-heading p');
  if (resultCount) { resultCount.id = 'costCenterResultCount'; resultCount.setAttribute('aria-live', 'polite'); }
  const updateVisibleCenters = () => {
    const selected = Object.fromEntries(fields.map(([key]) => {
      const value = panel.querySelector(`#costCenterFilter${key[0].toUpperCase()}${key.slice(1)}`)?.value || '';
      return [key, value === '' ? null : normalize(value === '__EMPTY__' ? '' : value)];
    }));
    let visibleCount = 0;
    tableRows.forEach(row => {
      const matches = Boolean(row.dataset.project !== undefined) && fields.every(([key]) => selected[key] === null || row.dataset[key] === selected[key]);
      row.hidden = !matches;
      if (matches && row.dataset.project !== undefined) visibleCount += 1;
    });
    if (resultCount) resultCount.textContent = `${visibleCount} de ${centers.length} registos correspondem aos filtros.`;
  };
  panel.querySelectorAll('.cost-center-filters select').forEach(select => select.addEventListener('change', updateVisibleCenters));
};
const workbookSheetsBeforeCostCenterSnapshots = workbookSheets;
workbookSheets = function() {
  const sheets = workbookSheetsBeforeCostCenterSnapshots();
  const rows = sheets['Gastos de Obra'];
  if (!Array.isArray(rows) || !rows.length) return sheets;
  rows[0].splice(6, 0, 'Fase');
  rows.slice(1).forEach((row, index) => {
    const expense = state.workExpenses?.[index];
    if (!expense) return;
    row[4] = workExpenseCostCenter(expense, 'costCenterProject') || row[4];
    row.splice(6, 0, workExpenseCostCenter(expense, 'costCenterPhase'));
  });
  return sheets;
};
const handleRowActionBeforePurchaseDocument = handleRowAction;
handleRowAction = function(id, index, action) {
  if (id !== 'purchases' || action !== 'delete-row') return handleRowActionBeforePurchaseDocument(id, index, action);
  const record = state.purchases[index]; const label = record?.id || 'selecionado';
  if (!record || !window.confirm(`Excluir o registo ${label}?`)) return;
  state.purchases.splice(index, 1); persist(); renderAll(); switchModule('purchases'); toast('Registo excluído.');
  if (record.documentName && remoteMode) syncQueue.then(() => remoteRequest(`/api/purchases/${encodeURIComponent(record.id)}/document`, { method: 'DELETE' })).catch(() => {});
};
