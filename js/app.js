/* ============================================================
   ABHMS v2.0 — Application Logic (v2 — with search + multi-check fixes)
   ============================================================ */

const STORAGE_KEY = 'abhms_v2_state_v1';
let state = loadState();
let currentView = 'overview';

// Filter state — preserved across targeted updates, reset on view navigation
let filterState = { query: '', status: 'all', class: 'all', priority: 'all' };

const VIEW_LABELS = {
    overview: 'Dashboard', roadmap: 'Master Roadmap', features: 'Feature Inventory',
    workflows: 'Workflow Center', architecture: 'Architecture', dependencies: 'Dependencies',
    testing: 'Testing Center', decisions: 'Decision Log', risks: 'Risk Register', changes: 'Change Log'
};

/* ---------- State ---------- */

function loadState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) { try { return JSON.parse(saved); } catch (e) {} }
    return structuredClone(DEFAULT_DATA);
}

function saveState() {
    state.projectMeta.lastUpdated = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateSyncMeta();
}

function resetState() {
    if (!confirm('Reset all progress? This cannot be undone.')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = structuredClone(DEFAULT_DATA);
    saveState(); render();
    toast('Progress reset', 'info');
}

function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `abhms-roadmap-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast('Data exported', 'success');
}

function importData(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const imported = JSON.parse(e.target.result);
            if (!imported.phases) throw new Error('Invalid format');
            state = imported; saveState(); render();
            toast('Data imported', 'success');
        } catch (err) { toast('Invalid file', 'error'); }
    };
    reader.readAsText(file);
}

function updateSyncMeta() {
    const el = document.getElementById('last-sync');
    if (el) {
        const d = new Date(state.projectMeta.lastUpdated);
        el.textContent = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    const top = document.getElementById('topbar-progress');
    if (top) top.textContent = getOverallProgress().toFixed(0) + '%';
}

/* ---------- Progress ---------- */

function getLeafTasks(node) {
    const leaves = [];
    if (node.tasks && node.tasks.length) node.tasks.forEach(t => leaves.push(t));
    else if (node.milestones && node.milestones.length) node.milestones.forEach(m => leaves.push(...getLeafTasks(m)));
    return leaves;
}

function calcProgress(node) {
    const leaves = getLeafTasks(node);
    if (!leaves.length) return 0;
    return (leaves.filter(t => t.status === 'Completed').length / leaves.length) * 100;
}

function getOverallProgress() { return calcProgress({ milestones: state.phases }); }

function getTaskCounts() {
    const all = state.phases.flatMap(p => p.milestones.flatMap(m => m.tasks));
    return {
        total: all.length,
        completed: all.filter(t => t.status === 'Completed').length,
        inProgress: all.filter(t => t.status === 'In Progress').length,
        blocked: all.filter(t => t.status === 'Blocked').length,
        review: all.filter(t => t.status === 'For Review').length,
        notStarted: all.filter(t => t.status === 'Not Started').length
    };
}

/* ---------- Finders ---------- */

function findTask(id) {
    for (const p of state.phases)
        for (const m of p.milestones) {
            const t = m.tasks.find(t => t.id === id);
            if (t) return t;
        }
    return null;
}

function findPhase(id) {
    return state.phases.find(p => p.id === id);
}

function findMilestone(id) {
    for (const p of state.phases) {
        const ms = p.milestones.find(m => m.id === id);
        if (ms) return ms;
    }
    return null;
}

/* ---------- Toast ---------- */

function toast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    const icon = type === 'success' ? 'check-circle-2' : type === 'error' ? 'x-circle' : 'info';
    el.innerHTML = `<i data-lucide="${icon}"></i><span>${message}</span>`;
    container.appendChild(el);
    lucide.createIcons({ nodes: [el] });
    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(8px)';
        el.style.transition = 'all 0.2s ease';
        setTimeout(() => el.remove(), 200);
    }, 1800);
}

/* ---------- Utilities ---------- */

function escapeHtml(str) {
    if (str == null) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightText(text, query) {
    if (!query) return escapeHtml(text);
    const escaped = escapeHtml(text);
    const escapedQuery = escapeHtml(query);
    const regex = new RegExp(`(${escapeRegex(escapedQuery)})`, 'gi');
    return escaped.replace(regex, '<mark>$1</mark>');
}

/* ---------- Badges ---------- */

function statusBadge(s) {
    const m = { 'Not Started':'notstarted','In Progress':'inprogress','Blocked':'blocked','For Review':'forreview','Completed':'completed' };
    return `<span class="badge badge-${m[s]||'notstarted'}">${s}</span>`;
}
function classBadge(c) {
    const m = { 'CONFIRMED':'confirmed','PROPOSED':'proposed','TBD':'tbd' };
    return `<span class="badge badge-${m[c]||'confirmed'}">${c}</span>`;
}
function priorityBadge(p) { return `<span class="badge badge-${p.toLowerCase()}">${p}</span>`; }

/* ============================================================
   TARGETED UI UPDATES (Fix #2: Multi-check without re-render)
   ============================================================ */

function updateTaskRowUI(taskId) {
    const task = findTask(taskId);
    const taskEl = document.querySelector(`.task[data-task="${taskId}"]`);
    if (!task || !taskEl) return;

    const isCompleted = task.status === 'Completed';

    // Task row class
    taskEl.classList.toggle('completed', isCompleted);

    // Pulse animation for newly-completed
    if (isCompleted) {
        taskEl.classList.remove('just-completed');
        void taskEl.offsetWidth; // force reflow to restart animation
        taskEl.classList.add('just-completed');
    }

    // Checkbox
    const checkEl = taskEl.querySelector('.task-check');
    if (checkEl) checkEl.classList.toggle('checked', isCompleted);

    // Title strikethrough (preserve any search highlighting)
    const titleEl = taskEl.querySelector('.task-title');
    if (titleEl) {
        titleEl.classList.toggle('completed', isCompleted);
        // If title has <mark> tags from search, preserve them; otherwise update text
        if (!titleEl.querySelector('mark') && titleEl.dataset.original) {
            titleEl.innerHTML = highlightText(titleEl.dataset.original, filterState.query);
        }
    }

    // Badges
    const badges = taskEl.querySelector('.task-badges');
    if (badges) {
        badges.innerHTML = statusBadge(task.status) + classBadge(task.classification) + priorityBadge(task.priority);
    }

    // Meta row (rebuilt cleanly)
    const metaRow = taskEl.querySelector('.task-meta-row');
    if (metaRow) {
        let metaHtml = `<span>${task.id}</span>`;
        if (task.completedDate) {
            metaHtml += `<span class="sep">·</span><span class="completed-date">Completed ${task.completedDate}</span>`;
        }
        if (task.dependencies.length) {
            metaHtml += `<span class="sep">·</span><span>${task.dependencies.length} dep${task.dependencies.length > 1 ? 's' : ''}</span>`;
        }
        metaRow.innerHTML = metaHtml;
    }

    // Status dropdown (if details are open)
    const statusSelect = taskEl.querySelector('select[data-field="status"]');
    if (statusSelect) statusSelect.value = task.status;
}

function updateMilestoneUI(msId) {
    const msData = findMilestone(msId);
    const msEl = document.querySelector(`.milestone[data-milestone="${msId}"]`);
    if (!msData || !msEl) return;

    const prog = calcProgress(msData);
    const leaves = getLeafTasks(msData);
    const done = leaves.filter(t => t.status === 'Completed').length;

    const meta = msEl.querySelector('.milestone-meta');
    if (meta) {
        meta.innerHTML = `<span>${done}/${leaves.length}</span><span>${prog.toFixed(0)}%</span>`;
    }
}

function updatePhaseUI(pId) {
    const pData = findPhase(pId);
    const phaseEl = document.querySelector(`.phase[data-phase="${pId}"]`);
    if (!pData || !phaseEl) return;

    const prog = calcProgress(pData);
    const leaves = getLeafTasks(pData);
    const done = leaves.filter(t => t.status === 'Completed').length;

    const fill = phaseEl.querySelector('.phase-progress .progress-fill');
    if (fill) {
        fill.style.width = prog + '%';
        fill.classList.toggle('complete', prog === 100);
    }

    const value = phaseEl.querySelector('.phase-progress-value');
    if (value) value.textContent = prog.toFixed(0) + '%';

    const countEl = phaseEl.querySelector('.phase-head > .milestone-meta');
    if (countEl) countEl.textContent = `${done}/${leaves.length}`;
}

function updateTopbarProgress() {
    const top = document.getElementById('topbar-progress');
    if (top) top.textContent = getOverallProgress().toFixed(0) + '%';
}

function updateTaskBadges(taskId) {
    const task = findTask(taskId);
    const taskEl = document.querySelector(`.task[data-task="${taskId}"]`);
    if (!task || !taskEl) return;

    const badges = taskEl.querySelector('.task-badges');
    if (badges) {
        badges.innerHTML = statusBadge(task.status) + classBadge(task.classification) + priorityBadge(task.priority);
    }
}

/* ---------- Task Actions ---------- */

function setTaskStatus(taskId, newStatus) {
    const task = findTask(taskId);
    if (!task || task.status === newStatus) return;

    const oldStatus = task.status;
    task.status = newStatus;

    if (newStatus === 'Completed' && oldStatus !== 'Completed') {
        task.completedDate = new Date().toLocaleDateString();
        toast('Task completed', 'success');
    } else if (newStatus !== 'Completed') {
        task.completedDate = '';
    }

    // Targeted UI updates — NO full re-render
    updateTaskRowUI(taskId);

    const taskEl = document.querySelector(`.task[data-task="${taskId}"]`);
    if (taskEl) {
        const milestone = taskEl.closest('.milestone');
        if (milestone) updateMilestoneUI(milestone.dataset.milestone);

        const phase = taskEl.closest('.phase');
        if (phase) updatePhaseUI(phase.dataset.phase);
    }

    updateTopbarProgress();
    saveState();
}

/* ============================================================
   RENDERING
   ============================================================ */

function render() {
    const content = document.getElementById('app-content');
    content.innerHTML = renderView(currentView);
    document.getElementById('crumb-current').textContent = VIEW_LABELS[currentView];

    if (['workflows','architecture'].includes(currentView)) {
        mermaid.initialize({
            startOnLoad: false, theme: 'base',
            themeVariables: {
                primaryColor: '#eff6ff', primaryTextColor: '#0f172a',
                primaryBorderColor: '#cbd5e1', lineColor: '#64748b',
                secondaryColor: '#f8fafc', tertiaryColor: '#ffffff',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
            },
            flowchart: { curve: 'basis', padding: 16 }
        });
        mermaid.run({ nodes: content.querySelectorAll('.mermaid') });
    }
    lucide.createIcons();
    updateSyncMeta();
    bindViewEvents();
}

function renderView(v) {
    switch(v) {
        case 'overview': return viewOverview();
        case 'roadmap': return viewRoadmap();
        case 'features': return viewFeatures();
        case 'workflows': return viewWorkflows();
        case 'architecture': return viewArchitecture();
        case 'dependencies': return viewDependencies();
        case 'testing': return viewTesting();
        case 'decisions': return viewDecisions();
        case 'risks': return viewRisks();
        case 'changes': return viewChanges();
    }
}

/* ---------- Overview ---------- */

function viewOverview() {
    const counts = getTaskCounts();
    const overall = getOverallProgress();
    const currentPhase = state.phases.find(p => calcProgress(p) < 100) || state.phases[state.phases.length - 1];
    let nextTask = null;
    for (const p of state.phases) {
        for (const m of p.milestones) {
            const t = m.tasks.find(t => t.status === 'Not Started' || t.status === 'In Progress');
            if (t) { nextTask = { task: t, phase: p, milestone: m }; break; }
        }
        if (nextTask) break;
    }

    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Project Overview</h1>
                <p class="page-subtitle">Real-time status of the ABHMS v2.0 development lifecycle</p>
            </div>
        </div>
        <div class="metrics-grid">
            <div class="metric progress">
                <div class="metric-label"><i data-lucide="activity"></i> Overall Progress</div>
                <div class="metric-value">${overall.toFixed(1)}%</div>
                <div class="progress-bar"><div class="progress-fill ${overall === 100 ? 'complete' : ''}" style="width:${overall}%"></div></div>
                <div class="metric-sub">${counts.completed} of ${counts.total} tasks completed</div>
            </div>
            <div class="metric">
                <div class="metric-label"><i data-lucide="target"></i> Current Phase</div>
                <div class="metric-value" style="font-size:16px;letter-spacing:0">${currentPhase.id}</div>
                <div class="metric-sub">${escapeHtml(currentPhase.name)}</div>
            </div>
            <div class="metric">
                <div class="metric-label"><i data-lucide="check-circle-2"></i> Completed</div>
                <div class="metric-value">${counts.completed}</div>
                <div class="metric-sub">${counts.inProgress} in progress · ${counts.review} in review</div>
            </div>
            <div class="metric">
                <div class="metric-label"><i data-lucide="alert-circle"></i> Blocked</div>
                <div class="metric-value" style="color:var(--danger)">${counts.blocked}</div>
                <div class="metric-sub">${counts.notStarted} not started</div>
            </div>
        </div>
        <div class="panel" style="margin-bottom:var(--s-5)">
            <div class="panel-header"><div class="panel-title">Phase Progress</div></div>
            <div class="panel-body">
                ${state.phases.map(p => {
                    const prog = calcProgress(p);
                    const leaves = getLeafTasks(p);
                    const done = leaves.filter(t => t.status === 'Completed').length;
                    return `
                        <div class="progress-row">
                            <div class="progress-row-label">
                                <span class="phase-id">${p.id}</span>
                                <span>${escapeHtml(p.name)}</span>
                            </div>
                            <div class="progress-row-meta">${done}/${leaves.length}</div>
                            <div class="progress-bar"><div class="progress-fill ${prog === 100 ? 'complete' : ''}" style="width:${prog}%"></div></div>
                        </div>`;
                }).join('')}
            </div>
        </div>
        <div class="panel">
            <div class="panel-header"><div class="panel-title">Next Recommended Action</div></div>
            <div class="panel-body">
                ${nextTask ? `
                    <div style="display:flex;flex-direction:column;gap:6px">
                        <div style="font-size:13px;color:var(--text-muted)">
                            <span class="phase-id" style="font-family:var(--mono);font-size:11px;color:var(--text-subtle);background:var(--bg-muted);padding:2px 6px;border-radius:var(--r-sm)">${nextTask.phase.id}</span>
                            <span style="margin:0 6px;color:var(--border-strong)">/</span>
                            ${escapeHtml(nextTask.milestone.name)}
                        </div>
                        <div style="font-size:14px;font-weight:500">${escapeHtml(nextTask.task.title)}</div>
                        <div style="font-size:12px;color:var(--text-muted);margin-top:4px;padding:10px 12px;background:var(--bg-subtle);border-left:2px solid var(--primary);border-radius:var(--r-sm)">
                            <strong>Exit condition:</strong> ${escapeHtml(currentPhase.exitCondition)}
                        </div>
                    </div>
                ` : `<div style="color:var(--text-muted);font-size:13px">All tasks completed. Review Phase 9 for ongoing operations.</div>`}
            </div>
        </div>`;
}

