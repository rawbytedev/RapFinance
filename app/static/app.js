// ─── Translations ─────────────────────────────────────────────────────────────
const T = {
  fr: {
    nav_main:'Principal', nav_manage:'Gestion',
    nav_overview:"Vue d'ensemble", nav_treasury:'Trésorerie', nav_revenues:'Revenus',
    nav_expenses:'Dépenses', nav_invoices:'Factures', nav_branches:'Succursales',
    nav_scenarios:'Scénarios', nav_reports:'Rapports', nav_settings:'Paramètres',
    overview_title:"Vue d'ensemble", overview_sub:'Synthèse consolidée de toutes les succursales',
    stat_balance:'Solde actuel', stat_revenue:'Revenus totaux', stat_expenses:'Dépenses totales',
    stat_net:'Bénéfice net', stat_branches:'Succursales', stat_branches_sub:'Actives',
    vs_prev_month:'vs mois précédent', all_branches:'Toutes les succursales',
    chart_treasury:'Évolution de la trésorerie', chart_exp_dist:'Répartition des dépenses',
    last_6m:'6 derniers mois', forecast_title:'Prévisions & Scénarios',
    forecast_base:'Scénario de base', forecast_proj:'Solde projeté',
    forecast_best:'Meilleur cas', forecast_worst:'Pire cas',
    see_scenarios:'Voir les scénarios', simulate:'Simuler',
    branch_perf:'Performance par succursale', manage:'Gérer',
    th_branch:'Succursale', th_revenue:'Revenus', th_payroll:'Salaires',
    th_other:'Autres coûts', th_net:'Bénéfice net', th_employees:'Employés',
    th_date:'Date', th_period:'Période', th_inflows:'Entrées', th_outflows:'Sorties',
    th_balance:'Solde cumulé', monthly_detail:'Détail mensuel',
    treasury_sub:'Flux de trésorerie et évolution du solde',
    total_in:'Entrées totales', total_out:'Sorties totales',
    revenues_sub:'Suivi des ventes par succursale',
    total_revenues:'Total revenus', nb_sales:'Nombre de ventes',
    avg_sale:'Vente moyenne', best_branch:'Meilleure succursale',
    revenue_trend:'Évolution des revenus', recent_sales:'Ventes récentes',
    th_total:'Total', th_notes:'Notes',
    expenses_sub:'Gestion des coûts par catégorie', total_expenses:'Total dépenses',
    add_expense:'+ Dépense', by_category:'Par catégorie', expense_list:'Liste des dépenses',
    th_description:'Description', th_category:'Catégorie', th_amount:'Montant',
    invoices_sub:'Gestion des factures clients', inv_all:'Montant total',
    inv_paid:'Payées', inv_pending:'En attente', inv_overdue:'En retard',
    invoice_list:'Liste des factures', new_invoice:'+ Nouvelle facture',
    th_number:'N°', th_client:'Client', th_due:'Échéance',
    th_ht:'Montant HT', th_ttc:'Total TTC', th_status:'Statut',
    inv_cancelled:'Annulée', tax_rate:'Taxe (%)',
    branches_sub:'Gestion des sites et équipes', new_branch:'+ Nouvelle succursale',
    tab_sales:'Ventes', tab_employees:'Employés', tab_fields:'Colonnes', tab_manager:'Responsable',
    sale_records:'Registre des ventes', add_row:'+ Ligne', save:'Enregistrer',
    th_name:'Nom', th_position:'Poste', th_salary:'Salaire/mois', th_required:'Requis',
    add_employee:'+ Employé', add_column:'+ Colonne', th_type:'Type',
    type_text:'Texte', type_number:'Nombre', type_date:'Date',
    tab_manager:'Responsable', create_manager:'Créer un compte responsable',
    manager_desc:'Le responsable peut enregistrer des ventes et voir les statistiques de la succursale.',
    scenarios_sub:"Simulez l'impact de vos décisions financières",
    sc_builder:'Constructeur de scénarios', sc_run_name:'Nom de la simulation',
    sc_months:'Durée (mois)', sc_events:'Événements',
    sc_hire:'Nouvelle embauche', sc_fire:'Licenciement',
    sc_restock:'Réapprovisionnement', sc_new_rev:'Nouvelle source de revenu',
    sc_custom:'Personnalisé', add:'+ Ajouter', run_sim:'▶ Lancer la simulation',
    sc_results:'Résultats', sc_history:'Historique',
    th_month:'Mois', th_costs:'Coûts',
    reports_sub:'Exporter et analyser vos données financières',
    report_types:'Types de rapports',
    rpt_revenue:'Revenus', rpt_revenue_d:'Ventes par succursale et par mois',
    rpt_expenses:'Dépenses', rpt_expenses_d:'Coûts par catégorie',
    rpt_payroll:'Paie', rpt_payroll_d:'Salaires et effectifs',
    rpt_invoices:'Facturation', rpt_invoices_d:'Factures et paiements',
    rpt_treasury:'Trésorerie', rpt_treasury_d:'Flux de trésorerie mensuel',
    rpt_full:'Complet', rpt_full_d:'Synthèse complète', dl_csv:'⬇ Télécharger CSV',
    settings_sub:'Gérer votre profil et vos préférences',
    profile_info:'Informations du profil', full_name:'Nom complet',
    business_name:"Nom de l'entreprise", currency:'Devise', language:'Langue',
    save_profile:'Enregistrer le profil', change_pw:'Modifier le mot de passe',
    cur_pw:'Mot de passe actuel', new_pw:'Nouveau mot de passe',
    change_pw_btn:'Changer le mot de passe', account_actions:'Actions du compte',
    logout:'Se déconnecter', branch_name:'Nom', description:'Description',
    cancel:'Annuler', create:'Créer', password:'Mot de passe',
    no_branches:'Aucune succursale. Créez votre première succursale pour commencer.',
    active:'Actif', fired:'Licencié', no_data:'Aucune donnée',
    confirm_delete:'Supprimer cet élément ?', confirm_fire:'Marquer comme licencié ?',
    rows_saved:'ligne(s) enregistrée(s).', no_rows:'Aucune ligne à enregistrer.',
    run_name_ph:'Ex: Plan Q3 2026',
  },
  en: {
    nav_main:'Main', nav_manage:'Management',
    nav_overview:'Overview', nav_treasury:'Treasury', nav_revenues:'Revenue',
    nav_expenses:'Expenses', nav_invoices:'Invoices', nav_branches:'Branches',
    nav_scenarios:'Scenarios', nav_reports:'Reports', nav_settings:'Settings',
    overview_title:'Overview', overview_sub:'Consolidated view across all branches',
    stat_balance:'Current Balance', stat_revenue:'Total Revenue', stat_expenses:'Total Expenses',
    stat_net:'Net Profit', stat_branches:'Branches', stat_branches_sub:'Active',
    vs_prev_month:'vs previous month', all_branches:'All branches',
    chart_treasury:'Treasury Evolution', chart_exp_dist:'Expense Distribution',
    last_6m:'Last 6 months', forecast_title:'Forecasts & Scenarios',
    forecast_base:'Base Scenario', forecast_proj:'Projected Balance',
    forecast_best:'Best Case', forecast_worst:'Worst Case',
    see_scenarios:'View Scenarios', simulate:'Simulate',
    branch_perf:'Branch Performance', manage:'Manage',
    th_branch:'Branch', th_revenue:'Revenue', th_payroll:'Payroll',
    th_other:'Other Costs', th_net:'Net Profit', th_employees:'Employees',
    th_date:'Date', th_period:'Period', th_inflows:'Inflows', th_outflows:'Outflows',
    th_balance:'Cumulative Balance', monthly_detail:'Monthly Detail',
    treasury_sub:'Cash flow and balance evolution',
    total_in:'Total Inflows', total_out:'Total Outflows',
    revenues_sub:'Sales tracking by branch',
    total_revenues:'Total Revenue', nb_sales:'Number of Sales',
    avg_sale:'Average Sale', best_branch:'Top Branch',
    revenue_trend:'Revenue Trend', recent_sales:'Recent Sales',
    th_total:'Total', th_notes:'Notes',
    expenses_sub:'Cost management by category', total_expenses:'Total Expenses',
    add_expense:'+ Expense', by_category:'By Category', expense_list:'Expense List',
    th_description:'Description', th_category:'Category', th_amount:'Amount',
    invoices_sub:'Client invoice management', inv_all:'Total Amount',
    inv_paid:'Paid', inv_pending:'Pending', inv_overdue:'Overdue',
    invoice_list:'Invoice List', new_invoice:'+ New Invoice',
    th_number:'No.', th_client:'Client', th_due:'Due Date',
    th_ht:'Pre-tax', th_ttc:'Total w/tax', th_status:'Status',
    inv_cancelled:'Cancelled', tax_rate:'Tax rate (%)',
    branches_sub:'Manage sites and teams', new_branch:'+ New Branch',
    tab_sales:'Sales', tab_employees:'Employees', tab_fields:'Columns', tab_manager:'Manager',
    sale_records:'Sales Records', add_row:'+ Row', save:'Save',
    th_name:'Name', th_position:'Position', th_salary:'Salary/month', th_required:'Required',
    add_employee:'+ Employee', add_column:'+ Column', th_type:'Type',
    type_text:'Text', type_number:'Number', type_date:'Date',
    create_manager:'Create Manager Account',
    manager_desc:'The manager can record sales and view branch statistics.',
    scenarios_sub:'Simulate the impact of your financial decisions',
    sc_builder:'Scenario Builder', sc_run_name:'Simulation Name',
    sc_months:'Duration (months)', sc_events:'Events',
    sc_hire:'New Hire', sc_fire:'Termination',
    sc_restock:'Restock', sc_new_rev:'New Revenue Source',
    sc_custom:'Custom', add:'+ Add', run_sim:'▶ Run Simulation',
    sc_results:'Results', sc_history:'History',
    th_month:'Month', th_costs:'Costs',
    reports_sub:'Export and analyze your financial data',
    report_types:'Report Types',
    rpt_revenue:'Revenue', rpt_revenue_d:'Sales by branch and month',
    rpt_expenses:'Expenses', rpt_expenses_d:'Costs by category',
    rpt_payroll:'Payroll', rpt_payroll_d:'Salaries and headcount',
    rpt_invoices:'Invoicing', rpt_invoices_d:'Invoices and payments',
    rpt_treasury:'Treasury', rpt_treasury_d:'Monthly cash flow',
    rpt_full:'Complete', rpt_full_d:'Full activity summary', dl_csv:'⬇ Download CSV',
    settings_sub:'Manage your profile and preferences',
    profile_info:'Profile Information', full_name:'Full Name',
    business_name:'Business Name', currency:'Currency', language:'Language',
    save_profile:'Save Profile', change_pw:'Change Password',
    cur_pw:'Current Password', new_pw:'New Password',
    change_pw_btn:'Change Password', account_actions:'Account Actions',
    logout:'Sign Out', branch_name:'Name', description:'Description',
    cancel:'Cancel', create:'Create', password:'Password',
    no_branches:'No branches yet. Create your first branch to get started.',
    active:'Active', fired:'Terminated', no_data:'No data',
    confirm_delete:'Delete this item?', confirm_fire:'Mark as terminated?',
    rows_saved:'row(s) saved.', no_rows:'No rows to save.',
    run_name_ph:'e.g. Q3 Hiring Plan',
  }
};

