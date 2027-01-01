(function () {
  "use strict";

  const DATA = window.TERRARIA_DATA;
  const OWNED_KEY = "terraria-fast-wiki-owned-v1";
  const WORLD_KEY = "terraria-fast-wiki-world-v1";
  const FISHING_OWNED_KEY = "terraria-fast-wiki-fishing-v1";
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
    tab: "matrix", // matrix | class | bosses | progression | shimmer | potions | fishing | events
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
    fishingFilter: "all", // all | sim | biomes | crates | angler | rods | bloodlava
    fishingPhase: "all", // all | pre | hard
    fishSim: {
      rodId: "fiberglass-fishing-pole",
      baitId: "journeyman-bait",
      anglerArmor: false,
      tackleBag: false,
      earring: false,
      bobber: false,
      fishingPotion: true,
      cratePotion: true,
      gummyWorm: false,
      toilet: false,
      chum: 0,
      time: "peak",
      weather: "clear",
      moon: "normal",
      poolSize: 300
    },
    search: ""
  };

  let state = loadJSON(STATE_KEY, defaultState, true);
  let ownedSet = loadOwned();
  let worldSet = loadWorld();
  let ownedFishingSet = loadFishingOwned();
  let currentModalItemId = null;
  let lastOpenerModal = null;
  let lastFocusedEl = null;
  let toastTimer = null;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function loadJSON(key, fallback, stripSearch) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return { ...fallback, fishSim: { ...fallback.fishSim } };
      const parsed = JSON.parse(raw);
      return {
        ...fallback,
        ...parsed,
        fishSim: { ...fallback.fishSim, ...(parsed.fishSim || {}) },
        ...(stripSearch ? { search: "" } : {})
      };
    } catch {
      return { ...fallback, fishSim: { ...fallback.fishSim } };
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

  function loadFishingOwned() {
    try {
      const raw = localStorage.getItem(FISHING_OWNED_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch { return new Set(); }
  }

  function saveFishingOwned() {
    try { localStorage.setItem(FISHING_OWNED_KEY, JSON.stringify(Array.from(ownedFishingSet))); } catch {}
  }

  // ===== FISHING SIMULATOR & LOOKUP =====
  function simulateFishing() {
    const F = DATA.FISHING;
    const sim = state.fishSim || defaultState.fishSim;
    const rod = F.RODS.find((r) => r.id === sim.rodId) || F.RODS[0];
    const bait = F.BAITS.find((b) => b.id === sim.baitId) || F.BAITS[0];
    const chumArr = [0, 11, 17, 20];
    const chumIdx = Math.max(0, Math.min(3, Number(sim.chum) || 0));

    const base =
      rod.power +
      bait.power +
      (sim.anglerArmor ? 15 : 0) +
      (sim.tackleBag ? 10 : 0) +
      (sim.earring ? 10 : 0) +
      (sim.bobber ? 10 : 0) +
      (sim.fishingPotion ? 15 : 0) +
      (sim.gummyWorm ? 3 : 0) +
      (sim.toilet ? 5 : 0) +
      chumArr[chumIdx];

    const timeMap = { peak: 1.3, normal: 1.0, bad: 0.8 };
    const weatherMap = { rain: 1.2, cloudy: 1.1, clear: 1.0 };
    const moonMap = { full: 1.1, normal: 1.0, new: 0.9 };

    const timeMult = timeMap[sim.time] || 1.0;
    const weatherMult = weatherMap[sim.weather] || 1.0;
    const moonMult = moonMap[sim.moon] || 1.0;
    const envMult = timeMult * weatherMult * moonMult;

    const poolSize = Math.max(1, Number(sim.poolSize) || 300);
    const poolMult = poolSize >= 300 ? 1.0 : poolSize / 300;
    const totalFP = Math.max(1, Math.floor(base * envMult * poolMult));

    const crateChance = sim.cratePotion ? 0.25 : 0.10;
    const pCommon = 1 / Math.max(2, 150 / totalFP);
    const pUncommon = 1 / Math.max(3, 300 / totalFP);
    const pRare = 1 / Math.max(4, 1050 / totalFP);
    const pVeryRare = 1 / Math.max(5, 2250 / totalFP);
    const pExtreme = 1 / Math.max(6, 4500 / totalFP);

    const goldenCratePct = crateChance * pVeryRare;
    const biomeCratePct = crateChance * (1 - pVeryRare) * pRare;
    const ironCratePct = crateChance * (1 - pVeryRare) * (1 - pRare) * pUncommon;
    const woodCratePct = crateChance * (1 - pVeryRare) * (1 - pRare) * (1 - pUncommon);

    const canLava = Boolean(rod.lava || bait.lava || sim.tackleBag);
    const hasJunk = totalFP < 50;

    return {
      rod, bait, base, envMult, poolMult, poolSize, totalFP,
      crateChance, pCommon, pUncommon, pRare, pVeryRare, pExtreme,
      goldenCratePct, biomeCratePct, ironCratePct, woodCratePct,
      canLava, hasJunk
    };
  }

  function findFishingEntry(key) {
    const F = DATA.FISHING;
    if (!F || !key) return null;
    const rod = F.RODS.find((r) => r.id === key);
    if (rod) {
      return {
        id: rod.id, name: rod.name, namePt: rod.namePt, sprite: rod.sprite, wikiPage: rod.wikiPage,
        badge: `${rod.power}% FP`, phase: rod.phase, kind: "Vara de Pesca", biome: rod.biome,
        where: rod.source, use: rod.lava ? "Pesca na **Lava** com isca comum!" : "Vara de Pesca",
        note: rod.note, checkable: true
      };
    }
    const bait = F.BAITS.find((b) => b.id === key);
    if (bait) {
      return {
        id: bait.id, name: bait.name, namePt: bait.namePt, sprite: bait.sprite, wikiPage: bait.wikiPage,
        badge: `${bait.power}% Isca`, phase: bait.id === "truffle-worm" ? "Hardmode" : "Pre-Hardmode",
        kind: bait.lava ? "Isca de Lava" : "Isca", biome: null,
        where: bait.source, use: bait.lava ? "Permite pescar em **Lava** com qualquer vara!" : "Poder de isca somado à vara.",
        note: bait.note || "", checkable: false
      };
    }
    const gear = F.GEAR.find((g) => g.id === key);
    if (gear) {
      return {
        id: gear.id, name: gear.name, namePt: gear.namePt, sprite: gear.sprite, wikiPage: gear.wikiPage,
        badge: gear.dropRate, phase: gear.phase, kind: gear.category, biome: null,
        where: gear.source, use: gear.bonus, note: gear.note,
        checkable: gear.category === "Armadura" || gear.category === "Acessório" || gear.id === "shellphone" || gear.id === "gummy-worm"
      };
    }
    for (const b of F.BIOMES) {
      const c = b.catches.find((x) => x.id === key);
      if (c) {
        return {
          id: c.id, name: c.name, namePt: c.namePt, sprite: c.sprite, wikiPage: c.wikiPage,
          badge: resolveDiffVal(c.chance, state.difficulty), phase: c.phase, kind: c.rarity, biome: c.biome || b.biome,
          where: `${b.icon} ${b.name} (${b.namePt}) — ${b.liquid} ${b.minTiles}`,
          use: c.use, note: c.note,
          checkable: F.ALL_CHECKLIST_IDS.includes(c.id)
        };
      }
    }
    for (const ms of F.ANGLER.milestones) {
      const id = "ms-" + norm(ms.name).replace(/[^a-z0-9]+/g, "-");
      if (key === id) {
        return {
          id, name: ms.name, namePt: ms.namePt, sprite: ms.sprite, wikiPage: ms.wikiPage,
          badge: `Angler · ${ms.quest}`, phase: ms.quest.includes("HM") ? "Hardmode" : "Pre-Hardmode",
          kind: "Marco Garantido", biome: null,
          where: `Recompensa **100% garantida** na **${ms.quest}** do Angler (por personagem).`,
          use: ms.note, note: "Contagem de quests é salva por personagem, não por mundo.",
          checkable: true
        };
      }
    }
    for (const cr of F.CRATES) {
      for (const l of cr.loot) {
        const id = `crate-${cr.id}-${norm(l.name).replace(/[^a-z0-9]+/g, "-")}`;
        if (key === id) {
          return {
            id, name: l.name, namePt: `Loot de ${cr.preName} / ${cr.hmName}`, sprite: l.sprite, wikiPage: l.wikiPage,
            badge: l.rate, phase: "Pre-Hardmode / HM", kind: "Loot de Caixa", biome: cr.biome,
            where: `**${cr.preName}** (Pré-HM) ou **${cr.hmName}** (HM) — ${cr.where}`,
            use: l.note, note: cr.hmBonus, checkable: false
          };
        }
      }
    }
    for (const rw of F.ANGLER.rngRewards) {
      const id = "rw-" + norm(rw.name).replace(/[^a-z0-9]+/g, "-");
      if (key === id) {
        return {
          id, name: rw.name, namePt: `Recompensa Angler (${rw.req})`, sprite: rw.sprite, wikiPage: rw.wikiPage,
          badge: rw.rate, phase: rw.req.includes("HM") ? "Hardmode" : "Pre-Hardmode",
          kind: "Angler RNG", biome: null,
          where: `Quest do Angler — ${rw.req}`,
          use: rw.note, note: "Mantenha peças já ganhas no inventário para ativar proteção contra duplicatas (1.4.4+)!",
          checkable: false
        };
      }
    }
    return null;
  }

  function fmtPct(p) {
    const val = p * 100;
    if (val >= 10) return val.toFixed(1) + "%";
    if (val >= 1) return val.toFixed(2) + "%";
    return val.toFixed(2) + "%";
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

    if (state.tab === "fishing" && DATA.FISHING) {
      const ids = DATA.FISHING.ALL_CHECKLIST_IDS;
      const done = ids.filter((id) => ownedFishingSet.has(id) || ownedSet.has(id)).length;
      pill.textContent = `${done} / ${ids.length} pesca`;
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
    } else if (state.tab === "fishing") {
      box.innerHTML = `
        <div class="pill-group" role="group" aria-label="Filtro Pescaria">
          <button type="button" data-fishing-filter="all" class="${state.fishingFilter === "all" ? "active" : ""}">Tudo</button>
          <button type="button" data-fishing-filter="sim" class="${state.fishingFilter === "sim" ? "active" : ""}">Simulador</button>
          <button type="button" data-fishing-filter="biomes" class="${state.fishingFilter === "biomes" ? "active" : ""}">Biomas</button>
          <button type="button" data-fishing-filter="crates" class="${state.fishingFilter === "crates" ? "active" : ""}">Caixas (13)</button>
          <button type="button" data-fishing-filter="angler" class="${state.fishingFilter === "angler" ? "active" : ""}">Angler</button>
          <button type="button" data-fishing-filter="rods" class="${state.fishingFilter === "rods" ? "active" : ""}">Varas &amp; Iscas</button>
          <button type="button" data-fishing-filter="bloodlava" class="${state.fishingFilter === "bloodlava" ? "active" : ""}">Blood Moon &amp; Lava</button>
        </div>
        <div class="pill-group" role="group" aria-label="Fase">
          <button type="button" data-fishing-phase="all" class="${state.fishingPhase === "all" ? "active" : ""}">Todas</button>
          <button type="button" data-fishing-phase="pre" class="${state.fishingPhase === "pre" ? "active" : ""}">Pré-HM</button>
          <button type="button" data-fishing-phase="hard" class="${state.fishingPhase === "hard" ? "active" : ""}">Hardmode</button>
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

    if (!hits.length && !dropHits.length) {
      const fishHits = state.tab !== "fishing" ? findFishingSearchHits(q) : [];
      if (!fishHits.length) { box.innerHTML = ""; return; }
      box.innerHTML = `<div class="global-search-box"><h3>Resultados em Pescaria (${fishHits.length})</h3><div class="chips-list">${fishHits.slice(0, 14).map((fh) => renderFishingSearchChip(fh)).join("")}</div></div>`;
      return;
    }
    const fishHits = state.tab !== "fishing" ? findFishingSearchHits(q) : [];
    const itemChips = hits.slice(0, 16).map((id) => renderChip(id, q, true)).join("");
    const dropChips = dropHits.slice(0, 10).map(({ stage, drop }) => `
      <button type="button" class="item-chip is-match" data-drop-stage="${esc(stage.id)}" data-drop-id="${esc(drop.id)}" title="${esc(drop.name)} (${esc(stage.shortTitle)})">
        ${sprite(drop.sprite, drop.name, 26)}
        <span class="chip-text">
          <span class="chip-name">${esc(drop.name)}</span>
          <span class="chip-meta">Drop · ${esc(stage.shortTitle)}</span>
        </span>
      </button>`).join("");
    const fishChips = fishHits.slice(0, 8).map((fh) => renderFishingSearchChip(fh)).join("");
    const total = hits.length + dropHits.length + fishHits.length;
    box.innerHTML = `<div class="global-search-box"><h3>Itens, Drops &amp; Pescaria encontrados (${Math.min(total, 34)}${total > 34 ? "+" : ""})</h3><div class="chips-list">${itemChips}${dropChips}${fishChips}</div></div>`;
  }

  function findFishingSearchHits(q) {
    const F = DATA.FISHING;
    if (!F || !q) return [];
    const out = [];
    const seen = new Set();
    const push = (id, name, sub, spr, itemId) => {
      const k = name.toLowerCase();
      if (seen.has(k)) return;
      seen.add(k);
      out.push({ id, name, sub, sprite: spr, itemId });
    };
    for (const r of F.RODS) {
      if (norm(`${r.name} ${r.namePt} ${r.source} ${r.note}`).includes(q)) push(r.id, r.name, `Vara · ${r.power}% FP`, r.sprite, null);
    }
    for (const b of F.BAITS) {
      if (norm(`${b.name} ${b.namePt} ${b.source} ${b.note || ""}`).includes(q)) push(b.id, b.name, `Isca · ${b.power}%`, b.sprite, null);
    }
    for (const g of F.GEAR) {
      if (norm(`${g.name} ${g.namePt} ${g.source} ${g.bonus} ${g.note}`).includes(q)) push(g.id, g.name, `Pesca · ${g.category}`, g.sprite, g.itemId || null);
    }
    for (const bm of F.BIOMES) {
      for (const c of bm.catches) {
        if (norm(`${c.name} ${c.namePt} ${c.use} ${c.note} ${bm.name} ${bm.namePt}`).includes(q)) push(c.id, c.name, `Pesca · ${bm.namePt}`, c.sprite, c.itemId || null);
      }
    }
    for (const cr of F.CRATES) {
      if (norm(`${cr.preName} ${cr.preNamePt} ${cr.hmName} ${cr.hmNamePt} ${cr.where}`).includes(q)) {
        push(`crate-${cr.id}`, `${cr.preName} / ${cr.hmName}`, `Caixa · ${cr.where}`, cr.preSprite, null, "crates");
      }
      for (const l of cr.loot) {
        if (norm(`${l.name} ${l.note}`).includes(q)) {
          push(`crate-${cr.id}-${norm(l.name).replace(/[^a-z0-9]+/g, "-")}`, l.name, `${cr.preName} (${l.rate})`, l.sprite, l.itemId || null);
        }
      }
    }
    return out;
  }

  function renderFishingSearchChip(fh) {
    if (fh.id.startsWith("crate-") && fh.sub.startsWith("Caixa")) {
      return `
        <button type="button" class="item-chip is-match" data-goto-fishing="crates">
          ${sprite(fh.sprite, fh.name, 26)}
          <span class="chip-text">
            <span class="chip-name">${esc(fh.name)}</span>
            <span class="chip-meta">${esc(fh.sub)}</span>
          </span>
        </button>`;
    }
    const attr = fh.itemId && DATA.ITEMS[fh.itemId] ? `data-item-id="${esc(fh.itemId)}"` : `data-fish-id="${esc(fh.id)}"`;
    return `
      <button type="button" class="item-chip is-match" ${attr}>
        ${sprite(fh.sprite, fh.name, 26)}
        <span class="chip-text">
          <span class="chip-name">${esc(fh.name)}</span>
          <span class="chip-meta">${esc(fh.sub)}</span>
        </span>
      </button>`;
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

  // ===== TAB 7: PESCARIA (SIMULATOR, BIOMES, CRATES, ANGLER) =====
  function renderFishingRarityBadge(rarity) {
    const r = String(rarity || "").toLowerCase();
    if (r.includes("ext")) return `<span class="tag-badge tag-very-rare">${esc(rarity)}</span>`;
    if (r.includes("muito") || r.includes("chefe")) return `<span class="tag-badge tag-rare">${esc(rarity)}</span>`;
    if (r.includes("caixa") || r.includes("quest")) return `<span class="tag-badge tag-fish">${esc(rarity)}</span>`;
    if (r.includes("raro")) return `<span class="tag-badge tag-drop">${esc(rarity)}</span>`;
    return `<span class="tag-badge tag-src">${esc(rarity)}</span>`;
  }

  function renderFishingSimulator() {
    const F = DATA.FISHING;
    const sim = state.fishSim;
    const res = simulateFishing();

    const rodOptions = F.RODS.map((r) => `<option value="${esc(r.id)}" ${r.id === sim.rodId ? "selected" : ""}>${esc(r.name)} (${r.power}%${r.lava ? " · Lava" : ""})</option>`).join("");
    const baitOptions = F.BAITS.map((b) => `<option value="${esc(b.id)}" ${b.id === sim.baitId ? "selected" : ""}>${esc(b.name)} (${b.power}%${b.lava ? " · Lava" : ""})</option>`).join("");

    const toggles = [
      { key: "anglerArmor", label: "Set Angler (+15)" },
      { key: "tackleBag", label: "Lavaproof Tackle Bag (+10 + Lava)" },
      { key: "earring", label: "Angler Earring extra (+10)" },
      { key: "bobber", label: "Fishing Bobber (+10)" },
      { key: "fishingPotion", label: "Fishing Potion (+15)" },
      { key: "cratePotion", label: "Crate Potion (10→25%)" },
      { key: "gummyWorm", label: "Gummy Worm (+3)" },
      { key: "toilet", label: "Inner Tube / Vaso (+5)" }
    ].map((tg) => `
      <button type="button" class="fish-toggle-btn ${sim[tg.key] ? "active" : ""}" data-fish-toggle="${tg.key}" aria-pressed="${Boolean(sim[tg.key])}">
        ${sim[tg.key] ? "✓" : "○"} ${esc(tg.label)}
      </button>`).join("");

    return `
      <div class="fish-sim-panel">
        <div class="fish-sim-head">
          <div>
            <h3>⚡ Simulador de Poder de Pesca &amp; Chances Reais (1.4.6.2)</h3>
            <p>Combine vara, isca, acessórios, poções, Chum Buckets, clima e tamanho do lago — recalcula tudo ao vivo.</p>
          </div>
          <span class="tag-badge ${res.canLava ? "tag-lava" : "tag-src"}">${res.canLava ? "🔥 Pesca em Lava: ON" : "🔥 Lava: OFF"}</span>
        </div>

        <div class="fish-sim-controls">
          <div class="fish-select-group">
            <label for="fish-rod">Vara de Pesca</label>
            <select id="fish-rod" class="fish-select" data-fish-sim="rodId">${rodOptions}</select>
          </div>
          <div class="fish-select-group">
            <label for="fish-bait">Isca</label>
            <select id="fish-bait" class="fish-select" data-fish-sim="baitId">${baitOptions}</select>
          </div>
          <div class="fish-select-group">
            <label for="fish-time">Horário</label>
            <select id="fish-time" class="fish-select" data-fish-sim="time">
              <option value="peak" ${sim.time === "peak" ? "selected" : ""}>Pico 4h30–6h / 18h–19h30 (+30%)</option>
              <option value="normal" ${sim.time === "normal" ? "selected" : ""}>Normal (+0%)</option>
              <option value="bad" ${sim.time === "bad" ? "selected" : ""}>Ruim 9h–15h / 21h–0h30 (−20%)</option>
            </select>
          </div>
          <div class="fish-select-group">
            <label for="fish-weather">Clima</label>
            <select id="fish-weather" class="fish-select" data-fish-sim="weather">
              <option value="rain" ${sim.weather === "rain" ? "selected" : ""}>Chuva (+20%)</option>
              <option value="cloudy" ${sim.weather === "cloudy" ? "selected" : ""}>Nublado (+10%)</option>
              <option value="clear" ${sim.weather === "clear" ? "selected" : ""}>Céu limpo (+0%)</option>
            </select>
          </div>
          <div class="fish-select-group">
            <label for="fish-moon">Fase da Lua</label>
            <select id="fish-moon" class="fish-select" data-fish-sim="moon">
              <option value="full" ${sim.moon === "full" ? "selected" : ""}>Lua Cheia (+10%)</option>
              <option value="normal" ${sim.moon === "normal" ? "selected" : ""}>Intermediária (+0%)</option>
              <option value="new" ${sim.moon === "new" ? "selected" : ""}>Lua Nova (−10%)</option>
            </select>
          </div>
          <div class="fish-select-group">
            <label for="fish-pool">Blocos do Lago</label>
            <select id="fish-pool" class="fish-select" data-fish-sim="poolSize">
              <option value="300" ${Number(sim.poolSize) === 300 ? "selected" : ""}>300+ (Ideal — 100%)</option>
              <option value="200" ${Number(sim.poolSize) === 200 ? "selected" : ""}>200 blocos (67%)</option>
              <option value="150" ${Number(sim.poolSize) === 150 ? "selected" : ""}>150 blocos (50%)</option>
              <option value="75" ${Number(sim.poolSize) === 75 ? "selected" : ""}>75 blocos (25% — mín.)</option>
            </select>
          </div>
          <div class="fish-select-group">
            <label for="fish-chum">Chum Buckets no Lago</label>
            <select id="fish-chum" class="fish-select" data-fish-sim="chum">
              <option value="0" ${Number(sim.chum) === 0 ? "selected" : ""}>0 baldes (+0)</option>
              <option value="1" ${Number(sim.chum) === 1 ? "selected" : ""}>1 balde (+11 FP)</option>
              <option value="2" ${Number(sim.chum) === 2 ? "selected" : ""}>2 baldes (+17 FP)</option>
              <option value="3" ${Number(sim.chum) === 3 ? "selected" : ""}>3 baldes (+20 FP máx.)</option>
            </select>
          </div>
        </div>

        <div class="fish-toggle-grid">${toggles}</div>

        <div class="dps-strip">
          <div class="kpi-box kpi-accent">
            <small>Poder de Pesca Total</small>
            <strong>${res.totalFP} FP</strong>
            <span>Base ${res.base} × Clima ${res.envMult.toFixed(2)}× × Lago ${Math.round(res.poolMult * 100)}%</span>
          </div>
          <div class="kpi-box">
            <small>Chance de Caixa / Pescaria</small>
            <strong>${Math.round(res.crateChance * 100)}%</strong>
            <span>${sim.cratePotion ? "Crate Potion ativa (2.5×!)" : "Sem Crate Potion (padrão 1/10)"}</span>
          </div>
          <div class="kpi-box">
            <small>Raro / Muito Raro / Ext.</small>
            <strong>${fmtPct(res.pRare)} / ${fmtPct(res.pVeryRare)}</strong>
            <span>Ext. Raro (ex: Serpent/Truffle): ${fmtPct(res.pExtreme)}</span>
          </div>
          <div class="kpi-box">
            <small>Status do Lago</small>
            <strong>${res.hasJunk ? "⚠ Lixo!" : "✓ Limpo"}</strong>
            <span>${res.hasJunk ? "<50 FP gera sapato/lata/alga!" : "Sem lixo (50+ FP)"}</span>
          </div>
        </div>

        <div class="fish-crate-breakdown">
          <strong>Distribuição por pescaria:</strong>
          <span class="fish-crate-pill gold">Golden/Titanium: ${fmtPct(res.goldenCratePct)}</span>
          <span class="fish-crate-pill biome">Bioma: ${fmtPct(res.biomeCratePct)}</span>
          <span class="fish-crate-pill">Iron/Mythril: ${fmtPct(res.ironCratePct)}</span>
          <span class="fish-crate-pill">Wooden/Pearlwood: ${fmtPct(res.woodCratePct)}</span>
          <span class="fish-crate-pill ${res.hasJunk ? "warn" : "ok"}">${res.hasJunk ? "Risco de lixo (<50 FP)" : "Zero lixo (50+ FP)"}</span>
        </div>
      </div>`;
  }

  function renderFishingTab(q) {
    const F = DATA.FISHING;
    if (!F) return `<div class="empty-state"><h3>Dados de pescaria não carregados.</h3></div>`;
    const flt = state.fishingFilter;
    const ph = state.fishingPhase;

    const matchPhase = (itemPhase) => {
      if (ph === "all") return true;
      const s = String(itemPhase || "").toLowerCase();
      if (ph === "pre") return s.includes("pre");
      if (ph === "hard") return s.includes("hard") || s.includes("hm");
      return true;
    };

    const hero = `
      <div class="page-hero">
        <div>
          <h2>🎣 Sistema de Pescaria — Guia Estratégico &amp; Simulador</h2>
          <p>O que talvez você consiga em cada bioma, todas as 13 caixas (Pré-HM ↔ Hardmode), quests do Angler, varas, iscas, Blood Moon &amp; Lava.</p>
        </div>
        <span class="tag-badge tag-fish">Combo Meta: Sonar + Crate + Fishing Potion + F3</span>
      </div>`;

    let body = "";

    // Simulator + Golden Rules + Easy vs Trap
    if (flt === "all" || flt === "sim") {
      body += renderFishingSimulator();
      body += `<div class="section-block"><h3 class="block-title">📜 As 4 Regras de Ouro da Pescaria (1.4.4–1.4.6.2)</h3>
        <div class="cards-grid-2">${F.RULES.map((r) => `<div class="info-card"><h3>${esc(r.title)}</h3><p>${rich(r.desc)}</p></div>`).join("")}</div></div>`;
      body += `<div class="section-block"><h3 class="block-title">⚖️ Vale a Pena Pescar vs. Armadilha de Tempo</h3>
        <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Objetivo</th><th>Armadilha</th><th>Estratégia Inteligente</th><th>Por quê</th></tr></thead><tbody>
          ${F.EASY_VS_TRAP.map((e) => `<tr><td><strong>${esc(e.topic)}</strong></td><td style="color:#fecdd3">${esc(e.trap)}</td><td style="color:#a7f3d0"><strong>${esc(e.easy)}</strong></td><td style="color:var(--text-muted)">${rich(e.why)}</td></tr>`).join("")}
        </tbody></table></div></div>`;
    }

    // Biomes (also powers bloodlava filter!)
    if (flt === "all" || flt === "biomes" || flt === "bloodlava") {
      const targetBiomes = flt === "bloodlava"
        ? F.BIOMES.filter((b) => ["blood-moon", "lava", "honey"].includes(b.id))
        : F.BIOMES;

      const biomeCards = targetBiomes.map((b) => {
        const oppBiome = Boolean(b.biome && state.biome !== "both" && b.biome !== state.biome);
        const catches = b.catches.filter((c) => {
          if (!matchPhase(c.phase)) return false;
          if (!q) return true;
          return norm(`${b.name} ${b.namePt} ${c.name} ${c.namePt} ${c.use} ${c.note}`).includes(q);
        });
        if (!catches.length && (q || !matchPhase(b.phase))) return "";

        const cls = ["fish-biome-card"];
        if (oppBiome) cls.push("biome-dimmed");
        if (b.id === "lava") cls.push("is-lava");
        if (b.id === "honey") cls.push("is-honey");
        if (b.id === "blood-moon") cls.push("is-blood");

        const liqBadge = b.liquid === "Lava" ? "tag-lava" : b.liquid === "Mel" ? "tag-honey" : "tag-fish";
        const catchRows = catches.map((c) => {
          const isOwned = ownedFishingSet.has(c.id) || (c.itemId && ownedSet.has(c.itemId));
          const isMatch = Boolean(q && norm(`${c.name} ${c.namePt} ${c.use} ${c.note}`).includes(q));
          const chanceTxt = resolveDiffVal(c.chance, state.difficulty);
          const attr = c.itemId && DATA.ITEMS[c.itemId] ? `data-item-id="${esc(c.itemId)}"` : `data-fish-id="${esc(c.id)}"`;
          return `
            <button type="button" class="fish-catch-btn${isMatch ? " is-match" : ""}${isOwned ? " is-owned" : ""}" ${attr}>
              ${sprite(c.sprite, c.name, 26)}
              <span class="fish-catch-body">
                <span class="fish-catch-name">${esc(c.name)}</span>
                <span class="fish-catch-pt">${esc(c.namePt)} — ${rich(c.use)}</span>
                <span class="fish-catch-badges">
                  ${renderFishingRarityBadge(c.rarity)}
                  <span class="tag-badge tag-src">${esc(chanceTxt)}</span>
                  ${c.phase === "Hardmode" ? `<span class="tag-badge phase-hard">HM</span>` : ""}
                </span>
              </span>
            </button>`;
        }).join("");

        return `
          <div class="${cls.join(" ")}">
            <div class="fish-biome-head">
              <div class="fish-biome-title">
                <span class="fish-biome-ico" aria-hidden="true">${b.icon}</span>
                <div>
                  <h3>${esc(b.name)}</h3>
                  <small>${esc(b.namePt)}</small>
                </div>
              </div>
              <div class="fish-biome-meta">
                <span class="tag-badge ${liqBadge}">${esc(b.liquid)}</span>
                <span class="tag-badge tag-src">${esc(b.minTiles)}</span>
                ${b.phase === "Hardmode" ? `<span class="tag-badge phase-hard">Hardmode</span>` : `<span class="tag-badge phase-pre">Pré-HM+</span>`}
              </div>
            </div>
            <p style="margin:0;font-size:0.79rem;color:#dbeafe;">${rich(b.strategyTip)}</p>
            <div class="fish-catch-list">${catchRows}</div>
          </div>`;
      }).filter(Boolean).join("");

      if (biomeCards) {
        const heading = flt === "bloodlava"
          ? "🩸 Blood Moon, 🔥 Lava & 🍯 Mel — Pescaria Especial"
          : "🌍 Onde Pescar & O Que Talvez Você Consiga (14 Locais)";
        body += `<div class="section-block"><h3 class="block-title">${heading}</h3><div class="cards-grid-2">${biomeCards}</div></div>`;
      }
    }

    // Crates (all 13 pairs)
    if (flt === "all" || flt === "crates") {
      const crateCards = F.CRATES.map((cr) => {
        const oppBiome = Boolean(cr.biome && state.biome !== "both" && cr.biome !== state.biome);
        const hay = norm(`${cr.preName} ${cr.preNamePt} ${cr.hmName} ${cr.hmNamePt} ${cr.where} ${cr.hmBonus} ${cr.loot.map((l) => `${l.name} ${l.note}`).join(" ")}`);
        if (q && !hay.includes(q)) return "";

        const lootHtml = cr.loot.map((l) => {
          const id = `crate-${cr.id}-${norm(l.name).replace(/[^a-z0-9]+/g, "-")}`;
          const isMatch = Boolean(q && norm(`${l.name} ${l.note}`).includes(q));
          const attr = l.itemId && DATA.ITEMS[l.itemId] ? `data-item-id="${esc(l.itemId)}"` : `data-fish-id="${esc(id)}"`;
          return `
            <button type="button" class="crate-loot-btn${isMatch ? " is-match" : ""}" ${attr} title="${esc(l.name)} — ${esc(l.rate)}">
              ${sprite(l.sprite, l.name, 22)}
              <span class="crate-loot-info">
                <span class="crate-loot-name">${esc(l.name)}</span>
                <span class="crate-loot-rate">${esc(l.rate)}</span>
              </span>
            </button>`;
        }).join("");

        return `
          <div class="crate-card${oppBiome ? " biome-dimmed" : ""}" id="crate-${esc(cr.id)}">
            <div class="crate-pair-head">
              <div class="crate-sprites">
                ${sprite(cr.preSprite, cr.preName, 30)}
                <span class="crate-arrow">→</span>
                ${sprite(cr.hmSprite, cr.hmName, 30)}
              </div>
              <div class="crate-titles">
                <h3>${esc(cr.preName)} <span style="color:var(--text-dim);font-weight:500;">/ ${esc(cr.hmName)}</span></h3>
                <small>${esc(cr.where)} · ${esc(cr.preNamePt)}</small>
              </div>
              <span class="tag-badge tag-fish">${esc(cr.tier)}</span>
            </div>
            <div class="crate-hm-note"><strong>Hardmode:</strong> ${rich(cr.hmBonus)}</div>
            <div class="crate-loot-grid">${lootHtml}</div>
          </div>`;
      }).filter(Boolean).join("");

      if (crateCards) {
        body += `<div class="section-block"><h3 class="block-title">📦 Enciclopédia de Caixas — Pré-HM ↔ Hardmode (13 Pares)</h3>
          <div class="cards-grid-2">${crateCards}</div></div>`;
      }
    }

    // Angler Milestones & RNG
    if (flt === "all" || flt === "angler") {
      const msCards = F.ANGLER.milestones.map((m) => {
        const id = "ms-" + norm(m.name).replace(/[^a-z0-9]+/g, "-");
        if (q && !norm(`${m.quest} ${m.name} ${m.namePt} ${m.note}`).includes(q)) return "";
        const isOwned = ownedFishingSet.has(id);
        return `
          <button type="button" class="milestone-card${isOwned ? " is-owned" : ""}" data-fish-id="${esc(id)}">
            ${sprite(m.sprite, m.name, 34)}
            <span style="flex:1;min-width:0;">
              <span class="milestone-num">${esc(m.quest)}</span>
              <strong>${esc(m.name)}</strong>
              <small>${rich(m.note)}</small>
            </span>
          </button>`;
      }).filter(Boolean).join("");

      const rngRows = F.ANGLER.rngRewards
        .filter((rw) => !q || norm(`${rw.name} ${rw.req} ${rw.note}`).includes(q))
        .map((rw) => {
          const id = "rw-" + norm(rw.name).replace(/[^a-z0-9]+/g, "-");
          return `
            <tr>
              <td><button type="button" class="item-chip" style="margin:0;padding:4px 8px;" data-fish-id="${esc(id)}">${sprite(rw.sprite, rw.name, 22)}<span class="chip-name">${esc(rw.name)}</span></button></td>
              <td style="color:var(--gold);font-weight:800;">${esc(rw.rate)}</td>
              <td>${esc(rw.req)}</td>
              <td style="color:var(--text-muted)">${rich(rw.note)}</td>
            </tr>`;
        }).join("");

      if (msCards || rngRows) {
        body += `<div class="section-block"><h3 class="block-title">🏆 Quests do Angler — Marcos 100% Garantidos (por personagem)</h3>
          ${msCards ? `<div class="milestone-grid" style="margin-bottom:12px;">${msCards}</div>` : ""}
          <div class="info-card" style="margin-bottom:12px;">
            <h3>💡 Truques Essenciais do Angler (1.4.4–1.4.6.2)</h3>
            <ul class="hero-tips">${F.ANGLER.tips.map((t) => `<li>${rich(t)}</li>`).join("")}</ul>
          </div>
          ${rngRows ? `<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Recompensa</th><th>Chance</th><th>Requisito</th><th>Nota / Shimmer</th></tr></thead><tbody>${rngRows}</tbody></table></div>` : ""}
        </div>`;
      }
    }

    // Rods, Baits & Gear
    if (flt === "all" || flt === "rods" || flt === "bloodlava") {
      const rodsFiltered = F.RODS.filter((r) => {
        if (flt === "bloodlava" && !["chum-caster", "hotline-fishing-hook"].includes(r.id)) return false;
        if (!matchPhase(r.phase)) return false;
        return !q || norm(`${r.name} ${r.namePt} ${r.source} ${r.note}`).includes(q);
      });
      const baitsFiltered = F.BAITS.filter((b) => {
        if (flt === "bloodlava" && !b.lava && b.id !== "truffle-worm") return false;
        return !q || norm(`${b.name} ${b.namePt} ${b.source} ${b.note || ""}`).includes(q);
      });
      const gearFiltered = F.GEAR.filter((g) => {
        if (flt === "bloodlava" && !["lavaproof-fishing-hook", "lavaproof-tackle-bag", "chum-bucket", "sonar-potion"].includes(g.id)) return false;
        return !q || norm(`${g.name} ${g.namePt} ${g.bonus} ${g.source} ${g.note}`).includes(q);
      });

      if (rodsFiltered.length) {
        body += `<div class="section-block"><h3 class="block-title">🎣 Varas de Pesca (Ordem de Progressão)</h3>
          <div class="cards-grid-3">${rodsFiltered.map((r) => {
            const isOwned = ownedFishingSet.has(r.id);
            const oppBiome = Boolean(r.biome && state.biome !== "both" && r.biome !== state.biome);
            return `
              <button type="button" class="mini-item-card${oppBiome ? " biome-dimmed" : ""}" style="${isOwned ? "border-color:rgba(16,185,129,0.72);background:rgba(16,185,129,0.11);" : ""}" data-fish-id="${esc(r.id)}">
                ${sprite(r.sprite, r.name, 34)}
                <span style="flex:1;min-width:0;">
                  <strong>${esc(r.name)} <span style="color:var(--accent);font-size:0.78rem;">${r.power}%</span>${r.lava ? " 🔥" : ""}</strong>
                  <small>${esc(r.namePt)} · ${esc(r.dropRate)}</small>
                  <small style="color:#dbeafe">${rich(r.source)}</small>
                </span>
              </button>`;
          }).join("")}</div></div>`;
      }

      if (baitsFiltered.length) {
        body += `<div class="section-block"><h3 class="block-title">🪱 Iscas (Água, Lava &amp; Duke Fishron)</h3>
          <div class="cards-grid-3">${baitsFiltered.map((b) => `
            <button type="button" class="mini-item-card" data-fish-id="${esc(b.id)}">
              ${sprite(b.sprite, b.name, 30)}
              <span style="flex:1;min-width:0;">
                <strong>${esc(b.name)} <span style="color:var(--gold);font-size:0.78rem;">${b.power}%</span>${b.lava ? " 🔥" : ""}</strong>
                <small>${esc(b.namePt)} · ${esc(b.dropRate)}</small>
                <small style="color:#dbeafe">${rich(b.source)}</small>
              </span>
            </button>`).join("")}</div></div>`;
      }

      if (gearFiltered.length) {
        body += `<div class="section-block"><h3 class="block-title">🧰 Armadura, Acessórios, Poções &amp; Utilitários de Pesca</h3>
          <div class="cards-grid-3">${gearFiltered.map((g) => {
            const isOwned = ownedFishingSet.has(g.id) || (g.itemId && ownedSet.has(g.itemId));
            const attr = g.itemId && DATA.ITEMS[g.itemId] ? `data-item-id="${esc(g.itemId)}"` : `data-fish-id="${esc(g.id)}"`;
            return `
              <button type="button" class="mini-item-card" style="${isOwned ? "border-color:rgba(16,185,129,0.72);background:rgba(16,185,129,0.11);" : ""}" ${attr}>
                ${sprite(g.sprite, g.name, 30)}
                <span style="flex:1;min-width:0;">
                  <strong>${esc(g.name)}</strong>
                  <small>${esc(g.bonus)} · ${esc(g.dropRate)}</small>
                  <small style="color:#dbeafe">${rich(g.source)}</small>
                </span>
              </button>`;
          }).join("")}</div></div>`;
      }
    }

    if (!body) {
      body = `<div class="empty-state"><h3>Nenhum resultado em Pescaria para "${esc(state.search)}"</h3><p>Limpe a busca ou troque o filtro acima.</p></div>`;
    }
    return hero + body;
  }
  // ===== TAB 8: EVENTOS, NPCs & MECÂNICAS =====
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
    const fishHint = DATA.FISHING?.ITEM_FISHING_HINTS?.[itemId];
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
      ${fishHint ? `<div class="modal-section fishing-hint-box"><h4>🎣 Alternativa / Origem na Pescaria</h4><p>${rich(fishHint.summary)}</p><div style="margin-top:8px;"><button type="button" class="btn btn-sm" data-goto-fishing="${esc(fishHint.section)}">Ver na aba Pescaria →</button></div></div>` : ""}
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

  function openFishingModal(fishId, fromModal) {
    const entry = findFishingEntry(fishId);
    if (!entry) return;
    currentModalItemId = null;
    lastOpenerModal = fromModal || null;
    const isOwned = ownedFishingSet.has(entry.id);

    $("#item-modal-body").innerHTML = `
      <div class="item-modal-head">
        <div class="item-modal-sprite">${sprite(entry.sprite, entry.name, 48)}</div>
        <div>
          <h3 id="item-modal-title">${esc(entry.name)}</h3>
          <div class="item-modal-pt">${esc(entry.namePt)}</div>
          <div class="exp-badges">
            <span class="tag-badge tag-fish">${esc(entry.kind)}</span>
            <span class="tag-badge tag-drop">${esc(entry.badge)}</span>
            <span class="tag-badge ${entry.phase.includes("Hard") && !entry.phase.includes("Pre") ? "phase-hard" : "phase-pre"}">${esc(entry.phase)}</span>
          </div>
        </div>
      </div>

      <div class="modal-section"><h4>📍 Onde Pescar / Como Obter</h4><p>${rich(entry.where)}</p></div>
      <div class="modal-section fishing-hint-box"><h4>🎯 Uso &amp; Benefício</h4><p>${rich(entry.use)}</p></div>
      ${entry.note ? `<div class="modal-section"><h4>💡 Dica / Observação</h4><p>${rich(entry.note)}</p></div>` : ""}
      ${entry.biome ? `<div class="modal-section shortcut-box"><h4>🌍 Exclusivo de Bioma</h4><p>Exclusivo de mundos de <strong>${entry.biome === "corruption" ? "Corrupção" : "Carmesim"}</strong> (ou lago artificial via Dryad no Cemitério).</p></div>` : ""}

      <div class="modal-actions">
        ${lastOpenerModal ? `<button type="button" class="btn" id="modal-back-btn">← Voltar</button>` : ""}
        ${entry.checkable ? `<button type="button" class="btn ${isOwned ? "active" : "btn-primary"}" data-fish-owned="${esc(entry.id)}">${isOwned ? "✓ Coletado (desmarcar)" : "☐ Marcar na Pescaria"}</button>` : ""}
        <a class="btn btn-primary" href="${esc(DATA.wikiUrl(entry.wikiPage))}" target="_blank" rel="noopener noreferrer">Wiki Oficial ↗</a>
      </div>`;

    $("#modal-back-btn")?.addEventListener("click", () => {
      const prev = lastOpenerModal;
      lastOpenerModal = null;
      openModal(prev);
    });
    openModal("#item-modal");
  }

  function toggleFishingOwned(fishId) {
    const now = !ownedFishingSet.has(fishId);
    if (now) ownedFishingSet.add(fishId); else ownedFishingSet.delete(fishId);
    saveFishingOwned();
    const mBtn = document.querySelector(`[data-fish-owned="${CSS.escape(fishId)}"]`);
    if (mBtn) {
      mBtn.textContent = now ? "✓ Coletado (desmarcar)" : "☐ Marcar na Pescaria";
      mBtn.classList.toggle("active", now);
      mBtn.classList.toggle("btn-primary", !now);
    }
    updateProgressPill();
    if (state.tab === "fishing") {
      const view = $("#app-view");
      view.innerHTML = renderFishingTab(norm(state.search).trim());
    }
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
    else if (state.tab === "fishing") view.innerHTML = renderFishingTab(q);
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

    const fishF = t.closest("[data-fishing-filter]");
    if (fishF && fishF.dataset.fishingFilter !== state.fishingFilter) { state.fishingFilter = fishF.dataset.fishingFilter; saveState(); render(); return; }

    const fishPh = t.closest("[data-fishing-phase]");
    if (fishPh && fishPh.dataset.fishingPhase !== state.fishingPhase) { state.fishingPhase = fishPh.dataset.fishingPhase; saveState(); render(); return; }

    const fishTog = t.closest("[data-fish-toggle]");
    if (fishTog) {
      const key = fishTog.dataset.fishToggle;
      state.fishSim[key] = !state.fishSim[key];
      saveState();
      render();
      return;
    }

    const fishOwn = t.closest("[data-fish-owned]");
    if (fishOwn) { toggleFishingOwned(fishOwn.dataset.fishOwned); return; }

    const gotoFish = t.closest("[data-goto-fishing]");
    if (gotoFish) {
      closeModals();
      state.tab = "fishing";
      state.fishingFilter = gotoFish.dataset.gotoFishing || "all";
      state.fishingPhase = "all";
      state.search = "";
      $("#search-input").value = "";
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const fishItem = t.closest("[data-fish-id]");
    if (fishItem) { openFishingModal(fishItem.dataset.fishId, fishItem.dataset.fromModal || null); return; }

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

  document.addEventListener("change", (e) => {
    const sel = e.target.closest("[data-fish-sim]");
    if (!sel) return;
    const key = sel.dataset.fishSim;
    state.fishSim[key] = (key === "poolSize" || key === "chum") ? Number(sel.value) : sel.value;
    saveState();
    render();
  });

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
