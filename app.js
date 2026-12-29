(function () {
  "use strict";

  const DATA = window.TERRARIA_DATA;
  const STORAGE_KEY = "terraria-fast-wiki-owned-v1";
  const STATE_KEY = "terraria-fast-wiki-ui-v1";

  const CATEGORY_LABELS = {
    armor: "Armadura",
    weapon: "Arma",
    accessory: "Acessório",
    station: "Estação",
    potion: "Poção"
  };

  const DIFFICULTY_SLOTS = {
    classic: { label: "Clássico", slots: 5 },
    expert: { label: "Expert", slots: 6 },
    master: { label: "Master", slots: 7 }
  };

  const defaultState = {
    view: "matrix", // matrix | focus
    focusClass: "melee",
    difficulty: "expert", // classic | expert | master
    scope: "all", // all | print
    density: "detailed", // compact | detailed
    checklistMode: false,
    search: ""
  };

  let state = loadUIState();
  let ownedSet = loadOwned();
  let currentModalItemId = null;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function loadOwned() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveOwned() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ownedSet)));
    } catch {
      // ignore storage quota errors
    }
  }

  function loadUIState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return { ...defaultState, ...parsed, search: "" };
    } catch {
      return { ...defaultState };
    }
  }

  function saveUIState() {
    try {
      const toSave = { ...state, search: "" };
      localStorage.setItem(STATE_KEY, JSON.stringify(toSave));
    } catch {
      // ignore
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function spriteImgHtml(sprite, alt, sizePx) {
    const url = DATA.spriteUrl(sprite);
    const letter = escapeHtml((alt || "?").trim().charAt(0).toUpperCase());
    return `<img class="pixel-img" src="${url}" alt="${escapeHtml(alt)}" loading="lazy" width="${sizePx}" height="${sizePx}" data-fallback-letter="${letter}" onerror="window.__wikiImgFallback(this)">`;
  }

  window.__wikiImgFallback = function (img) {
    const span = document.createElement("span");
    span.className = "img-fallback";
    const w = img.getAttribute("width") || "24";
    const h = img.getAttribute("height") || "24";
    span.style.width = w + "px";
    span.style.height = h + "px";
    span.textContent = img.getAttribute("data-fallback-letter") || "?";
    img.replaceWith(span);
  };

  function getVisibleStages() {
    const base = state.scope === "print"
      ? DATA.STAGES.filter((s) => s.inOriginalPrint)
      : DATA.STAGES;

    const q = normalizeText(state.search).trim();
    if (!q) return base;

    return base.filter((stage) => stageMatchesQuery(stage, q));
  }

  function itemMatchesQuery(item, q) {
    if (!q || !item) return false;
    const hay = normalizeText(
      [item.name, item.namePt, item.obtain, item.tip, CATEGORY_LABELS[item.category]].join(" ")
    );
    return hay.includes(q);
  }

  function stageMatchesQuery(stage, q) {
    if (!q) return true;
    const bossText = normalizeText(
      [
        stage.title,
        stage.shortTitle,
        stage.subtitle,
        stage.phase,
        stage.arenaTip,
        ...stage.bosses.map((b) => b.name + " " + b.namePt)
      ].join(" ")
    );
    if (bossText.includes(q)) return true;

    for (const cls of DATA.CLASSES) {
      const b = stage.builds[cls.id];
      const ids = [...b.armor, ...b.weapons, ...b.accessories];
      if (ids.some((id) => itemMatchesQuery(DATA.ITEMS[id], q))) {
        return true;
      }
      if (normalizeText(b.note || "").includes(q)) return true;
    }
    return false;
  }

  function collectUniqueStageItemIds() {
    const set = new Set();
    const stages = state.scope === "print"
      ? DATA.STAGES.filter((s) => s.inOriginalPrint)
      : DATA.STAGES;

    for (const stage of stages) {
      for (const cls of DATA.CLASSES) {
        const b = stage.builds[cls.id];
        for (const id of [...b.armor, ...b.weapons, ...b.accessories]) {
          const item = DATA.ITEMS[id];
          if (!item) continue;
          if (state.difficulty === "classic" && item.expert) continue;
          set.add(id);
        }
      }
    }
    return set;
  }

  function renderChip(itemId, queryNorm) {
    const item = DATA.ITEMS[itemId];
    if (!item) return "";

    const isOwned = ownedSet.has(itemId);
    const isMatch = queryNorm && itemMatchesQuery(item, queryNorm);
    const hideExpert = state.difficulty === "classic" && item.expert;

    const classes = ["item-chip"];
    if (isOwned) classes.push("is-owned");
    if (isMatch) classes.push("is-match");
    if (hideExpert) classes.push("is-expert-hidden");

    const shortLabel = state.density === "compact" ? item.namePt : item.namePt;
    const expertBadge = item.expert ? `<span class="exp-badge" title="Exclusivo Expert/Master">EXP</span>` : "";

    return `
      <button type="button" class="${classes.join(" ")}" data-item-id="${itemId}" title="${escapeHtml(item.namePt)} (${escapeHtml(item.name)}) — Clique para detalhes ou clique direito para marcar">
        ${spriteImgHtml(item.sprite, item.namePt, 24)}
        <span class="chip-text">
          <span class="chip-name">${escapeHtml(shortLabel)}</span>
          <span class="chip-meta">${escapeHtml(item.name)}</span>
        </span>
        ${expertBadge}
        <span class="check-dot" aria-hidden="true">✓</span>
      </button>
    `;
  }

  function renderBossBlock(stage) {
    const phaseCls = stage.phase === "Pre-Hardmode" ? "pre" : "hard";
    const phaseLabel = stage.phase === "Pre-Hardmode" ? "Pré-Hardmode" : "Hardmode";
    const sprites = stage.bosses
      .map(
        (b) => `
        <div class="boss-sprite-wrap" title="${escapeHtml(b.namePt)} (${escapeHtml(b.name)})">
          ${spriteImgHtml(b.sprite, b.namePt, 44)}
        </div>
      `
      )
      .join("");

    return `
      <span class="phase-badge ${phaseCls}">${phaseLabel}</span>
      <div class="boss-sprites">${sprites}</div>
      <h3 class="boss-title">${escapeHtml(stage.title)}</h3>
      <p class="boss-subtitle">${escapeHtml(stage.subtitle)}</p>
      <div class="arena-tip"><strong>Arena:</strong> ${escapeHtml(stage.arenaTip)}</div>
    `;
  }

  function renderBuildGroups(build, queryNorm) {
    const armorHtml = build.armor.map((id) => renderChip(id, queryNorm)).join("");
    const weaponsHtml = build.weapons.map((id) => renderChip(id, queryNorm)).join("");
    const accHtml = build.accessories.map((id) => renderChip(id, queryNorm)).join("");

    return `
      <div class="build-group">
        <div class="group-label">Armadura</div>
        <div class="chips-list">${armorHtml}</div>
      </div>
      <div class="build-group">
        <div class="group-label">Armas</div>
        <div class="chips-list">${weaponsHtml}</div>
      </div>
      <div class="build-group">
        <div class="group-label">Acessórios</div>
        <div class="chips-list">${accHtml}</div>
      </div>
      ${build.note ? `<div class="build-note">${escapeHtml(build.note)}</div>` : ""}
    `;
  }

  function renderJumpBar() {
    const bar = $("#jump-bar");
    const stages = state.scope === "print"
      ? DATA.STAGES.filter((s) => s.inOriginalPrint)
      : DATA.STAGES;

    let html = `<span class="jump-tag">Pré-HM:</span>`;
    let addedDivider = false;

    for (const stage of stages) {
      if (stage.phase === "Hardmode" && !addedDivider) {
        html += `<span class="jump-divider"></span><span class="jump-tag">Hardmode:</span>`;
        addedDivider = true;
      }
      const cls = stage.phase === "Pre-Hardmode" ? "pre" : "hard";
      html += `<button type="button" class="jump-pill ${cls}" data-jump="${stage.id}">${escapeHtml(stage.shortTitle)}</button>`;
    }

    bar.innerHTML = html;
  }

  function renderStatusBanner(visibleCount) {
    const banner = $("#status-banner");
    const diff = DIFFICULTY_SLOTS[state.difficulty];
    const modeLabel = state.checklistMode
      ? "Modo Checklist ATIVO: clique nos itens para marcar como coletados (clique direito também funciona no modo normal)."
      : "Clique em qualquer item para ver como obter + link da Wiki Oficial. Clique direito para marcar como coletado.";

    const filterNote = state.search.trim()
      ? ` · Filtrando por "<strong>${escapeHtml(state.search.trim())}</strong>" (${visibleCount} etapa(s))`
      : "";

    banner.innerHTML = `
      <div>${modeLabel}${filterNote}</div>
      <div><strong>${diff.label}</strong>: ${diff.slots} slots de acessório${state.difficulty === "classic" ? " (itens Expert ocultos)" : ""}</div>
    `;
  }

  function renderMatrixView(stages, queryNorm) {
    if (!stages.length) {
      return `
        <div class="empty-state">
          <h3>Nenhum item ou chefe encontrado para "${escapeHtml(state.search)}"</h3>
          <p>Tente buscar em português ou inglês (ex: <em>Terra Blade</em>, <em>Obsidiana</em>, <em>Plantera</em>, <em>Asas</em>).</p>
        </div>
      `;
    }

    const headCols = DATA.CLASSES.map(
      (cls) => `
        <th style="border-top: 3px solid ${cls.color};">
          <div class="class-head">
            <div class="class-head-top" style="color: ${cls.color};">
              ${spriteImgHtml(cls.sprite, cls.name, 24)}
              <span>${escapeHtml(cls.name.toUpperCase())}</span>
            </div>
            <div class="class-head-meta">${escapeHtml(cls.label)} · Reforja: <span>${escapeHtml(cls.weaponModifier)}</span></div>
          </div>
        </th>
      `
    ).join("");

    const rows = stages
      .map((stage) => {
        const classCells = DATA.CLASSES.map((cls) => {
          return `
            <td class="build-cell" style="box-shadow: inset 0 2px 0 ${cls.color}33;">
              ${renderBuildGroups(stage.builds[cls.id], queryNorm)}
            </td>
          `;
        }).join("");

        return `
          <tr class="stage-row" id="stage-${stage.id}">
            <td class="boss-cell">${renderBossBlock(stage)}</td>
            ${classCells}
          </tr>
        `;
      })
      .join("");

    return `
      <div class="matrix-scroll">
        <table class="matrix-table">
          <thead>
            <tr>
              <th class="boss-col-head">BOSS / ETAPA</th>
              ${headCols}
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderFocusView(stages, queryNorm) {
    const activeCls = DATA.CLASSES.find((c) => c.id === state.focusClass) || DATA.CLASSES[0];
    const station = DATA.ITEMS[activeCls.stationId];

    const tabs = DATA.CLASSES.map((cls) => {
      const isAct = cls.id === activeCls.id;
      return `
        <button type="button" class="class-tab ${isAct ? "active" : ""}" data-focus-class="${cls.id}" style="${isAct ? `border-color:${cls.color}; background:${cls.bg}; box-shadow:0 0 18px ${cls.color}33;` : ""}">
          ${spriteImgHtml(cls.sprite, cls.name, 30)}
          <span>
            <strong style="color:${cls.color}">${escapeHtml(cls.name)}</strong>
            <small>${escapeHtml(cls.label)}</small>
          </span>
        </button>
      `;
    }).join("");

    const summary = `
      <div class="class-summary" style="border-color: ${activeCls.color}66;">
        <div class="class-summary-left">
          <h2 style="color: ${activeCls.color}">${escapeHtml(activeCls.name)} — ${escapeHtml(activeCls.label)}</h2>
          <p>${escapeHtml(activeCls.description)} · Melhor reforja de arma: <strong style="color:var(--gold)">${escapeHtml(activeCls.weaponModifier)}</strong> (${escapeHtml(activeCls.altModifier)})</p>
        </div>
        ${
          station
            ? `<button type="button" class="btn" data-item-id="${station.id}">
                ${spriteImgHtml(station.sprite, station.namePt, 20)}
                Estação: ${escapeHtml(station.namePt)}
              </button>`
            : ""
        }
      </div>
    `;

    if (!stages.length) {
      return `<div class="class-tabs">${tabs}</div>${summary}
        <div class="empty-state">
          <h3>Nenhum resultado para "${escapeHtml(state.search)}"</h3>
          <p>Limpe a busca para ver toda a progressão de ${escapeHtml(activeCls.label)}.</p>
        </div>`;
    }

    const cards = stages
      .map((stage) => {
        const phaseCls = stage.phase === "Pre-Hardmode" ? "pre" : "hard";
        const sprites = stage.bosses
          .map((b) => `<div class="boss-sprite-wrap">${spriteImgHtml(b.sprite, b.namePt, 38)}</div>`)
          .join("");

        return `
          <article class="focus-card" id="stage-${stage.id}" style="border-color:${activeCls.color}55;">
            <div class="focus-card-head">
              <div>
                <span class="phase-badge ${phaseCls}">${stage.phase === "Pre-Hardmode" ? "Pré-Hardmode" : "Hardmode"}</span>
                <h3 class="boss-title">${escapeHtml(stage.title)}</h3>
                <p class="boss-subtitle" style="margin-bottom:0">${escapeHtml(stage.subtitle)}</p>
              </div>
              <div class="boss-sprites">${sprites}</div>
            </div>
            ${renderBuildGroups(stage.builds[activeCls.id], queryNorm)}
            <div class="arena-tip"><strong>Arena:</strong> ${escapeHtml(stage.arenaTip)}</div>
          </article>
        `;
      })
      .join("");

    return `<div class="class-tabs">${tabs}</div>${summary}<div class="focus-grid">${cards}</div>`;
  }

  function updateToolbarState() {
    document.body.classList.toggle("density-compact", state.density === "compact");
    document.body.classList.toggle("density-detailed", state.density === "detailed");
    document.body.classList.toggle("checklist-mode", state.checklistMode);

    $$("[data-view]").forEach((btn) => btn.classList.toggle("active", btn.dataset.view === state.view));
    $$("[data-difficulty]").forEach((btn) => btn.classList.toggle("active", btn.dataset.difficulty === state.difficulty));
    $$("[data-scope]").forEach((btn) => btn.classList.toggle("active", btn.dataset.scope === state.scope));
    $$("[data-density]").forEach((btn) => btn.classList.toggle("active", btn.dataset.density === state.density));

    const chkBtn = $("#btn-checklist");
    chkBtn.classList.toggle("active", state.checklistMode);
    chkBtn.textContent = state.checklistMode ? "✓ Checklist ON" : "☐ Checklist";

    const uniqueIds = collectUniqueStageItemIds();
    let ownedCount = 0;
    for (const id of uniqueIds) {
      if (ownedSet.has(id)) ownedCount++;
    }
    $("#progress-pill").textContent = `${ownedCount} / ${uniqueIds.size} coletados`;
    $("#slot-info-pill").textContent = `${DIFFICULTY_SLOTS[state.difficulty].slots} slots`;

    const clearBtn = $("#search-clear");
    clearBtn.classList.toggle("visible", state.search.length > 0);
  }

  function render() {
    updateToolbarState();
    renderJumpBar();

    const stages = getVisibleStages();
    const queryNorm = normalizeText(state.search).trim();
    renderStatusBanner(stages.length);

    const container = $("#app-view");
    container.innerHTML = state.view === "focus"
      ? renderFocusView(stages, queryNorm)
      : renderMatrixView(stages, queryNorm);
  }

  function toggleOwned(itemId) {
    if (!DATA.ITEMS[itemId]) return;
    if (ownedSet.has(itemId)) {
      ownedSet.delete(itemId);
    } else {
      ownedSet.add(itemId);
    }
    saveOwned();
    render();

    if (currentModalItemId === itemId) {
      updateModalOwnedButton(itemId);
    }
  }

  function updateModalOwnedButton(itemId) {
    const btn = $("#modal-toggle-owned");
    if (!btn) return;
    const owned = ownedSet.has(itemId);
    btn.textContent = owned ? "✓ Coletado (desmarcar)" : "☐ Marcar como coletado";
    btn.classList.toggle("btn-primary", !owned);
    btn.classList.toggle("active", owned);
  }

  function findUsages(itemId) {
    const usages = [];
    for (const stage of DATA.STAGES) {
      for (const cls of DATA.CLASSES) {
        const b = stage.builds[cls.id];
        if (b.armor.includes(itemId) || b.weapons.includes(itemId) || b.accessories.includes(itemId)) {
          usages.push(`${stage.shortTitle} · ${cls.name}`);
        }
      }
    }
    return usages;
  }

  function openItemModal(itemId) {
    const item = DATA.ITEMS[itemId];
    if (!item) return;
    currentModalItemId = itemId;

    const usages = findUsages(itemId);
    const body = $("#item-modal-body");
    body.innerHTML = `
      <div class="item-modal-head">
        <div class="item-modal-sprite">${spriteImgHtml(item.sprite, item.namePt, 48)}</div>
        <div>
          <h3>${escapeHtml(item.namePt)}</h3>
          <div class="item-modal-en">${escapeHtml(item.name)}</div>
          <div class="chips-list">
            <span class="phase-badge pre">${escapeHtml(CATEGORY_LABELS[item.category] || item.category)}</span>
            ${item.expert ? `<span class="exp-badge">Exclusivo Expert / Master</span>` : ""}
          </div>
        </div>
      </div>

      <div class="modal-section">
        <h4>Como obter / Craftar</h4>
        <p>${escapeHtml(item.obtain)}</p>
      </div>

      ${
        item.tip
          ? `<div class="modal-section">
              <h4>Dica rápida</h4>
              <p>${escapeHtml(item.tip)}</p>
            </div>`
          : ""
      }

      ${
        usages.length
          ? `<div class="modal-section">
              <h4>Recomendado em</h4>
              <div class="usage-tags">${usages.map((u) => `<span class="usage-tag">${escapeHtml(u)}</span>`).join("")}</div>
            </div>`
          : ""
      }

      <div class="modal-actions">
        <button type="button" class="btn" id="modal-toggle-owned"></button>
        <a class="btn btn-primary" href="${DATA.wikiUrl(item.wikiPage)}" target="_blank" rel="noopener noreferrer">
          Abrir na Wiki Oficial (terraria.wiki.gg) ↗
        </a>
      </div>
    `;

    updateModalOwnedButton(itemId);
    $("#modal-toggle-owned").addEventListener("click", () => toggleOwned(itemId));
    openModal("#item-modal");
  }

  function openBuffsModal() {
    const reforgeRows = DATA.REFORGES.map(
      (r) => `
        <tr>
          <td><strong>${escapeHtml(r.target)}</strong></td>
          <td class="reforge-best">${escapeHtml(r.best)}</td>
          <td style="color:var(--text-muted)">${escapeHtml(r.alt)}</td>
        </tr>
      `
    ).join("");

    const stationsHtml = DATA.ARENA_STATIONS.map((id) => {
      const it = DATA.ITEMS[id];
      return `
        <button type="button" class="mini-item-card" data-item-id="${id}">
          ${spriteImgHtml(it.sprite, it.namePt, 28)}
          <span>
            <strong>${escapeHtml(it.namePt)}</strong>
            <small>${escapeHtml(it.name)}</small>
          </span>
        </button>
      `;
    }).join("");

    const potionsHtml = DATA.ESSENTIAL_POTIONS.map((id) => {
      const it = DATA.ITEMS[id];
      return `
        <button type="button" class="mini-item-card" data-item-id="${id}">
          ${spriteImgHtml(it.sprite, it.namePt, 28)}
          <span>
            <strong>${escapeHtml(it.namePt)}</strong>
            <small>${escapeHtml(it.name)}</small>
          </span>
        </button>
      `;
    }).join("");

    $("#buffs-modal-body").innerHTML = `
      <h2 style="margin:0 0 4px;">Poções, Estações & Reforjas</h2>
      <p style="margin:0 0 14px; font-size:0.84rem; color:var(--text-muted);">Clique em qualquer estação ou poção para ver a receita completa.</p>

      <div class="modal-section">
        <h4>Melhores Reforjas (Goblin Tinkerer)</h4>
        <div style="overflow-x:auto;">
          <table class="reforge-table">
            <thead>
              <tr><th>Uso</th><th>Melhor</th><th>Alternativa</th></tr>
            </thead>
            <tbody>${reforgeRows}</tbody>
          </table>
        </div>
      </div>

      <div class="modal-section">
        <h4>Estações de Arena (duração infinita / passiva)</h4>
        <div class="mini-item-grid">${stationsHtml}</div>
      </div>

      <div class="modal-section">
        <h4>Poções Essenciais de Boss</h4>
        <div class="mini-item-grid">${potionsHtml}</div>
      </div>
    `;

    openModal("#buffs-modal");
  }

  function openImprovementsModal() {
    const items = DATA.PRINT_IMPROVEMENTS.map(
      (imp) => `
        <div class="improvement-item">
          <strong>${escapeHtml(imp.title)}</strong>
          <p>${escapeHtml(imp.desc)}</p>
        </div>
      `
    ).join("");

    $("#improvements-modal-body").innerHTML = `
      <h2 style="margin:0 0 4px;">O que melhoramos vs. Print original</h2>
      <p style="margin:0 0 14px; font-size:0.84rem; color:var(--text-muted);">Análise prática para deixar a consulta mais rápida, completa e fiel ao Terraria ${DATA.version}.</p>
      <div class="improvement-list">${items}</div>
    `;

    openModal("#improvements-modal");
  }

  function openModal(selector) {
    $(selector).classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    $$(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
    currentModalItemId = null;
    document.body.style.overflow = "";
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const viewBtn = e.target.closest("[data-view]");
      if (viewBtn) {
        state.view = viewBtn.dataset.view;
        saveUIState();
        render();
        return;
      }

      const diffBtn = e.target.closest("[data-difficulty]");
      if (diffBtn) {
        state.difficulty = diffBtn.dataset.difficulty;
        saveUIState();
        render();
        return;
      }

      const scopeBtn = e.target.closest("[data-scope]");
      if (scopeBtn) {
        state.scope = scopeBtn.dataset.scope;
        saveUIState();
        render();
        return;
      }

      const densBtn = e.target.closest("[data-density]");
      if (densBtn) {
        state.density = densBtn.dataset.density;
        saveUIState();
        render();
        return;
      }

      const focusTab = e.target.closest("[data-focus-class]");
      if (focusTab) {
        state.focusClass = focusTab.dataset.focusClass;
        saveUIState();
        render();
        return;
      }

      const jumpBtn = e.target.closest("[data-jump]");
      if (jumpBtn) {
        const el = document.getElementById("stage-" + jumpBtn.dataset.jump);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      const itemBtn = e.target.closest("[data-item-id]");
      if (itemBtn) {
        const id = itemBtn.dataset.itemId;
        if (state.checklistMode && !itemBtn.closest(".modal-backdrop")) {
          toggleOwned(id);
        } else {
          if (itemBtn.closest("#buffs-modal")) {
            $("#buffs-modal").classList.remove("open");
          }
          openItemModal(id);
        }
        return;
      }

      if (e.target.closest("[data-close-modal]") || e.target.classList.contains("modal-backdrop")) {
        closeAllModals();
      }
    });

    // Right-click on any item chip toggles owned quickly
    document.addEventListener("contextmenu", (e) => {
      const chip = e.target.closest(".item-chip[data-item-id]");
      if (!chip) return;
      e.preventDefault();
      toggleOwned(chip.dataset.itemId);
    });

    $("#btn-checklist").addEventListener("click", () => {
      state.checklistMode = !state.checklistMode;
      saveUIState();
      render();
    });

    $("#btn-reset-owned").addEventListener("click", () => {
      if (ownedSet.size === 0) return;
      if (window.confirm("Deseja limpar todos os itens marcados como coletados?")) {
        ownedSet.clear();
        saveOwned();
        render();
      }
    });

    $("#btn-buffs").addEventListener("click", openBuffsModal);
    $("#btn-improvements").addEventListener("click", openImprovementsModal);

    const searchInput = $("#search-input");
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value;
      render();
    });

    $("#search-clear").addEventListener("click", () => {
      searchInput.value = "";
      state.search = "";
      searchInput.focus();
      render();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllModals();
        return;
      }
      if ((e.ctrlKey && e.key.toLowerCase() === "k") || (e.key === "/" && document.activeElement !== searchInput)) {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    });
  }

  bindEvents();
  render();
})();