// ─── State ────────────────────────────────────────────────────────────────────
const state = {
  token: localStorage.getItem('token'),
  role: localStorage.getItem('role'),
  businessName: localStorage.getItem('business_name'),
  userId: localStorage.getItem('user_id'),
  lang: localStorage.getItem('lang') || 'fr',
  currency: localStorage.getItem('currency') || 'FCFA',
  branches: [],
  selectedBranchId: null,
  branchFields: [],
  branchRecords: [],
  pendingRows: [],
  charts: {},
  scenarioItems: [],
  reportData: [],
  reportTitle: '',
  allExpenses: [],
  currentPage: 'overview',
};

if (!state.token) { window.location.href = '/'; }

// ─── i18n ─────────────────────────────────────────────────────────────────────
function t(key) { return (T[state.lang] || T.fr)[key] || key; }

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const txt = t(key);
    if (txt) el.textContent = txt;
  });
}

function setLang(lang) {
  state.lang = lang;
  localStorage.setItem('lang', lang);
  document.getElementById('btn-fr').classList.toggle('active', lang === 'fr');
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  const setLangEl = document.getElementById('set-language');
  if (setLangEl) setLangEl.value = lang;
  applyTranslations();
  // Re-render current page
  navigate(state.currentPage);
}

// ─── API ──────────────────────────────────────────────────────────────────────
async function api(method, path, body = null) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${state.token}` }
  };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(path, opts);
  if (res.status === 401) { logout(); return; }
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || 'Request failed');
  return data;
}

function logout() { localStorage.clear(); window.location.href = '/'; }

// ─── Helpers ──────────────────────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const fmtCur = (n, cur) => {
  const c = cur || state.currency || 'FCFA';
  const num = Math.abs(n || 0);
  const formatted = num.toLocaleString('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  return `${formatted} ${c}`;
};
const fmt = n => fmtCur(n, state.currency);
const fmtDate = s => s ? new Date(s).toLocaleDateString(state.lang === 'fr' ? 'fr-FR' : 'en-US', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

function openModal(id) { $(id).classList.add('open'); }
function closeModal(id) { $(id).classList.remove('open'); }
document.querySelectorAll('.modal-backdrop').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
});

function showAlert(id, msg, type = 'error') {
  const el = $(id);
  if (!el) return;
  el.className = `alert alert-${type}`;
  el.textContent = msg;
  el.style.display = 'block';
}
function hideAlert(id) { const el = $(id); if (el) el.style.display = 'none'; }

function badge(status, map) {
  const m = map || { active: ['badge-green', t('active')], fired: ['badge-red', t('fired')] };
  const [cls, label] = m[status] || ['badge-gray', status];
  return `<span class="badge ${cls}">${label}</span>`;
}

function destroyChart(key) {
  if (state.charts[key]) { state.charts[key].destroy(); delete state.charts[key]; }
}

function pctArrow(pct, invertColor = false) {
  if (pct === null || pct === undefined) return `<span class="stat-change neutral">—</span>`;
  const up = pct >= 0;
  const isGood = invertColor ? !up : up;
  const cls = isGood ? 'up' : 'down';
  const arrow = up ? '▲' : '▼';
  return `<span class="stat-change ${cls}">${arrow} ${Math.abs(pct)}%</span>`;
}

function makeAreaChart(canvasId, labels, datasets) {
  destroyChart(canvasId);
  const ctx = $(canvasId);
  if (!ctx) return;
  state.charts[canvasId] = new Chart(ctx, {
    type: 'line',
    data: { labels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 11 } } },
        y: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 11 }, callback: v => v.toLocaleString('fr-FR') } }
      },
      elements: { line: { tension: 0.4 }, point: { radius: 4, hoverRadius: 6 } }
    }
  });
}

function makeBarChart(canvasId, labels, datasets) {
  destroyChart(canvasId);
  const ctx = $(canvasId);
  if (!ctx) return;
  state.charts[canvasId] = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 11 } } },
        y: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 11 }, callback: v => v.toLocaleString('fr-FR') } }
      }
    }
  });
}

function makeDonut(canvasId, labels, data, colors, legendId, centerValId, centerCurId) {
  destroyChart(canvasId);
  const ctx = $(canvasId);
  if (!ctx) return;
  const total = data.reduce((a, b) => a + b, 0);
  state.charts[canvasId] = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 2, borderColor: '#fff', hoverOffset: 4 }] },
    options: {
      responsive: false, cutout: '65%',
      plugins: { legend: { display: false }, tooltip: {
        callbacks: { label: ctx => ` ${ctx.label}: ${fmt(ctx.raw)} (${total ? Math.round(ctx.raw/total*100) : 0}%)` }
      }}
    }
  });
  if (centerValId) {
    const el = $(centerValId);
    if (el) el.textContent = total >= 1e6 ? (total/1e6).toFixed(1) + ' M' : total.toLocaleString('fr-FR');
  }
  if (centerCurId && $(centerCurId)) $(centerCurId).textContent = state.currency;
  if (legendId) {
    const leg = $(legendId);
    if (leg) {
      leg.innerHTML = labels.map((l, i) => {
        const pct = total ? Math.round(data[i]/total*100) : 0;
        return `<div class="donut-legend-item">
          <span class="donut-legend-dot" style="background:${colors[i]}"></span>
          <span>${l}</span>
          <span class="donut-legend-pct">${pct}%</span>
        </div>`;
      }).join('');
    }
  }
}

// ─── Navigation ───────────────────────────────────────────────────────────────
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const pageEl = $(`page-${page}`);
  if (pageEl) pageEl.classList.add('active');
  const navEl = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (navEl) navEl.classList.add('active');
  state.currentPage = page;

  if (page === 'overview')  loadOverview();
  if (page === 'treasury')  loadTreasury();
  if (page === 'revenues')  loadRevenues();
  if (page === 'expenses')  loadExpenses();
  if (page === 'invoices')  loadInvoices();
  if (page === 'branches')  loadBranches();
  if (page === 'scenarios') loadScenarios();
  if (page === 'reports')   loadReports();
  if (page === 'settings')  loadSettings();
}

// ─── Init ──────────────────────────────────────────────────────────────────────
async function init() {
  try {
    // Apply saved language
    setLang(state.lang);
    document.getElementById('btn-fr').classList.toggle('active', state.lang === 'fr');
    document.getElementById('btn-en').classList.toggle('active', state.lang === 'en');

    const profile = await api('GET', '/settings/profile');
    state.currency = profile.currency || 'FCFA';
    state.lang = profile.language || state.lang;
    localStorage.setItem('currency', state.currency);
    localStorage.setItem('lang', state.lang);
    setLang(state.lang);

    // Sidebar user info
    const name = profile.full_name || profile.email || '—';
    const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    $('user-avatar').textContent = initials || '?';
    $('sidebar-username').textContent = name;
    $('sidebar-business').textContent = profile.business_name || '—';

    // Load branches for filters
    if (profile.role === 'owner') {
      state.branches = await api('GET', '/branches/');
      populateBranchFilters();
    }

    // Set today's date label
    const now = new Date();
    const m = now.toLocaleDateString(state.lang === 'fr' ? 'fr-FR' : 'en-US', { month: 'short', year: 'numeric' });
    if ($('ov-date-label')) $('ov-date-label').textContent = `1 ${m}`;

    navigate('overview');
  } catch (e) {
    console.error('Init error', e);
    logout();
  }
}

function populateBranchFilters() {
  const selectors = ['ov-branch-filter', 'rev-branch-filter'];
  selectors.forEach(id => {
    const sel = $(id);
    if (!sel) return;
    const cur = sel.value;
    sel.innerHTML = `<option value="">${t('all_branches')}</option>` +
      state.branches.map(b => `<option value="${b.id}" ${cur == b.id ? 'selected' : ''}>${b.name}</option>`).join('');
  });
  // Expense modal branch selector
  const expSel = $('mexp-branch');
  if (expSel) {
    expSel.innerHTML = state.branches.map(b => `<option value="${b.id}">${b.name}</option>`).join('');
  }
  const invSel = $('minv-branch');
  if (invSel) {
    invSel.innerHTML = state.branches.map(b => `<option value="${b.id}">${b.name}</option>`).join('');
  }
}

// ─── OVERVIEW ─────────────────────────────────────────────────────────────────
async function loadOverview() {
  try {
    const branchId = $('ov-branch-filter')?.value || '';
    const url = '/dashboard/owner' + (branchId ? `?branch_id=${branchId}` : '');
    const d = await api('GET', url);

    // Stats
    $('ov-balance').textContent = fmt(d.current_balance);
    $('ov-revenue').textContent = fmt(d.total_revenue);
    $('ov-expenses').textContent = fmt(d.total_expenses);
    $('ov-net').textContent = fmt(d.net_profit);
    $('ov-net').className = `stat-value ${d.net_profit >= 0 ? 'amount-pos' : 'amount-neg'}`;
    $('ov-branches').textContent = d.branch_count;

    $('ov-balance-pct').outerHTML = pctArrow(d.pct_balance) + ' ';
    setTimeout(() => {
      if ($('ov-revenue-pct')) $('ov-revenue-pct').outerHTML = pctArrow(d.pct_revenue);
      if ($('ov-expenses-pct')) $('ov-expenses-pct').outerHTML = pctArrow(d.pct_expenses, true);
      if ($('ov-net-pct')) $('ov-net-pct').outerHTML = pctArrow(d.pct_net);
    }, 50);

    // Treasury area chart
    const labels = d.monthly_chart.map(m => m.label);
    makeAreaChart('ov-chart-treasury', labels, [{
      label: t('stat_balance'),
      data: d.monthly_chart.map(m => m.balance),
      borderColor: '#10b981',
      backgroundColor: 'rgba(16,185,129,.12)',
      fill: true
    }]);

    // Donut chart
    const cats = d.expense_categories;
    const COLORS = ['#3d5af1','#10b981','#f59e0b','#8b5cf6'];
    const catLabels = ['Achats','Salaires','Services','Autres'];
    const catVals = [cats.achats, cats.salaires, cats.services, cats.autres];
    makeDonut('ov-donut', catLabels, catVals, COLORS, 'ov-donut-legend', 'ov-donut-val', 'ov-donut-cur');

    // Forecast
    const fc = d.forecast;
    $('ov-fc-sub').textContent = state.lang === 'fr'
      ? `Projection sur ${fc.months} mois` : `${fc.months}-month projection`;
    $('ov-fc-base').textContent = fmt(fc.base);
    $('ov-fc-best').textContent = fmt(fc.best);
    $('ov-fc-worst').textContent = fmt(fc.worst);

    // Branch table
    const tbody = $('ov-branch-tbody');
    tbody.innerHTML = d.branches.length
      ? d.branches.map(b => `<tr>
          <td><strong>${b.branch_name}</strong></td>
          <td class="amount-pos">${fmt(b.total_sales)}</td>
          <td class="amount-neg">${fmt(b.total_payroll)}</td>
          <td class="amount-neg">${fmt(b.total_restock)}</td>
          <td class="${b.net >= 0 ? 'amount-pos' : 'amount-neg'}">${fmt(b.net)}</td>
          <td>${b.employee_count}</td>
        </tr>`).join('')
      : `<tr><td colspan="6" class="text-muted text-sm" style="padding:20px;text-align:center">${t('no_data')}</td></tr>`;
  } catch(e) { console.error('Overview error', e); }
}

// ─── TREASURY ─────────────────────────────────────────────────────────────────
async function loadTreasury() {
  try {
    const d = await api('GET', '/dashboard/owner');
    const chart = d.monthly_chart;
    const totalIn = d.total_revenue;
    const totalOut = d.total_expenses;
    $('tr-balance').textContent = fmt(d.current_balance);
    $('tr-balance').className = `stat-value ${d.current_balance >= 0 ? '' : 'amount-neg'}`;
    $('tr-in').textContent = fmt(totalIn);
    $('tr-out').textContent = fmt(totalOut);
    $('tr-net').textContent = fmt(d.net_profit);
    $('tr-net').className = `stat-value ${d.net_profit >= 0 ? 'amount-pos' : 'amount-neg'}`;

    const labels = chart.map(m => m.label);
    makeAreaChart('tr-chart', labels, [{
      label: t('stat_balance'),
      data: chart.map(m => m.balance),
      borderColor: '#10b981',
      backgroundColor: 'rgba(16,185,129,.12)',
      fill: true,
    }, {
      label: t('stat_revenue'),
      data: chart.map(m => m.revenue),
      borderColor: '#3d5af1',
      backgroundColor: 'rgba(61,90,241,.06)',
      fill: false,
    }]);

    const tbody = $('tr-tbody');
    tbody.innerHTML = chart.map(m => `<tr>
      <td>${m.label}</td>
      <td class="amount-pos">${fmt(m.revenue)}</td>
      <td class="amount-neg">${fmt(m.payroll + m.restock + (m.other||0))}</td>
      <td class="${m.net >= 0 ? 'amount-pos' : 'amount-neg'}">${fmt(m.net)}</td>
      <td class="fw-700">${fmt(m.balance)}</td>
    </tr>`).join('') || `<tr><td colspan="5" class="text-muted text-sm" style="padding:20px;text-align:center">${t('no_data')}</td></tr>`;
  } catch(e) { console.error('Treasury error', e); }
}

// ─── REVENUES ─────────────────────────────────────────────────────────────────
async function loadRevenues() {
  try {
    const all = await api('GET', '/dashboard/all-sales');
    const branchFilter = $('rev-branch-filter')?.value;
    const filtered = branchFilter
      ? all.filter(r => {
          const b = state.branches.find(x => x.id == branchFilter);
          return b && r.branch === b.name;
        })
      : all;

    const total = filtered.reduce((s, r) => s + r.total, 0);
    const avg = filtered.length ? total / filtered.length : 0;
    const byBranch = {};
    filtered.forEach(r => { byBranch[r.branch] = (byBranch[r.branch] || 0) + r.total; });
    const bestBranch = Object.entries(byBranch).sort((a,b) => b[1]-a[1])[0];

    $('rev-total').textContent = fmt(total);
    $('rev-count').textContent = filtered.length;
    $('rev-avg').textContent = fmt(avg);
    $('rev-best').textContent = bestBranch ? bestBranch[0] : '—';

    // Chart by month
    const monthMap = {};
    filtered.forEach(r => {
      const key = new Date(r.date).toLocaleDateString(state.lang === 'fr' ? 'fr-FR' : 'en-US', { month: 'short', year: 'numeric' });
      monthMap[key] = (monthMap[key] || 0) + r.total;
    });
    const mLabels = Object.keys(monthMap).slice(-6);
    const mData = mLabels.map(k => monthMap[k]);
    makeAreaChart('rev-chart', mLabels, [{
      label: t('stat_revenue'),
      data: mData,
      borderColor: '#3d5af1',
      backgroundColor: 'rgba(61,90,241,.1)',
      fill: true
    }]);

    const tbody = $('rev-tbody');
    tbody.innerHTML = filtered.slice(0, 50).map(r => `<tr>
      <td>${fmtDate(r.date)}</td>
      <td>${r.branch}</td>
      <td class="fw-700 amount-pos">${fmt(r.total)}</td>
      <td class="text-muted text-sm">${r.notes || '—'}</td>
    </tr>`).join('') || `<tr><td colspan="4" class="text-muted text-sm" style="padding:20px;text-align:center">${t('no_data')}</td></tr>`;
  } catch(e) { console.error('Revenues error', e); }
}

// ─── EXPENSES ─────────────────────────────────────────────────────────────────
async function loadExpenses() {
  try {
    const d = await api('GET', '/expenses/summary/owner');
    state.allExpenses = d.details || [];

    $('exp-total').textContent = fmt(d.total);
    $('exp-achats').textContent = fmt(d.categories.achats);
    $('exp-salaires').textContent = fmt(d.categories.salaires);
    $('exp-services').textContent = fmt(d.categories.services);
    $('exp-autres').textContent = fmt(d.categories.autres);

    const cats = d.categories;
    const COLORS = ['#3d5af1','#10b981','#f59e0b','#8b5cf6'];
    const labels = ['Achats','Salaires','Services','Autres'];
    const vals = [cats.achats, cats.salaires, cats.services, cats.autres];
    makeDonut('exp-donut', labels, vals, COLORS, 'exp-donut-legend', 'exp-donut-val', null);

    // Category bars
    const total = vals.reduce((a,b) => a+b, 0);
    $('exp-bars').innerHTML = labels.map((l, i) => {
      const pct = total ? Math.round(vals[i] / total * 100) : 0;
      return `<div class="category-bar-item">
        <div class="category-bar-header"><span>${l}</span><span>${fmt(vals[i])} (${pct}%)</span></div>
        <div class="category-bar-track"><div class="category-bar-fill" style="width:${pct}%;background:${COLORS[i]}"></div></div>
      </div>`;
    }).join('');

    // List
    const tbody = $('exp-tbody');
    tbody.innerHTML = state.allExpenses.length
      ? state.allExpenses.map(e => `<tr>
          <td>${fmtDate(e.date)}</td>
          <td>${e.branch || '—'}</td>
          <td>${e.description}</td>
          <td><span class="badge badge-blue">${e.category}</span></td>
          <td class="fw-700 amount-neg">${fmt(e.amount)}</td>
          <td><button class="btn btn-danger btn-sm" onclick="deleteExpense(${e.id})">${state.lang==='fr'?'Supprimer':'Delete'}</button></td>
        </tr>`).join('')
      : `<tr><td colspan="6" class="text-muted text-sm" style="padding:20px;text-align:center">${t('no_data')}</td></tr>`;
  } catch(e) { console.error('Expenses error', e); }
}

function openExpenseModal() {
  populateBranchFilters();
  $('mexp-date').value = new Date().toISOString().slice(0,10);
  hideAlert('mexp-err');
  openModal('modal-expense');
}

async function createExpense() {
  hideAlert('mexp-err');
  const amount = parseFloat($('mexp-amount').value);
  if (!$('mexp-desc').value.trim()) return showAlert('mexp-err', state.lang==='fr'?'Description requise.':'Description required.');
  if (isNaN(amount) || amount <= 0) return showAlert('mexp-err', state.lang==='fr'?'Montant invalide.':'Invalid amount.');
  const branchId = parseInt($('mexp-branch').value);
  if (!branchId) return showAlert('mexp-err', state.lang==='fr'?'Sélectionnez une succursale.':'Select a branch.');
  try {
    await api('POST', '/expenses/', {
      branch_id: branchId,
      date: $('mexp-date').value,
      description: $('mexp-desc').value.trim(),
      category: $('mexp-cat').value,
      amount,
      notes: $('mexp-notes').value.trim() || null
    });
    closeModal('modal-expense');
    $('mexp-desc').value = ''; $('mexp-amount').value = ''; $('mexp-notes').value = '';
    loadExpenses();
  } catch(e) { showAlert('mexp-err', e.message); }
}

async function deleteExpense(id) {
  if (!confirm(t('confirm_delete'))) return;
  try { await api('DELETE', `/expenses/${id}`); loadExpenses(); }
  catch(e) { alert(e.message); }
}

// ─── INVOICES ─────────────────────────────────────────────────────────────────
async function loadInvoices() {
  try {
    const invs = await api('GET', '/invoices/');
    const total = invs.reduce((s,i) => s + i.total_with_tax, 0);
    const paid = invs.filter(i => i.status === 'paid').reduce((s,i) => s + i.total_with_tax, 0);
    const pending = invs.filter(i => i.status === 'pending').reduce((s,i) => s + i.total_with_tax, 0);
    const overdue = invs.filter(i => i.status === 'overdue').reduce((s,i) => s + i.total_with_tax, 0);
    $('inv-total').textContent = fmt(total);
    $('inv-paid').textContent = fmt(paid);
    $('inv-pending').textContent = fmt(pending);
    $('inv-overdue').textContent = fmt(overdue);

    const statusLabel = { paid: ['badge-green', t('inv_paid')], pending: ['badge-orange', t('inv_pending')], overdue: ['badge-red', t('inv_overdue')], cancelled: ['badge-gray', t('inv_cancelled')] };
    const tbody = $('inv-tbody');
    tbody.innerHTML = invs.length
      ? invs.map(i => {
          const [cls, lbl] = statusLabel[i.status] || ['badge-gray', i.status];
          return `<tr>
            <td class="fw-700">${i.number}</td>
            <td>${i.client_name}</td>
            <td>${fmtDate(i.date)}</td>
            <td>${i.due_date ? fmtDate(i.due_date) : '—'}</td>
            <td>${fmt(i.amount)}</td>
            <td class="fw-700">${fmt(i.total_with_tax)}</td>
            <td><span class="badge ${cls}">${lbl}</span></td>
            <td class="td-actions">
              ${i.status !== 'paid' ? `<button class="btn btn-success btn-sm" onclick="markInvoicePaid(${i.id})">${state.lang==='fr'?'Payée':'Mark Paid'}</button>` : ''}
              <button class="btn btn-danger btn-sm" onclick="deleteInvoice(${i.id})">${state.lang==='fr'?'Suppr.':'Del'}</button>
            </td>
          </tr>`;
        }).join('')
      : `<tr><td colspan="8" class="text-muted text-sm" style="padding:20px;text-align:center">${t('no_data')}</td></tr>`;
  } catch(e) { console.error('Invoices error', e); }
}

function openInvoiceModal() {
  populateBranchFilters();
  $('minv-date').value = new Date().toISOString().slice(0,10);
  hideAlert('minv-err');
  openModal('modal-invoice');
}

async function createInvoice() {
  hideAlert('minv-err');
  const amount = parseFloat($('minv-amount').value);
  if (!$('minv-client').value.trim()) return showAlert('minv-err', state.lang==='fr'?'Nom du client requis.':'Client name required.');
  if (isNaN(amount) || amount <= 0) return showAlert('minv-err', state.lang==='fr'?'Montant invalide.':'Invalid amount.');
  const branchId = parseInt($('minv-branch').value);
  if (!branchId) return showAlert('minv-err', state.lang==='fr'?'Sélectionnez une succursale.':'Select a branch.');
  try {
    await api('POST', '/invoices/', {
      branch_id: branchId,
      number: $('minv-number').value.trim() || null,
      client_name: $('minv-client').value.trim(),
      client_email: $('minv-email').value.trim() || null,
      date: $('minv-date').value,
      due_date: $('minv-due').value || null,
      amount,
      tax_rate: parseFloat($('minv-tax').value) || 0,
      status: $('minv-status').value,
      notes: $('minv-notes').value.trim() || null
    });
    closeModal('modal-invoice');
    ['minv-number','minv-client','minv-email','minv-amount','minv-notes'].forEach(id => { const el=$(id); if(el) el.value=''; });
    $('minv-tax').value = '0';
    loadInvoices();
  } catch(e) { showAlert('minv-err', e.message); }
}

async function markInvoicePaid(id) {
  try { await api('PUT', `/invoices/${id}`, { status: 'paid' }); loadInvoices(); }
  catch(e) { alert(e.message); }
}

async function deleteInvoice(id) {
  if (!confirm(t('confirm_delete'))) return;
  try { await api('DELETE', `/invoices/${id}`); loadInvoices(); }
  catch(e) { alert(e.message); }
}

// ─── BRANCHES ─────────────────────────────────────────────────────────────────
async function loadBranches() {
  try {
    state.branches = await api('GET', '/branches/');
    renderBranchCards();
    if (state.selectedBranchId) {
      openBranchDetail(state.selectedBranchId);
    } else {
      $('branch-panel').style.display = 'none';
    }
  } catch(e) { console.error(e); }
}

function renderBranchCards() {
  const container = $('branch-cards');
  if (!state.branches.length) {
    container.innerHTML = `<div class="empty"><p>${t('no_branches')}</p></div>`;
    return;
  }
  container.innerHTML = state.branches.map(b => `
    <div class="branch-card ${state.selectedBranchId === b.id ? 'selected' : ''}" onclick="openBranchDetail(${b.id})">
      <div class="branch-card-name">${b.name}</div>
      <div class="branch-card-meta">${b.description || '—'}</div>
      <div style="margin-top:10px;display:flex;gap:6px">
        <button class="btn btn-danger btn-sm" onclick="event.stopPropagation();deleteBranch(${b.id})">${state.lang==='fr'?'Supprimer':'Delete'}</button>
      </div>
    </div>`).join('');
}

async function createBranch() {
  hideAlert('mb-err');
  const name = $('mb-name').value.trim();
  if (!name) return showAlert('mb-err', state.lang==='fr'?'Nom requis.':'Name required.');
  try {
    const b = await api('POST', '/branches/', { name, description: $('mb-desc').value.trim() });
    state.branches.push(b);
    closeModal('modal-branch');
    $('mb-name').value = ''; $('mb-desc').value = '';
    populateBranchFilters();
    renderBranchCards();
  } catch(e) { showAlert('mb-err', e.message); }
}

async function deleteBranch(id) {
  if (!confirm(t('confirm_delete'))) return;
  try {
    await api('DELETE', `/branches/${id}`);
    state.branches = state.branches.filter(b => b.id !== id);
    if (state.selectedBranchId === id) { state.selectedBranchId = null; $('branch-panel').style.display = 'none'; }
    renderBranchCards();
  } catch(e) { alert(e.message); }
}

async function openBranchDetail(branchId) {
  state.selectedBranchId = branchId;
  renderBranchCards();
  $('branch-panel').style.display = 'block';
  const branch = state.branches.find(b => b.id === branchId);
  if ($('sale-title')) $('sale-title').textContent = `${t('sale_records')} — ${branch?.name || ''}`;
  switchBranchTab('sales');
}

function switchBranchTab(tab) {
  ['sales','employees','fields','manager'].forEach(t => {
    const el = $(`btab-${t}`);
    const btn = $(`btab-btn-${t}`);
    if (el) el.style.display = t === tab ? 'block' : 'none';
    if (btn) btn.classList.toggle('active', t === tab);
  });
  const id = state.selectedBranchId;
  if (tab === 'sales') loadSaleTable(id);
  if (tab === 'employees') loadEmployeeTable(id);
  if (tab === 'fields') loadFieldsTable(id);
  if (tab === 'manager') loadManagerTab(id);
}

// ─── SALE TABLE ───────────────────────────────────────────────────────────────
async function loadSaleTable(branchId) {
  try {
    state.branchFields = await api('GET', `/sales/fields/${branchId}`);
    state.branchRecords = await api('GET', `/sales/records/${branchId}`);
    state.pendingRows = [];
    renderSaleTable();
  } catch(e) { console.error(e); }
}

function renderSaleTable() {
  const fields = state.branchFields;
  const thead = $('sale-thead');
  const tbody = $('sale-tbody');
  if (!thead || !tbody) return;

  thead.innerHTML = `<th>${t('th_date')}</th>` +
    fields.map(f => `<th>${f.name}${f.required?' *':''}</th>`).join('') +
    `<th>${t('th_total')}</th><th>${t('th_notes')}</th><th></th>`;

  const existing = state.branchRecords.map(r => `<tr>
    <td><input type="date" value="${r.date.substring(0,10)}" disabled style="min-width:110px"></td>
    ${fields.map(f => `<td><input type="${f.field_type==='number'?'number':f.field_type==='date'?'date':'text'}" value="${(r.data[f.name]||'')}" disabled></td>`).join('')}
    <td><input type="number" value="${r.total}" disabled></td>
    <td><input type="text" value="${r.notes||''}" disabled></td>
    <td class="action-cell"><button class="btn-icon" onclick="deleteRecord(${r.id})">🗑</button></td>
  </tr>`).join('');

  const pending = state.pendingRows.map((row, i) => `<tr class="new-row">
    <td><input type="date" class="pr-date" data-i="${i}" value="${row.date}"></td>
    ${fields.map((f, fi) => `<td><input type="${f.field_type==='number'?'number':f.field_type==='date'?'date':'text'}" class="pr-field" data-i="${i}" data-fi="${fi}" value="${row.data[f.name]||''}" placeholder="${f.name}"></td>`).join('')}
    <td><input type="number" class="pr-total" data-i="${i}" value="${row.total}" step="0.01"></td>
    <td><input type="text" class="pr-notes" data-i="${i}" value="${row.notes}"></td>
    <td class="action-cell"><button class="btn-icon" onclick="removePendingRow(${i})">✕</button></td>
  </tr>`).join('');

  tbody.innerHTML = existing + pending;
  bindPendingInputs();
}

function bindPendingInputs() {
  document.querySelectorAll('.pr-date').forEach(el => { el.oninput = () => { state.pendingRows[el.dataset.i].date = el.value; }; });
  document.querySelectorAll('.pr-field').forEach(el => {
    el.oninput = () => {
      const row = state.pendingRows[el.dataset.i];
      const field = state.branchFields[el.dataset.fi];
      row.data[field.name] = el.value;
      if (['total','Total'].includes(field.name)) row.total = parseFloat(el.value) || 0;
    };
  });
  document.querySelectorAll('.pr-total').forEach(el => { el.oninput = () => { state.pendingRows[el.dataset.i].total = parseFloat(el.value) || 0; }; });
  document.querySelectorAll('.pr-notes').forEach(el => { el.oninput = () => { state.pendingRows[el.dataset.i].notes = el.value; }; });
}

function addSaleRow() {
  const today = new Date().toISOString().substring(0, 10);
  state.pendingRows.push({ date: today, data: {}, total: 0, notes: '' });
  renderSaleTable();
  const rows = document.querySelectorAll('.new-row');
  if (rows.length) rows[rows.length - 1].querySelector('input')?.focus();
}

function removePendingRow(i) { state.pendingRows.splice(i, 1); renderSaleTable(); }

async function saveSales() {
  const branchId = state.selectedBranchId;
  if (!branchId) return;
  if (!state.pendingRows.length) return alert(t('no_rows'));
  let saved = 0;
  for (const row of state.pendingRows) {
    try {
      await api('POST', '/sales/records', {
        branch_id: branchId,
        date: row.date ? new Date(row.date).toISOString() : new Date().toISOString(),
        data: row.data, total: row.total, notes: row.notes || null
      });
      saved++;
    } catch(e) { console.error(e); }
  }
  await loadSaleTable(branchId);
  alert(`${saved} ${t('rows_saved')}`);
}

async function deleteRecord(id) {
  if (!confirm(t('confirm_delete'))) return;
  try { await api('DELETE', `/sales/records/${id}`); await loadSaleTable(state.selectedBranchId); }
  catch(e) { alert(e.message); }
}

// ─── EMPLOYEES ────────────────────────────────────────────────────────────────
async function loadEmployeeTable(branchId) {
  try {
    const emps = await api('GET', `/employees/${branchId}`);
    const tbody = $('emp-tbody');
    tbody.innerHTML = emps.length
      ? emps.map(e => `<tr>
          <td><strong>${e.name}</strong></td>
          <td>${e.position || '—'}</td>
          <td class="fw-700">${fmt(e.salary)}</td>
          <td>${badge(e.status, { active: ['badge-green', t('active')], fired: ['badge-red', t('fired')] })}</td>
          <td class="td-actions">
            ${e.status === 'active' ? `<button class="btn btn-secondary btn-sm" onclick="fireEmployee(${e.id},${branchId})">${state.lang==='fr'?'Licencier':'Fire'}</button>` : ''}
            <button class="btn btn-danger btn-sm" onclick="deleteEmployee(${e.id},${branchId})">${state.lang==='fr'?'Suppr.':'Remove'}</button>
          </td>
        </tr>`).join('')
      : `<tr><td colspan="5" class="text-muted text-sm" style="padding:16px;text-align:center">${t('no_data')}</td></tr>`;
  } catch(e) { console.error(e); }
}

async function createEmployee() {
  hideAlert('me-err');
  const name = $('me-name').value.trim();
  const salary = parseFloat($('me-salary').value);
  if (!name) return showAlert('me-err', state.lang==='fr'?'Nom requis.':'Name required.');
  if (isNaN(salary) || salary < 0) return showAlert('me-err', state.lang==='fr'?'Salaire invalide.':'Invalid salary.');
  try {
    await api('POST', '/employees/', { branch_id: state.selectedBranchId, name, position: $('me-position').value.trim(), salary });
    closeModal('modal-employee');
    $('me-name').value = ''; $('me-position').value = ''; $('me-salary').value = '';
    loadEmployeeTable(state.selectedBranchId);
  } catch(e) { showAlert('me-err', e.message); }
}

async function fireEmployee(id, branchId) {
  if (!confirm(t('confirm_fire'))) return;
  try { await api('PUT', `/employees/${id}`, { status: 'fired' }); loadEmployeeTable(branchId); }
  catch(e) { alert(e.message); }
}

async function deleteEmployee(id, branchId) {
  if (!confirm(t('confirm_delete'))) return;
  try { await api('DELETE', `/employees/${id}`); loadEmployeeTable(branchId); }
  catch(e) { alert(e.message); }
}

// ─── SALE FIELDS ──────────────────────────────────────────────────────────────
async function loadFieldsTable(branchId) {
  try {
    const fields = await api('GET', `/sales/fields/${branchId}`);
    const tbody = $('fields-tbody');
    tbody.innerHTML = fields.length
      ? fields.map(f => `<tr>
          <td><strong>${f.name}</strong></td>
          <td>${f.field_type}</td>
          <td>${f.required ? `<span class="badge badge-blue">${t('th_required')}</span>` : '—'}</td>
          <td><button class="btn btn-danger btn-sm" onclick="deleteField(${f.id},${branchId})" ${f.required?'disabled':''}>${state.lang==='fr'?'Suppr.':'Remove'}</button></td>
        </tr>`).join('')
      : `<tr><td colspan="4" class="text-muted text-sm" style="padding:16px;text-align:center">${t('no_data')}</td></tr>`;
  } catch(e) { console.error(e); }
}

async function createField() {
  hideAlert('mf-err');
  const name = $('mf-name').value.trim();
  if (!name) return showAlert('mf-err', state.lang==='fr'?'Nom requis.':'Name required.');
  try {
    await api('POST', '/sales/fields', { branch_id: state.selectedBranchId, name, field_type: $('mf-type').value, required: $('mf-req').checked, order_index: 99 });
    closeModal('modal-field');
    $('mf-name').value = ''; $('mf-req').checked = false;
    loadFieldsTable(state.selectedBranchId);
  } catch(e) { showAlert('mf-err', e.message); }
}

async function deleteField(id, branchId) {
  if (!confirm(t('confirm_delete'))) return;
  try { await api('DELETE', `/sales/fields/${id}`); loadFieldsTable(branchId); }
  catch(e) { alert(e.message); }
}

// ─── MANAGER TAB ──────────────────────────────────────────────────────────────
async function loadManagerTab(branchId) {
  const branch = state.branches.find(b => b.id === branchId);
  const info = $('manager-info');
  if (!info) return;
  if (branch && branch.manager_user_id) {
    info.innerHTML = `<div class="alert alert-info">${state.lang==='fr'?'Un compte responsable existe déjà pour cette succursale.':'A manager account already exists for this branch.'}</div>`;
  } else {
    info.innerHTML = `
      <p class="text-muted text-sm mb-4">${t('manager_desc')}</p>
      <button class="btn btn-primary" onclick="openModal('modal-manager')" data-i18n="create_manager">${t('create_manager')}</button>`;
  }
}

async function createManager() {
  hideAlert('mgr-err');
  const email = $('mgr-email').value.trim();
  const password = $('mgr-pw').value;
  if (!email) return showAlert('mgr-err', 'Email requis.');
  if (password.length < 6) return showAlert('mgr-err', state.lang==='fr'?'Mot de passe: 6 caractères minimum.':'Password: min 6 characters.');
  try {
    await api('POST', `/branches/${state.selectedBranchId}/manager`, { email, password });
    closeModal('modal-manager');
    $('mgr-email').value = ''; $('mgr-pw').value = '';
    state.branches = await api('GET', '/branches/');
    loadManagerTab(state.selectedBranchId);
    alert(state.lang==='fr'?'Compte responsable créé.':'Manager account created.');
  } catch(e) { showAlert('mgr-err', e.message); }
}

// ─── SCENARIOS ────────────────────────────────────────────────────────────────
function loadScenarios() { renderScenarioList(); loadScenarioHistory(); }

function addScenarioItem() {
  const type = $('sc-type-select').value;
  state.scenarioItems.push({ name: '', scenario_type: type, params: {} });
  renderScenarioList();
}

function removeScenarioItem(i) { state.scenarioItems.splice(i, 1); renderScenarioList(); }

function renderScenarioList() {
  const container = $('sc-list');
  if (!container) return;
  if (!state.scenarioItems.length) {
    container.innerHTML = `<p class="text-muted text-sm">${state.lang==='fr'?'Aucun événement ajouté.':'No events added.'}</p>`;
    return;
  }
  const typeLabel = { new_hire: t('sc_hire'), fire_employee: t('sc_fire'), restock: t('sc_restock'), new_revenue: t('sc_new_rev'), custom: t('sc_custom') };
  container.innerHTML = state.scenarioItems.map((sc, i) => {
    let fields = '';
    if (sc.scenario_type === 'new_hire') {
      fields = `<div class="form-group"><label>${state.lang==='fr'?'Nom':'Name'}</label><input type="text" oninput="updateSc(${i},'name',this.value)" value="${sc.params.name||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Salaire/mois':'Salary/mo'}</label><input type="number" oninput="updateSc(${i},'salary',+this.value)" value="${sc.params.salary||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Mois de début':'Start Month'}</label><input type="number" min="1" oninput="updateSc(${i},'start_month',+this.value)" value="${sc.params.start_month||1}"></div>`;
    } else if (sc.scenario_type === 'fire_employee') {
      fields = `<div class="form-group"><label>${state.lang==='fr'?'Nom':'Name'}</label><input type="text" oninput="updateSc(${i},'name',this.value)" value="${sc.params.name||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Salaire économisé':'Saved Salary'}</label><input type="number" oninput="updateSc(${i},'salary',+this.value)" value="${sc.params.salary||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Mois':'Month'}</label><input type="number" min="1" oninput="updateSc(${i},'start_month',+this.value)" value="${sc.params.start_month||1}"></div>`;
    } else if (sc.scenario_type === 'restock') {
      fields = `<div class="form-group"><label>${state.lang==='fr'?'Produit':'Product'}</label><input type="text" oninput="updateSc(${i},'name',this.value)" value="${sc.params.name||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Coût/mois':'Cost/mo'}</label><input type="number" oninput="updateSc(${i},'cost',+this.value)" value="${sc.params.cost||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Rev. min':'Min Rev'}</label><input type="number" oninput="updateSc(${i},'min_sold',+this.value)" value="${sc.params.min_sold||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Rev. max':'Max Rev'}</label><input type="number" oninput="updateSc(${i},'max_sold',+this.value)" value="${sc.params.max_sold||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Mois':'Month'}</label><input type="number" min="1" oninput="updateSc(${i},'start_month',+this.value)" value="${sc.params.start_month||1}"></div>`;
    } else if (sc.scenario_type === 'new_revenue') {
      fields = `<div class="form-group"><label>${state.lang==='fr'?'Source':'Source'}</label><input type="text" oninput="updateSc(${i},'name',this.value)" value="${sc.params.name||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Montant/mois':'Amount/mo'}</label><input type="number" oninput="updateSc(${i},'amount',+this.value)" value="${sc.params.amount||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Mois de début':'Start Month'}</label><input type="number" min="1" oninput="updateSc(${i},'start_month',+this.value)" value="${sc.params.start_month||1}"></div>`;
    } else {
      fields = `<div class="form-group"><label>${state.lang==='fr'?'Nom':'Name'}</label><input type="text" oninput="updateSc(${i},'name',this.value)" value="${sc.params.name||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Rev. delta/mois':'Rev. delta/mo'}</label><input type="number" oninput="updateSc(${i},'revenue_delta',+this.value)" value="${sc.params.revenue_delta||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Coût delta/mois':'Cost delta/mo'}</label><input type="number" oninput="updateSc(${i},'cost_delta',+this.value)" value="${sc.params.cost_delta||''}"></div>
        <div class="form-group"><label>${state.lang==='fr'?'Mois':'Month'}</label><input type="number" min="1" oninput="updateSc(${i},'start_month',+this.value)" value="${sc.params.start_month||1}"></div>`;
    }
    return `<div class="scenario-item">
      <div class="scenario-item-header">
        <span class="badge badge-blue">${typeLabel[sc.scenario_type]||sc.scenario_type}</span>
        <button class="scenario-remove" onclick="removeScenarioItem(${i})">✕</button>
      </div>
      <div class="scenario-fields">${fields}</div>
    </div>`;
  }).join('');
}