/* ---------- Roadmap ---------- */

function viewRoadmap() {
    // Reset filter state on fresh render (navigation)
    filterState = { query: '', status: 'all', class: 'all', priority: 'all' };

    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Master Roadmap</h1>
                <p class="page-subtitle">Interactive checklist · Search by task title or ID (press <kbd style="font-family:var(--mono);background:var(--bg-muted);padding:1px 6px;border-radius:3px;border:1px solid var(--border);font-size:11px">/</kbd> to focus)</p>
            </div>
        </div>
        <div class="filter-bar">
            <div class="search"><i data-lucide="search"></i><input type="text" id="filter-search" placeholder="Search tasks by title or ID (e.g., P0-M1, project definition)..."></div>
            <select id="filter-status">
                <option value="all">All statuses</option>
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Blocked">Blocked</option>
                <option value="For Review">For Review</option>
                <option value="Completed">Completed</option>
            </select>
            <select id="filter-class">
                <option value="all">All classifications</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="PROPOSED">Proposed</option>
                <option value="TBD">TBD</option>
            </select>
            <select id="filter-priority">
                <option value="all">All priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select>
            <span class="filter-count" id="filter-count"></span>
        </div>
        <div id="roadmap-root">${state.phases.map(renderPhase).join('')}</div>`;
}

function renderPhase(phase) {
    const prog = calcProgress(phase);
    const leaves = getLeafTasks(phase);
    const done = leaves.filter(t => t.status === 'Completed').length;
    return `
        <div class="phase" data-phase="${phase.id}">
            <div class="phase-head" data-toggle="phase">
                <div class="phase-toggle"><i data-lucide="chevron-right"></i></div>
                <div class="phase-title">
                    <div class="phase-name">
                        <span class="phase-id">${phase.id}</span>
                        ${escapeHtml(phase.name)}
                    </div>
                    <div class="phase-exit">Exit: ${escapeHtml(phase.exitCondition)}</div>
                </div>
                <div class="phase-progress">
                    <div class="progress-bar"><div class="progress-fill ${prog === 100 ? 'complete' : ''}" style="width:${prog}%"></div></div>
                    <div class="phase-progress-value">${prog.toFixed(0)}%</div>
                </div>
                <div class="milestone-meta">${done}/${leaves.length}</div>
            </div>
            <div class="phase-body">${phase.milestones.map(renderMilestone).join('')}</div>
        </div>`;
}

function renderMilestone(ms) {
    const prog = calcProgress(ms);
    const leaves = getLeafTasks(ms);
    const done = leaves.filter(t => t.status === 'Completed').length;
    return `
        <div class="milestone" data-milestone="${ms.id}">
            <div class="milestone-head" data-toggle="milestone">
                <div class="milestone-toggle"><i data-lucide="chevron-right"></i></div>
                <div class="milestone-name">${escapeHtml(ms.name)}</div>
                <div class="milestone-meta">
                    <span>${done}/${leaves.length}</span>
                    <span>${prog.toFixed(0)}%</span>
                </div>
            </div>
            <div class="milestone-body">${ms.tasks.map(renderTask).join('')}</div>
        </div>`;
}

function renderTask(task) {
    const isCompleted = task.status === 'Completed';
    return `
        <div class="task ${isCompleted ? 'completed' : ''}" data-task="${task.id}" data-status="${task.status}" data-class="${task.classification}" data-priority="${task.priority}">
            <div class="task-check ${isCompleted ? 'checked' : ''}" data-action="toggle-task" data-id="${task.id}"></div>
            <div class="task-main">
                <div class="task-title-row">
                    <span class="task-title" data-action="expand-task" data-id="${task.id}">${escapeHtml(task.title)}</span>
                    <div class="task-badges">
                        ${statusBadge(task.status)}
                        ${classBadge(task.classification)}
                        ${priorityBadge(task.priority)}
                    </div>
                </div>
                <div class="task-meta-row">
                    <span>${task.id}</span>
                    ${task.completedDate ? `<span class="sep">·</span><span class="completed-date">Completed ${task.completedDate}</span>` : ''}
                    ${task.dependencies.length ? `<span class="sep">·</span><span>${task.dependencies.length} dep${task.dependencies.length > 1 ? 's' : ''}</span>` : ''}
                </div>
                <div class="task-details" id="details-${task.id}">
                    <div class="detail-grid">
                        <div class="field">
                            <label>Status</label>
                            <select data-field="status" data-id="${task.id}">
                                ${['Not Started','In Progress','Blocked','For Review','Completed'].map(s =>
                                    `<option value="${s}" ${task.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                            </select>
                        </div>
                        <div class="field">
                            <label>Classification</label>
                            <select data-field="classification" data-id="${task.id}">
                                ${['CONFIRMED','PROPOSED','TBD'].map(c =>
                                    `<option value="${c}" ${task.classification === c ? 'selected' : ''}>${c}</option>`).join('')}
                            </select>
                        </div>
                        <div class="field">
                            <label>Priority</label>
                            <select data-field="priority" data-id="${task.id}">
                                ${['High','Medium','Low'].map(p =>
                                    `<option value="${p}" ${task.priority === p ? 'selected' : ''}>${p}</option>`).join('')}
                            </select>
                        </div>
                        <div class="field">
                            <label>Dependencies (comma-separated IDs)</label>
                            <input type="text" value="${task.dependencies.join(', ')}" data-field="dependencies" data-id="${task.id}">
                        </div>
                        <div class="field full">
                            <label>Notes / Acceptance Criteria</label>
                            <textarea data-field="notes" data-id="${task.id}">${escapeHtml(task.notes)}</textarea>
                        </div>
                        <div class="field full">
                            <label>Evidence / References</label>
                            <textarea data-field="evidence" data-id="${task.id}">${escapeHtml(task.evidence)}</textarea>
                        </div>
                    </div>
                </div>
            </div>
            <div class="task-actions">
                <button class="task-expand-btn" data-action="expand-task" data-id="${task.id}" title="Details">
                    <i data-lucide="more-horizontal"></i>
                </button>
            </div>
        </div>`;
}

/* ---------- Other Views (unchanged) ---------- */

function viewFeatures() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Feature Inventory</h1>
                <p class="page-subtitle">${state.features.length} features across ${new Set(state.features.map(f => f.module)).size} modules</p>
            </div>
        </div>
        <div class="panel">
            <div class="panel-body flush">
                <div class="table-wrap">
                    <table class="data-table">
                        <thead><tr><th>ID</th><th>Module</th><th>Feature</th><th>Classification</th><th>Priority</th><th>Status</th></tr></thead>
                        <tbody>
                            ${state.features.map(f => `
                                <tr>
                                    <td class="cell-id">${f.id}</td>
                                    <td>${escapeHtml(f.module)}</td>
                                    <td class="cell-title">${escapeHtml(f.name)}</td>
                                    <td>${classBadge(f.classification)}</td>
                                    <td>${priorityBadge(f.priority)}</td>
                                    <td>${statusBadge(f.status)}</td>
                                </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>`;
}

function viewWorkflows() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Workflow Center</h1>
                <p class="page-subtitle">${state.workflows.length} business workflows with exception paths</p>
            </div>
        </div>
        ${state.workflows.map(wf => `
            <div class="panel" style="margin-bottom:var(--s-4)">
                <div class="panel-header">
                    <div class="panel-title" style="text-transform:none;font-size:14px;letter-spacing:0">
                        <span class="phase-id" style="margin-right:8px">${wf.id}</span>
                        ${escapeHtml(wf.name)}
                    </div>
                </div>
                <div class="panel-body">
                    <div class="diagram-wrap"><div class="mermaid">${wf.diagram}</div></div>
                </div>
            </div>`).join('')}`;
}

function viewArchitecture() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Architecture</h1>
                <p class="page-subtitle">System, security, and technology decisions</p>
            </div>
        </div>
        <div class="panel" style="margin-bottom:var(--s-4)">
            <div class="panel-header"><div class="panel-title">System Architecture</div></div>
            <div class="panel-body"><div class="diagram-wrap"><div class="mermaid">${state.architecture.overview}</div></div></div>
        </div>
        <div class="panel" style="margin-bottom:var(--s-4)">
            <div class="panel-header"><div class="panel-title">Security &amp; Authorization Model</div></div>
            <div class="panel-body"><div class="diagram-wrap"><div class="mermaid">${state.architecture.security}</div></div></div>
        </div>
        <div class="panel">
            <div class="panel-header"><div class="panel-title">Technology Stack</div></div>
            <div class="panel-body flush">
                <table class="data-table">
                    <thead><tr><th>Layer</th><th>Technology</th><th>Status</th></tr></thead>
                    <tbody>
                        <tr><td class="cell-title">Backend</td><td>Java 21, Spring Boot, REST API, Spring Security</td><td>${classBadge('CONFIRMED')}</td></tr>
                        <tr><td class="cell-title">Database</td><td>PostgreSQL</td><td>${classBadge('CONFIRMED')}</td></tr>
                        <tr><td class="cell-title">Frontend</td><td>React, TypeScript, Responsive UI</td><td>${classBadge('CONFIRMED')}</td></tr>
                        <tr><td class="cell-title">Cloud Object Storage</td><td>Provider TBD</td><td>${classBadge('PROPOSED')}</td></tr>
                        <tr><td class="cell-title">Transactional Email</td><td>Service TBD</td><td>${classBadge('TBD')}</td></tr>
                        <tr><td class="cell-title">HTTPS / Backups / Logging</td><td>Standard production requirements</td><td>${classBadge('CONFIRMED')}</td></tr>
                    </tbody>
                </table>
            </div>
        </div>`;
}

function viewDependencies() {
    const allTasks = state.phases.flatMap(p => p.milestones.flatMap(m => m.tasks.map(t => ({ ...t, phaseId: p.id }))));
    const withDeps = allTasks.filter(t => t.dependencies && t.dependencies.length);
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Dependencies</h1>
                <p class="page-subtitle">${withDeps.length} tasks with defined prerequisites</p>
            </div>
        </div>
        <div class="panel">
            <div class="panel-body flush">
                <div class="table-wrap">
                    <table class="data-table">
                        <thead><tr><th>Task</th><th>Phase</th><th>Depends On</th><th>Status</th></tr></thead>
                        <tbody>
                            ${withDeps.length === 0
                                ? `<tr><td colspan="4" class="empty-state">No dependencies defined yet.</td></tr>`
                                : withDeps.map(t => `
                                    <tr>
                                        <td class="cell-title">${escapeHtml(t.title)} <span class="cell-id">(${t.id})</span></td>
                                        <td><span class="phase-id">${t.phaseId}</span></td>
                                        <td class="cell-id">${t.dependencies.join(', ')}</td>
                                        <td>${statusBadge(t.status)}</td>
                                    </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>`;
}

function viewTesting() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Testing Center</h1>
                <p class="page-subtitle">Test case inventory (populated during Phase 7)</p>
            </div>
        </div>
        <div class="panel">
            <div class="panel-body">
                <p style="color:var(--text-muted);font-size:13px;line-height:1.6">
                    Test cases will be logged here as Phase 7 (System Integration &amp; QA) is executed.
                    All financial workflows — including cash reconciliation, partial/advance payments, and utility calculations — must pass validation tests before production deployment.
                </p>
                <div style="margin-top:var(--s-4);padding:var(--s-4);background:var(--bg-subtle);border-radius:var(--r);border-left:2px solid var(--warning)">
                    <div style="font-size:12px;font-weight:600;color:var(--warning);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">Note</div>
                    <div style="font-size:13px;color:var(--text-muted)">Historical financial records must never be deleted. Corrections must use reversals or adjustments.</div>
                </div>
            </div>
        </div>`;
}

function viewDecisions() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Decision Log</h1>
                <p class="page-subtitle">Architectural and business decisions with alternatives</p>
            </div>
        </div>
        <div class="panel">
            <div class="panel-body flush">
                <div class="table-wrap">
                    <table class="data-table">
                        <thead><tr><th>ID</th><th>Title</th><th>Alternatives</th><th>Status</th><th>Date</th><th>Reasoning</th></tr></thead>
                        <tbody>
                            ${state.decisions.map(d => `
                                <tr>
                                    <td class="cell-id">${d.id}</td>
                                    <td>
                                        <div class="cell-title">${escapeHtml(d.title)}</div>
                                        <div class="cell-muted">${escapeHtml(d.description)}</div>
                                    </td>
                                    <td class="cell-muted">${escapeHtml(d.alternatives)}</td>
                                    <td>${classBadge(d.status)}</td>
                                    <td class="cell-id">${d.date}</td>
                                    <td style="max-width:280px">${escapeHtml(d.reasoning)}</td>
                                </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>`;
}

function viewRisks() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Risk Register</h1>
                <p class="page-subtitle">Identified risks, severity, and mitigation</p>
            </div>
        </div>
        <div class="panel">
            <div class="panel-body flush">
                <div class="table-wrap">
                    <table class="data-table">
                        <thead><tr><th>ID</th><th>Description</th><th>Severity</th><th>Likelihood</th><th>Mitigation</th><th>Owner</th><th>Status</th></tr></thead>
                        <tbody>
                            ${state.risks.map(r => `
                                <tr>
                                    <td class="cell-id">${r.id}</td>
                                    <td class="cell-title">${escapeHtml(r.description)}</td>
                                    <td>${priorityBadge(r.severity)}</td>
                                    <td class="cell-muted">${r.likelihood}</td>
                                    <td style="max-width:300px">${escapeHtml(r.mitigation)}</td>
                                    <td class="cell-muted">${escapeHtml(r.owner)}</td>
                                    <td>${statusBadge(r.status === 'Open' ? 'In Progress' : 'Completed')}</td>
                                </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>`;
}

function viewChanges() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Change Log</h1>
                <p class="page-subtitle">Scope changes and requirement updates</p>
            </div>
        </div>
        <div class="panel">
            <div class="panel-body">
                ${state.changes.length === 0
                    ? `<div class="empty-state">No scope changes recorded. All requirements are aligned with the Phase 0 approved baseline.</div>`
                    : `<div class="table-wrap"><table class="data-table">
                        <thead><tr><th>Date</th><th>Type</th><th>Description</th></tr></thead>
                        <tbody>${state.changes.map(c => `<tr><td class="cell-id">${c.date}</td><td>${escapeHtml(c.type)}</td><td>${escapeHtml(c.desc)}</td></tr>`).join('')}</tbody>
                    </table></div>`}
            </div>
        </div>`;
}

/* ============================================================
   FILTERS (Fix #1: Search with auto-expand + highlighting)
   ============================================================ */

function applyFilters() {
    const q = filterState.query.toLowerCase().trim();
    const s = filterState.status;
    const c = filterState.class;
    const p = filterState.priority;

    const matchingPhases = new Set();
    const matchingMilestones = new Set();
    let visible = 0, total = 0;

    // Pass 1: restore all titles (remove any previous highlighting)
    document.querySelectorAll('.task').forEach(el => {
        const titleEl = el.querySelector('.task-title');
        if (titleEl && titleEl.dataset.original) {
            titleEl.textContent = titleEl.dataset.original;
            delete titleEl.dataset.original;
        }
        el.classList.remove('search-match');
    });

    // Pass 2: filter tasks and collect matches
    document.querySelectorAll('.task').forEach(el => {
        total++;
        const titleEl = el.querySelector('.task-title');
        const title = titleEl ? titleEl.textContent.toLowerCase() : '';
        const taskId = (el.dataset.task || '').toLowerCase();

        const matchS = s === 'all' || el.dataset.status === s;
        const matchC = c === 'all' || el.dataset.class === c;
        const matchP = p === 'all' || el.dataset.priority === p;
        const matchQ = !q || title.includes(q) || taskId.includes(q);
        const show = matchS && matchC && matchP && matchQ;

        el.style.display = show ? '' : 'none';

        if (show) {
            visible++;
            if (q) {
                const phase = el.closest('.phase');
                const milestone = el.closest('.milestone');
                if (phase) matchingPhases.add(phase.dataset.phase);
                if (milestone) matchingMilestones.add(milestone.dataset.milestone);

                el.classList.add('search-match');

                // Highlight matching text in title
                if (titleEl && title.includes(q)) {
                    titleEl.dataset.original = titleEl.textContent;
                    titleEl.innerHTML = highlightText(titleEl.textContent, q);
                }
            }
        }
    });

    // Pass 3: hide phases/milestones with no visible tasks when searching
    document.querySelectorAll('.milestone').forEach(m => {
        if (q) {
            const hasVisible = Array.from(m.querySelectorAll('.task')).some(t => t.style.display !== 'none');
            m.style.display = hasVisible ? '' : 'none';
        } else {
            m.style.display = '';
        }
    });

    document.querySelectorAll('.phase').forEach(ph => {
        if (q) {
            const hasVisible = Array.from(ph.querySelectorAll('.task')).some(t => t.style.display !== 'none');
            ph.style.display = hasVisible ? '' : 'none';
        } else {
            ph.style.display = '';
        }
    });

    // Pass 4: auto-expand matching parents
    if (q) {
        matchingPhases.forEach(id => {
            const el = document.querySelector(`.phase[data-phase="${id}"]`);
            if (el) el.classList.add('open');
        });
        matchingMilestones.forEach(id => {
            const el = document.querySelector(`.milestone[data-milestone="${id}"]`);
            if (el) el.classList.add('open');
        });
    }

    // Update filter count
    const countEl = document.getElementById('filter-count');
    if (countEl) {
        countEl.textContent = `${visible} of ${total} tasks`;
        countEl.classList.toggle('has-query', q.length > 0);
    }
}

/* ============================================================
   EVENTS (refactored to use event delegation)
   ============================================================ */

function bindViewEvents() {
    // Sidebar navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.onclick = () => {
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            currentView = item.dataset.view;
            render();
            document.getElementById('sidebar').classList.remove('open');
            window.scrollTo({ top: 0 });
        };
    });

    // Mobile menu
    const mm = document.getElementById('mobile-menu');
    if (mm) mm.onclick = () => document.getElementById('sidebar').classList.toggle('open');

    // Footer actions
    const btnExport = document.getElementById('btn-export');
    if (btnExport) btnExport.onclick = exportData;
    const btnReset = document.getElementById('btn-reset');
    if (btnReset) btnReset.onclick = resetState;
    const fileImport = document.getElementById('file-import');
    if (fileImport) fileImport.onchange = (e) => { if (e.target.files[0]) importData(e.target.files[0]); };

    // Roadmap filters
    const search = document.getElementById('filter-search');
    const fStatus = document.getElementById('filter-status');
    const fClass = document.getElementById('filter-class');
    const fPriority = document.getElementById('filter-priority');

    if (search) {
        search.oninput = () => {
            filterState.query = search.value;
            applyFilters();
        };
        fStatus.onchange = () => { filterState.status = fStatus.value; applyFilters(); };
        fClass.onchange = () => { filterState.class = fClass.value; applyFilters(); };
        fPriority.onchange = () => { filterState.priority = fPriority.value; applyFilters(); };

        // Apply initial filter state (in case of re-render)
        search.value = filterState.query;
        fStatus.value = filterState.status;
        fClass.value = filterState.class;
        fPriority.value = filterState.priority;
        applyFilters();
    }

    // Event delegation for roadmap interactions
    const roadmapRoot = document.getElementById('roadmap-root');
    if (roadmapRoot) {
        // Click delegation
        roadmapRoot.addEventListener('click', (e) => {
            // Task checkbox toggle (Fix #2: targeted update, no re-render)
            const checkEl = e.target.closest('[data-action="toggle-task"]');
            if (checkEl) {
                e.stopPropagation();
                const task = findTask(checkEl.dataset.id);
                if (task) {
                    const newStatus = task.status === 'Completed' ? 'Not Started' : 'Completed';
                    setTaskStatus(checkEl.dataset.id, newStatus);
                }
                return;
            }

            // Task title / expand button
            const expandEl = e.target.closest('[data-action="expand-task"]');
            if (expandEl) {
                e.stopPropagation();
                const details = document.getElementById('details-' + expandEl.dataset.id);
                if (details) details.classList.toggle('open');
                return;
            }

            // Phase toggle
            const phaseHead = e.target.closest('[data-toggle="phase"]');
            if (phaseHead && !e.target.closest('[data-action]')) {
                phaseHead.closest('.phase').classList.toggle('open');
                return;
            }

            // Milestone toggle
            const msHead = e.target.closest('[data-toggle="milestone"]');
            if (msHead && !e.target.closest('[data-action]')) {
                msHead.closest('.milestone').classList.toggle('open');
                return;
            }
        });

        // Change delegation (for dropdowns and textareas)
        roadmapRoot.addEventListener('change', (e) => {
            const fieldEl = e.target.closest('[data-field][data-id]');
            if (!fieldEl) return;

            const taskId = fieldEl.dataset.id;
            const field = fieldEl.dataset.field;
            const task = findTask(taskId);
            if (!task) return;

            if (field === 'status') {
                // Use targeted update (same as checkbox)
                setTaskStatus(taskId, fieldEl.value);
            } else {
                // Other fields: update data + targeted badge update if needed
                let value = fieldEl.value;
                if (field === 'dependencies') {
                    value = value.split(',').map(s => s.trim()).filter(Boolean);
                }
                task[field] = value;
                saveState();

                if (field === 'classification' || field === 'priority') {
                    updateTaskBadges(taskId);
                }
                // dependencies, notes, evidence: no UI update needed
            }
        });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // "/" to focus search on roadmap view
        if (e.key === '/' && currentView === 'roadmap') {
            const active = document.activeElement;
            if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT')) return;
            const searchEl = document.getElementById('filter-search');
            if (searchEl) {
                e.preventDefault();
                searchEl.focus();
                searchEl.select();
            }
        }
        // Escape to clear search
        if (e.key === 'Escape' && currentView === 'roadmap') {
            const searchEl = document.getElementById('filter-search');
            if (searchEl && document.activeElement === searchEl && searchEl.value) {
                searchEl.value = '';
                filterState.query = '';
                applyFilters();
            }
        }
    });
}

/* ---------- Init ---------- */

document.addEventListener('DOMContentLoaded', () => render());
