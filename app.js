(function () {
  "use strict";

  const DATA = window.TERRARIA_DATA;
  const OWNED_KEY = "terraria-fast-wiki-owned-v1";
  const WORLD_KEY = "terraria-fast-wiki-world-v1";
  const STATE_KEY = "terraria-fast-wiki-ui-v2";

  const ID_MIGRATIONS = {
    "sniper-scope": "recon-scope",
    "mace": "flaming-mace",
    "honey-fin": "honey-bucket"
  };

  const CATEGORY_LABELS = {
    armor: "Armadura", weapon: "Arma", accessory: "Acessório",
    mount: "Montaria", utility: "Utilidade", station: "Estação",
    potion: "Poção", shimmer: "Buff Shimmer"
  };

  const TAG_LABELS = {
    safe: { text: "Seguro", cls: "tag-safe" },
    dps: { text: "Max DPS", cls: "tag-dps" },
    easy: { text: "Fácil", cls: "tag-easy" },
    v145: { text: "1.4.5+", cls: "tag-v145" }
  };

  const DIFF_INFO = {
    classic: { label: "Clássico", slots: 5 },
    expert: { label: "Expert", slots: 6 },
    master: { label: "Master", slots: 7 }
  };

  const defaultState = {
    tab: "matrix", // matrix | class | bosses | progression | shimmer | potions | events
    focusClass: "melee",
    difficulty: "expert",
    biome: "both", // both | corruption | crimson
    scope: "all", // all | essential | print
    density: "detailed", // compact | detailed
    checklistMode: false,
    simReforge: "menacing", // menacing | warding | lucky
    simBuffs: true,
    styleFilter: "all", // all | safe | dps | v145
    bossFilter: "all", // all | pre | hard | opt
    shimmerFilter: "all", // all | find | upgrades | reforge | cycles | postml
    search: ""
  };

  let state = loadJSON(STATE_KEY, defaultState, true);
  let ownedSet = loadOwned();
  let worldSet = loadWorld();
  let currentModalItemId = null;
  let lastOpenerModal = null;
  let lastFocusedEl = null;
  let toastTimer = null;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function loadJSON(key, fallback, stripSearch) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return { ...fallback };
      const parsed = JSON.parse(raw);
      return { ...fallback, ...parsed, ...(stripSearch ? { search: "" } : {}) };
    } catch {
      return { ...fallback };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify({ ...state, search: "" }));
    } catch {}
  }

  function loadOwned() {
    try {
      const raw = localStorage.getItem(OWNED_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      const set = new Set();
      let changed = false;
      for (const id of Array.isArray(arr) ? arr : []) {
        const next = ID_MIGRATIONS[id] || id;
        if (next !== id) changed = true;
        if (DATA.ITEMS[next]) set.add(next);
      }
      if (changed) localStorage.setItem(OWNED_KEY, JSON.stringify(Array.from(set)));
      return set;
    } catch { return new Set(); }
  }

  function saveOwned() {
    try { localStorage.setItem(OWNED_KEY, JSON.stringify(Array.from(ownedSet))); } catch {}
  }

  function loadWorld() {
    try {
      const raw = localStorage.getItem(WORLD_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch { return new Set(); }
  }

  function saveWorld() {
    try { localStorage.setItem(WORLD_KEY, JSON.stringify(Array.from(worldSet))); } catch {}
  }

  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2100);
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function rich(str) {
    return esc(str)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
  }

  function norm(str) {
    return String(str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function fmtNum(n) {
    return Number(n).toLocaleString("pt-BR");
  }

  function sprite(fn, alt, size, cls) {
    const url = esc(DATA.spriteUrl(fn));
    const letter = esc((alt || "?").trim().charAt(0).toUpperCase());
    return `<img class="${cls ? "pixel-img " + cls : "pixel-img"}" src="${url}" alt="${esc(alt)}" loading="lazy" width="${size}" height="${size}" data-fallback-letter="${letter}">`;
  }

  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.classList.contains("pixel-img")) return;
    const span = document.createElement("span");
    span.className = "img-fallback";
    span.style.width = (img.getAttribute("width") || "24") + "px";
    span.style.height = (img.getAttribute("height") || "24") + "px";
    span.textContent = img.getAttribute("data-fallback-letter") || "?";
    img.replaceWith(span);
  }, true);

  // Topbar scrolls naturally with the page (position: static)

  // Biome check
  function isOppositeBiome(item) {
    if (!item || !item.biome || state.biome === "both") return false;
    return item.biome !== state.biome;
  }

  function itemMatches(item, q) {
    if (!q || !item) return false;
    const hay = norm([item.name, item.namePt, item.obtain, item.easyObtain, item.tip, item.dropRate, CATEGORY_LABELS[item.category]].join(" "));
    return hay.includes(q);
  }

  function getScopedStages() {
    if (state.scope === "print") return DATA.STAGES.filter((s) => s.inOriginalPrint);
    if (state.scope === "essential") return DATA.STAGES.filter((s) => s.inEssential);
    return DATA.STAGES;
  }

  // ===== BOSS DROPS HELPERS =====
  function getStageDropGroups(stageId) {
    return (DATA.BOSS_DROPS && DATA.BOSS_DROPS[stageId]?.groups) || [];
  }

  function getAllStageDrops(stageId) {
    return getStageDropGroups(stageId).flatMap((g) => g.drops.map((d) => ({ ...d, _groupBiome: g.biome, _bossName: g.bossName })));
  }

  function resolveDiffVal(val, diff) {
    if (val && typeof val === "object") {
      return val[diff] ?? val.expert ?? val.classic ?? "";
    }
    return String(val ?? "");
  }

  function dropMatches(drop, q) {
    if (!q || !drop) return false;
    const hay = norm([drop.name, drop.namePt, drop.type, drop.note].join(" "));
    return hay.includes(q);
  }

  function isDropModeInactive(drop) {
    if (!drop) return false;
    if (drop.mode === "expert" && state.difficulty === "classic") return true;
    if (drop.mode === "master" && state.difficulty !== "master") return true;
    return false;
  }

  function isDropBiomeOpposite(drop, groupBiome) {
    const b = (drop && drop.biome) || groupBiome;
    if (!b || state.biome === "both") return false;
    return b !== state.biome;
  }

  function findDrop(stageId, dropId) {
    const stage = DATA.STAGES.find((s) => s.id === stageId);
    if (!stage) return null;
    for (const group of getStageDropGroups(stageId)) {
      const drop = group.drops.find((d) => d.id === dropId);
      if (drop) return { stage, group, drop };
    }
    return null;
  }

  function stageMatches(stage, q) {
    if (!q) return true;
    const text = norm([
      stage.title, stage.shortTitle, stage.subtitle, stage.phase, stage.arenaTip, stage.ammo,
      stage.bossStats.summon, stage.bossStats.immunities,
      ...(stage.bosses || []).map((bo) => `${bo.name} ${bo.namePt}`),
      ...Object.values(stage.strategy || {})
    ].join(" "));
    if (text.includes(q)) return true;
    if (stage.mountId && itemMatches(DATA.ITEMS[stage.mountId], q)) return true;
    if (getAllStageDrops(stage.id).some((d) => dropMatches(d, q))) return true;
    for (const c of DATA.CLASSES) {
      const b = stage.builds[c.id];
      if ([...b.armor, ...b.weapons, ...b.accessories].some((id) => itemMatches(DATA.ITEMS[id], q))) return true;
      if (norm(b.note || "").includes(q)) return true;
    }
    return false;
  }

  // ===== LIVE DPS / DEFENSE / TTK SIMULATOR =====
  function simulateBuild(stage, clsId) {
    const b = stage.builds[clsId];
    const weapon = DATA.ITEMS[b.primaryWeaponId] || DATA.ITEMS[b.weapons[0]];
    const slots = DIFF_INFO[state.difficulty].slots;
    const bossHp = stage.bossStats.hp[state.difficulty];
    const isHardmode = stage.phase === "Hardmode";

    // Baseline assumes typical mix of accessories (~12% dmg from reforges)
    let reforgeMult = 1.0;
    let extraDef = 0;
    if (state.simReforge === "menacing") {
      reforgeMult = 1 + (slots * 0.04) - 0.12;
    } else if (state.simReforge === "warding") {
      reforgeMult = 0.9; // skips offensive accessory reforges
      extraDef = slots * 4;
    } else if (state.simReforge === "lucky") {
      reforgeMult = clsId === "summoner" ? 0.94 : (1 + (slots * 0.032) - 0.12);
    }

    let buffMult = 1.0;
    if (state.simBuffs) {
      buffMult *= 1.10; // Wrath + Food (~10% conservative combat gain)
      if (clsId === "mage") buffMult *= 1.14; // Magic Power
      else if (clsId === "ranged") buffMult *= 1.08; // Archery / Rage
      else if (clsId === "melee") buffMult *= 1.08; // Rage / Sharpening
      else if (clsId === "summoner") buffMult *= 1.14; // +1 minion slot (Summoning Potion)

      // Ichor defense reduction (-15 def ≈ +7.5 to +14 dmg/hit depending on boss)
      if (isHardmode && !stage.bossStats.ichorImmune) {
        buffMult *= stage.bossStats.avgDef >= 40 ? 1.14 : 1.09;
      }

      // Defensive buffs
      extraDef += 8 + 5 + 4; // Ironskin (+8) + Bast Statue (+5) + Food (+4)
      if (isHardmode) extraDef += 4; // Aegis Fruit (Shimmer)
    }

    const totalDps = Math.round((weapon.buildDps || weapon.pureDps || 100) * reforgeMult * buffMult);
    const totalDef = (b.armorDef || 0) + extraDef;
    const ttk = Math.max(4, Math.round(bossHp / Math.max(totalDps, 1)));

    return { weapon, bossHp, totalDps, totalDef, ttk, slots };
  }

  // ===== PROGRESS PILL =====
  function updateProgressPill() {
    const pill = $("#progress-pill");
    if (state.tab === "progression") {
      const total = DATA.WORLD_PROGRESSION.reduce((a, act) => a + act.steps.length, 0);
      const done = Array.from(worldSet).filter((id) => DATA.WORLD_PROGRESSION.some((act) => act.steps.some((s) => s.id === id))).length;
      pill.textContent = `${done} / ${total} marcos`;
      return;
    }

    const set = new Set();
    const stages = getScopedStages();
    const classes = state.tab === "class" ? DATA.CLASSES.filter((c) => c.id === state.focusClass) : DATA.CLASSES;
    for (const st of stages) {
      for (const c of classes) {
        const b = st.builds[c.id];
        for (const id of [...b.armor, ...b.weapons, ...b.accessories]) {
          const it = DATA.ITEMS[id];
          if (!it || (state.difficulty === "classic" && it.expert)) continue;
          set.add(id);
        }
      }
    }
    let owned = 0;
    for (const id of set) if (ownedSet.has(id)) owned++;
    const label = state.tab === "class" ? ` (${classes[0].name})` : "";
    pill.textContent = `${owned} / ${set.size} itens${label}`;
  }

  // ===== ITEM CHIPS (EN primary, PT underneath, bigger font) =====
  function renderChip(itemId, queryNorm, stageDirectMatch) {
    const item = DATA.ITEMS[itemId];
    if (!item) return "";
    const isOwned = ownedSet.has(itemId);
    const isMatch = Boolean(queryNorm && itemMatches(item, queryNorm));
    const isDimmed = Boolean(queryNorm && !isMatch && !stageDirectMatch);
    const hideExp = state.difficulty === "classic" && item.expert;
    const oppBiome = isOppositeBiome(item);

    const cls = ["item-chip"];
    if (isOwned) cls.push("is-owned");
    if (isMatch) cls.push("is-match");
    if (isDimmed) cls.push("is-dimmed");
    if (hideExp) cls.push("is-expert-hidden");
    if (oppBiome) cls.push("biome-dimmed");

    const tagObj = item.tag ? TAG_LABELS[item.tag] : null;
    const dropBadge = item.sourceType === "drop" || item.sourceType === "fish"
      ? `<span class="tag-badge tag-drop">${esc(item.dropRate.split(" ·")[0])}</span>`
      : "";
    const tagBadge = tagObj ? `<span class="tag-badge ${tagObj.cls}">${esc(tagObj.text)}</span>` : "";
    const expBadge = item.expert ? `<span class="tag-badge tag-exp">EXP</span>` : "";

    return `
      <button type="button" class="${cls.join(" ")}" data-item-id="${esc(itemId)}" aria-pressed="${isOwned}" title="${esc(item.name)} — ${esc(item.namePt)} (${esc(item.dropRate)})${oppBiome ? " · Bioma oposto" : ""}">
        ${sprite(item.sprite, item.name, 28)}
        <span class="chip-text">
          <span class="chip-name">${esc(item.name)}</span>
          <span class="chip-meta">${esc(item.namePt)}</span>
        </span>
        ${state.density === "detailed" ? dropBadge + tagBadge : ""}
        ${expBadge}
        <span class="check-dot" aria-hidden="true">✓</span>
      </button>`;
  }

  // ===== EXPANDED ZERO-CLICK ITEM CARD (Guia da Classe) =====
  function renderExpandedItemCard(itemId, queryNorm) {
    const item = DATA.ITEMS[itemId];
    if (!item) return "";
    const isOwned = ownedSet.has(itemId);
    const hideExp = state.difficulty === "classic" && item.expert;
    const oppBiome = isOppositeBiome(item);
    const isMatch = queryNorm && itemMatches(item, queryNorm);

    if (state.styleFilter !== "all" && item.tag !== state.styleFilter && item.category === "weapon") {
      // keep non-weapons visible, only filter weapons when styleFilter active
      if (!item.tag) return "";
    }

    const srcCls = item.sourceType === "drop" || item.sourceType === "fish" ? "tag-drop" : "tag-src";
    const tagObj = item.tag ? TAG_LABELS[item.tag] : null;
    const statLine = item.category === "weapon"
      ? `<div class="exp-stat-line"><strong>${item.baseDmg} base dmg</strong> · Pura: <strong>~${fmtNum(item.pureDps)} DPS</strong> · Build: <strong>~${fmtNum(item.buildDps)} DPS</strong>${item.multiNote ? `<br><span>↳ ${esc(item.multiNote)}</span>` : ""}</div>`
      : item.category === "armor" && item.defense
      ? `<div class="exp-stat-line"><strong>${item.defense} def</strong> · ${esc(item.setBonus || "")}</div>`
      : "";

    const cls = ["exp-item-card"];
    if (isOwned) cls.push("is-owned");
    if (hideExp) cls.push("is-expert-hidden");
    if (oppBiome) cls.push("biome-dimmed");
    if (isMatch) cls.push("is-match");

    return `
      <div class="${cls.join(" ")}" data-owned-card="${esc(itemId)}">
        <div class="exp-card-top">
          <div class="exp-sprite">${sprite(item.sprite, item.name, 34)}</div>
          <div class="exp-card-titles">
            <div class="exp-name-en">${esc(item.name)}</div>
            <div class="exp-name-pt">${esc(item.namePt)}</div>
            <div class="exp-badges">
              <span class="tag-badge ${srcCls}">${esc(item.dropRate)}</span>
              ${tagObj ? `<span class="tag-badge ${tagObj.cls}">${esc(tagObj.text)}</span>` : ""}
              ${item.expert ? `<span class="tag-badge tag-exp">Expert+</span>` : ""}
              ${oppBiome ? `<span class="tag-badge tag-immune">Bioma oposto</span>` : ""}
            </div>
          </div>
        </div>
        ${statLine}
        <div class="exp-obtain"><strong>Como obter:</strong> ${rich(item.obtain)}</div>
        ${item.easyObtain ? `<div class="exp-shortcut"><strong>⚡ Atalho fácil:</strong> ${rich(item.easyObtain)}</div>` : ""}
        ${item.tip ? `<div class="exp-tip"><strong>Dica:</strong> ${rich(item.tip)}</div>` : ""}
        <div class="exp-footer">
          <button type="button" class="btn btn-sm ${isOwned ? "active" : ""}" data-toggle-owned="${esc(itemId)}" aria-pressed="${isOwned}">
            ${isOwned ? "✓ Coletado" : "☐ Marcar"}
          </button>
          <a class="btn btn-sm" href="${esc(DATA.wikiUrl(item.wikiPage))}" target="_blank" rel="noopener noreferrer">Wiki ↗</a>
        </div>
      </div>`;
  }

  // ===== CONTEXTUAL TAB CONTROLS =====
  function renderTabControls() {
    const box = $("#tab-controls");
    if (state.tab === "matrix" || state.tab === "class") {
      box.innerHTML = `
        <div class="pill-group" role="group" aria-label="Etapas">
          <button type="button" data-scope="all" class="${state.scope === "all" ? "active" : ""}">18 Etapas</button>
          <button type="button" data-scope="essential" class="${state.scope === "essential" ? "active" : ""}">11 Essenciais</button>
          <button type="button" data-scope="print" class="${state.scope === "print" ? "active" : ""}">5 Print</button>
        </div>
        ${state.tab === "matrix" ? `
          <div class="pill-group" role="group" aria-label="Densidade">
            <button type="button" data-density="compact" class="${state.density === "compact" ? "active" : ""}">Compacto</button>
            <button type="button" data-density="detailed" class="${state.density === "detailed" ? "active" : ""}">Detalhado</button>
          </div>
          <button type="button" class="btn btn-sm ${state.checklistMode ? "active" : ""}" id="btn-checklist" aria-pressed="${state.checklistMode}">
            ${state.checklistMode ? "✓ Checklist ON" : "☐ Checklist"}
          </button>
        ` : ""}`;
    } else if (state.tab === "bosses") {
      box.innerHTML = `
        <div class="pill-group" role="group" aria-label="Filtro de bosses">
          <button type="button" data-boss-filter="all" class="${state.bossFilter === "all" ? "active" : ""}">Todos (18)</button>
          <button type="button" data-boss-filter="pre" class="${state.bossFilter === "pre" ? "active" : ""}">Pré-HM</button>
          <button type="button" data-boss-filter="hard" class="${state.bossFilter === "hard" ? "active" : ""}">Hardmode</button>
          <button type="button" data-boss-filter="opt" class="${state.bossFilter === "opt" ? "active" : ""}">Opcionais</button>
        </div>`;
    } else if (state.tab === "shimmer") {
      box.innerHTML = `
        <div class="pill-group" role="group" aria-label="Filtro Shimmer">
          <button type="button" data-shimmer-filter="all" class="${state.shimmerFilter === "all" ? "active" : ""}">Tudo</button>
          <button type="button" data-shimmer-filter="find" class="${state.shimmerFilter === "find" ? "active" : ""}">Como Achar</button>
          <button type="button" data-shimmer-filter="upgrades" class="${state.shimmerFilter === "upgrades" ? "active" : ""}">8 Upgrades</button>
          <button type="button" data-shimmer-filter="reforge" class="${state.shimmerFilter === "reforge" ? "active" : ""}">Reforja Grátis</button>
          <button type="button" data-shimmer-filter="cycles" class="${state.shimmerFilter === "cycles" ? "active" : ""}">Trocas</button>
        </div>`;
    } else if (state.tab === "progression") {
      box.innerHTML = `<button type="button" class="btn btn-sm btn-danger-soft" id="btn-reset-world">↺ Resetar Checklist</button>`;
    } else {
      box.innerHTML = "";
    }
  }

  function renderJumpBar(stages) {
    if (!stages.length) return "";
    const pre = stages.filter((s) => s.phase === "Pre-Hardmode");
    const hard = stages.filter((s) => s.phase === "Hardmode");
    const groupHtml = (label, list) => {
      if (!list.length) return "";
      const pills = list.map((st) => {
        const c = `${st.phase === "Pre-Hardmode" ? "pre" : "hard"}${st.optional ? " opt" : ""}`;
        return `<button type="button" class="jump-pill ${c}" data-jump="${esc(st.id)}">${esc(st.shortTitle)}</button>`;
      }).join("");
      return `<div class="jump-group"><span class="jump-tag">${label}</span>${pills}</div>`;
    };
    return `<div class="jump-bar">${groupHtml("Pré-HM:", pre)}${groupHtml("Hardmode:", hard)}</div>`;
  }

  const DROP_KIND_LABELS = {
    guaranteed: "Garantidos",
    loot: "Armas & Equipamentos",
    expert: "Expert+ (Treasure Bag)",
    master: "Master Mode",
    vanity: "Vaidade, Pets & Troféus"
  };
  const DROP_KIND_ORDER = ["guaranteed", "loot", "expert", "master", "vanity"];

  function renderDropBadges(d) {
    const out = [];
    if (d.mode === "expert") out.push(`<span class="tag-badge tag-exp">EXP</span>`);
    else if (d.mode === "master") out.push(`<span class="tag-badge tag-master">MST</span>`);
    else if (d.mode === "daytime") out.push(`<span class="tag-badge tag-day">DIA</span>`);
    if (d.v145) out.push(`<span class="tag-badge tag-v145">1.4.5+</span>`);
    return out.join("");
  }

  function renderDropButtonAttrs(stageId, d, fromModal) {
    const modalAttr = fromModal ? ` data-from-modal="${esc(fromModal)}"` : "";
    if (d.itemId && DATA.ITEMS[d.itemId]) {
      return `data-item-id="${esc(d.itemId)}"${modalAttr}`;
    }
    return `data-drop-stage="${esc(stageId)}" data-drop-id="${esc(d.id)}"${modalAttr}`;
  }

  function renderBossDropsDrawer(stage, q, variant) {
    const groups = getStageDropGroups(stage.id);
    if (!groups.length) return "";
    const allDrops = groups.flatMap((g) => g.drops);
    const totalCount = allDrops.length;
    const hasSearchMatch = Boolean(q && allDrops.some((d) => dropMatches(d, q)));
    const isMatrix = variant === "matrix";
    const fromModal = variant === "modal" ? "#strategy-modal" : null;

    if (isMatrix) {
      const groupsHtml = groups.map((g) => {
        const gBiomeOpp = isDropBiomeOpposite(null, g.biome);
        const subHeader = groups.length > 1
          ? `<div class="drops-group-head${gBiomeOpp ? " biome-dimmed" : ""}">${g.biome === "corruption" ? "🟣" : g.biome === "crimson" ? "🔴" : "💀"} ${esc(g.bossName)}</div>`
          : "";
        const notes = (g.poolNotes || []).length
          ? `<div class="drops-pool-notes">${g.poolNotes.map((n) => `<span class="drops-pool-note">${esc(n)}</span>`).join("")}</div>`
          : "";
        const rows = g.drops.map((d) => {
          const isMatch = Boolean(q && dropMatches(d, q));
          const isMuted = isDropModeInactive(d);
          const oppBiome = isDropBiomeOpposite(d, g.biome);
          const rate = resolveDiffVal(d.rate, state.difficulty);
          const qty = resolveDiffVal(d.qty, state.difficulty);
          const qtyText = qty && qty !== "1" ? ` ×${qty}` : "";
          const cls = ["drop-row"];
          if (isMatch) cls.push("is-match");
          if (isMuted) cls.push("drop-mode-muted");
          if (oppBiome) cls.push("biome-dimmed");
          return `
            <button type="button" class="${cls.join(" ")}" ${renderDropButtonAttrs(stage.id, d, null)} title="${esc(d.name)} — ${esc(d.namePt)} (${esc(rate)}${esc(qtyText)})">
              ${sprite(d.sprite, d.name, 20)}
              <span class="drop-row-info">
                <span class="drop-row-name">${esc(d.name)}</span>
                <span class="drop-row-meta">
                  <span class="drop-rate-txt">${esc(rate)}${esc(qtyText)}</span>
                  ${renderDropBadges(d)}
                </span>
              </span>
            </button>`;
        }).join("");
        return `${subHeader}${notes}<div class="boss-drops-rows">${rows}</div>`;
      }).join("");

      return `
        <details class="boss-drops-drawer"${hasSearchMatch ? " open" : ""}>
          <summary class="boss-drops-summary">
            <span>🎁 Drops (${totalCount})</span>
            <span class="drops-chevron" aria-hidden="true">▾</span>
          </summary>
          <div class="boss-drops-compact-list">${groupsHtml}</div>
        </details>`;
    }

    // Expanded view for Guia da Classe, Bosses tab, and Strategy Modal
    const groupsHtml = groups.map((g) => {
      const gBiomeOpp = isDropBiomeOpposite(null, g.biome);
      const subHeader = groups.length > 1
        ? `<div class="drops-group-head drops-group-head-lg${gBiomeOpp ? " biome-dimmed" : ""}">${g.biome === "corruption" ? "🟣" : g.biome === "crimson" ? "🔴" : "💀"} ${esc(g.bossName)}</div>`
        : "";
      const notes = (g.poolNotes || []).length
        ? `<div class="drops-pool-notes">${g.poolNotes.map((n) => `<span class="drops-pool-note">ℹ️ ${esc(n)}</span>`).join("")}</div>`
        : "";

      const sections = DROP_KIND_ORDER.map((kind) => {
        const list = g.drops.filter((d) => d.kind === kind);
        if (!list.length) return "";
        const cards = list.map((d) => {
          const isMatch = Boolean(q && dropMatches(d, q));
          const isMuted = isDropModeInactive(d);
          const oppBiome = isDropBiomeOpposite(d, g.biome);
          const rate = resolveDiffVal(d.rate, state.difficulty);
          const qty = resolveDiffVal(d.qty, state.difficulty);
          const qtyText = qty && qty !== "1" ? ` ×${qty}` : "";
          const cls = ["drop-card"];
          if (isMatch) cls.push("is-match");
          if (isMuted) cls.push("drop-mode-muted");
          if (oppBiome) cls.push("biome-dimmed");
          return `
            <button type="button" class="${cls.join(" ")}" ${renderDropButtonAttrs(stage.id, d, fromModal)} title="${esc(d.name)} — ${esc(d.namePt)}">
              <span class="drop-card-sprite">${sprite(d.sprite, d.name, 28)}</span>
              <span class="drop-card-body">
                <span class="drop-card-name">${esc(d.name)}</span>
                <span class="drop-card-pt">${esc(d.namePt)}</span>
                <span class="drop-card-badges">
                  <span class="tag-badge tag-drop">${esc(rate)}${esc(qtyText)}</span>
                  <span class="tag-badge tag-src">${esc(d.type)}</span>
                  ${renderDropBadges(d)}
                </span>
              </span>
            </button>`;
        }).join("");
        return `<div class="drops-kind-block"><h5 class="drops-kind-title">${esc(DROP_KIND_LABELS[kind])}</h5><div class="drops-grid">${cards}</div></div>`;
      }).join("");

      return `<div class="drops-boss-group">${subHeader}${notes}${sections}</div>`;
    }).join("");

    return `
      <details class="inline-drops"${hasSearchMatch ? " open" : ""}>
        <summary>
          <span>🎁 Todos os Drops — ${esc(stage.shortTitle)} (${totalCount} itens)</span>
          <span class="drops-chevron" aria-hidden="true">▾</span>
        </summary>
        <div class="inline-drops-body">${groupsHtml}</div>
      </details>`;
  }

  function renderGlobalSearchExtras(q) {
    const box = $("#global-search-bar");
    if (!q) { box.innerHTML = ""; return; }
    const hits = Object.keys(DATA.ITEMS).filter((id) => itemMatches(DATA.ITEMS[id], q));
    const dropHits = [];
    const seenDrops = new Set();
    for (const st of DATA.STAGES) {
      if (st.id === "post-moonlord") continue;
      for (const d of getAllStageDrops(st.id)) {
        if (d.itemId && DATA.ITEMS[d.itemId]) continue;
        const key = d.name.toLowerCase();
        if (seenDrops.has(key)) continue;
        if (dropMatches(d, q)) {
          seenDrops.add(key);
          dropHits.push({ stage: st, drop: d });
        }
      }
    }

    if (state.tab === "matrix" || state.tab === "class" || state.tab === "bosses") {
      const nonStage = (state.tab === "matrix" || state.tab === "class")
        ? hits.filter((id) => ["potion", "station", "shimmer", "utility"].includes(DATA.ITEMS[id].category))
        : [];
      if (!nonStage.length) { box.innerHTML = ""; return; }
      box.innerHTML = `<div class="global-search-box"><h3>Resultados em Poções, Estações &amp; Shimmer (${nonStage.length})</h3><div class="chips-list">${nonStage.map((id) => renderChip(id, q, true)).join("")}</div></div>`;
      return;
    }

    if (!hits.length && !dropHits.length) { box.innerHTML = ""; return; }
    const itemChips = hits.slice(0, 18).map((id) => renderChip(id, q, true)).join("");
    const dropChips = dropHits.slice(0, 12).map(({ stage, drop }) => `
      <button type="button" class="item-chip is-match" data-drop-stage="${esc(stage.id)}" data-drop-id="${esc(drop.id)}" title="${esc(drop.name)} (${esc(stage.shortTitle)})">
        ${sprite(drop.sprite, drop.name, 26)}
        <span class="chip-text">
          <span class="chip-name">${esc(drop.name)}</span>
          <span class="chip-meta">Drop · ${esc(stage.shortTitle)}</span>
        </span>
      </button>`).join("");
    const total = hits.length + dropHits.length;
    box.innerHTML = `<div class="global-search-box"><h3>Itens &amp; Drops encontrados em toda a Wiki (${Math.min(total, 30)}${total > 30 ? "+" : ""})</h3><div class="chips-list">${itemChips}${dropChips}</div></div>`;
  }

  // ===== TAB 1: MATRIX VIEW =====
  function renderMatrixTab(q) {
    const stages = getScopedStages().filter((s) => stageMatches(s, q));
    if (!stages.length) {
      return `<div class="empty-state"><h3>Nenhum resultado para "${esc(state.search)}"</h3><p>Tente buscar em inglês ou português (ex: <em>Terra Blade</em>, <em>Fishron</em>, <em>Ichor</em>, <em>Shimmer</em>).</p></div>`;
    }

    const headCols = DATA.CLASSES.map((c) => `
      <th style="border-top: 3px solid ${c.color};">
        <button type="button" class="class-head-btn" data-open-class="${c.id}" title="Abrir Guia Completo de ${c.name} (expandido, sem cliques!)">
          <div class="class-head-top" style="color:${c.color}">${sprite(c.sprite, c.name, 26)}<span>${c.name.toUpperCase()}</span></div>
          <div class="class-head-meta">${c.label} · ${esc(c.weaponModifier.split(" ·")[0])}</div>
          <div class="class-head-cta">Abrir Guia Completo →</div>
        </button>
      </th>`).join("");

    const rows = stages.map((st) => {
      const hp = st.bossStats.hp[state.difficulty];
      const mount = st.mountId ? DATA.ITEMS[st.mountId] : null;
      const mountBtn = mount && !(state.difficulty === "classic" && mount.expert)
        ? `<button type="button" class="mount-mini" data-item-id="${esc(mount.id)}">${sprite(mount.sprite, mount.name, 18)}<span>${esc(mount.name)}</span></button>`
        : "";
      const directMatch = q && norm([
        st.title, st.subtitle, st.bossStats.summon,
        ...(st.bosses || []).map((bo) => `${bo.name} ${bo.namePt}`)
      ].join(" ")).includes(q);

      const cells = DATA.CLASSES.map((c) => {
        const b = st.builds[c.id];
        return `
          <td class="build-cell" data-class-name="${esc(c.name)}" style="--cls-color:${c.color};box-shadow: inset 0 2px 0 ${c.color}33;">
            <div class="build-group"><div class="group-label">Armadura</div><div class="chips-list">${b.armor.map((id) => renderChip(id, q, directMatch)).join("")}</div></div>
            <div class="build-group"><div class="group-label">Armas</div><div class="chips-list">${b.weapons.map((id) => renderChip(id, q, directMatch)).join("")}</div></div>
            <div class="build-group"><div class="group-label">Acessórios</div><div class="chips-list">${b.accessories.map((id) => renderChip(id, q, directMatch)).join("")}</div></div>
            ${c.id === "ranged" && st.ammo ? `<div class="ammo-line"><strong>Munição:</strong> ${esc(st.ammo)}</div>` : ""}
            ${b.note ? `<div class="build-note">${rich(b.note)}</div>` : ""}
          </td>`;
      }).join("");

      return `
        <tr class="stage-row" id="stage-${esc(st.id)}">
          <td class="boss-cell">
            <div class="exp-badges" style="justify-content:center;margin-bottom:4px;">
              <span class="tag-badge ${st.phase === "Pre-Hardmode" ? "phase-pre" : "phase-hard"}">${st.phase === "Pre-Hardmode" ? "Pré-HM" : "Hardmode"}</span>
              ${st.optional ? `<span class="tag-badge tag-opt">Opcional</span>` : ""}
            </div>
            <div class="boss-sprites">${st.bosses.map((bo) => sprite(bo.sprite, bo.name, 42)).join("")}</div>
            <h3 class="boss-title">${esc(st.title)}</h3>
            <p class="boss-subtitle">${esc(st.subtitle)}</p>
            <div class="boss-hp-line">HP ${fmtNum(hp)}</div>
            ${st.bossStats.ichorImmune ? `<div><span class="tag-badge tag-immune">Imune a Ichor</span></div>` : ""}
            <div class="boss-actions">
              <button type="button" class="btn btn-sm" data-strategy-stage="${esc(st.id)}">🎯 Estratégia</button>
              ${mountBtn}
            </div>
            <div class="arena-tip">${rich(st.arenaTip)}</div>
            ${renderBossDropsDrawer(st, q, "matrix")}
          </td>
          ${cells}
        </tr>`;
    }).join("");

    return renderJumpBar(stages) + `<div class="matrix-scroll"><table class="matrix-table"><thead><tr><th class="boss-col-head">BOSS / ETAPA</th>${headCols}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  // ===== TAB 2: GUIA DA CLASSE (EXPANDED + LIVE DPS SIMULATOR) =====
  function renderClassTab(q) {
    const cls = DATA.CLASSES.find((c) => c.id === state.focusClass) || DATA.CLASSES[0];
    const station = DATA.ITEMS[cls.stationId];
    const stages = getScopedStages().filter((s) => stageMatches(s, q));

    const switcher = `<div class="class-switcher">${DATA.CLASSES.map((c) => {
      const act = c.id === cls.id;
      return `
        <button type="button" class="class-card-btn" data-focus-class="${c.id}" style="${act ? `border-color:${c.color}; background:${c.bg}; box-shadow:0 0 20px ${c.color}33;` : ""}">
          ${sprite(c.sprite, c.name, 34)}
          <span><strong style="color:${c.color}">${c.emoji} ${c.name}</strong><small>${c.label}</small></span>
        </button>`;
    }).join("")}</div>`;

    const hero = `
      <div class="class-hero">
        <div>
          <h2>${cls.emoji} ${cls.name} — ${cls.label}</h2>
          <p>${esc(cls.description)}</p>
          <ul class="hero-tips">${cls.shimmerTips.map((t) => `<li>${rich(t)}</li>`).join("")}</ul>
        </div>
        <div class="hero-side">
          <div class="hero-stat-row">Melhor reforja: <strong>${esc(cls.weaponModifier)}</strong></div>
          <div class="hero-stat-row">Alternativa: <span style="color:#dbeafe">${esc(cls.altModifier)}</span></div>
          <button type="button" class="mini-item-card" data-item-id="${esc(station.id)}">
            ${sprite(station.sprite, station.name, 28)}
            <span><strong>${esc(station.name)}</strong><small>${esc(station.namePt)} — ${esc(station.tip)}</small></span>
          </button>
          <div class="chips-list">${cls.potionIds.map((id) => {
            const p = DATA.ITEMS[id];
            return `<button type="button" class="usage-tag" data-item-id="${esc(id)}">${esc(p.name)}</button>`;
          }).join("")}</div>
        </div>
      </div>`;

    const simBar = `
      <div class="sim-bar">
        <span class="sim-label">⚡ Simulador DPS:</span>
        <div class="pill-group" role="group" aria-label="Reforja dos acessórios">
          <button type="button" data-sim-reforge="menacing" class="${state.simReforge === "menacing" ? "active" : ""}">Menacing (+4% dano)</button>
          <button type="button" data-sim-reforge="warding" class="${state.simReforge === "warding" ? "active" : ""}">Warding (+4 def)</button>
          <button type="button" data-sim-reforge="lucky" class="${state.simReforge === "lucky" ? "active" : ""}">Lucky (+4% crit)</button>
        </div>
        <button type="button" class="btn btn-sm ${state.simBuffs ? "active" : ""}" data-sim-buffs="toggle">
          ${state.simBuffs ? "🧪 + Poções, Estações & Ichor ON" : "🧪 Sem Poções"}
        </button>
        <div class="pill-group" role="group" aria-label="Filtro de estilo">
          <button type="button" data-style-filter="all" class="${state.styleFilter === "all" ? "active" : ""}">Todos</button>
          <button type="button" data-style-filter="safe" class="${state.styleFilter === "safe" ? "active" : ""}">🛡️ Seguro</button>
          <button type="button" data-style-filter="dps" class="${state.styleFilter === "dps" ? "active" : ""}">⚔️ Max DPS</button>
          <button type="button" data-style-filter="v145" class="${state.styleFilter === "v145" ? "active" : ""}">✨ 1.4.5+</button>
        </div>
      </div>`;

    const stagesHtml = stages.map((st) => {
      const b = st.builds[cls.id];
      const sim = simulateBuild(st, cls.id);
      const mount = st.mountId ? DATA.ITEMS[st.mountId] : null;
      const armorCards = b.armor.map((id) => renderExpandedItemCard(id, q)).join("");
      const weaponCards = b.weapons.map((id) => renderExpandedItemCard(id, q)).join("");
      const accCards = b.accessories.map((id) => renderExpandedItemCard(id, q)).join("");
      const mountCard = mount && !(state.difficulty === "classic" && mount.expert) ? renderExpandedItemCard(mount.id, q) : "";

      return `
        <article class="guide-stage" id="stage-${esc(st.id)}">
          <div class="guide-stage-head">
            <div class="guide-head-left">
              <div class="boss-sprites" style="margin:0">${st.bosses.map((bo) => sprite(bo.sprite, bo.name, 46)).join("")}</div>
              <div>
                <div class="exp-badges">
                  <span class="tag-badge ${st.phase === "Pre-Hardmode" ? "phase-pre" : "phase-hard"}">${st.phase === "Pre-Hardmode" ? "Pré-Hardmode" : "Hardmode"}</span>
                  ${st.optional ? `<span class="tag-badge tag-opt">Opcional</span>` : ""}
                  ${st.bossStats.ichorImmune ? `<span class="tag-badge tag-immune">Imune a Ichor</span>` : ""}
                </div>
                <h3>${esc(st.title)} <small style="color:var(--text-muted);font-weight:500;">— ${esc(st.subtitle)}</small></h3>
                <div class="guide-boss-meta">HP (${DIFF_INFO[state.difficulty].label}): <strong>${fmtNum(sim.bossHp)}</strong> · Def: <strong>${esc(st.bossStats.defense)}</strong> · Invocar: ${esc(st.bossStats.summon)}</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm" data-copy-build="${esc(st.id)}">📋 Copiar Build</button>
          </div>

          <div class="dps-strip">
            <div class="kpi-box"><small>Arma Base (${esc(sim.weapon.name)})</small><strong>${sim.weapon.baseDmg} dmg</strong><span>Pura: ~${fmtNum(sim.weapon.pureDps)} DPS</span></div>
            <div class="kpi-box kpi-accent"><small>DPS Simulado (${sim.slots} slots)</small><strong>~${fmtNum(sim.totalDps)} DPS</strong><span>${state.simReforge.toUpperCase()}${state.simBuffs ? " + Poções" : ""}</span></div>
            <div class="kpi-box"><small>Defesa Total do Set</small><strong>${sim.totalDef} def</strong><span>Armadura ${b.armorDef} + bônus</span></div>
            <div class="kpi-box"><small>TTK Estimado (${DIFF_INFO[state.difficulty].label})</small><strong>~${sim.ttk}s</strong><span>${st.bossStats.ichorImmune ? "Boss imune a debuffs!" : "Alvo único estimado"}</span></div>
          </div>

          <div class="guide-body">
            <div><h4 class="expanded-section-title">🛡️ Armadura</h4><div class="expanded-grid">${armorCards}</div></div>
            <div><h4 class="expanded-section-title">⚔️ Armas ${cls.id === "ranged" && st.ammo ? `· <span style="color:#86efac;text-transform:none;">Munição: ${esc(st.ammo)}</span>` : ""}</h4><div class="expanded-grid">${weaponCards}</div></div>
            <div><h4 class="expanded-section-title">💍 Acessórios (${sim.slots} slots no ${DIFF_INFO[state.difficulty].label})</h4><div class="expanded-grid">${accCards}</div></div>
            ${mountCard ? `<div><h4 class="expanded-section-title">🐎 Montaria Recomendada</h4><div class="expanded-grid">${mountCard}</div></div>` : ""}

            <details class="inline-strategy" open>
              <summary>🎯 Estratégia &amp; Arena — ${esc(st.title)}</summary>
              <div class="strategy-grid">
                <div class="strat-box"><h5>Ordem de Abate</h5><p>${rich(st.strategy.killOrder)}</p></div>
                <div class="strat-box"><h5>Tática Segura / Fácil</h5><p>${rich(st.strategy.safeTactic)}</p></div>
                <div class="strat-box"><h5>Arena</h5><p>${rich(st.strategy.arenaSetup)}</p></div>
                <div class="strat-box"><h5>Fácil vs Meta</h5><p>${rich(st.strategy.easyVsMeta)}</p></div>
              </div>
            </details>
            ${renderBossDropsDrawer(st, q, "class")}
          </div>
        </article>`;
    }).join("");

    return switcher + hero + simBar + renderJumpBar(stages) + (stagesHtml || `<div class="empty-state"><h3>Nenhuma etapa encontrada para "${esc(state.search)}"</h3></div>`);
  }

  // ===== TAB 3: BOSSES & ESTRATÉGIAS =====
  function renderBossesTab(q) {
    let stages = DATA.STAGES;
    if (state.bossFilter === "pre") stages = stages.filter((s) => s.phase === "Pre-Hardmode");
    else if (state.bossFilter === "hard") stages = stages.filter((s) => s.phase === "Hardmode");
    else if (state.bossFilter === "opt") stages = stages.filter((s) => s.optional);
    if (q) stages = stages.filter((s) => stageMatches(s, q));

    const hero = `
      <div class="page-hero">
        <div><h2>💀 Enciclopédia de Bosses &amp; Estratégias</h2><p>Todos os 18 bosses (incluindo os 3 Mecânicos separados e opcionais) com HP oficial Clássico / Expert / Master, defesa, imunidades e taxas de drop.</p></div>
        <span class="tag-badge tag-immune">Apenas Destroyer &amp; Cultist são imunes a Ichor!</span>
      </div>`;

    const cards = stages.map((st) => `
      <div class="info-card">
        <div class="boss-enc-head">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="boss-sprites" style="margin:0">${st.bosses.map((bo) => sprite(bo.sprite, bo.name, 46)).join("")}</div>
            <div>
              <div class="exp-badges">
                <span class="tag-badge ${st.phase === "Pre-Hardmode" ? "phase-pre" : "phase-hard"}">${st.phase === "Pre-Hardmode" ? "Pré-HM" : "Hardmode"}</span>
                ${st.optional ? `<span class="tag-badge tag-opt">Opcional</span>` : ""}
                ${st.bossStats.ichorImmune ? `<span class="tag-badge tag-immune">Imune a Ichor</span>` : ""}
              </div>
              <h3 style="margin-top:3px;">${esc(st.title)}</h3>
              <p>${esc(st.subtitle)}</p>
            </div>
          </div>
          <button type="button" class="btn btn-sm" data-goto-stage="${esc(st.id)}">Ver Build →</button>
        </div>

        <div class="boss-stats-grid">
          <div class="stat-mini"><small>Clássico</small><strong>${fmtNum(st.bossStats.hp.classic)} HP</strong></div>
          <div class="stat-mini"><small>Expert</small><strong>${fmtNum(st.bossStats.hp.expert)} HP</strong></div>
          <div class="stat-mini"><small>Master</small><strong>${fmtNum(st.bossStats.hp.master)} HP</strong></div>
        </div>
        <p><strong>Defesa:</strong> ${esc(st.bossStats.defense)} · <strong>Invocar:</strong> ${esc(st.bossStats.summon)}</p>
        <p><strong>Imunidades:</strong> ${esc(st.bossStats.immunities)}</p>
        <div class="strat-box"><h5>Ordem / Mecânica</h5><p>${rich(st.strategy.killOrder)}</p></div>
        <div class="strat-box"><h5>Tática Segura</h5><p>${rich(st.strategy.safeTactic)}</p></div>
        <div class="strat-box"><h5>Arena &amp; Suporte</h5><p>${rich(st.strategy.arenaSetup)} · ${rich(st.strategy.flaskOrSupport)}</p></div>
        <div>
          <div class="group-label" style="margin-top:2px;">Principais Drops</div>
          <div class="chips-list">${st.keyDrops.map((id) => renderChip(id, q, true)).join("")}</div>
        </div>
        ${renderBossDropsDrawer(st, q, "bosses")}
      </div>`).join("");

    return hero + `<div class="cards-grid-2">${cards}</div>`;
  }

  // ===== TAB 4: PROGRESSÃO & CHECKLIST =====
  function renderProgressionTab(q) {
    const allSteps = DATA.WORLD_PROGRESSION.flatMap((a) => a.steps);
    const doneCount = allSteps.filter((s) => worldSet.has(s.id)).length;
    const pct = Math.round((doneCount / allSteps.length) * 100);

    const hero = `
      <div class="page-hero" style="flex-direction:column;align-items:stretch;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div><h2>🧭 Roadmap de Progressão &amp; Checklist do Mundo</h2><p>Ordem ideal do dia 1 ao Endgame pós-Moon Lord (salvo automaticamente no navegador).</p></div>
          <strong style="font-size:1.1rem;color:#6ee7b7;">${doneCount} / ${allSteps.length} (${pct}%)</strong>
        </div>
        <div class="prog-bar-wrap"><div class="prog-bar-fill" style="width:${pct}%"></div></div>
      </div>`;

    const acts = DATA.WORLD_PROGRESSION.map((act) => {
      const steps = q ? act.steps.filter((s) => norm(s.title + " " + s.desc + " " + (s.tip || "")).includes(q)) : act.steps;
      if (!steps.length) return "";
      return `
        <div class="section-block">
          <h3 class="block-title"><span class="tag-badge ${act.phase === "Pre-Hardmode" ? "phase-pre" : "phase-hard"}">${act.phase === "Pre-Hardmode" ? "Pré-HM" : "Hardmode"}</span> ${esc(act.act)}</h3>
          ${steps.map((s) => {
            const done = worldSet.has(s.id);
            return `
              <div class="prog-step ${done ? "done" : ""}" data-world-row="${esc(s.id)}">
                <button type="button" class="prog-check" data-world-toggle="${esc(s.id)}" aria-pressed="${done}" aria-label="Marcar passo">${done ? "✓" : ""}</button>
                <div style="flex:1;min-width:0;">
                  <div class="prog-title">${esc(s.title)}</div>
                  <div class="prog-desc">${rich(s.desc)}</div>
                  ${s.tip ? `<div class="prog-tip">💡 ${rich(s.tip)}</div>` : ""}
                </div>
                ${s.stageId ? `<button type="button" class="btn btn-sm" data-goto-stage="${esc(s.stageId)}">Ir ao Boss →</button>` : ""}
              </div>`;
          }).join("")}
        </div>`;
    }).join("");

    return hero + acts;
  }

  // ===== TAB 5: SHIMMER GUIDE =====
  function renderShimmerTab(q) {
    const sg = DATA.SHIMMER_GUIDE;
    const f = state.shimmerFilter;

    const hero = `
      <div class="page-hero">
        <div><h2>✨ Guia Completo do Shimmer (Aether)</h2><p>Como achar rápido, todos os 8 buffs permanentes, reforja grátis (0 moedas!) e mapa de trocas/ciclos até 1.4.6.2.</p></div>
      </div>`;

    let body = "";

    if (f === "all" || f === "find") {
      body += `<div class="section-block"><h3 class="block-title">🗺️ Como achar o bioma Aether sem perder tempo</h3>
        <div class="cards-grid-3">${sg.howToFind.map((h) => `<div class="info-card"><h3>${esc(h.title)}</h3><p>${rich(h.desc)}</p></div>`).join("")}</div></div>`;
    }

    if (f === "all" || f === "upgrades") {
      const upCards = sg.upgrades
        .filter((u) => !q || itemMatches(DATA.ITEMS[u.itemId], q) || norm(u.from + " " + u.effect).includes(q))
        .map((u) => {
          const it = DATA.ITEMS[u.itemId];
          return `
            <button type="button" class="mini-item-card" data-item-id="${esc(it.id)}">
              ${sprite(it.sprite, it.name, 34)}
              <span><strong>${esc(it.name)}</strong><small>${esc(it.namePt)} · <span style="color:var(--gold)">${esc(u.phase)}</span></small><small style="color:#dbeafe">${esc(u.from)} → ${esc(u.effect)}</small></span>
            </button>`;
        }).join("");
      body += `<div class="section-block"><h3 class="block-title">💎 Os 8 Upgrades Permanentes (1x por personagem/mundo)</h3><div class="cards-grid-3">${upCards}</div></div>`;
    }

    if (f === "all" || f === "reforge") {
      body += `<div class="section-block"><div class="info-card" style="border-color:rgba(250,204,21,0.45);">
        <h3>${esc(sg.freeReforge.title)}</h3>
        <ol style="margin:4px 0 6px;padding-left:20px;font-size:0.85rem;color:#e2ecf8;display:flex;flex-direction:column;gap:5px;">
          ${sg.freeReforge.steps.map((s) => `<li>${rich(s)}</li>`).join("")}
        </ol>
        <p style="color:#fef08a;">⚠️ ${rich(sg.freeReforge.note)}</p>
      </div></div>`;
    }

    if (f === "all" || f === "cycles") {
      const cyc = sg.cycles.filter((c) => !q || norm(c.category + " " + c.chain + " " + c.desc).includes(q));
      body += `<div class="section-block"><h3 class="block-title">🔄 Mapa de Trocas &amp; Ciclos (Economize horas de farm!)</h3>
        <div class="cards-grid-2">${cyc.map((c) => `
          <div class="shimmer-cycle">
            <div class="cycle-cat">${esc(c.category)}</div>
            <div class="cycle-chain">${esc(c.chain)}</div>
            <div class="cycle-desc">${rich(c.desc)}</div>
            ${c.itemIds ? `<div class="chips-list" style="margin-top:8px;">${c.itemIds.map((id) => renderChip(id, q, true)).join("")}</div>` : ""}
          </div>`).join("")}</div></div>`;
    }

    return hero + body;
  }

  // ===== TAB 6: POÇÕES, ARENA & REFORJAS =====
  function renderPotionsTab(q) {
    const hero = `<div class="page-hero"><div><h2>🧪 Poções, Arena Universal &amp; Reforjas</h2><p>Tudo que multiplica seu dano e sobrevivência em Expert/Master (com estações que duram até morrer no 1.4.4+!).</p></div></div>`;

    const bp = `<div class="section-block"><h3 class="block-title">🏗️ Blueprint da Arena Universal</h3>
      <div class="cards-grid-2">${DATA.ARENA_BLUEPRINT.map((b) => `<div class="info-card"><h3>${esc(b.label)}</h3><p>${rich(b.value)}</p></div>`).join("")}</div></div>`;

    const reforge = `<div class="section-block"><h3 class="block-title">⚒️ Melhores Reforjas (1.4.6.2)</h3>
      <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Uso / Classe</th><th>Melhor</th><th>Alternativa</th></tr></thead><tbody>
        ${DATA.REFORGES.map((r) => `<tr><td><strong>${esc(r.target)}</strong></td><td style="color:var(--gold);font-weight:800;">${esc(r.best)}</td><td style="color:var(--text-muted)">${esc(r.alt)}</td></tr>`).join("")}
      </tbody></table></div></div>`;

    const renderGroup = (title, ids) => {
      const filt = ids.filter((id) => !q || itemMatches(DATA.ITEMS[id], q));
      if (!filt.length) return "";
      return `<div class="section-block"><h3 class="block-title">${title}</h3><div class="cards-grid-3">${filt.map((id) => {
        const it = DATA.ITEMS[id];
        return `<button type="button" class="mini-item-card" data-item-id="${esc(id)}">${sprite(it.sprite, it.name, 32)}<span><strong>${esc(it.name)}</strong><small>${esc(it.namePt)}</small><small style="color:#dbeafe">${esc(it.obtain)}</small></span></button>`;
      }).join("")}</div></div>`;
    };

    return hero + bp + reforge +
      renderGroup("🏕️ Estações de Arena & Classe (até morrer!)", DATA.ARENA_STATIONS) +
      renderGroup("❤️ Poções Gerais & Comida (obrigatórias Expert/Master)", DATA.ESSENTIAL_POTIONS.general) +
      renderGroup("🎯 Poções & Frascos de Classe (Ichor funciona em Chicotes!)", DATA.ESSENTIAL_POTIONS.classSpecific) +
      renderGroup("🛠️ Poções Utilitárias & Super Cura", DATA.ESSENTIAL_POTIONS.utility);
  }

  // ===== TAB 7: EVENTOS, NPCs & MECÂNICAS =====
  function renderEventsTab(q) {
    const hero = `<div class="page-hero"><div><h2>🗺️ Eventos, NPCs, Pylons &amp; Fácil vs Meta</h2><p>Os melhores atalhos da comunidade, drops de eventos (com taxas reais 1.4.6.2) e mecânicas essenciais.</p></div></div>`;

    const easy = `<div class="section-block"><h3 class="block-title">⚖️ Fácil de Pegar (95% igual) vs. Armadilha de Farm</h3>
      <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Slot</th><th>Armadilha de Farm</th><th>Alternativa Fácil</th><th>Por que vale</th></tr></thead><tbody>
        ${DATA.EASY_VS_META.map((r) => `<tr><td><strong>${esc(r.category)}</strong></td><td style="color:#fecdd3">${esc(r.grindTrap)}</td><td style="color:#a7f3d0"><strong>${esc(r.easyAlt)}</strong></td><td style="color:var(--text-muted)">${esc(r.why)}</td></tr>`).join("")}
      </tbody></table></div></div>`;

    const evs = `<div class="section-block"><h3 class="block-title">⚔️ Eventos-Chave &amp; Mini-Bosses</h3>
      <div class="cards-grid-2">${DATA.KEY_EVENTS.map((ev) => `
        <div class="info-card">
          <div style="display:flex;align-items:center;gap:12px;">
            ${sprite(ev.sprite, ev.name, 44)}
            <div><h3>${esc(ev.name)}</h3><p style="color:var(--gold);font-size:0.78rem;">${esc(ev.trigger)}</p></div>
          </div>
          <p>${rich(ev.note)}</p>
          <div class="chips-list">${ev.drops.map((id) => renderChip(id, q, true)).join("")}</div>
        </div>`).join("")}</div></div>`;

    const npcs = `<div class="section-block"><h3 class="block-title">🏘️ Felicidade de NPCs, Goblin 25% OFF &amp; Rede de Pylons</h3>
      <div class="cards-grid-2" style="margin-bottom:12px;">
        <div class="info-card" style="border-color:rgba(250,204,21,0.4);">
          <div style="display:flex;align-items:center;gap:12px;">${sprite(DATA.NPC_PYLONS.goblinSetup.sprite, "Goblin Tinkerer", 42)}<h3>${esc(DATA.NPC_PYLONS.goblinSetup.title)}</h3></div>
          <p>${rich(DATA.NPC_PYLONS.goblinSetup.desc)}</p>
        </div>
        <div class="info-card" style="border-color:rgba(244,63,94,0.4);">
          <div style="display:flex;align-items:center;gap:12px;">${sprite(DATA.NPC_PYLONS.dryadTrick.sprite, "Dryad", 42)}<h3>${esc(DATA.NPC_PYLONS.dryadTrick.title)}</h3></div>
          <p>${rich(DATA.NPC_PYLONS.dryadTrick.desc)}</p>
        </div>
      </div>
      <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Bioma / Pylon</th><th>NPCs Recomendados</th></tr></thead><tbody>
        ${DATA.NPC_PYLONS.pylons.map((p) => `<tr><td><strong>${esc(p.biome)}</strong></td><td>${rich(p.npcs)}</td></tr>`).join("")}
      </tbody></table></div></div>`;

    const qol = `<div class="section-block"><h3 class="block-title">⚙️ Dicas de Ouro &amp; Novidades 1.4.4–1.4.6.2</h3>
      <div class="cards-grid-2">${DATA.QOL_MECHANICS.map((m) => `
        <div class="info-card">
          <h3>${esc(m.title)}</h3>
          <p>${rich(m.desc)}</p>
          ${m.itemId ? `<div class="chips-list">${renderChip(m.itemId, q, true)}</div>` : ""}
        </div>`).join("")}</div></div>`;

    return hero + easy + evs + npcs + qol;
  }

  // ===== MODALS =====
  function openModal(sel) {
    if (!document.querySelector(".modal-backdrop.open")) lastFocusedEl = document.activeElement;
    $$(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
    const el = $(sel);
    el.classList.add("open");
    document.body.style.overflow = "hidden";
    el.querySelector(".modal-close")?.focus();
  }

  function closeModals() {
    $$(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
    currentModalItemId = null;
    lastOpenerModal = null;
    document.body.style.overflow = "";
    lastFocusedEl?.focus?.();
  }

  function findUsages(itemId) {
    const out = [];
    for (const st of DATA.STAGES) {
      for (const c of DATA.CLASSES) {
        const b = st.builds[c.id];
        if (b.armor.includes(itemId) || b.weapons.includes(itemId) || b.accessories.includes(itemId)) {
          out.push({ stageId: st.id, clsId: c.id, label: `${st.shortTitle} · ${c.name}` });
        }
      }
    }
    return out;
  }

  function openItemModal(itemId, fromModal) {
    const it = DATA.ITEMS[itemId];
    if (!it) return;
    currentModalItemId = itemId;
    lastOpenerModal = fromModal || null;
    const usages = findUsages(itemId);
    const owned = ownedSet.has(itemId);
    const tagObj = it.tag ? TAG_LABELS[it.tag] : null;

    $("#item-modal-body").innerHTML = `
      <div class="item-modal-head">
        <div class="item-modal-sprite">${sprite(it.sprite, it.name, 48)}</div>
        <div>
          <h3 id="item-modal-title">${esc(it.name)}</h3>
          <div class="item-modal-pt">${esc(it.namePt)}</div>
          <div class="exp-badges">
            <span class="tag-badge tag-src">${esc(CATEGORY_LABELS[it.category] || it.category)}</span>
            <span class="tag-badge ${it.sourceType === "drop" || it.sourceType === "fish" ? "tag-drop" : "tag-src"}">${esc(it.dropRate)}</span>
            ${tagObj ? `<span class="tag-badge ${tagObj.cls}">${esc(tagObj.text)}</span>` : ""}
            ${it.expert ? `<span class="tag-badge tag-exp">Expert+</span>` : ""}
          </div>
        </div>
      </div>

      ${it.category === "weapon" ? `<div class="modal-section"><h4>⚔️ Dano &amp; DPS Estimado</h4><p><strong>Dano Base:</strong> ${it.baseDmg} · <strong>Arma Pura:</strong> ~${fmtNum(it.pureDps)} DPS · <strong>Build Completa:</strong> ~${fmtNum(it.buildDps)} DPS${it.multiNote ? `<br>${esc(it.multiNote)}` : ""}</p></div>` : ""}
      ${it.category === "armor" && it.defense ? `<div class="modal-section"><h4>🛡️ Defesa &amp; Bônus</h4><p><strong>${it.defense} def</strong> — ${esc(it.setBonus || "")}</p></div>` : ""}

      <div class="modal-section"><h4>Como obter / Craftar</h4><p>${rich(it.obtain)}</p></div>
      ${it.easyObtain ? `<div class="modal-section shortcut-box"><h4>⚡ Modo mais fácil / Atalho</h4><p>${rich(it.easyObtain)}</p></div>` : ""}
      ${it.tip ? `<div class="modal-section"><h4>Dica prática</h4><p>${rich(it.tip)}</p></div>` : ""}
      ${usages.length ? `<div class="modal-section"><h4>Usado em (clique para ir)</h4><div class="usage-tags">${usages.map((u) => `<button type="button" class="usage-tag" data-jump-stage="${esc(u.stageId)}" data-jump-class="${esc(u.clsId)}">${esc(u.label)}</button>`).join("")}</div></div>` : ""}

      <div class="modal-actions">
        ${lastOpenerModal ? `<button type="button" class="btn" id="modal-back-btn">← Voltar</button>` : ""}
        <button type="button" class="btn ${owned ? "active" : "btn-primary"}" id="modal-toggle-owned">${owned ? "✓ Coletado (desmarcar)" : "☐ Marcar como coletado"}</button>
        <a class="btn btn-primary" href="${esc(DATA.wikiUrl(it.wikiPage))}" target="_blank" rel="noopener noreferrer">Wiki Oficial ↗</a>
      </div>`;

    $("#modal-toggle-owned").addEventListener("click", () => toggleOwned(itemId));
    $("#modal-back-btn")?.addEventListener("click", () => {
      const prev = lastOpenerModal;
      lastOpenerModal = null;
      openModal(prev);
    });
    openModal("#item-modal");
  }

  function openDropModal(stageId, dropId, fromModal) {
    const found = findDrop(stageId, dropId);
    if (!found) return;
    const { stage, group, drop } = found;
    currentModalItemId = null;
    lastOpenerModal = fromModal || null;

    const rClassic = resolveDiffVal(drop.rate, "classic");
    const rExpert = resolveDiffVal(drop.rate, "expert");
    const rMaster = resolveDiffVal(drop.rate, "master");
    const qClassic = resolveDiffVal(drop.qty, "classic");
    const qExpert = resolveDiffVal(drop.qty, "expert");
    const qMaster = resolveDiffVal(drop.qty, "master");

    const modeCell = (label, modeKey, rate, qty) => {
      const unavailable = (drop.mode === "expert" && modeKey === "classic") || (drop.mode === "master" && modeKey !== "master");
      const qtyLine = qty && qty !== "1" ? ` ×${qty}` : "";
      const active = state.difficulty === modeKey ? " is-active" : "";
      return `
        <div class="drop-rate-box${active}${unavailable ? " is-na" : ""}">
          <small>${label}</small>
          <strong>${unavailable ? "—" : esc(rate) + esc(qtyLine)}</strong>
          <span>${unavailable ? (drop.mode === "expert" ? "Só Expert+" : "Só Master") : (drop.mode === "daytime" ? "Somente de DIA" : "Disponível")}</span>
        </div>`;
    };

    $("#item-modal-body").innerHTML = `
      <div class="item-modal-head">
        <div class="item-modal-sprite">${sprite(drop.sprite, drop.name, 48)}</div>
        <div>
          <h3 id="item-modal-title">${esc(drop.name)}</h3>
          <div class="item-modal-pt">${esc(drop.namePt)}</div>
          <div class="exp-badges">
            <span class="tag-badge tag-src">${esc(drop.type)}</span>
            <span class="tag-badge tag-drop">Drop · ${esc(group.bossName)}</span>
            ${renderDropBadges(drop)}
          </div>
        </div>
      </div>

      <div class="modal-section">
        <h4>📊 Taxas por Dificuldade</h4>
        <div class="drop-rates-3col">
          ${modeCell("Clássico", "classic", rClassic, qClassic)}
          ${modeCell("Expert", "expert", rExpert, qExpert)}
          ${modeCell("Master", "master", rMaster, qMaster)}
        </div>
      </div>

      ${drop.note ? `<div class="modal-section"><h4>Detalhes &amp; Uso</h4><p>${rich(drop.note)}</p></div>` : ""}
      ${drop.biome ? `<div class="modal-section shortcut-box"><h4>🌍 Exclusivo de Bioma</h4><p>Disponível apenas em mundos de <strong>${drop.biome === "corruption" ? "Corrupção" : "Carmesim"}</strong>.</p></div>` : ""}

      <div class="modal-actions">
        ${lastOpenerModal ? `<button type="button" class="btn" id="modal-back-btn">← Voltar</button>` : ""}
        <button type="button" class="btn" data-jump-stage="${esc(stage.id)}">Ir para ${esc(stage.shortTitle)}</button>
        <a class="btn btn-primary" href="${esc(DATA.wikiUrl(drop.wikiPage))}" target="_blank" rel="noopener noreferrer">Wiki Oficial ↗</a>
      </div>`;

    $("#modal-back-btn")?.addEventListener("click", () => {
      const prev = lastOpenerModal;
      lastOpenerModal = null;
      openModal(prev);
    });
    openModal("#item-modal");
  }

  function openStrategyModal(stageId) {
    const st = DATA.STAGES.find((s) => s.id === stageId);
    if (!st) return;
    const mount = st.mountId ? DATA.ITEMS[st.mountId] : null;
    $("#strategy-modal-body").innerHTML = `
      <div class="item-modal-head">
        <div class="boss-sprites" style="margin:0">${st.bosses.map((bo) => sprite(bo.sprite, bo.name, 46)).join("")}</div>
        <div>
          <h3 id="strategy-modal-title">${esc(st.title)} — Estratégia &amp; Arena</h3>
          <div class="item-modal-pt">HP: ${fmtNum(st.bossStats.hp.classic)} / ${fmtNum(st.bossStats.hp.expert)} / ${fmtNum(st.bossStats.hp.master)} · Def: ${esc(st.bossStats.defense)}</div>
        </div>
      </div>
      <div class="modal-section"><h4>🎯 Ordem de Kill / Mecânica</h4><p>${rich(st.strategy.killOrder)}</p></div>
      <div class="modal-section"><h4>🛡️ Tática Mais Segura / Fácil</h4><p>${rich(st.strategy.safeTactic)}</p></div>
      <div class="modal-section"><h4>🏗️ Arena</h4><p>${rich(st.strategy.arenaSetup)}</p></div>
      <div class="modal-section"><h4>🧪 Suporte, Munição &amp; Frascos</h4><p>${rich(st.strategy.flaskOrSupport)}${st.ammo ? `<br><br><strong>Munição:</strong> ${esc(st.ammo)}` : ""}</p></div>
      <div class="modal-section shortcut-box"><h4>⚡ Fácil vs Meta</h4><p>${rich(st.strategy.easyVsMeta)}</p></div>
      ${renderBossDropsDrawer(st, "", "modal")}
      ${mount ? `<div class="modal-actions"><button type="button" class="btn" data-item-id="${esc(mount.id)}" data-from-modal="#strategy-modal">${sprite(mount.sprite, mount.name, 20)} Montaria: ${esc(mount.name)}</button></div>` : ""}`;
    openModal("#strategy-modal");
  }

  // ===== IN-PLACE TOGGLES =====
  function toggleOwned(itemId) {
    if (!DATA.ITEMS[itemId]) return;
    const now = !ownedSet.has(itemId);
    if (now) ownedSet.add(itemId); else ownedSet.delete(itemId);
    saveOwned();

    $$(`[data-item-id="${CSS.escape(itemId)}"]`).forEach((el) => {
      if (el.classList.contains("item-chip")) {
        el.classList.toggle("is-owned", now);
        el.setAttribute("aria-pressed", String(now));
      }
    });
    $$(`[data-owned-card="${CSS.escape(itemId)}"]`).forEach((card) => card.classList.toggle("is-owned", now));
    $$(`[data-toggle-owned="${CSS.escape(itemId)}"]`).forEach((btn) => {
      btn.classList.toggle("active", now);
      btn.setAttribute("aria-pressed", String(now));
      btn.textContent = now ? "✓ Coletado" : "☐ Marcar";
    });
    updateProgressPill();
    if (currentModalItemId === itemId) {
      const mBtn = $("#modal-toggle-owned");
      if (mBtn) {
        mBtn.textContent = now ? "✓ Coletado (desmarcar)" : "☐ Marcar como coletado";
        mBtn.classList.toggle("active", now);
        mBtn.classList.toggle("btn-primary", !now);
      }
    }
  }

  function toggleWorldStep(stepId) {
    const now = !worldSet.has(stepId);
    if (now) worldSet.add(stepId); else worldSet.delete(stepId);
    saveWorld();
    render();
  }

  function copyBuildText(stageId) {
    const st = DATA.STAGES.find((s) => s.id === stageId);
    const cls = DATA.CLASSES.find((c) => c.id === state.focusClass);
    if (!st || !cls) return;
    const b = st.builds[cls.id];
    const sim = simulateBuild(st, cls.id);
    const names = (arr) => arr.map((id) => DATA.ITEMS[id]?.name).filter(Boolean).join(", ");
    const text = [
      `[${cls.name} · ${st.title} — ${DIFF_INFO[state.difficulty].label}]`,
      `Armadura: ${names(b.armor)} (${b.armorDef} def)`,
      `Armas: ${names(b.weapons)}`,
      `Acessórios: ${names(b.accessories)}`,
      cls.id === "ranged" && st.ammo ? `Munição: ${st.ammo}` : null,
      `DPS estimado: ~${fmtNum(sim.totalDps)} | Defesa: ${sim.totalDef} | TTK: ~${sim.ttk}s`,
      `Dica: ${st.strategy.safeTactic.replace(/\*\*/g, "")}`
    ].filter(Boolean).join("\n");

    navigator.clipboard?.writeText(text).then(() => showToast("Build copiada para a área de transferência!")).catch(() => showToast("Copie manualmente no card da build."));
  }

  // ===== MAIN RENDER =====
  function render() {
    document.body.dataset.activeTab = state.tab;
    document.body.dataset.activeClass = state.focusClass;
    document.body.classList.toggle("density-compact", state.density === "compact");
    document.body.classList.toggle("density-detailed", state.density === "detailed");
    document.body.classList.toggle("checklist-mode", state.checklistMode);

    $$("[data-tab]").forEach((btn) => {
      const act = btn.dataset.tab === state.tab;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-selected", String(act));
    });
    $$("[data-difficulty]").forEach((btn) => {
      const act = btn.dataset.difficulty === state.difficulty;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-pressed", String(act));
    });
    $$("[data-biome]").forEach((btn) => {
      const act = btn.dataset.biome === state.biome;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-pressed", String(act));
    });
    $("#search-clear").classList.toggle("visible", state.search.length > 0);

    renderTabControls();
    updateProgressPill();

    const q = norm(state.search).trim();
    renderGlobalSearchExtras(q);

    const view = $("#app-view");
    if (state.tab === "matrix") view.innerHTML = renderMatrixTab(q);
    else if (state.tab === "class") view.innerHTML = renderClassTab(q);
    else if (state.tab === "bosses") view.innerHTML = renderBossesTab(q);
    else if (state.tab === "progression") view.innerHTML = renderProgressionTab(q);
    else if (state.tab === "shimmer") view.innerHTML = renderShimmerTab(q);
    else if (state.tab === "potions") view.innerHTML = renderPotionsTab(q);
    else if (state.tab === "events") view.innerHTML = renderEventsTab(q);
  }

  // ===== EVENTS =====
  document.addEventListener("click", (e) => {
    const t = e.target;

    const tabBtn = t.closest("[data-tab]");
    if (tabBtn) { state.tab = tabBtn.dataset.tab; saveState(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }

    const openCls = t.closest("[data-open-class]");
    if (openCls) { state.focusClass = openCls.dataset.openClass; state.tab = "class"; saveState(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }

    const diffBtn = t.closest("[data-difficulty]");
    if (diffBtn && diffBtn.dataset.difficulty !== state.difficulty) { state.difficulty = diffBtn.dataset.difficulty; saveState(); render(); return; }

    const biomeBtn = t.closest("[data-biome]");
    if (biomeBtn && biomeBtn.dataset.biome !== state.biome) { state.biome = biomeBtn.dataset.biome; saveState(); render(); return; }

    const scopeBtn = t.closest("[data-scope]");
    if (scopeBtn && scopeBtn.dataset.scope !== state.scope) { state.scope = scopeBtn.dataset.scope; saveState(); render(); return; }

    const densBtn = t.closest("[data-density]");
    if (densBtn && densBtn.dataset.density !== state.density) { state.density = densBtn.dataset.density; saveState(); render(); return; }

    const fcBtn = t.closest("[data-focus-class]");
    if (fcBtn && fcBtn.dataset.focusClass !== state.focusClass) { state.focusClass = fcBtn.dataset.focusClass; saveState(); render(); return; }

    const simRef = t.closest("[data-sim-reforge]");
    if (simRef && simRef.dataset.simReforge !== state.simReforge) { state.simReforge = simRef.dataset.simReforge; saveState(); render(); return; }

    if (t.closest("[data-sim-buffs]")) { state.simBuffs = !state.simBuffs; saveState(); render(); return; }

    const styleBtn = t.closest("[data-style-filter]");
    if (styleBtn && styleBtn.dataset.styleFilter !== state.styleFilter) { state.styleFilter = styleBtn.dataset.styleFilter; saveState(); render(); return; }

    const bossF = t.closest("[data-boss-filter]");
    if (bossF && bossF.dataset.bossFilter !== state.bossFilter) { state.bossFilter = bossF.dataset.bossFilter; saveState(); render(); return; }

    const shimF = t.closest("[data-shimmer-filter]");
    if (shimF && shimF.dataset.shimmerFilter !== state.shimmerFilter) { state.shimmerFilter = shimF.dataset.shimmerFilter; saveState(); render(); return; }

    if (t.closest("#btn-checklist")) { state.checklistMode = !state.checklistMode; saveState(); render(); return; }

    if (t.closest("#btn-reset-world")) {
      if (worldSet.size && window.confirm("Limpar todo o checklist de progressão do mundo?")) {
        worldSet.clear(); saveWorld(); render();
      }
      return;
    }

    const wTog = t.closest("[data-world-toggle]");
    if (wTog) { toggleWorldStep(wTog.dataset.worldToggle); return; }

    const tOwn = t.closest("[data-toggle-owned]");
    if (tOwn) { toggleOwned(tOwn.dataset.toggleOwned); return; }

    const cpBtn = t.closest("[data-copy-build]");
    if (cpBtn) { copyBuildText(cpBtn.dataset.copyBuild); return; }

    const stratBtn = t.closest("[data-strategy-stage]");
    if (stratBtn) { openStrategyModal(stratBtn.dataset.strategyStage); return; }

    const jumpBtn = t.closest("[data-jump]");
    if (jumpBtn) { document.getElementById("stage-" + jumpBtn.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }

    const gotoBtn = t.closest("[data-goto-stage]");
    if (gotoBtn) {
      state.tab = "class";
      state.scope = "all";
      state.search = "";
      $("#search-input").value = "";
      saveState();
      render();
      document.getElementById("stage-" + gotoBtn.dataset.gotoStage)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const jTag = t.closest("[data-jump-stage]");
    if (jTag) {
      const targetStage = jTag.dataset.jumpStage;
      const targetCls = jTag.dataset.jumpClass;
      closeModals();
      state.scope = "all";
      if (state.tab === "class" && targetCls) state.focusClass = targetCls;
      else if (state.tab !== "matrix") state.tab = "matrix";
      state.search = "";
      $("#search-input").value = "";
      saveState();
      render();
      document.getElementById("stage-" + targetStage)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const dropBtn = t.closest("[data-drop-id][data-drop-stage]");
    if (dropBtn) {
      openDropModal(dropBtn.dataset.dropStage, dropBtn.dataset.dropId, dropBtn.dataset.fromModal || null);
      return;
    }

    const itemBtn = t.closest("[data-item-id]");
    if (itemBtn) {
      const id = itemBtn.dataset.itemId;
      if (state.checklistMode && !itemBtn.closest(".modal-backdrop") && !itemBtn.classList.contains("mount-mini")) {
        toggleOwned(id);
      } else {
        openItemModal(id, itemBtn.dataset.fromModal || null);
      }
      return;
    }

    if (t.closest("[data-close-modal]") || t.classList.contains("modal-backdrop")) closeModals();
  });

  document.addEventListener("contextmenu", (e) => {
    const chip = e.target.closest(".item-chip[data-item-id]");
    if (!chip) return;
    e.preventDefault();
    toggleOwned(chip.dataset.itemId);
  });

  const searchInput = $("#search-input");
  searchInput.addEventListener("input", () => { state.search = searchInput.value; render(); });
  $("#search-clear").addEventListener("click", () => { searchInput.value = ""; state.search = ""; searchInput.focus(); render(); });

  document.addEventListener("keydown", (e) => {
    const openEl = document.querySelector(".modal-backdrop.open");
    if (e.key === "Escape") {
      if (openEl) return closeModals();
      if (document.activeElement === searchInput && state.search) { searchInput.value = ""; state.search = ""; render(); }
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault(); if (openEl) closeModals(); searchInput.focus(); searchInput.select(); return;
    }
    const tag = document.activeElement?.tagName;
    if (e.key === "/" && !openEl && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
      e.preventDefault(); searchInput.focus(); searchInput.select();
    }
  });

  render();
})();