function updateSc(i, key, val) { state.scenarioItems[i].params[key] = val; }

async function runScenario() {
  if (!state.scenarioItems.length) return alert(state.lang==='fr'?'Ajoutez au moins un événement.':'Add at least one event.');
  const months = parseInt($('sc-months').value) || 6;
  const runName = $('sc-run-name').value.trim() || (state.lang==='fr'?'Simulation':'Simulation');
  const scenarios = state.scenarioItems.map(sc => ({
    name: sc.params.name || sc.scenario_type,
    scenario_type: sc.scenario_type,
    params: sc.params
  }));
  try {
    const result = await api('POST', '/scenario/run', { run_name: runName, months, scenarios });
    displayScenarioResults(result);
  } catch(e) { alert(e.message); }
}

function displayScenarioResults(result) {
  $('sc-result-card').style.display = 'block';
  $('sc-result-title').textContent = result.run_name || t('sc_results');
  const ul = $('sc-impact-list');
  ul.innerHTML = (result.impact_summary || []).map(s => `<li>${s}</li>`).join('') || `<li>${t('no_data')}</li>`;

  const projs = result.projections || [];
  const labels = projs.map(p => `${state.lang==='fr'?'Mois':'Month'} ${p.month}`);
  makeAreaChart('sc-chart', labels, [{
    label: t('stat_balance'),
    data: projs.map(p => p.cumulative_balance),
    borderColor: '#3d5af1',
    backgroundColor: 'rgba(61,90,241,.1)',
    fill: true
  }]);

  $('sc-result-tbody').innerHTML = projs.map(p => {
    const costs = p.costs != null ? p.costs : ((p.payroll || 0) + (p.restock_cost || 0) + (p.other_costs || 0));
    return `<tr>
      <td>${p.label || ((state.lang==='fr'?'Mois':'Month') + ' ' + p.month)}</td>
      <td class="amount-pos">${fmt(p.revenue)}</td>
      <td class="amount-neg">${fmt(costs)}</td>
      <td class="${p.net >= 0 ? 'amount-pos' : 'amount-neg'}">${fmt(p.net)}</td>
      <td class="fw-700">${fmt(p.cumulative_balance)}</td>
    </tr>`;
  }).join('');
}

