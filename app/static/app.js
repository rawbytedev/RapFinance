// ─── State ────────────────────────────────────────────────────────────────────
const state = {
    token: localStorage.getItem('token'),
    role: localStorage.getItem('role'),
    businessName: localStorage.getItem('business_name'),
    userId: localStorage.getItem('user_id'),
    branches: [],
    selectedBranchId: null,
    branchFields: [],
    branchRecords: [],
    pendingRows: [],
    charts: {},
    currentPage: null,
    branchId: null, // for branch managers
};

if (!state.token) { window.location.href = '/'; }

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

function logout() {
    localStorage.clear();
    window.location.href = '/';
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const fmt = n => '$' + (n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtDate = s => s ? new Date(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';

function showErr(id, msg) { const el = $(id); if (el) { el.textContent = msg; el.style.display = 'block'; } }
function hideErr(id) { const el = $(id); if (el) el.style.display = 'none'; }

function openModal(id) { $(id).classList.add('open'); }
function closeModal(id) { $(id).classList.remove('open'); }
document.querySelectorAll('.modal-backdrop').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
});

function badge(status) {
    const map = { active: 'badge-green', fired: 'badge-red', inactive: 'badge-gray' };
    return `<span class="badge ${map[status] || 'badge-gray'}">${status}</span>`;
}

function destroyChart(key) {
    if (state.charts[key]) { state.charts[key].destroy(); delete state.charts[key]; }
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
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } },
            scales: { x: { grid: { display: false } }, y: { grid: { color: '#f1f5f9' }, ticks: { callback: v => '$' + v.toLocaleString() } } }
        }
    });
}

function makeLineChart(canvasId, labels, datasets) {
    destroyChart(canvasId);
    const ctx = $(canvasId);
    if (!ctx) return;
    state.charts[canvasId] = new Chart(ctx, {
        type: 'line',
        data: { labels, datasets },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } },
            scales: {
                x: { grid: { display: false } },
                y: { grid: { color: '#f1f5f9' }, ticks: { callback: v => '$' + v.toLocaleString() } }
            },
            elements: { line: { tension: 0.35 }, point: { radius: 3 } }
        }
    });
}

// ─── Navigation ───────────────────────────────────────────────────────────────
const ownerNav = [
    { id: 'page-overview', label: 'Overview', icon: iconGrid },
    { id: 'page-branches', label: 'Branches', icon: iconBuilding },
    { id: 'page-alldata', label: 'All Data', icon: iconTable },
    { id: 'page-scenarios', label: 'Scenarios', icon: iconChart },
];
const branchNav = [
    { id: 'page-branch-dashboard', label: 'Dashboard', icon: iconGrid },
    { id: 'page-branch-sales', label: 'Sales', icon: iconTable },
    { id: 'page-scenarios', label: 'Scenarios', icon: iconChart },
];

function iconGrid() { return `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="1" width="6" height="6" rx="1"/><rect x="9" y="1" width="6" height="6" rx="1"/><rect x="1" y="9" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/></svg>`; }
function iconBuilding() { return `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="12" height="10" rx="1"/><path d="M5 14V10h6v4"/><path d="M2 4l6-3 6 3"/></svg>`; }
function iconTable() { return `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="2" width="14" height="12" rx="1"/><path d="M1 6h14M5 6v8"/></svg>`; }
function iconChart() { return `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12l4-5 3 3 4-6 3 2"/></svg>`; }

function buildNav() {
    const nav = state.role === 'owner' ? ownerNav : branchNav;
    const container = $('sidebar-nav');
    container.innerHTML = '';
    nav.forEach(item => {
        const el = document.createElement('div');
        el.className = 'nav-item';
        el.dataset.page = item.id;
        el.innerHTML = item.icon() + `<span>${item.label}</span>`;
        el.onclick = () => navigateTo(item.id);
        container.appendChild(el);
    });
    $('sb-business').textContent = state.businessName || 'My Business';
}

function navigateTo(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const page = $(pageId);
    if (page) page.classList.add('active');
    const navEl = document.querySelector(`[data-page="${pageId}"]`);
    if (navEl) navEl.classList.add('active');
    state.currentPage = pageId;

    // Load data for page
    if (pageId === 'page-overview') loadOwnerDashboard();
    if (pageId === 'page-branches') loadBranchesPage();
    if (pageId === 'page-alldata') loadAllData();
    if (pageId === 'page-branch-dashboard') loadBranchDashboard();
    if (pageId === 'page-branch-sales') loadBranchSales();
    if (pageId === 'page-scenarios') ensureScenarioHasOne();
}

