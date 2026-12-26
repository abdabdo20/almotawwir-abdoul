(() => {
  'use strict';

  const ICONS = {
    wrench: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    sliders: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
    diag: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    gamepad: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="13" r="1"/><circle cx="18" cy="11" r="1"/><rect x="2" y="6" width="20" height="12" rx="6"/></svg>`,
    broom: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v8"/><path d="M5 10h14l-1.5 11h-11z"/></svg>`,
    runtime: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"/></svg>`,
    directx: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/></svg>`,
    sys: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/></svg>`,
    net: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>`,
    settings: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/></svg>`,
    perf: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>`,
    printer: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
    hardware: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    chevronDown: `<svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  };

  const NAV_GROUPS = {
    system: [
      { id: 'repair', label: 'الإصلاح', icon: 'wrench', children: ['runtime', 'directx', 'system', 'network'] },
      { id: 'optimize', label: 'التحسين', icon: 'sliders', children: ['settings', 'performance'] },
      { id: 'diagnostics', label: 'التشخيص', icon: 'diag', children: ['printer', 'hardware'] },
    ],
    games: [
      { id: 'gameOpt', label: 'أداء الألعاب', icon: 'gamepad', children: ['fpsBoost', 'gameNet'] },
      { id: 'gameClean', label: 'التنظيف والذاكرة', icon: 'broom', children: ['gameMem'] },
    ],
  };

  const CAT_ICON_MAP = {
    runtime: 'runtime',
    directx: 'directx',
    system: 'sys',
    network: 'net',
    settings: 'settings',
    performance: 'perf',
    printer: 'printer',
    hardware: 'hardware',
    fpsBoost: 'gamepad',
    gameNet: 'net',
    gameMem: 'broom',
  };

  const state = {
    mode: 'system',
    selectedGroup: 'repair',
    selectedCategory: null, // null means show whole group
    collapsedGroups: new Set(),
    expandedCards: new Set(),
    data: null,
    isBusy: false,
    userName: localStorage.getItem('abdoul_username') || 'عبدول',
    logs: [],
  };

  const el = {
    nav: document.getElementById('sidebarNav'),
    results: document.getElementById('resultsArea'),
    statusOrb: document.getElementById('statusOrb'),
    orbSymbol: document.getElementById('orbSymbol'),
    heroTitle: document.getElementById('heroTitle'),
    heroSubtitle: document.getElementById('heroSubtitle'),
    heroProgress: document.getElementById('heroProgress'),
    heroProgressBar: document.getElementById('heroProgressBar'),
    optimizeAllBtn: document.getElementById('optimizeAllBtn'),
    rescanBtn: document.getElementById('rescanBtn'),
    tabSystem: document.getElementById('tabSystem'),
    tabGames: document.getElementById('tabGames'),
    menuBtn: document.getElementById('menuBtn'),
    menuDropdown: document.getElementById('menuDropdown'),
    minBtn: document.getElementById('minBtn'),
    closeBtn: document.getElementById('closeBtn'),
    proBtn: document.getElementById('proBtn'),
    profileBtn: document.getElementById('profileBtn'),
    modalBackdrop: document.getElementById('modalBackdrop'),
    modalTitle: document.getElementById('modalTitle'),
    modalBody: document.getElementById('modalBody'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    toast: document.getElementById('toast'),
    envLabel: document.getElementById('envLabel'),
    versionTag: document.getElementById('versionTag'),
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function addLog(msg) {
    const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
    state.logs.unshift(`[${time}] ${msg}`);
    if (state.logs.length > 200) state.logs.pop();
  }

  let toastTimer = null;
  function showToast(text) {
    el.toast.textContent = text;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2800);
  }

  function openModal(title, html) {
    el.modalTitle.textContent = title;
    el.modalBody.innerHTML = html;
    el.modalBackdrop.classList.add('open');
  }

  function closeModal() {
    el.modalBackdrop.classList.remove('open');
  }

  function getCategoryIssues(cat) {
    return cat ? cat.items.filter((i) => i.status === 'issue').length : 0;
  }

  function getGroupIssues(group) {
    if (!state.data) return 0;
    return group.children.reduce((sum, cid) => sum + getCategoryIssues(state.data.categories[cid]), 0);
  }

  function getVisibleCategories() {
    if (!state.data) return [];
    if (state.selectedCategory) {
      const cat = state.data.categories[state.selectedCategory];
      return cat ? [cat] : [];
    }
    const group = (NAV_GROUPS[state.mode] || []).find((g) => g.id === state.selectedGroup);
    if (!group) return [];
    return group.children.map((id) => state.data.categories[id]).filter(Boolean);
  }

  function renderSidebar() {
    const groups = NAV_GROUPS[state.mode] || [];
    el.nav.innerHTML = groups
      .map((g) => {
        const gIssues = getGroupIssues(g);
        const collapsed = state.collapsedGroups.has(g.id);
        const isGroupActive = state.selectedGroup === g.id && !state.selectedCategory;
        const childrenHtml = g.children
          .map((cid) => {
            const cat = state.data?.categories[cid];
            if (!cat) return '';
            const cIssues = getCategoryIssues(cat);
            const active = state.selectedCategory === cid;
            return `
              <button class="nav-item-btn ${active ? 'active' : ''}" data-group="${g.id}" data-cat="${cid}">
                <span class="nav-item-right">
                  ${ICONS[CAT_ICON_MAP[cid]] || ICONS.sys}
                  <span>${cat.title}</span>
                </span>
                <span class="count-badge ${cIssues === 0 ? 'hidden' : ''}">${cIssues}</span>
              </button>`;
          })
          .join('');
        return `
          <div class="nav-group ${collapsed ? 'collapsed' : ''}" data-group-wrap="${g.id}">
            <button class="nav-group-btn ${isGroupActive ? 'active-group' : ''}" data-group="${g.id}">
              <span class="nav-group-right">
                ${ICONS[g.icon] || ICONS.wrench}
                <span>${g.label}</span>
              </span>
              <span class="nav-group-left">
                <span class="count-badge ${gIssues === 0 ? 'hidden' : ''}">${gIssues}</span>
                ${ICONS.chevronDown}
              </span>
            </button>
            <div class="nav-children">${childrenHtml}</div>
          </div>`;
      })
      .join('');

    el.nav.querySelectorAll('.nav-group-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.group;
        if (state.selectedGroup === gid && !state.selectedCategory) {
          if (state.collapsedGroups.has(gid)) state.collapsedGroups.delete(gid);
          else state.collapsedGroups.add(gid);
        } else {
          state.selectedGroup = gid;
          state.selectedCategory = null;
          state.collapsedGroups.delete(gid);
        }
        render();
      });
    });

    el.nav.querySelectorAll('.nav-item-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedGroup = btn.dataset.group;
        state.selectedCategory = btn.dataset.cat;
        state.expandedCards.add(btn.dataset.cat);
        render();
      });
    });
  }

  function renderHero() {
    if (state.isBusy) return;
    const cats = getVisibleCategories();
    const issueCount = cats.reduce((s, c) => s + getCategoryIssues(c), 0);
    const checkedCount = cats.reduce((s, c) => s + c.items.filter((i) => i.status === 'issue' && i.checked).length, 0);

    el.statusOrb.className = 'status-orb ' + (issueCount > 0 ? 'danger' : 'ok');
    el.orbSymbol.innerHTML = issueCount > 0 ? '!' : ICONS.check;

    if (issueCount > 0) {
      el.heroTitle.innerHTML = `تم اكتشاف <span class="issue-num">${issueCount}</span> عنصر للتحسين. حسّن الآن.`;
      el.heroSubtitle.textContent = 'حسّن الجهاز لسرعة وثبات أفضل.';
      el.optimizeAllBtn.textContent = checkedCount > 0 ? 'تحسين الكل' : 'اختر عناصر';
      el.optimizeAllBtn.disabled = checkedCount === 0;
    } else {
      el.heroTitle.textContent = 'كل شيء يعمل جيدًا. لا توجد مشكلات.';
      el.heroSubtitle.textContent = 'نظامك محسّن وجاهز بأعلى سرعة وثبات.';
      el.optimizeAllBtn.textContent = 'تم التحسين';
      el.optimizeAllBtn.disabled = true;
    }
  }

  function renderCard(cat) {
    const issueCount = getCategoryIssues(cat);
    const hasIssues = issueCount > 0;
    const isExpanded = state.expandedCards.has(cat.id);
    const allChecked = hasIssues && cat.items.filter((i) => i.status === 'issue').every((i) => i.checked);

    const rowsHtml = cat.items
      .map((item) => {
        const isIssue = item.status === 'issue';
        const statusLabel = isIssue ? 'مشكلة' : item.status === 'fixed' ? 'تم الإصلاح' : 'طبيعي';
        return `
          <div class="item-row ${isIssue ? 'is-issue' : ''}">
            <div class="item-right">
              ${
                isIssue
                  ? `<span class="custom-check ${item.checked ? 'checked' : ''}" data-check-item="${item.id}" data-cat-id="${cat.id}" role="checkbox" aria-checked="${item.checked}">${ICONS.check}</span>`
                  : `<span class="item-ok-tick">${ICONS.check}</span>`
              }
              <div class="item-name-wrap">
                <span class="item-name" title="${item.label}">${item.label}</span>
                ${isIssue && item.hint ? `<span class="item-hint">${item.hint}</span>` : ''}
              </div>
            </div>
            <span class="item-status ${item.status}">${statusLabel}</span>
          </div>`;
      })
      .join('');

    return `
      <article class="cat-card ${isExpanded ? 'expanded' : ''}" data-card="${cat.id}">
        <div class="cat-header" data-toggle-card="${cat.id}">
          <div class="cat-header-right">
            ${
              hasIssues
                ? `<span class="custom-check ${allChecked ? 'checked' : ''}" data-check-cat="${cat.id}" role="checkbox" aria-checked="${allChecked}">${ICONS.check}</span>`
                : ''
            }
            <span class="cat-icon ${hasIssues ? '' : 'ok-icon'}">${ICONS[CAT_ICON_MAP[cat.id]] || ICONS.sys}</span>
            <span class="cat-title">${cat.title}</span>
            ${cat.pro && hasIssues ? `<span class="pro-tag">PRO</span>` : ''}
            ${hasIssues ? `<span class="cat-issue-chip">${issueCount} مشكلة</span>` : ''}
          </div>
          ${ICONS.chevronDown}
        </div>
        <div class="cat-body">${rowsHtml}</div>
      </article>`;
  }

  function renderResults() {
    if (!state.data) {
      el.results.innerHTML = '';
      return;
    }
    const cats = getVisibleCategories();
    const problemCats = cats.filter((c) => getCategoryIssues(c) > 0);
    const healthyCats = cats.filter((c) => getCategoryIssues(c) === 0);

    let html = '';
    if (problemCats.length > 0) {
      html += `
        <div>
          <div class="section-label">تم اكتشاف مشكلات. يوصى بالتحسين.</div>
          <div class="cards-stack">${problemCats.map(renderCard).join('')}</div>
        </div>`;
    } else if (!state.selectedCategory) {
      html += `
        <div class="empty-banner">
          <span class="item-ok-tick" style="width:22px;height:22px;">${ICONS.check}</span>
          <span>ممتاز! جميع الفحوصات في هذا القسم سليمة ولا تتطلب أي إجراء.</span>
        </div>`;
    }

    if (healthyCats.length > 0) {
      html += `
        <div>
          <div class="section-label">كل شيء يعمل جيدًا. لا يلزم إجراء.</div>
          <div class="cards-stack">${healthyCats.map(renderCard).join('')}</div>
        </div>`;
    }

    el.results.innerHTML = html;

    el.results.querySelectorAll('[data-toggle-card]').forEach((hdr) => {
      hdr.addEventListener('click', (e) => {
        if (e.target.closest('[data-check-cat]')) return;
        const cid = hdr.dataset.toggleCard;
        if (state.expandedCards.has(cid)) state.expandedCards.delete(cid);
        else state.expandedCards.add(cid);
        renderResults();
      });
    });

    el.results.querySelectorAll('[data-check-cat]').forEach((chk) => {
      chk.addEventListener('click', (e) => {
        e.stopPropagation();
        const cid = chk.dataset.checkCat;
        const cat = state.data.categories[cid];
        const issues = cat.items.filter((i) => i.status === 'issue');
        const next = !issues.every((i) => i.checked);
        issues.forEach((i) => (i.checked = next));
        renderHero();
        renderResults();
      });
    });

    el.results.querySelectorAll('[data-check-item]').forEach((chk) => {
      chk.addEventListener('click', (e) => {
        e.stopPropagation();
        const cid = chk.dataset.catId;
        const iid = chk.dataset.checkItem;
        const item = state.data.categories[cid]?.items.find((i) => i.id === iid);
        if (item) {
          item.checked = !item.checked;
          renderHero();
          renderResults();
        }
      });
    });
  }

  function render() {
    el.tabSystem.classList.toggle('active', state.mode === 'system');
    el.tabGames.classList.toggle('active', state.mode === 'games');
    el.profileBtn.textContent = (state.userName || 'ع').trim().charAt(0);
    renderSidebar();
    renderHero();
    renderResults();
  }

  async function performScan() {
    if (state.isBusy) return;
    state.isBusy = true;
    el.rescanBtn.disabled = true;
    el.optimizeAllBtn.disabled = true;
    el.statusOrb.className = 'status-orb busy';
    el.orbSymbol.textContent = '0%';
    el.heroTitle.textContent = 'جاري فحص النظام والملفات والخدمات...';
    el.heroSubtitle.textContent = 'يرجى الانتظار لحين اكتمال التحليل الشامل.';
    el.heroProgress.classList.add('active');

    let pct = 0;
    const timer = setInterval(() => {
      pct = Math.min(92, pct + 14);
      el.orbSymbol.textContent = `${pct}%`;
      el.heroProgressBar.style.width = `${pct}%`;
    }, 90);

    try {
      const result = await window.abdoulAPI.scanSystem();
      state.data = result;
      el.envLabel.textContent = result.mode === 'windows' ? 'متصل بـ Windows' : 'وضع المعاينة';
      addLog(`Scan completed (${result.mode}) — ${Object.keys(result.categories).length} categories checked.`);
    } catch (err) {
      addLog(`Scan error: ${err.message}`);
      showToast('حدث خطأ أثناء الفحص');
    } finally {
      clearInterval(timer);
      el.heroProgressBar.style.width = '100%';
      setTimeout(() => {
        el.heroProgress.classList.remove('active');
        el.heroProgressBar.style.width = '0%';
        state.isBusy = false;
        el.rescanBtn.disabled = false;
        render();
        showToast('اكتمل الفحص بنجاح!');
      }, 220);
    }
  }

  async function optimizeSelected() {
    if (state.isBusy || !state.data) return;
    const cats = getVisibleCategories();
    const queue = [];
    for (const cat of cats) {
      for (const item of cat.items) {
        if (item.status === 'issue' && item.checked) queue.push({ cat, item });
      }
    }
    if (!queue.length) {
      showToast('يرجى تحديد عنصر واحد على الأقل للتحسين');
      return;
    }

    state.isBusy = true;
    el.rescanBtn.disabled = true;
    el.optimizeAllBtn.disabled = true;
    el.statusOrb.className = 'status-orb busy';
    el.heroProgress.classList.add('active');
    el.heroTitle.textContent = `جاري تحسين ${queue.length} عنصر...`;

    let done = 0;
    let fixedCount = 0;
    for (const entry of queue) {
      el.heroSubtitle.textContent = `معالجة: ${entry.item.label}`;
      try {
        const res = await window.abdoulAPI.applyRepair(entry.item.fixAction);
        if (res.ok) {
          entry.item.status = 'fixed';
          entry.item.checked = false;
          fixedCount++;
          addLog(`Fixed [${entry.cat.title}] ${entry.item.label} -> ${res.message}`);
        } else {
          addLog(`Skipped [${entry.cat.title}] ${entry.item.label} -> ${res.message}`);
        }
      } catch (err) {
        addLog(`Error [${entry.item.label}]: ${err.message}`);
      }
      done++;
      const pct = Math.round((done / queue.length) * 100);
      el.orbSymbol.textContent = `${pct}%`;
      el.heroProgressBar.style.width = `${pct}%`;
    }

    state.isBusy = false;
    el.rescanBtn.disabled = false;
    el.heroProgress.classList.remove('active');
    el.heroProgressBar.style.width = '0%';
    render();
    showToast(`تم تحسين ${fixedCount} من أصل ${queue.length} عنصر بنجاح!`);
  }

  function wireEvents() {
    el.tabSystem.addEventListener('click', () => {
      state.mode = 'system';
      state.selectedGroup = 'repair';
      state.selectedCategory = null;
      render();
    });

    el.tabGames.addEventListener('click', () => {
      state.mode = 'games';
      state.selectedGroup = 'gameOpt';
      state.selectedCategory = null;
      render();
    });

    el.rescanBtn.addEventListener('click', performScan);
    el.optimizeAllBtn.addEventListener('click', optimizeSelected);

    el.minBtn.addEventListener('click', () => window.abdoulAPI?.windowAction('minimize'));
    el.closeBtn.addEventListener('click', () => window.abdoulAPI?.windowAction('close'));

    el.menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      el.menuDropdown.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#menuDropdown') && !e.target.closest('#menuBtn')) {
        el.menuDropdown.classList.remove('open');
      }
    });

    el.modalCloseBtn.addEventListener('click', closeModal);
    el.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === el.modalBackdrop) closeModal();
    });

    el.proBtn.addEventListener('click', () => {
      openModal(
        '💎 المطور عبدول Pro',
        `<p>النسخة الاحترافية من <strong>المطور عبدول</strong> مفعلة بالكامل وتمنحك وصولاً غير محدود لكل الأدوات:</p>
         <ul class="modal-feature-list">
           <li>✅ فحص وإصلاح مكتبات Runtime و DirectX و UCRT DLLs</li>
           <li>✅ تسريع الألعاب ورفع استقرار الإطارات (FPS Boost)</li>
           <li>✅ تقليل البنق (Ping) وإصلاح خدمات الشبكة و DNS</li>
           <li>✅ تشخيص الأعطال والخدمات والأجهزة بضغطة زر</li>
         </ul>
         <button class="btn-primary" style="width:100%" onclick="document.getElementById('modalBackdrop').classList.remove('open')">حسناً</button>`
      );
    });

    el.profileBtn.addEventListener('click', () => {
      openModal(
        '👤 ملف المستخدم',
        `<p>اختر الاسم الظاهر داخل برنامج <strong>المطور عبدول</strong>:</p>
         <input class="modal-input" id="profileNameInput" value="${escapeHtml(state.userName)}" placeholder="اكتب اسمك هنا" />
         <button class="btn-primary" style="width:100%" id="saveProfileBtn">حفظ الاسم</button>`
      );
      document.getElementById('saveProfileBtn').addEventListener('click', () => {
        const val = document.getElementById('profileNameInput').value.trim();
        if (val) {
          state.userName = val;
          localStorage.setItem('abdoul_username', val);
          render();
          closeModal();
          showToast(`أهلاً بك يا ${val}!`);
        }
      });
    });

    document.getElementById('menuRestore').addEventListener('click', async () => {
      el.menuDropdown.classList.remove('open');
      showToast('جاري إنشاء نقطة استعادة...');
      const res = await window.abdoulAPI.createRestorePoint();
      addLog(`Restore Point: ${res.message}`);
      showToast(res.ok ? 'تم إنشاء نقطة الاستعادة' : 'تعذر إنشاء نقطة الاستعادة');
      openModal('🛡️ نقطة استعادة النظام', `<p>${escapeHtml(res.message)}</p>`);
    });

    document.getElementById('menuExport').addEventListener('click', async () => {
      el.menuDropdown.classList.remove('open');
      if (!state.data) return;
      const res = await window.abdoulAPI.exportReport({
        app: 'المطور عبدول',
        version: el.versionTag.textContent,
        exportedAt: new Date().toISOString(),
        data: state.data,
        logs: state.logs,
      });
      if (res.ok) showToast('تم تصدير التقرير بنجاح');
    });

    document.getElementById('menuLogs').addEventListener('click', () => {
      el.menuDropdown.classList.remove('open');
      const content = state.logs.length ? state.logs.map(escapeHtml).join('\n') : 'No events logged yet.';
      openModal('📋 سجل العمليات', `<pre class="log-console">${content}</pre>`);
    });

    document.getElementById('menuSysInfo').addEventListener('click', () => {
      el.menuDropdown.classList.remove('open');
      const s = state.data?.systemInfo || {};
      openModal(
        '💻 معلومات الجهاز',
        `<div class="info-grid">
           <div class="info-cell"><span>النظام</span><strong>${s.os || 'Windows'}</strong></div>
           <div class="info-cell"><span>المعمارية</span><strong>${s.arch || 'x64'}</strong></div>
           <div class="info-cell"><span>أنوية المعالج</span><strong>${s.cpus || '-'}</strong></div>
           <div class="info-cell"><span>الذاكرة RAM</span><strong>${s.ramGB ? s.ramGB + ' GB' : '-'}</strong></div>
           <div class="info-cell"><span>الذاكرة المتاحة</span><strong>${s.freeRamGB ? s.freeRamGB + ' GB' : '-'}</strong></div>
           <div class="info-cell"><span>اسم الجهاز</span><strong>${s.hostname || '-'}</strong></div>
         </div>`
      );
    });

    document.getElementById('menuAbout').addEventListener('click', () => {
      el.menuDropdown.classList.remove('open');
      openModal(
        '✨ حول المطور عبدول',
        `<p><strong>المطور عبدول</strong> — أداة متكاملة لفحص وإصلاح مكتبات ويندوز وتحسين إعدادات النظام ورفع أداء الألعاب بواجهة عربية عصرية وسريعة.</p>
         <p style="margin-top:10px;color:#8a8fb5;">الإصدار: ${el.versionTag.textContent} • جميع الحقوق محفوظة © 2026 المطور عبدول.</p>`
      );
    });
  }

  async function init() {
    wireEvents();
    if (window.abdoulAPI?.getAppInfo) {
      const info = await window.abdoulAPI.getAppInfo();
      el.versionTag.textContent = `v${info.version}`;
    }
    await performScan();
  }

  init();
})();