async function loadScenarioHistory() {
  try {
    const runs = await api('GET', '/scenario/history');
    const container = $('sc-history');
    if (!container) return;
    if (!runs.length) {
      container.innerHTML = `<p class="text-muted text-sm">${t('no_data')}</p>`;
      return;
    }
    container.innerHTML = runs.slice(0, 5).map(r => `
      <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #f1f5f9;font-size:.875rem">
        <div>
          <strong>${r.name || (state.lang==='fr'?'Simulation':'Simulation')}</strong>
          <div class="text-muted text-sm">${fmtDate(r.created_at)} · ${r.scenario_count} ${state.lang==='fr'?'scénario(s)':'scenario(s)'}</div>
        </div>
        <button class="btn-link" onclick="loadHistoryRun(${r.id})">${state.lang==='fr'?'Voir':'View'} →</button>
      </div>`).join('');
  } catch(e) { console.error(e); }
}

async function loadHistoryRun(id) {
  try {
    const r = await api('GET', `/scenario/run/${id}`);
    if (r.result) displayScenarioResults(r.result);
  } catch(e) { alert(e.message); }
}

// ─── REPORTS ──────────────────────────────────────────────────────────────────
function loadReports() { $('rpt-preview').style.display = 'none'; }

async function exportReport(type) {
  try {
    let rows = [], headers = [], title = '';
    if (type === 'revenue') {
      const data = await api('GET', '/dashboard/all-sales');
      headers = [t('th_branch'), t('th_date'), t('th_total'), t('th_notes')];
      rows = data.map(r => [r.branch, fmtDate(r.date), r.total, r.notes || '']);
      title = t('rpt_revenue');
    } else if (type === 'payroll' || type === 'expenses') {
      const data = await api('GET', '/expenses/summary/owner');
      headers = [t('th_branch'), t('th_date'), t('th_description'), t('th_category'), t('th_amount')];
      rows = (data.details || []).map(e => [e.branch, fmtDate(e.date), e.description, e.category, e.amount]);
      title = type === 'payroll' ? t('rpt_payroll') : t('rpt_expenses');
    } else if (type === 'invoices') {
      const data = await api('GET', '/invoices/');
      headers = [t('th_number'), t('th_client'), t('th_date'), t('th_due'), t('th_ht'), t('th_ttc'), t('th_status')];
      rows = data.map(i => [i.number, i.client_name, fmtDate(i.date), i.due_date ? fmtDate(i.due_date) : '—', i.amount, i.total_with_tax, i.status]);
      title = t('rpt_invoices');
    } else if (type === 'treasury' || type === 'full') {
      const data = await api('GET', '/dashboard/owner');
      headers = [t('th_period'), t('th_inflows'), t('th_outflows'), t('th_net'), t('th_balance')];
      rows = data.monthly_chart.map(m => [m.label, m.revenue, m.payroll + m.restock + (m.other||0), m.net, m.balance]);
      title = type === 'full' ? t('rpt_full') : t('rpt_treasury');
    }
    state.reportData = rows;
    state.reportHeaders = headers;
    state.reportTitle = title;
    renderReportPreview(headers, rows, title);
  } catch(e) { alert(e.message); }
}