// ─── OWNER DASHBOARD ─────────────────────────────────────────────────────────
async function loadOwnerDashboard() {
    try {
        const d = await api('GET', '/dashboard/owner');
        const statsEl = $('overview-stats');
        statsEl.innerHTML = `
            <div class="stat-card"><div class="stat-label">Total Revenue</div><div class="stat-value positive">${fmt(d.total_revenue)}</div></div>
            <div class="stat-card"><div class="stat-label">Total Payroll (loss)</div><div class="stat-value negative">${fmt(d.total_payroll)}</div></div>
            <div class="stat-card"><div class="stat-label">Total Restock (loss)</div><div class="stat-value negative">${fmt(d.total_restock)}</div></div>
            <div class="stat-card"><div class="stat-label">Net Profit</div><div class="stat-value ${d.net_profit >= 0 ? 'positive' : 'negative'}">${fmt(d.net_profit)}</div></div>
            <div class="stat-card"><div class="stat-label">Branches</div><div class="stat-value">${d.branch_count}</div></div>
        `;

        // Branch performance table
        const tbody = $('branches-perf-table').querySelector('tbody');
        tbody.innerHTML = d.branches.map(b => `
            <tr>
                <td><strong>${b.branch_name}</strong></td>
                <td class="amount-pos">${fmt(b.total_sales)}</td>
                <td class="amount-neg">${fmt(b.total_payroll)}</td>
                <td class="amount-neg">${fmt(b.total_restock)}</td>
                <td class="${b.net >= 0 ? 'amount-pos' : 'amount-neg'}">${fmt(b.net)}</td>
                <td>${b.employee_count}</td>
                <td>${b.sale_count}</td>
            </tr>
        `).join('') || '<tr><td colspan="7" class="text-muted text-sm">No branches yet</td></tr>';

        // Charts
        const labels = d.monthly_chart.map(m => m.label);
        makeBarChart('chart-overview-revenue', labels, [
            { label: 'Revenue', data: d.monthly_chart.map(m => m.revenue), backgroundColor: '#86efac' },
            { label: 'Payroll', data: d.monthly_chart.map(m => m.payroll), backgroundColor: '#fca5a5' },
            { label: 'Restock', data: d.monthly_chart.map(m => m.restock), backgroundColor: '#fed7aa' },
        ]);
        makeLineChart('chart-overview-net', labels, [
            { label: 'Net', data: d.monthly_chart.map(m => m.net), borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,.1)', fill: true }
        ]);
    } catch (e) { console.error(e); }
}

// ─── BRANCHES PAGE ────────────────────────────────────────────────────────────
async function loadBranchesPage() {
    try {
        state.branches = await api('GET', '/branches/');
        renderBranchCards();
        if (state.selectedBranchId) {
            openBranchDetail(state.selectedBranchId);
        } else {
            $('branch-detail').style.display = 'none';
        }
    } catch (e) { console.error(e); }
}