function renderReportPreview(headers, rows, title) {
  $('rpt-preview').style.display = 'block';
  $('rpt-preview-title').textContent = title;
  const tbl = $('rpt-table');
  tbl.innerHTML = `<thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>`;
  $('rpt-preview').scrollIntoView({ behavior: 'smooth' });
}

function downloadCSV() {
  const headers = state.reportHeaders || [];
  const rows = state.reportData || [];
  const csv = [headers.join(','), ...rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(','))].join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = `${state.reportTitle || 'rapport'}_${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
}

// ─── SETTINGS ─────────────────────────────────────────────────────────────────
async function loadSettings() {
  try {
    const p = await api('GET', '/settings/profile');
    $('set-fullname').value = p.full_name || '';
    $('set-email').value = p.email || '';
    $('set-business').value = p.business_name || '';
    $('set-currency').value = p.currency || 'FCFA';
    $('set-language').value = p.language || 'fr';
    $('set-profile-msg').textContent = '';
    $('set-pw-msg').textContent = '';
  } catch(e) { console.error(e); }
}

async function saveProfile() {
  try {
    await api('PUT', '/settings/profile', {
      full_name: $('set-fullname').value.trim(),
      business_name: $('set-business').value.trim(),
      currency: $('set-currency').value,
      language: $('set-language').value
    });
    state.currency = $('set-currency').value;
    localStorage.setItem('currency', state.currency);
    setLang($('set-language').value);
    const name = $('set-fullname').value.trim() || $('set-email').value || '—';
    const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    $('user-avatar').textContent = initials;
    $('sidebar-username').textContent = name;
    $('sidebar-business').textContent = $('set-business').value.trim() || '—';
    $('set-profile-msg').textContent = state.lang === 'fr' ? '✓ Profil enregistré' : '✓ Profile saved';
    setTimeout(() => { $('set-profile-msg').textContent = ''; }, 3000);
  } catch(e) { $('set-profile-msg').textContent = e.message; }
}

async function changePassword() {
  const cur = $('set-cur-pw').value;
  const nw = $('set-new-pw').value;
  if (!cur || !nw) return;
  try {
    await api('PUT', '/settings/password', { current_password: cur, new_password: nw });
    $('set-cur-pw').value = ''; $('set-new-pw').value = '';
    $('set-pw-msg').className = 'text-sm amount-pos';
    $('set-pw-msg').textContent = state.lang === 'fr' ? '✓ Mot de passe modifié.' : '✓ Password changed.';
    setTimeout(() => { $('set-pw-msg').textContent = ''; }, 3000);
  } catch(e) {
    $('set-pw-msg').className = 'text-sm amount-neg';
    $('set-pw-msg').textContent = e.message;
  }
}

// ─── Boot ─────────────────────────────────────────────────────────────────────
init();