function renderBranchCards() {
    const container = $('branch-cards-list');
    if (!state.branches.length) {
        container.innerHTML = '<div class="empty"><p>No branches yet. Create your first branch to get started.</p></div>';
        return;
    }
    container.innerHTML = state.branches.map(b => `
        <div class="branch-card ${state.selectedBranchId === b.id ? 'selected' : ''}" onclick="openBranchDetail(${b.id})">
            <div class="branch-card-name">${b.name}</div>
            <div class="branch-card-meta">${b.description || 'No description'}</div>
            <div style="margin-top:10px;display:flex;gap:6px;">
                <button class="btn btn-danger btn-sm" onclick="event.stopPropagation();deleteBranch(${b.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

async function createBranch() {
    hideErr('new-branch-error');
    const name = $('new-branch-name').value.trim();
    if (!name) return showErr('new-branch-error', 'Branch name is required.');
    try {
        const b = await api('POST', '/branches/', { name, description: $('new-branch-desc').value.trim() });
        state.branches.push(b);
        closeModal('modal-new-branch');
        $('new-branch-name').value = '';
        $('new-branch-desc').value = '';
        renderBranchCards();
    } catch (e) { showErr('new-branch-error', e.message); }
}

async function deleteBranch(id) {
    if (!confirm('Delete this branch and all its data?')) return;
    try {
        await api('DELETE', `/branches/${id}`);
        state.branches = state.branches.filter(b => b.id !== id);
        if (state.selectedBranchId === id) {
            state.selectedBranchId = null;
            $('branch-detail').style.display = 'none';
        }
        renderBranchCards();
    } catch (e) { alert(e.message); }
}

async function openBranchDetail(branchId) {
    state.selectedBranchId = branchId;
    renderBranchCards();
    $('branch-detail').style.display = 'block';
    $('branch-sales-title').textContent = `Sales — ${state.branches.find(b => b.id === branchId)?.name || ''}`;

    // Set up tab switching
    document.querySelectorAll('#branch-tabs .tab-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('#branch-tabs .tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.btab').forEach(t => t.style.display = 'none');
            btn.classList.add('active');
            $(btn.dataset.tab).style.display = 'block';
            if (btn.dataset.tab === 'btab-sales') loadSaleTable(branchId);
            if (btn.dataset.tab === 'btab-employees') loadEmployeesTable(branchId);
            if (btn.dataset.tab === 'btab-schema') loadFieldsTable(branchId);
            if (btn.dataset.tab === 'btab-manager') loadManagerTab(branchId);
        };
    });

    await loadSaleTable(branchId);
}

// ─── SALE TABLE (Excel style) ─────────────────────────────────────────────────
async function loadSaleTable(branchId, headId = 'sale-table-head', bodyId = 'sale-table-body') {
    try {
        state.branchFields = await api('GET', `/sales/fields/${branchId}`);
        state.branchRecords = await api('GET', `/sales/records/${branchId}`);
        state.pendingRows = [];
        renderSaleTable(headId, bodyId);
    } catch (e) { console.error(e); }
}

function renderSaleTable(headId = 'sale-table-head', bodyId = 'sale-table-body') {
    const fields = state.branchFields;
    const thead = $(headId);
    const tbody = $(bodyId);

    thead.innerHTML = `<tr>
        <th>Date</th>
        ${fields.map(f => `<th>${f.name}${f.required ? ' *' : ''}</th>`).join('')}
        <th>Total</th><th>Notes</th><th></th>
    </tr>`;

    const existingRows = state.branchRecords.map(r => `
        <tr>
            <td><input type="date" value="${r.date.substring(0,10)}" disabled style="min-width:110px"></td>
            ${fields.map(f => `<td><input type="${f.field_type === 'number' ? 'number' : f.field_type === 'date' ? 'date' : 'text'}" value="${r.data[f.name] || ''}" disabled></td>`).join('')}
            <td><input type="number" value="${r.total}" disabled></td>
            <td><input type="text" value="${r.notes || ''}" disabled></td>
            <td class="action-cell"><button class="btn-icon" title="Delete" onclick="deleteRecord(${r.id}, '${headId}', '${bodyId}')">🗑</button></td>
        </tr>
    `).join('');

    const pendingRows = state.pendingRows.map((row, i) => `
        <tr class="new-row" data-pending="${i}">
            <td><input type="date" class="pr-date" data-i="${i}" value="${row.date}"></td>
            ${fields.map((f, fi) => `<td><input type="${f.field_type === 'number' ? 'number' : f.field_type === 'date' ? 'date' : 'text'}" class="pr-field" data-i="${i}" data-fi="${fi}" value="${row.data[f.name] || ''}" placeholder="${f.name}${f.required ? '*' : ''}"></td>`).join('')}
            <td><input type="number" class="pr-total" data-i="${i}" value="${row.total}" placeholder="Total" step="0.01"></td>
            <td><input type="text" class="pr-notes" data-i="${i}" value="${row.notes}" placeholder="Notes"></td>
            <td class="action-cell"><button class="btn-icon" onclick="removePendingRow(${i})">✕</button></td>
        </tr>
    `).join('');

    tbody.innerHTML = existingRows + pendingRows;

    // Bind live updates for pending rows
    bindPendingInputs();
}

function bindPendingInputs() {
    document.querySelectorAll('.pr-date').forEach(el => {
        el.oninput = () => { state.pendingRows[el.dataset.i].date = el.value; };
    });
    document.querySelectorAll('.pr-field').forEach(el => {
        el.oninput = () => {
            const row = state.pendingRows[el.dataset.i];
            const field = state.branchFields[el.dataset.fi];
            row.data[field.name] = el.value;
            if (field.name === 'Total' || field.name === 'total') row.total = parseFloat(el.value) || 0;
        };
    });
    document.querySelectorAll('.pr-total').forEach(el => {
        el.oninput = () => { state.pendingRows[el.dataset.i].total = parseFloat(el.value) || 0; };
    });
    document.querySelectorAll('.pr-notes').forEach(el => {
        el.oninput = () => { state.pendingRows[el.dataset.i].notes = el.value; };
    });
}

function addNewRow() {
    const today = new Date().toISOString().substring(0, 10);
    state.pendingRows.push({ date: today, data: {}, total: 0, notes: '' });
    const headId = state.currentPage === 'page-branch-sales' ? 'bm-sale-head' : 'sale-table-head';
    const bodyId = state.currentPage === 'page-branch-sales' ? 'bm-sale-body' : 'sale-table-body';
    renderSaleTable(headId, bodyId);
    // Focus last row
    const rows = document.querySelectorAll('.new-row');
    if (rows.length) rows[rows.length - 1].querySelector('input')?.focus();
}

function removePendingRow(i) {
    state.pendingRows.splice(i, 1);
    const headId = state.currentPage === 'page-branch-sales' ? 'bm-sale-head' : 'sale-table-head';
    const bodyId = state.currentPage === 'page-branch-sales' ? 'bm-sale-body' : 'sale-table-body';
    renderSaleTable(headId, bodyId);
}

async function savePendingRows() {
    const branchId = state.selectedBranchId || state.branchId;
    if (!branchId) return;
    const rows = state.pendingRows;
    if (!rows.length) return alert('No new rows to save.');

    let saved = 0;
    for (const row of rows) {
        try {
            const rec = await api('POST', '/sales/records', {
                branch_id: branchId,
                date: row.date ? new Date(row.date).toISOString() : new Date().toISOString(),
                data: row.data,
                total: row.total,
                notes: row.notes || null
            });
            saved++;
        } catch (e) { console.error('Row save failed:', e); }
    }
    const headId = state.currentPage === 'page-branch-sales' ? 'bm-sale-head' : 'sale-table-head';
    const bodyId = state.currentPage === 'page-branch-sales' ? 'bm-sale-body' : 'sale-table-body';
    await loadSaleTable(branchId, headId, bodyId);
    alert(`${saved} row(s) saved.`);
}

async function deleteRecord(id, headId, bodyId) {
    if (!confirm('Delete this record?')) return;
    try {
        await api('DELETE', `/sales/records/${id}`);
        const branchId = state.selectedBranchId || state.branchId;
        await loadSaleTable(branchId, headId, bodyId);
    } catch (e) { alert(e.message); }
}

// ─── EMPLOYEES ────────────────────────────────────────────────────────────────
async function loadEmployeesTable(branchId) {
    try {
        const emps = await api('GET', `/employees/${branchId}`);
        const tbody = $('employees-tbody');
        tbody.innerHTML = emps.map(e => `
            <tr>
                <td>${e.name}</td>
                <td>${e.position || '—'}</td>
                <td>${fmt(e.salary)}</td>
                <td>${badge(e.status)}</td>
                <td>${fmtDate(e.start_date)}</td>
                <td class="td-actions">
                    ${e.status === 'active' ? `<button class="btn btn-danger btn-sm" onclick="fireEmployee(${e.id},${branchId})">Fire</button>` : ''}
                    <button class="btn btn-secondary btn-sm" onclick="deleteEmployee(${e.id},${branchId})">Remove</button>
                </td>
            </tr>
        `).join('') || '<tr><td colspan="6" class="text-muted text-sm">No employees yet</td></tr>';
    } catch (e) { console.error(e); }
}

async function addEmployee() {
    hideErr('emp-error');
    const name = $('emp-name').value.trim();
    const position = $('emp-position').value.trim();
    const salary = parseFloat($('emp-salary').value);
    const start_date = $('emp-start-date').value;
    if (!name) return showErr('emp-error', 'Name is required.');
    if (isNaN(salary) || salary < 0) return showErr('emp-error', 'Enter a valid salary.');
    try {
        await api('POST', '/employees/', {
            branch_id: state.selectedBranchId,
            name, position, salary,
            start_date: start_date ? new Date(start_date).toISOString() : null
        });
        closeModal('modal-add-employee');
        $('emp-name').value = ''; $('emp-position').value = ''; $('emp-salary').value = ''; $('emp-start-date').value = '';
        loadEmployeesTable(state.selectedBranchId);
    } catch (e) { showErr('emp-error', e.message); }
}

async function fireEmployee(id, branchId) {
    if (!confirm('Mark this employee as fired?')) return;
    try {
        await api('PUT', `/employees/${id}`, { status: 'fired' });
        loadEmployeesTable(branchId);
    } catch (e) { alert(e.message); }
}

async function deleteEmployee(id, branchId) {
    if (!confirm('Remove this employee record?')) return;
    try {
        await api('DELETE', `/employees/${id}`);
        loadEmployeesTable(branchId);
    } catch (e) { alert(e.message); }
}

// ─── SALE FIELDS ──────────────────────────────────────────────────────────────
async function loadFieldsTable(branchId) {
    try {
        const fields = await api('GET', `/sales/fields/${branchId}`);
        const tbody = $('fields-tbody');
        tbody.innerHTML = fields.map(f => `
            <tr>
                <td><strong>${f.name}</strong></td>
                <td>${f.field_type}</td>
                <td>${f.required ? '<span class="badge badge-blue">Required</span>' : '—'}</td>
                <td><button class="btn btn-danger btn-sm" onclick="deleteField(${f.id},${branchId})" ${f.required ? 'disabled' : ''}>Remove</button></td>
            </tr>
        `).join('') || '<tr><td colspan="4" class="text-muted text-sm">No fields</td></tr>';
    } catch (e) { console.error(e); }
}

async function addField() {
    hideErr('field-error');
    const name = $('field-name').value.trim();
    if (!name) return showErr('field-error', 'Field name is required.');
    const branchId = state.selectedBranchId;
    try {
        await api('POST', '/sales/fields', {
            branch_id: branchId,
            name,
            field_type: $('field-type').value,
            required: $('field-required').checked,
            order_index: 99
        });
        closeModal('modal-add-field');
        $('field-name').value = '';
        loadFieldsTable(branchId);
    } catch (e) { showErr('field-error', e.message); }
}

async function deleteField(id, branchId) {
    if (!confirm('Remove this field?')) return;
    try {
        await api('DELETE', `/sales/fields/${id}`);
        loadFieldsTable(branchId);
    } catch (e) { alert(e.message); }
}

// ─── MANAGER TAB ──────────────────────────────────────────────────────────────
async function loadManagerTab(branchId) {
    const branch = state.branches.find(b => b.id === branchId);
    const msgEl = $('manager-exists-msg');
    const formEl = $('manager-form');
    if (branch && branch.manager_user_id) {
        msgEl.style.display = 'block';
        msgEl.textContent = 'A manager account already exists for this branch.';
        formEl.style.display = 'none';
    } else {
        msgEl.style.display = 'none';
        formEl.style.display = 'block';
        hideErr('mgr-error');
    }
}

async function createManager() {
    hideErr('mgr-error');
    const email = $('mgr-email').value.trim();
    const password = $('mgr-password').value;
    if (!email) return showErr('mgr-error', 'Email is required.');
    if (!password || password.length < 6) return showErr('mgr-error', 'Password must be at least 6 characters.');
    try {
        await api('POST', '/auth/create-branch-manager', { email, password, branch_id: state.selectedBranchId });
        $('mgr-email').value = ''; $('mgr-password').value = '';
        // Refresh branches to update manager_user_id
        state.branches = await api('GET', '/branches/');
        loadManagerTab(state.selectedBranchId);
        alert('Manager account created successfully.');
    } catch (e) { showErr('mgr-error', e.message); }
}

// ─── ALL DATA PAGE ────────────────────────────────────────────────────────────
async function loadAllData() {
    await Promise.all([loadAllSales(), loadAllEmployees()]);
}

async function loadAllSales() {
    try {
        const rows = await api('GET', '/dashboard/all-sales');
        const tbody = $('all-sales-tbody');
        tbody.innerHTML = rows.map(r => `
            <tr>
                <td><strong>${r.branch}</strong></td>
                <td>${fmtDate(r.date)}</td>
                <td class="amount-pos">${fmt(r.total)}</td>
                <td class="text-muted">${r.notes || '—'}</td>
            </tr>
        `).join('') || '<tr><td colspan="4" class="text-muted text-sm">No sales data yet</td></tr>';
    } catch (e) { console.error(e); }
}

async function loadAllEmployees() {
    try {
        const rows = await api('GET', '/dashboard/all-employees');
        const tbody = $('all-emp-tbody');
        tbody.innerHTML = rows.map(e => `
            <tr>
                <td><strong>${e.branch}</strong></td>
                <td>${e.name}</td>
                <td>${e.position || '—'}</td>
                <td class="${e.status === 'active' ? 'amount-neg' : 'text-muted'}">${fmt(e.salary)}</td>
                <td>${badge(e.status)}</td>
                <td>${fmtDate(e.start_date)}</td>
            </tr>
        `).join('') || '<tr><td colspan="6" class="text-muted text-sm">No employees yet</td></tr>';
    } catch (e) { console.error(e); }
}

function switchAllTab(tabId, btn) {
    ['atab-sales', 'atab-employees', 'atab-summary'].forEach(t => {
        const el = $(t);
        if (el) el.style.display = t === tabId ? 'block' : 'none';
    });
    document.querySelectorAll('#page-alldata .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (tabId === 'atab-summary') loadAllSummary();
}

async function loadAllSummary() {
    try {
        const d = await api('GET', '/dashboard/owner');
        $('summary-stats').innerHTML = `
            <div class="stat-card"><div class="stat-label">Total Revenue</div><div class="stat-value positive">${fmt(d.total_revenue)}</div></div>
            <div class="stat-card"><div class="stat-label">Total Payroll (loss)</div><div class="stat-value negative">${fmt(d.total_payroll)}</div></div>
            <div class="stat-card"><div class="stat-label">Total Restock (loss)</div><div class="stat-value negative">${fmt(d.total_restock)}</div></div>
            <div class="stat-card"><div class="stat-label">Net Profit</div><div class="stat-value ${d.net_profit >= 0 ? 'positive' : 'negative'}">${fmt(d.net_profit)}</div></div>
        `;
        $('summary-sales-tbody').innerHTML = d.branches.map(b => `
            <tr>
                <td><strong>${b.branch_name}</strong></td>
                <td class="amount-pos">${fmt(b.total_sales)}</td>
                <td class="amount-neg">${fmt(b.total_restock)}</td>
                <td class="${b.total_sales - b.total_restock >= 0 ? 'amount-pos' : 'amount-neg'}">${fmt(b.total_sales - b.total_restock)}</td>
            </tr>
        `).join('') || '<tr><td colspan="4" class="text-muted">No data</td></tr>';
        $('summary-payroll-tbody').innerHTML = d.branches.map(b => `
            <tr>
                <td><strong>${b.branch_name}</strong></td>
                <td>${b.employee_count}</td>
                <td class="amount-neg">${fmt(b.total_payroll)}</td>
            </tr>
        `).join('') || '<tr><td colspan="3" class="text-muted">No data</td></tr>';
    } catch (e) { console.error(e); }
}

// ─── SCENARIOS ────────────────────────────────────────────────────────────────
const scenarioTypes = {
    new_hire: { label: 'New hire', fields: [
        { key: 'name', label: 'Employee name', type: 'text', placeholder: 'Jane Smith' },
        { key: 'salary', label: 'Monthly salary ($)', type: 'number', placeholder: '3000' },
        { key: 'start_month', label: 'Start month', type: 'number', placeholder: '1', min: 1 }
    ]},
    fire_employee: { label: 'Fire employee', fields: [
        { key: 'name', label: 'Employee name', type: 'text', placeholder: 'John Doe' },
        { key: 'salary', label: 'Saved salary ($)', type: 'number', placeholder: '2500' },
        { key: 'start_month', label: 'From month', type: 'number', placeholder: '1', min: 1 }
    ]},
    restock: { label: 'Restock', fields: [
        { key: 'name', label: 'Product/item', type: 'text', placeholder: 'Widget A' },
        { key: 'cost', label: 'Restock cost ($)', type: 'number', placeholder: '1000' },
        { key: 'min_sold', label: 'Min revenue ($)', type: 'number', placeholder: '500' },
        { key: 'max_sold', label: 'Max revenue ($)', type: 'number', placeholder: '2000' },
        { key: 'start_month', label: 'Start month', type: 'number', placeholder: '1', min: 1 }
    ]},
    new_revenue: { label: 'New revenue source', fields: [
        { key: 'name', label: 'Source name', type: 'text', placeholder: 'Online store' },
        { key: 'amount', label: 'Monthly revenue ($)', type: 'number', placeholder: '5000' },
        { key: 'start_month', label: 'Start month', type: 'number', placeholder: '1', min: 1 }
    ]},
    custom: { label: 'Custom', fields: [
        { key: 'revenue_change', label: 'Revenue change ($)', type: 'number', placeholder: '0' },
        { key: 'cost_change', label: 'Cost change ($)', type: 'number', placeholder: '0' },
        { key: 'start_month', label: 'Start month', type: 'number', placeholder: '1', min: 1 }
    ]}
};

let scenarioItems = [];

function ensureScenarioHasOne() {
    if (!scenarioItems.length) addScenario();
    renderScenarios();
}

function addScenario() {
    scenarioItems.push({ name: '', type: 'new_hire', params: {} });
    renderScenarios();
}

function removeScenario(i) {
    scenarioItems.splice(i, 1);
    if (!scenarioItems.length) addScenario();
    else renderScenarios();
}

function renderScenarios() {
    const container = $('scenario-list');
    container.innerHTML = scenarioItems.map((sc, i) => {
        const typeDef = scenarioTypes[sc.type] || scenarioTypes.custom;
        const typeOptions = Object.entries(scenarioTypes).map(([v, t]) =>
            `<option value="${v}" ${sc.type === v ? 'selected' : ''}>${t.label}</option>`
        ).join('');
        const fields = typeDef.fields.map(f => `
            <div class="form-group">
                <label>${f.label}</label>
                <input type="${f.type}" ${f.min !== undefined ? `min="${f.min}"` : ''} placeholder="${f.placeholder}"
                    value="${sc.params[f.key] !== undefined ? sc.params[f.key] : ''}"
                    onchange="updateScenarioParam(${i}, '${f.key}', this.value)">
            </div>
        `).join('');
        return `
            <div class="scenario-item">
                <div class="scenario-item-header">
                    <input class="sc-name" type="text" placeholder="Scenario name…" value="${sc.name}"
                        style="flex:1;min-width:120px" onchange="scenarioItems[${i}].name = this.value">
                    <select class="sc-type" style="min-width:160px" onchange="changeScenarioType(${i}, this.value)">
                        ${typeOptions}
                    </select>
                    <button class="scenario-remove" title="Remove" onclick="removeScenario(${i})">✕</button>
                </div>
                <div class="scenario-fields">${fields}</div>
            </div>
        `;
    }).join('');
}

function changeScenarioType(i, type) {
    scenarioItems[i].type = type;
    scenarioItems[i].params = {};
    renderScenarios();
}

function updateScenarioParam(i, key, value) {
    scenarioItems[i].params[key] = value;
}

async function runSimulation() {
    const months = parseInt($('sc-months').value) || 3;
    const runName = $('sc-run-name').value.trim() || null;

    if (!scenarioItems.length) return alert('Add at least one scenario.');

    const scenarios = scenarioItems.map((sc, i) => ({
        name: sc.name || `Scenario ${i + 1}`,
        scenario_type: sc.type,
        params: sc.params
    }));

    try {
        const btn = document.querySelector('#page-scenarios .btn-success');
        btn.disabled = true;
        btn.textContent = '⏳ Running…';

        const result = await api('POST', '/scenario/run', { run_name: runName, scenarios, months });

        btn.textContent = '▶ Run simulation';
        btn.disabled = false;

        // Show results
        $('scenario-results').style.display = 'block';
        $('sc-baseline-msg').textContent = `Baseline cash balance: ${fmt(result.baseline_balance)}`;

        $('sc-impact-list').innerHTML = result.impact_summary.map(s => `<li>${s}</li>`).join('') || '<li>No changes applied</li>';

        $('sc-projection-tbody').innerHTML = result.projections.map(p => {
            const netCls = p.net >= 0 ? 'amount-pos' : 'amount-neg';
            const balCls = p.cumulative_balance >= 0 ? 'amount-pos' : 'amount-neg';
            return `<tr>
                <td><strong>${p.label}</strong></td>
                <td class="amount-pos">${fmt(p.revenue)}</td>
                <td class="amount-neg">${fmt(p.payroll)}</td>
                <td class="amount-neg">${fmt(p.restock_cost)}</td>
                <td class="${p.other_costs >= 0 ? 'amount-neg' : 'amount-pos'}">${fmt(p.other_costs)}</td>
                <td class="${netCls}">${fmt(p.net)}</td>
                <td class="${balCls}">${fmt(p.cumulative_balance)}</td>
            </tr>`;
        }).join('');

        // Chart
        const labels = result.projections.map(p => p.label);
        makeLineChart('chart-scenario', labels, [
            { label: 'Balance', data: result.projections.map(p => p.cumulative_balance), borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,.1)', fill: true },
            { label: 'Net / month', data: result.projections.map(p => p.net), borderColor: '#16a34a', backgroundColor: 'transparent' }
        ]);

        $('scenario-results').scrollIntoView({ behavior: 'smooth' });
    } catch (e) {
        alert('Simulation error: ' + e.message);
        const btn = document.querySelector('#page-scenarios .btn-success');
        if (btn) { btn.textContent = '▶ Run simulation'; btn.disabled = false; }
    }
}

// ─── BRANCH MANAGER DASHBOARD ──────────────────────────────────────────────────
async function loadBranchDashboard() {
    try {
        const d = await api('GET', '/dashboard/branch');
        $('bm-branch-name').textContent = d.branch_name;
        $('bm-stats').innerHTML = `
            <div class="stat-card"><div class="stat-label">Total Revenue</div><div class="stat-value positive">${fmt(d.total_sales)}</div></div>
            <div class="stat-card"><div class="stat-label">Payroll (loss)</div><div class="stat-value negative">${fmt(d.total_payroll)}</div></div>
            <div class="stat-card"><div class="stat-label">Restock (loss)</div><div class="stat-value negative">${fmt(d.total_restock)}</div></div>
            <div class="stat-card"><div class="stat-label">Net</div><div class="stat-value ${d.net >= 0 ? 'positive' : 'negative'}">${fmt(d.net)}</div></div>
            <div class="stat-card"><div class="stat-label">Employees</div><div class="stat-value">${d.employee_count}</div></div>
        `;

        // Employees table
        $('bm-emp-tbody').innerHTML = d.employees.map(e => `
            <tr>
                <td>${e.name}</td>
                <td>${e.position || '—'}</td>
                <td class="${e.status === 'active' ? 'amount-neg' : 'text-muted'}">${fmt(e.salary)}</td>
                <td>${badge(e.status)}</td>
            </tr>
        `).join('') || '<tr><td colspan="4" class="text-muted text-sm">No employees</td></tr>';

        const labels = d.monthly_chart.map(m => m.label);
        makeBarChart('chart-bm-monthly', labels, [
            { label: 'Revenue', data: d.monthly_chart.map(m => m.revenue), backgroundColor: '#86efac' },
            { label: 'Payroll', data: d.monthly_chart.map(m => m.payroll), backgroundColor: '#fca5a5' },
            { label: 'Restock', data: d.monthly_chart.map(m => m.restock), backgroundColor: '#fed7aa' }
        ]);
        makeLineChart('chart-bm-net', labels, [
            { label: 'Net', data: d.monthly_chart.map(m => m.net), borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,.1)', fill: true }
        ]);
    } catch (e) { console.error(e); }
}

async function loadBranchSales() {
    if (!state.branchId) return;
    await loadSaleTable(state.branchId, 'bm-sale-head', 'bm-sale-body');
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
async function init() {
    try {
        const me = await api('GET', '/auth/me');
        state.role = me.role;
        state.businessName = me.business_name || '';
        state.branchId = me.branch_id;
        localStorage.setItem('role', me.role);

        buildNav();
        $('sb-business').textContent = me.business_name || 'My Business';

        if (me.role === 'owner') {
            navigateTo('page-overview');
        } else {
            navigateTo('page-branch-dashboard');
        }
    } catch (e) {
        console.error('Init error', e);
        logout();
    }
}

init();
