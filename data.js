(function () {
  "use strict";

  function wikiEncode(name) {
    return encodeURIComponent(String(name).replace(/ /g, "_"))
      .replace(/'/g, "%27")
      .replace(/\(/g, "%28")
      .replace(/\)/g, "%29");
  }

  function spriteUrl(filename) {
    return "assets/sprites/" + wikiEncode(filename);
  }

  function wikiUrl(page) {
    return "https://terraria.wiki.gg/wiki/" + wikiEncode(page);
  }

  const CLASSES = [
    {
      id: "melee",
      name: "Warrior",
      label: "Guerreiro",
      emoji: "⚔️",
      color: "#f97316",
      bg: "rgba(249, 115, 22, 0.14)",
      sprite: "Terra_Blade.png",
      weaponModifier: "Legendary",
      altModifier: "Godly (lanças/yoyos c/ KB) · Demonic (sem KB)",
      stationId: "sharpening-station",
      potionIds: ["flask-of-ichor", "ironskin-potion", "endurance-potion", "lifeforce-potion", "wrath-potion"],
      shimmerTips: [
        "Jogue **Night's Edge / True Night's Edge / Terra Blade / Zenith** no Shimmer para descraftar e recriar até cair **Legendary** grátis!",
        "Troque qualquer emblema da Wall of Flesh no Shimmer até virar **Warrior Emblem**.",
        "No **1.4.5+**, jogue *Axe of Regrowth* no Shimmer → **Axerang**; *Putrid Scent ↔ Flesh Knuckles*!"
      ],
      description: "Alta defesa, dano corpo a corpo brutal e ondas de energia de longo alcance no Hardmode."
    },
    {
      id: "mage",
      name: "Mage",
      label: "Mago",
      emoji: "🔮",
      color: "#a855f7",
      bg: "rgba(168, 85, 247, 0.14)",
      sprite: "Last_Prism.png",
      weaponModifier: "Mythical",
      altModifier: "Masterful (quando falta mana)",
      stationId: "crystal-ball",
      potionIds: ["magic-power-potion", "mana-regeneration-potion", "lifeforce-potion", "wrath-potion", "endurance-potion"],
      shimmerTips: [
        "Pegue **Arcane Crystal** (Mana Crystal no Shimmer) logo no início para regenerar mana mais rápido!",
        "Troque qualquer emblema da WoF no Shimmer → **Sorcerer Emblem**.",
        "Na **1.4.5.7+**, a mana regenera até atacando — use **Celestial Cuffs** ou **Mana Cloak** sem penalidade!"
      ],
      description: "Alto dano explosivo e controle de área. Na 1.4.5.7+, a mana regenera mesmo enquanto ataca!"
    },
    {
      id: "ranged",
      name: "Ranged",
      label: "Atirador",
      emoji: "🏹",
      color: "#22c55e",
      bg: "rgba(34, 197, 94, 0.14)",
      sprite: "Phantasm.png",
      weaponModifier: "Unreal",
      altModifier: "Demonic (armas sem KB)",
      stationId: "ammo-box",
      potionIds: ["archery-potion", "wrath-potion", "rage-potion", "lifeforce-potion", "endurance-potion"],
      shimmerTips: [
        "Reforja grátis no Shimmer para **Megashark, Vortex Beater, Recon Scope** e **Terraspark Boots**!",
        "Jogue **Magma Stone** no Shimmer → **Lava Charm** · **Balloon Pufferfish** → **Shiny Red Balloon**.",
        "Troque qualquer emblema da WoF no Shimmer → **Ranger Emblem**."
      ],
      description: "DPS consistente à distância com munições estratégicas (Frostburn, Unholy, Cursed, Ichor, Chlorophyte)."
    },
    {
      id: "summoner",
      name: "Summoner",
      label: "Invocador",
      emoji: "✨",
      color: "#38bdf8",
      bg: "rgba(56, 189, 248, 0.14)",
      sprite: "Stardust_Dragon_Staff.png",
      weaponModifier: "Ruthless (minions) · Legendary (chicotes)",
      altModifier: "Fabled (novo prefixo de invocação 1.4.5+)",
      stationId: "bewitching-table",
      potionIds: ["summoning-potion", "flask-of-ichor", "lifeforce-potion", "endurance-potion", "wrath-potion"],
      shimmerTips: [
        "Dia 1: jogue **Living Wood Wand** no Shimmer → **Finch Staff** garantido!",
        "**Flask of Ichor** também funciona nos **chicotes** (-15 def no chefe, aumentando o dano de todos os minions!).",
        "Na **1.4.5.7+**, o whip-stacking voltou via acessórios: *Silver Bracer*, *Wicked Armlet* e *Mobius Strip*."
      ],
      description: "Defesa baixa, foco em esquiva, minions autônomos e tag de chicotes (maior DPS seguro do jogo)."
    }
  ];

  // Fields:
  // sourceType: "drop" | "craft" | "chest" | "npc" | "fish" | "shimmer" | "world"
  // dropRate: verified 1.4.4.9–1.4.6.2 rate badge string
  // baseDmg, pureDps, buildDps, multiNote (weapons)
  // defense, setBonus (armors)
  // biome: "corruption" | "crimson" (optional)
  // tag: "safe" | "dps" | "easy" | "v145"
  const ITEMS = {
    // ===== ARMORS =====
    "gold-armor": {
      id: "gold-armor", name: "Gold armor", namePt: "Armadura de Ouro", sprite: "Gold_armor.png", wikiPage: "Gold armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 16, setBonus: "+3 def (set)",
      obtain: "90 Gold Bars na Bigorna (25 elmo, 35 peitoral, 30 grevas).",
      easyObtain: "Atalho Shimmer: jogue Cactus → Pumpkin para Pumpkin Armor (+10% dano) no dia 1!",
      tip: "Alternativa sólida antes do Platinum (ou vá direto para Jungle/Fossil/Flinx)."
    },
    "platinum-armor": {
      id: "platinum-armor", name: "Platinum armor", namePt: "Armadura de Platina", sprite: "Platinum_armor.png", wikiPage: "Platinum armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 20, setBonus: "+4 def (set)",
      obtain: "90 Platinum Bars na Bigorna (25 elmo, 35 peitoral, 30 grevas).",
      tip: "Melhor armadura pura de minério no Pré-Boss (+20 defesa)."
    },
    "flinx-fur-coat": {
      id: "flinx-fur-coat", name: "Flinx Fur Coat", namePt: "Casaco de Pelo de Flinx", sprite: "Flinx_Fur_Coat.png", wikiPage: "Flinx Fur Coat",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 11, tag: "easy",
      setBonus: "+5% summon dmg · +1 minion (c/ elmo+calça Platina)",
      obtain: "10 Silk + 8 Flinx Fur (Snow Flinx no gelo) + 8 Gold/Platinum Bars no Tear.",
      tip: "Combine com elmo e calça de Platina (11 def total) ou Ouro (9 def total). Melhor peitoral inicial de Summoner!"
    },
    "jungle-armor": {
      id: "jungle-armor", name: "Jungle armor", namePt: "Armadura da Selva", sprite: "Jungle_armor.png", wikiPage: "Jungle armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 17, tag: "safe",
      setBonus: "+6% magic dmg · +12% crit · +80 mana · −16% custo",
      obtain: "32 Jungle Spores + 12 Stingers + 2 Vines na Bigorna.",
      tip: "Pode ser feita sem matar nenhum chefe! Ótima até o Hardmode."
    },
    "wizard-hat": {
      id: "wizard-hat", name: "Wizard Hat", namePt: "Chapéu de Mago", sprite: "Wizard_Hat.png", wikiPage: "Wizard Hat",
      category: "armor", sourceType: "drop", dropRate: "100% (Tim)", tag: "dps",
      defense: 2, setBonus: "+5% magic dmg (+10% magic crit c/ Robe)",
      obtain: "Drop garantido do inimigo raro Tim no Subterrâneo (camada Caverna).",
      tip: "Combine com Diamond Robe e Jungle Greaves para DPS mágico máximo Pré-Skeletron."
    },
    "fossil-armor": {
      id: "fossil-armor", name: "Fossil armor", namePt: "Armadura Fóssil", sprite: "Fossil_armor.png", wikiPage: "Fossil armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 13,
      setBonus: "+5% ranged dmg · +8% crit · 20% econ. munição",
      obtain: "60 Sturdy Fossils (blocos Desert Fossil no Extractinator) na Bigorna.",
      tip: "Melhor armadura Ranged até derrotar Skeletron (Necro Armor)."
    },
    "shadow-armor": {
      id: "shadow-armor", name: "Shadow armor", namePt: "Armadura das Sombras", sprite: "Shadow_armor.png", wikiPage: "Shadow armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 19, biome: "corruption",
      setBonus: "+15% crit universal · +75% acel. · +15% vel. mov.",
      obtain: "60 Demonite Bars + 45 Shadow Scales (Eater of Worlds) na Bigorna.",
      tip: "Rework 1.4.4+: não dá mais melee speed — dá +15% crítico universal e mobilidade estilo Magiluminescence (até no ar!)."
    },
    "crimson-armor": {
      id: "crimson-armor", name: "Crimson armor", namePt: "Armadura Carmesim", sprite: "Crimson_armor.png", wikiPage: "Crimson armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 19, biome: "crimson", tag: "safe",
      setBonus: "+9% dmg universal · +50% regen. natural de vida",
      obtain: "60 Crimtane Bars + 45 Tissue Samples (Brain of Cthulhu) na Bigorna.",
      tip: "Regeneração de vida absurda — serve até para outras classes no Pré-Hardmode."
    },
    "molten-armor": {
      id: "molten-armor", name: "Molten armor", namePt: "Armadura Derretida", sprite: "Molten_armor.png", wikiPage: "Molten armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 25, tag: "safe",
      setBonus: "+17% melee dmg · +7% crit · +7% vel. · imune a fogo",
      obtain: "45 Hellstone Bars (3 Hellstone + 1 Obsidian cada) na Bigorna.",
      tip: "Maior defesa do Pré-Hardmode! Já pode ser feita antes de matar Skeletron."
    },
    "meteor-armor": {
      id: "meteor-armor", name: "Meteor armor", namePt: "Armadura de Meteoro", sprite: "Meteor_armor.png", wikiPage: "Meteor armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 16, tag: "easy",
      setBonus: "+27% magic dmg · 0 mana p/ Space Gun & Zapinator",
      obtain: "45 Meteorite Bars na Bigorna (meteoritos caem após matar EoW ou BoC).",
      tip: "Zera o custo de mana da Space Gun e do Gray/Orange Zapinator!"
    },
    "necro-armor": {
      id: "necro-armor", name: "Necro armor", namePt: "Armadura Necro", sprite: "Necro_armor.png", wikiPage: "Necro armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 19,
      setBonus: "+15% ranged dmg · +10% ranged crit",
      obtain: "150 Bones + 135 Cobwebs na Bancada (após Skeletron).",
      tip: "Melhor set Ranged puro do Pré-Hardmode."
    },
    "bee-armor": {
      id: "bee-armor", name: "Bee armor", namePt: "Armadura de Abelha", sprite: "Bee_armor.png", wikiPage: "Bee armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 13, tag: "easy",
      setBonus: "+23% summon dmg · +2 minion slots",
      obtain: "30 Bee Wax (drop garantido da Queen Bee) na Bigorna.",
      tip: "Melhor se você prefere deixar os minions fazerem o trabalho pesado à distância."
    },
    "obsidian-armor": {
      id: "obsidian-armor", name: "Obsidian armor", namePt: "Armadura de Obsidiana", sprite: "Obsidian_armor.png", wikiPage: "Obsidian armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 15, tag: "dps",
      setBonus: "+31% summon dmg · +1 minion · +30% alcance / ×1.15 vel. chicote",
      obtain: "60 Obsidian + 30 Silk + 20 Shadow Scales/Tissue Samples no Tear.",
      tip: "Melhor armadura agressiva para chicotes! Segura muito bem até o início do Hardmode."
    },
    "crystal-assassin-armor": {
      id: "crystal-assassin-armor", name: "Crystal Assassin armor", namePt: "Armadura Assassina de Cristal", sprite: "Crystal_Assassin_armor.png", wikiPage: "Crystal Assassin armor",
      category: "armor", sourceType: "drop", dropRate: "33.3% · 66.7% EXP+/peça", tag: "easy",
      defense: 36, setBonus: "+15% dmg/crit universal · +20% vel. · DASH embutido!",
      obtain: "Drop da Queen Slime (1/3 peças Clássico · 2/3 peças Expert+ por kill).",
      easyObtain: "Substitui farm de Adamantita/Titânio E já dá Dash embutido (libera o slot do Shield of Cthulhu!).",
      tip: "Serve para TODAS as 4 classes nos Chefes Mecânicos!"
    },
    "frost-armor": {
      id: "frost-armor", name: "Frost armor", namePt: "Armadura Congelada", sprite: "Frost_armor.png", wikiPage: "Frost armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 43,
      setBonus: "+26% melee/ranged dmg · +11% crit · Frostbite (25 DPS)",
      obtain: "46 Adamantite/Titanium Bars + 3 Frost Cores (Ice Golem, 100% drop na nevasca) na Bigorna HM.",
      tip: "Atenção: Destroyer é imune a Frostbite, mas Twins e Prime tomam 25 DPS grátis!"
    },
    "titanium-armor": {
      id: "titanium-armor", name: "Titanium armor", namePt: "Armadura de Titânio", sprite: "Titanium_armor.png", wikiPage: "Titanium armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 49,
      setBonus: "Melee 49 / Ranged 34 / Mage 30 def · Titanium Barrier (shards)",
      obtain: "59 Titanium Bars na Bigorna de Mythril/Orichalcum.",
      tip: "Set bonus gera até 7 fragmentos orbitais (50 dmg cada). Shadow Dodge foi movido para Hallowed!"
    },
    "adamantite-armor": {
      id: "adamantite-armor", name: "Adamantite armor", namePt: "Armadura de Adamantita", sprite: "Adamantite_armor.png", wikiPage: "Adamantite armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 50, tag: "dps",
      setBonus: "Melee 50 (+22% dmg/+20% vel.) · Ranged 36 · Mage 32",
      obtain: "54 Adamantite Bars na Bigorna de Mythril/Orichalcum.",
      tip: "Dano/velocidade brutos maiores que Titânio para derreter chefes rápido."
    },
    "spider-armor": {
      id: "spider-armor", name: "Spider armor", namePt: "Armadura de Aranha", sprite: "Spider_armor.png", wikiPage: "Spider armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 20, tag: "easy",
      setBonus: "+28% summon dmg · +3 minion slots",
      obtain: "36 Spider Fangs (Black Recluse em cavernas de aranha HM) na Bigorna.",
      tip: "Primeiro set Hardmode de Summoner — super rápido de fazer no dia 1!"
    },
    "hallowed-armor": {
      id: "hallowed-armor", name: "Hallowed armor", namePt: "Armadura Consagrada", sprite: "Hallowed_armor.png", wikiPage: "Hallowed armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 50, tag: "safe",
      setBonus: "Melee 50 / Ranged 35 / Mage 31 · Holy Protection (dodge 30s CD)",
      obtain: "54 Hallowed Bars (drop dos Chefes Mecânicos) na Bigorna de Mythril/Orichalcum.",
      easyObtain: "Economiza horas minerando Clorofita/Tartaruga! Carrega até Plantera.",
      tip: "Aviso 1.4.4+: Holy Protection NÃO bloqueia hit-kill da Empress of Light DE DIA."
    },
    "hallowed-hood": {
      id: "hallowed-hood", name: "Hallowed Hood", namePt: "Capuz Consagrado", sprite: "Hallowed_Hood.png", wikiPage: "Hallowed Hood",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 27, tag: "safe",
      setBonus: "+17% summon dmg · +3 minions · Holy Protection (dodge 30s CD)",
      obtain: "12 Hallowed Bars na Bigorna HM (use com peitoral e grevas Hallowed).",
      tip: "Salva vidas no Summoner contra Plantera e Duke Fishron!"
    },
    "chlorophyte-armor": {
      id: "chlorophyte-armor", name: "Chlorophyte armor", namePt: "Armadura de Clorofita", sprite: "Chlorophyte_armor.png", wikiPage: "Chlorophyte armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 51, tag: "dps",
      setBonus: "Melee 51 / Ranged 44 / Mage 38 · +21% dmg · Leaf Crystal",
      obtain: "54 Chlorophyte Bars (Selva subterrânea após 3 Mecânicos) na Bigorna HM.",
      tip: "Mais ofensiva que Hallowed (sem a esquiva gratuita), com Leaf Crystal automático."
    },
    "chlorophyte-visor": {
      id: "chlorophyte-visor", name: "Chlorophyte Visor", namePt: "Visor de Clorofita", sprite: "Chlorophyte_Visor.png", wikiPage: "Chlorophyte armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 33, tag: "v145",
      setBonus: "+21% summon dmg · +3 minion slots · Leaf Crystal (1.4.5+)",
      obtain: "12 Chlorophyte Bars na Bigorna HM (novo elmo Summoner da 1.4.5!).",
      tip: "Ótima opção de maior defesa que Hallowed Hood no 1.4.5–1.4.6.2!"
    },
    "turtle-armor": {
      id: "turtle-armor", name: "Turtle armor", namePt: "Armadura de Tartaruga", sprite: "Turtle_armor.png", wikiPage: "Turtle armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 65, tag: "safe",
      setBonus: "+14% melee dmg · +12% crit · +15% DR · Thorns 200%",
      obtain: "54 Chlorophyte Bars + 3 Turtle Shells (Giant Tortoise, drop 5.88%) na Bigorna HM.",
      tip: "Tanque brutal e material obrigatório para evoluir para Beetle Armor após Golem."
    },
    "beetle-armor": {
      id: "beetle-armor", name: "Beetle armor", namePt: "Armadura de Besouro", sprite: "Beetle_armor.png", wikiPage: "Beetle armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 73, tag: "safe",
      setBonus: "Shell 73 def (15–45% DR) · Scale Mail 61 def (+30% dmg/vel.)",
      obtain: "Turtle armor + 18 Beetle Husks (Golem dropa 18–23 no Expert+ / 4–8 Clássico).",
      tip: "Shell para segurança máxima ou Scale Mail para DPS explosivo!"
    },
    "spectre-armor": {
      id: "spectre-armor", name: "Spectre armor", namePt: "Armadura Espectral", sprite: "Spectre_armor.png", wikiPage: "Spectre armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 42,
      setBonus: "Mask 42 def (+25% dmg + orbs 100%) · Hood 30 def (lifesteal 20%)",
      obtain: "54 Chlorophyte Bars + 27 Ectoplasm (Dungeon pós-Plantera; 2 Clorofita + 1 Ecto = 2 Spectre Bars).",
      tip: "Leve os dois elmos! Troque para Hood para curar e volte para Mask para bater."
    },
    "shroomite-armor": {
      id: "shroomite-armor", name: "Shroomite armor", namePt: "Armadura Shroomite", sprite: "Shroomite_armor.png", wikiPage: "Shroomite armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 51,
      setBonus: "+13% ranged dmg ×1.12 · +25% crit · Stealth (+50% dmg / +10% crit)",
      obtain: "54 Shroomite Bars (Chlorophyte + Glowing Mushrooms no Autohammer da Truffle).",
      tip: "Atualizado 1.4.5.7+: ×1.12 em arma+munição e Stealth +50% dmg. Escolha elmo Arrow/Bullet/Rocket!"
    },
    "spooky-armor": {
      id: "spooky-armor", name: "Spooky armor", namePt: "Armadura Assustadora", sprite: "Spooky_armor.png", wikiPage: "Spooky armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 30, tag: "dps",
      setBonus: "+58% summon dmg · +4 minion slots · +20% vel. mov.",
      obtain: "750 Spooky Wood (Mourning Wood/Splinterling na Pumpkin Moon pós-Plantera).",
      tip: "Maior DPS puro de minions antes do Moon Lord!"
    },
    "tiki-armor": {
      id: "tiki-armor", name: "Tiki armor", namePt: "Armadura Tiki", sprite: "Tiki_armor.png", wikiPage: "Tiki armor",
      category: "armor", sourceType: "npc", dropRate: "NPC · 1.5 Plat", tag: "easy",
      defense: 35, setBonus: "+30% summon dmg · +4 minion slots · +30% alcance chicote",
      obtain: "Comprada do Witch Doctor por 1 Platinum e 50 Gold (pós-Plantera).",
      easyObtain: "Zero RNG/evento! ~95% da Spooky com mais defesa e alcance de chicote.",
      tip: "Ótima opção direta sem farmar Pumpkin Moon."
    },
    "solar-flare-armor": {
      id: "solar-flare-armor", name: "Solar Flare armor", namePt: "Armadura Solar", sprite: "Solar_Flare_armor.png", wikiPage: "Solar Flare armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 78,
      setBonus: "+29% melee dmg · +26% crit · 29.6% DR · Solar Blaze dash",
      obtain: "45 Solar Fragments + 36 Luminite Bars (Pós-Moon Lord).",
      tip: "Armadura melee suprema do jogo (escudo explosivo + dash)."
    },
    "nebula-armor": {
      id: "nebula-armor", name: "Nebula armor", namePt: "Armadura de Nebulosa", sprite: "Nebula_armor.png", wikiPage: "Nebula armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 46,
      setBonus: "+26% magic dmg · +16% crit · Boosters (+45% dmg, +9 HP/s, +30 mana/s)",
      obtain: "45 Nebula Fragments + 36 Luminite Bars (Pós-Moon Lord).",
      tip: "Sustenta mana infinita no Last Prism com os Boosters."
    },
    "vortex-armor": {
      id: "vortex-armor", name: "Vortex armor", namePt: "Armadura Vórtice", sprite: "Vortex_armor.png", wikiPage: "Vortex armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 62,
      setBonus: "+36% ranged dmg · +27% crit · Stealth (+80% dmg / +20% crit)",
      obtain: "45 Vortex Fragments + 36 Luminite Bars (Pós-Moon Lord).",
      tip: "Stealth em movimento (aperte Baixo 2x) faz S.D.M.G. e Phantasm derreterem tudo."
    },
    "stardust-armor": {
      id: "stardust-armor", name: "Stardust armor", namePt: "Armadura Poeira Estelar", sprite: "Stardust_armor.png", wikiPage: "Stardust armor",
      category: "armor", sourceType: "craft", dropRate: "Craft", defense: 38,
      setBonus: "+66% summon dmg · +5 minions · +1 sentry · Stardust Guardian",
      obtain: "45 Stardust Fragments + 36 Luminite Bars (Pós-Moon Lord).",
      tip: "O Guardião automático protege você enquanto Terraprisma/Dragon varrem a tela."
    },

    // ===== WEAPONS - MELEE =====
    "gold-broadsword": {
      id: "gold-broadsword", name: "Gold Broadsword", namePt: "Espada Larga de Ouro", sprite: "Gold_Broadsword.png", wikiPage: "Gold Broadsword",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 15, pureDps: 52, buildDps: 85,
      obtain: "8 Gold Bars na Bigorna (Platina se for o minério do mundo).",
      tip: "Auto-swing e alcance aumentados desde a 1.4.4."
    },
    "flaming-mace": {
      id: "flaming-mace", name: "Flaming Mace", namePt: "Maça Flamejante", sprite: "Flaming_Mace.png", wikiPage: "Flaming Mace",
      category: "weapon", sourceType: "chest", dropRate: "Baú Subterrâneo", baseDmg: 18, pureDps: 80, buildDps: 125,
      multiNote: "EoW: 250+ DPS", tag: "easy",
      obtain: "Mace (baús dourados subterrâneos) + 99 Tochas.",
      tip: "Arremesso dá 2× dano (36) + queimadura constante."
    },
    "starfury": {
      id: "starfury", name: "Starfury", namePt: "Fúria Estelar", sprite: "Starfury.png", wikiPage: "Starfury",
      category: "weapon", sourceType: "chest", dropRate: "Baú Céu (25%)", baseDmg: 25, pureDps: 90, buildDps: 145, tag: "easy",
      obtain: "Skyware Chests (Ilha Flutuante #2 garantida no world-gen!) ou Sky/Azure Crates (25%).",
      tip: "S-tier Pré-Boss! Dispara estrela que atravessa blocos e ilumina cavernas."
    },
    "amazon": {
      id: "amazon", name: "Amazon", namePt: "Amazona (Yoyo)", sprite: "Amazon.png", wikiPage: "Amazon",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 18, pureDps: 75, buildDps: 115,
      obtain: "8 Rich Mahogany + 12 Stingers + 1 Vine + 9 Jungle Spores na Bigorna.",
      tip: "Mantém distância segura do Eye of Cthulhu e Queen Bee."
    },
    "blade-of-grass": {
      id: "blade-of-grass", name: "Blade of Grass", namePt: "Lâmina da Grama", sprite: "Blade_of_Grass.png", wikiPage: "Blade of Grass",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 18, pureDps: 78, buildDps: 130,
      multiNote: "EoW: 300+ DPS",
      obtain: "15 Jungle Spores + 12 Stingers + 3 Vines na Bigorna.",
      tip: "Dispara folha perfurante + veneno! Ótima contra EoW e material da Night's Edge."
    },
    "blood-butcherer": {
      id: "blood-butcherer", name: "Blood Butcherer", namePt: "Açougueiro de Sangue", sprite: "Blood_Butcherer.png", wikiPage: "Blood Butcherer",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 22, pureDps: 75, buildDps: 125, biome: "crimson",
      obtain: "10 Crimtane Bars na Bigorna (Corrupção: use Light's Bane).",
      tip: "Empilha sangramento (até 20 DPS extra!)."
    },
    "volcano": {
      id: "volcano", name: "Volcano", namePt: "Vulcão", sprite: "Volcano.png", wikiPage: "Volcano",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 40, pureDps: 130, buildDps: 220,
      multiNote: "Hordas: 400+ DPS",
      obtain: "20 Hellstone Bars na Bigorna.",
      tip: "Explosão de fogo em área (+100% dmg) — excelente contra mãos do Skeletron!"
    },
    "sunfury": {
      id: "sunfury", name: "Sunfury", namePt: "Fúria do Sol", sprite: "Sunfury.png", wikiPage: "Sunfury",
      category: "weapon", sourceType: "chest", dropRate: "Shadow Chest (20%)", baseDmg: 64, pureDps: 190, buildDps: 320,
      multiNote: "WoF/Hungry: 700+ DPS",
      obtain: "Shadow Chests no Submundo ou Obsidian Lock Box (20% cada).",
      tip: "Lançamento dá 128 dano base + limpa os Hungry da WoF."
    },
    "nights-edge": {
      id: "nights-edge", name: "Night's Edge", namePt: "Fio da Noite", sprite: "Night's_Edge.png", wikiPage: "Night's Edge",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 42, pureDps: 230, buildDps: 420,
      multiNote: "WoF/Hungry: 900+ DPS", tag: "dps",
      obtain: "Light's Bane/Blood Butcherer + Muramasa + Blade of Grass + Volcano no Altar.",
      easyObtain: "Reforja GRÁTIS: jogue no Shimmer para descraftar e recriar até cair Legendary!",
      tip: "Rei absoluto do Pré-Hardmode! Arco 360° que acerta duas vezes."
    },
    "shadowflame-knife": {
      id: "shadowflame-knife", name: "Shadowflame Knife", namePt: "Faca Chama Sombria", sprite: "Shadowflame_Knife.png", wikiPage: "Shadowflame Knife",
      category: "weapon", sourceType: "drop", dropRate: "16.7% · 33.3% EXP+", baseDmg: 43, pureDps: 260, buildDps: 640,
      multiNote: "Ricochete: 1.100+ DPS", tag: "safe",
      obtain: "Drop da Goblin Warlock (Goblin Army no Hardmode — 16.7% Clássico / 33.3% Expert+).",
      tip: "Buffada na 1.4.5 (38 → 43 dmg)! Longa distância + debuff Shadowflame."
    },
    "bananarang": {
      id: "bananarang", name: "Bananarang", namePt: "Bananarang", sprite: "Bananarang.png", wikiPage: "Bananarang",
      category: "weapon", sourceType: "drop", dropRate: "10% (Clown)", baseDmg: 45, pureDps: 210, buildDps: 550,
      obtain: "Drop do Clown durante Blood Moon no Hardmode (10%).",
      tip: "Item único com prefixo desde 1.4.4 (arremessa até 10 bananas)."
    },
    "drippler-crippler": {
      id: "drippler-crippler", name: "Drippler Crippler", namePt: "Esmagador Gotejante", sprite: "Drippler_Crippler.png", wikiPage: "Drippler Crippler",
      category: "weapon", sourceType: "fish", dropRate: "12.5% (Blood Eel)", baseDmg: 110, pureDps: 290, buildDps: 680,
      multiNote: "Destroyer: 3.500–6.000+ DPS", tag: "dps",
      obtain: "Drop do Blood Eel (pescando na Blood Moon no Hardmode, 12.5%).",
      tip: "Derrete o Destroyer absurdamente rápido graças ao projétil perfurante!"
    },
    "chain-guillotines": {
      id: "chain-guillotines", name: "Chain Guillotines", namePt: "Guilhotinas de Corrente", sprite: "Chain_Guillotines.png", wikiPage: "Chain Guillotines",
      category: "weapon", sourceType: "drop", dropRate: "20% (Corrupt Mimic)", baseDmg: 59, pureDps: 245, buildDps: 620, biome: "corruption",
      obtain: "Corrupt Mimic (20%). Atalho: Key of Night (15 Soul of Night) num baú vazio!",
      tip: "Alcance médio muito confiável contra Twins e Skeletron Prime."
    },
    "true-nights-edge": {
      id: "true-nights-edge", name: "True Night's Edge", namePt: "Verdadeiro Fio da Noite", sprite: "True_Night's_Edge.png", wikiPage: "True Night's Edge",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 70, pureDps: 310, buildDps: 950,
      multiNote: "Plantera P2: 1.600+ DPS", tag: "dps",
      obtain: "Night's Edge + 20 Soul of Might + 20 Sight + 20 Fright.",
      easyObtain: "Reforja grátis no Shimmer (descrafte e recrie até Legendary).",
      tip: "Lâmina giratória enorme! Uma das melhores armas PRÉ-Plantera."
    },
    "true-excalibur": {
      id: "true-excalibur", name: "True Excalibur", namePt: "Verdadeira Excalibur", sprite: "True_Excalibur.png", wikiPage: "True Excalibur",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 72, pureDps: 250, buildDps: 780,
      multiNote: "Plantera P2: 1.800+ DPS", tag: "safe",
      obtain: "Excalibur (12 Hallowed Bars) + 24 Chlorophyte Bars na Bigorna HM.",
      tip: "Arco gigante que limpa todos os tentáculos da Plantera na fase 2!"
    },
    "death-sickle": {
      id: "death-sickle", name: "Death Sickle", namePt: "Foice da Morte", sprite: "Death_Sickle.png", wikiPage: "Death Sickle",
      category: "weapon", sourceType: "drop", dropRate: "2.5% · 4.94% EXP+", baseDmg: 57, pureDps: 260, buildDps: 720,
      multiNote: "Estacionário: 1.500–2.500+ DPS",
      obtain: "Drop do Reaper no Eclipse Solar (pós-1 Mecânico: 2.5% Clássico / 4.94% Expert+).",
      tip: "Atravessa paredes! Excelente controle na arena da Plantera."
    },
    "yelets": {
      id: "yelets", name: "Yelets", namePt: "Yelets (Yoyo)", sprite: "Yelets.png", wikiPage: "Yelets",
      category: "weapon", sourceType: "drop", dropRate: "0.5% (Selva)", baseDmg: 60, pureDps: 250, buildDps: 820,
      obtain: "Drop de qualquer inimigo da Selva/Templo (pós-1 Mecânico, 1/200).",
      tip: "Build com Yoyo Bag (~550 sem). Ótimo yoyo no rework 1.4.5.7+!"
    },
    "light-disc": {
      id: "light-disc", name: "Light Disc", namePt: "Disco de Luz", sprite: "Light_Disc.png", wikiPage: "Light Disc",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 60, pureDps: 270, buildDps: 760,
      obtain: "20 Hallowed Bars + 15 Soul of Light + 25 Soul of Might na Bigorna HM.",
      tip: "Arma única (arremessa até 6 discos ricocheteantes)."
    },
    "terra-blade": {
      id: "terra-blade", name: "Terra Blade", namePt: "Lâmina Terra", sprite: "Terra_Blade.png", wikiPage: "Terra Blade",
      category: "weapon", sourceType: "craft", dropRate: "Craft (BHS 25%/43.75%)", baseDmg: 85, pureDps: 360, buildDps: 1800,
      multiNote: "Point-blank: 2.800–3.500 · Hordas: 6.000+", tag: "dps",
      obtain: "True Night's Edge + True Excalibur + Broken Hero Sword (Mothron no Eclipse PÓS-Plantera: 25% / 43.75% EXP+).",
      easyObtain: "Reforja grátis no Shimmer! (Mothron só nasce após Plantera desde a 1.4.1.)",
      tip: "Pós-Plantera! Onda de energia perfurante que escala com melee speed."
    },
    "vampire-knives": {
      id: "vampire-knives", name: "Vampire Knives", namePt: "Facas Vampíricas", sprite: "Vampire_Knives.png", wikiPage: "Vampire Knives",
      category: "weapon", sourceType: "chest", dropRate: "Baú (Key 0.04%)", baseDmg: 29, pureDps: 280, buildDps: 900, biome: "crimson", tag: "safe",
      obtain: "Crimson Chest na Dungeon pós-Plantera (Crimson Key: 1/2500 no Carmesim HM).",
      tip: "Lifesteal absurdo em Golem e eventos! (Bloqueado pelo Moon Bite no Moon Lord.)"
    },
    "flairon": {
      id: "flairon", name: "Flairon", namePt: "Flairon", sprite: "Flairon.png", wikiPage: "Flairon",
      category: "weapon", sourceType: "drop", dropRate: "14.29% (1/7)", baseDmg: 66, pureDps: 550, buildDps: 1950, tag: "safe",
      obtain: "Drop do Duke Fishron (14.29% na 1.4.5.7+ — era 20% na 1.4.4.9).",
      tip: "Bolhas perseguem o alvo sozinhas — ótimo para focar em desviar."
    },
    "influx-waver": {
      id: "influx-waver", name: "Influx Waver", namePt: "Onda de Influxo", sprite: "Influx_Waver.png", wikiPage: "Influx Waver",
      category: "weapon", sourceType: "drop", dropRate: "16.67% (1/6)", baseDmg: 100, pureDps: 820, buildDps: 2200, tag: "dps",
      obtain: "Drop do Martian Saucer (Invasão Marciana PÓS-Golem, 1/6).",
      tip: "Acerta 3× no mesmo alvo parado — DPS excelente em Cultista e Moon Lord!"
    },
    "solar-eruption": {
      id: "solar-eruption", name: "Solar Eruption", namePt: "Erupção Solar", sprite: "Solar_Eruption.png", wikiPage: "Solar Eruption",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 105, pureDps: 850, buildDps: 2100,
      multiNote: "Pilares/Destroyer: 5.000–8.000+ DPS", tag: "safe",
      obtain: "18 Solar Fragments (Pilar Solar) no Ancient Manipulator.",
      tip: "Atravessa paredes (lembre: Deathray do Moon Lord também atravessa blocos!)."
    },
    "daybreak": {
      id: "daybreak", name: "Daybreak", namePt: "Amanhecer", sprite: "Daybreak.png", wikiPage: "Daybreak",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 150, pureDps: 1450, buildDps: 2800, tag: "dps",
      obtain: "18 Solar Fragments (Pilar Solar) no Ancient Manipulator.",
      tip: "Maior DPS puro Pré-Moon Lord (8 lanças empilhadas = 800 DoT ignorando defesa!)."
    },
    "zenith": {
      id: "zenith", name: "Zenith", namePt: "Zênite", sprite: "Zenith.png", wikiPage: "Zenith",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 190, pureDps: 7500, buildDps: 22000,
      multiNote: "Glass-cannon: 35k–45k · Destroyer: 80k+", tag: "dps",
      obtain: "10 espadas (Terra Blade, Meowmere, Star Wrath, Influx Waver, Seedler, etc.) na Bigorna HM.",
      easyObtain: "Reforja grátis no Shimmer (ou vira True Copper Shortsword na 1.4.5+!).",
      tip: "Arma mais forte do jogo inteiro!"
    },

    // ===== WEAPONS - MAGE =====
    "ruby-staff": {
      id: "ruby-staff", name: "Ruby Staff", namePt: "Cajado de Rubi", sprite: "Ruby_Staff.png", wikiPage: "Ruby Staff",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 21, pureDps: 48, buildDps: 80,
      obtain: "10 Gold Bars + 8 Rubies na Bigorna.",
      tip: "Primeiro cajado confiável com perfuração."
    },
    "diamond-staff": {
      id: "diamond-staff", name: "Diamond Staff", namePt: "Cajado de Diamante", sprite: "Diamond_Staff.png", wikiPage: "Diamond Staff",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 23, pureDps: 55, buildDps: 95,
      obtain: "10 Platinum Bars + 8 Diamonds na Bigorna.",
      tip: "Mais rápido e forte que o de rubi."
    },
    "vilethorn": {
      id: "vilethorn", name: "Vilethorn", namePt: "Espinho Vil", sprite: "Vilethorn.png", wikiPage: "Vilethorn",
      category: "weapon", sourceType: "chest", dropRate: "Shadow Orb (20%)", baseDmg: 10, pureDps: 65, buildDps: 110,
      multiNote: "EoW: 350+ DPS", biome: "corruption", tag: "easy",
      obtain: "Quebrar Shadow Orbs na Corrupção (Carmesim: use Crimson Rod).",
      tip: "Atravessa paredes e derrete múltiplos segmentos do Eater of Worlds."
    },
    "demon-scythe": {
      id: "demon-scythe", name: "Demon Scythe", namePt: "Foice Demoníaca", sprite: "Demon_Scythe.png", wikiPage: "Demon Scythe",
      category: "weapon", sourceType: "drop", dropRate: "2.86% (1/35)", baseDmg: 35, pureDps: 110, buildDps: 210,
      multiNote: "WoF/Hungry: 450+ DPS",
      obtain: "Drop raro (1/35) de Demons e Voodoo Demons no Submundo.",
      tip: "Se dropar cedo, carrega fácil até Wall of Flesh!"
    },
    "weather-pain": {
      id: "weather-pain", name: "Weather Pain", namePt: "Dor Climática", sprite: "Weather_Pain.png", wikiPage: "Weather Pain",
      category: "weapon", sourceType: "drop", dropRate: "25% (Deerclops)", baseDmg: 13, pureDps: 40, buildDps: 70, tag: "safe",
      obtain: "Drop (25%) do Deerclops (boss opcional da Neve).",
      tip: "Invoca um furacão passivo (~3 hits/s) que soma dano grátis junto da sua arma principal!"
    },
    "space-gun": {
      id: "space-gun", name: "Space Gun", namePt: "Arma Espacial", sprite: "Space_Gun.png", wikiPage: "Space Gun",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 17, pureDps: 62, buildDps: 125, tag: "easy",
      obtain: "20 Meteorite Bars na Bigorna.",
      tip: "0 custo de mana com Meteor Armor completa!"
    },
    "water-bolt": {
      id: "water-bolt", name: "Water Bolt", namePt: "Raio de Água", sprite: "Water_Bolt.png", wikiPage: "Water Bolt",
      category: "weapon", sourceType: "chest", dropRate: "Estante Dungeon (~2%)", baseDmg: 19, pureDps: 95, buildDps: 170,
      multiNote: "Arena fechada/WoF: 320+ DPS",
      obtain: "Estantes da Dungeon (pós-Skeletron). No 1.4.5+ também cai 2.5% de Water Bolt Mimic.",
      tip: "Ricocheteia em tetos/paredes contra Wall of Flesh."
    },
    "flamelash": {
      id: "flamelash", name: "Flamelash", namePt: "Chicote Flamejante", sprite: "Flamelash.png", wikiPage: "Flamelash",
      category: "weapon", sourceType: "chest", dropRate: "Shadow Chest (20%)", baseDmg: 32, pureDps: 85, buildDps: 165,
      multiNote: "WoF/Hungry: 350+ DPS", tag: "safe",
      obtain: "Shadow Chests no Submundo ou Obsidian Lock Box (20% cada).",
      tip: "Projétil teleguiado explosivo — super confortável contra Wall of Flesh."
    },
    "crystal-serpent": {
      id: "crystal-serpent", name: "Crystal Serpent", namePt: "Serpente de Cristal", sprite: "Crystal_Serpent.png", wikiPage: "Crystal Serpent",
      category: "weapon", sourceType: "fish", dropRate: "Pesca Hallow (0.5%)", baseDmg: 40, pureDps: 260, buildDps: 620,
      multiNote: "Bosses grandes: 1.000+ DPS", tag: "easy",
      obtain: "Pescada no bioma Hallow no Hardmode (~1/200).",
      tip: "Divide em 3–5 fagulhas explosivas sem precisar matar Mimics."
    },
    "nimbus-rod": {
      id: "nimbus-rod", name: "Nimbus Rod", namePt: "Cajado de Nuvem", sprite: "Nimbus_Rod.png", wikiPage: "Nimbus Rod",
      category: "weapon", sourceType: "drop", dropRate: "6.67% (1/15)", baseDmg: 30, pureDps: 240, buildDps: 480,
      multiNote: "Destroyer: 2.500–4.000+ DPS passivo", tag: "safe",
      obtain: "Drop do Angry Nimbus durante chuva no Hardmode (6.67%).",
      tip: "Solte 2 nuvens em cima do Destroyer ou Plantera para DPS grátis enquanto troca de arma!"
    },
    "sky-fracture": {
      id: "sky-fracture", name: "Sky Fracture", namePt: "Fratura Celeste", sprite: "Sky_Fracture.png", wikiPage: "Sky Fracture",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 38, pureDps: 380, buildDps: 820,
      obtain: "Magic Missile + 2 Light Shards + 16 Soul of Light na Bigorna HM.",
      tip: "3 espadas/tiro + +20% crítico nativo — destrói Twins e Skeletron Prime!"
    },
    "golden-shower": {
      id: "golden-shower", name: "Golden Shower", namePt: "Chuva Dourada", sprite: "Golden_Shower.png", wikiPage: "Golden Shower",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 30, pureDps: 160, buildDps: 340, biome: "crimson", tag: "dps",
      obtain: "Spell Tome + 20 Ichor + 15 Soul of Night na Estante de Livros.",
      easyObtain: "Mundo Corrupção? Coloque a Dryad num Cemitério no Hardmode — ela vende sementes de Crimson!",
      tip: "Aplica **Ichor (−15 def)**! Leve mesmo jogando de outra classe (exceto Destroyer/Cultista)."
    },
    "meteor-staff": {
      id: "meteor-staff", name: "Meteor Staff", namePt: "Cajado de Meteoro", sprite: "Meteor_Staff.png", wikiPage: "Meteor Staff",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 50, pureDps: 340, buildDps: 760,
      multiNote: "Destroyer: 3.500–5.500+ DPS",
      obtain: "20 Meteorite Bars + 10 Pixie Dust + 10 Soul of Light na Bigorna HM.",
      tip: "Explode The Destroyer em segundos!"
    },
    "rainbow-rod": {
      id: "rainbow-rod", name: "Rainbow Rod", namePt: "Bastão Arco-Íris", sprite: "Rainbow_Rod.png", wikiPage: "Rainbow Rod",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 50, pureDps: 180, buildDps: 480, tag: "safe",
      obtain: "10 Crystal Shard + 2 Unicorn Horn + 10 Pixie Dust + 8 Soul of Light + 15 Sight na Bigorna HM.",
      tip: "Persegue o alvo automaticamente e perfura 3× — muito confortável contra Plantera!"
    },
    "venom-staff": {
      id: "venom-staff", name: "Venom Staff", namePt: "Cajado de Veneno", sprite: "Venom_Staff.png", wikiPage: "Venom Staff",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 44, pureDps: 440, buildDps: 1050, tag: "dps",
      obtain: "Poison Staff (Black Recluse) + 14 Chlorophyte Bars na Bigorna HM.",
      tip: "Todas as 5–6 presas conectam no mesmo alvo + Acid Venom (30 DPS)!"
    },
    "tome-of-infinite-wisdom": {
      id: "tome-of-infinite-wisdom", name: "Tome of Infinite Wisdom", namePt: "Tomo da Sabedoria Infinita", sprite: "Tome_of_Infinite_Wisdom.png", wikiPage: "Tome of Infinite Wisdom",
      category: "weapon", sourceType: "drop", dropRate: "10% · 20% EXP+ (Ogre T2)", baseDmg: 36, pureDps: 320, buildDps: 850,
      multiNote: "Destroyer (tornado): 4.000–7.000+ DPS", tag: "dps",
      obtain: "Drop do Ogre (Old One's Army Tier 2: 10% Clássico / 20% Expert+).",
      tip: "Botão direito dispara tornado (1.75× dmg) que tritura o Destroyer e hordas!"
    },
    "leaf-blower": {
      id: "leaf-blower", name: "Leaf Blower", namePt: "Soprador de Folhas", sprite: "Leaf_Blower.png", wikiPage: "Leaf Blower",
      category: "weapon", sourceType: "drop", dropRate: "12.5% (1/8)", baseDmg: 48, pureDps: 420, buildDps: 1150,
      obtain: "Drop da Plantera (12.5% na 1.4.5+ — era 14.3% na 1.4.4.9).",
      tip: "Ótima transição rápida até Razorpine / Razorblade Typhoon."
    },
    "razorpine": {
      id: "razorpine", name: "Razorpine", namePt: "Pinho Navalha", sprite: "Razorpine.png", wikiPage: "Razorpine",
      category: "weapon", sourceType: "drop", dropRate: "3.5–10.4% · até 31.1% EXP+", baseDmg: 48, pureDps: 920, buildDps: 2400,
      multiNote: "Point-blank: 3.000+ DPS", tag: "dps",
      obtain: "Drop do Everscream (Frost Moon pós-Plantera; 1/4 garantido Wave 14+ Expert+).",
      tip: "DPS mágico insano em alvo único contra Golem e Cultista!"
    },
    "razorblade-typhoon": {
      id: "razorblade-typhoon", name: "Razorblade Typhoon", namePt: "Tufão Lâmina", sprite: "Razorblade_Typhoon.png", wikiPage: "Razorblade Typhoon",
      category: "weapon", sourceType: "drop", dropRate: "14.29% (1/7)", baseDmg: 85, pureDps: 650, buildDps: 1650,
      multiNote: "Eventos/Destroyer: 4.000–6.000+ DPS", tag: "safe",
      obtain: "Drop do Duke Fishron (14.29% na 1.4.5.7+).",
      tip: "Teleguiada perfeita que limpa a tela inteira!"
    },
    "magnet-sphere": {
      id: "magnet-sphere", name: "Magnet Sphere", namePt: "Esfera Magnética", sprite: "Magnet_Sphere.png", wikiPage: "Magnet Sphere",
      category: "weapon", sourceType: "drop", dropRate: "0.33% · 0.67% EXP+", baseDmg: 48, pureDps: 175, buildDps: 420,
      obtain: "Drop raro de esqueletos armados na Dungeon pós-Plantera.",
      tip: "Orbe de DPS passivo enquanto você usa sua arma principal."
    },
    "betsys-wrath": {
      id: "betsys-wrath", name: "Betsy's Wrath", namePt: "Ira de Betsy", sprite: "Betsy's_Wrath.png", wikiPage: "Betsy's Wrath",
      category: "weapon", sourceType: "drop", dropRate: "25% (1/4)", baseDmg: 100, pureDps: 780, buildDps: 1950, tag: "dps",
      obtain: "Drop de Betsy (Old One's Army Tier 3, PÓS-Golem — 25%).",
      tip: "Aplica **Betsy's Curse (−40 def)**! Acumula com Ichor (−15) = **−55 defesa**."
    },
    "nebula-blaze": {
      id: "nebula-blaze", name: "Nebula Blaze", namePt: "Chama de Nebulosa", sprite: "Nebula_Blaze.png", wikiPage: "Nebula Blaze",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 130, pureDps: 950, buildDps: 2650, tag: "safe",
      obtain: "18 Nebula Fragments (Pilar de Nebulosa) no Ancient Manipulator.",
      tip: "20% de chance de tiro Ex (390 dmg)! Perfeita contra os olhos móveis do Moon Lord."
    },
    "nebula-arcanum": {
      id: "nebula-arcanum", name: "Nebula Arcanum", namePt: "Arcanum de Nebulosa", sprite: "Nebula_Arcanum.png", wikiPage: "Nebula Arcanum",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 70, pureDps: 820, buildDps: 2400,
      multiNote: "Core Moon Lord: 4.500–7.000+ DPS", tag: "dps",
      obtain: "18 Nebula Fragments no Ancient Manipulator.",
      tip: "Explosões contínuas no peito aberto do Moon Lord."
    },
    "last-prism": {
      id: "last-prism", name: "Last Prism", namePt: "Último Prisma", sprite: "Last_Prism.png", wikiPage: "Last Prism",
      category: "weapon", sourceType: "drop", dropRate: "20% (2/10 armas/kill)", baseDmg: 100, pureDps: 3700, buildDps: 10500,
      multiNote: "Destroyer/Eventos: 35k–50k+ DPS", tag: "dps",
      obtain: "Drop do Moon Lord (regra 2 armas distintas/kill: 20% na 1.4.5+ / 22.2% na 1.4.4.9).",
      tip: "Arma mágica definitiva pós-Moon Lord! Use com Nebula Armor."
    },

    // ===== WEAPONS - RANGED =====
    "gold-bow": {
      id: "gold-bow", name: "Gold Bow", namePt: "Arco de Ouro", sprite: "Gold_Bow.png", wikiPage: "Gold Bow",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 11, pureDps: 56, buildDps: 95,
      obtain: "7 Gold Bars na Bigorna (Platina se houver).",
      tip: "Com **Frostburn Arrows** (Arrow + Ice Torch) quase dobra o DPS!"
    },
    "minishark": {
      id: "minishark", name: "Minishark", namePt: "Minishark", sprite: "Minishark.png", wikiPage: "Minishark",
      category: "weapon", sourceType: "npc", dropRate: "NPC · 35g", baseDmg: 6, pureDps: 117, buildDps: 185, tag: "easy",
      obtain: "Comprada do Arms Dealer por 35 Gold.",
      tip: "Combine com Shark Tooth Necklace contra chefes de defesa alta."
    },
    "boomstick": {
      id: "boomstick", name: "Boomstick", namePt: "Escopeta Boomstick", sprite: "Boomstick.png", wikiPage: "Boomstick",
      category: "weapon", sourceType: "chest", dropRate: "Ivy Chest (22.2%)", baseDmg: 14, pureDps: 155, buildDps: 260,
      obtain: "Ivy Chests na Selva subterrânea (22.17% na 1.4.5.7+) ou Jungle Crates (19%).",
      tip: "3–4 projéteis de perto — destrói Eye of Cthulhu e Brain."
    },
    "the-bees-knees": {
      id: "the-bees-knees", name: "The Bee's Knees", namePt: "O Joelho da Abelha", sprite: "The_Bee's_Knees.png", wikiPage: "The Bee's Knees",
      category: "weapon", sourceType: "drop", dropRate: "33.3% (1/3)", baseDmg: 23, pureDps: 135, buildDps: 265, tag: "safe",
      obtain: "Drop da Queen Bee (1/3 armas garantidas).",
      tip: "Converte flechas comuns em 4–5 abelhas teleguiadas! Ótima com Hive Pack."
    },
    "beenade": {
      id: "beenade", name: "Beenade", namePt: "Beenade", sprite: "Beenade.png", wikiPage: "Beenade",
      category: "weapon", sourceType: "drop", dropRate: "75% · 100% EXP+ (10–30x)", baseDmg: 14, pureDps: 220, buildDps: 420,
      multiNote: "WoF/Hungry: 700–1.000+ DPS", tag: "easy",
      obtain: "Queen Bee (10–30x) ou Grenade + Bee Wax (mão).",
      tip: "Estratégia mais fácil para derreter Skeletron e Wall of Flesh!"
    },
    "molten-fury": {
      id: "molten-fury", name: "Molten Fury", namePt: "Fúria Derretida", sprite: "Molten_Fury.png", wikiPage: "Molten Fury",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 31, pureDps: 125, buildDps: 220,
      obtain: "15 Hellstone Bars na Bigorna.",
      tip: "Use com Hellfire Arrows para ótimo dano em área."
    },
    "star-cannon": {
      id: "star-cannon", name: "Star Cannon", namePt: "Canhão de Estrelas", sprite: "Star_Cannon.png", wikiPage: "Star Cannon",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 55, pureDps: 285, buildDps: 460,
      multiNote: "EoW/WoF: 1.500–2.500+ DPS", tag: "dps",
      obtain: "Minishark + 20 Meteorite Bars + 5 Fallen Stars na Bigorna.",
      tip: "Infinito pierce! Derrete qualquer chefe Pré-Hardmode se guardar estrelas."
    },
    "hellwing-bow": {
      id: "hellwing-bow", name: "Hellwing Bow", namePt: "Arco Asa Infernal", sprite: "Hellwing_Bow.png", wikiPage: "Hellwing Bow",
      category: "weapon", sourceType: "chest", dropRate: "Shadow Chest (20%)", baseDmg: 22, pureDps: 115, buildDps: 230,
      multiNote: "WoF/Hungry: 550–800+ DPS", tag: "safe",
      obtain: "Shadow Chests no Submundo ou Obsidian Lock Box (20% cada).",
      tip: "Use flechas comuns de madeira — vira morcegos flamejantes perfurantes!"
    },
    "phoenix-blaster": {
      id: "phoenix-blaster", name: "Phoenix Blaster", namePt: "Blaster Fênix", sprite: "Phoenix_Blaster.png", wikiPage: "Phoenix Blaster",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 30, pureDps: 170, buildDps: 310,
      multiNote: "WoF w/ Meteor Shot: 450+ DPS",
      obtain: "Handgun (Dungeon) + 10 Hellstone Bars na Bigorna.",
      tip: "Auto-fire desde 1.4.4! Combine com Meteor Shot."
    },
    "daedalus-stormbow": {
      id: "daedalus-stormbow", name: "Daedalus Stormbow", namePt: "Arco Tempestade Daedalus", sprite: "Daedalus_Stormbow.png", wikiPage: "Daedalus Stormbow",
      category: "weapon", sourceType: "drop", dropRate: "20% (1/5 Hallowed Mimic)", baseDmg: 38, pureDps: 410, buildDps: 950,
      multiNote: "Destroyer (Unholy): 4.000–6.500+ DPS",
      obtain: "Hallowed Mimic (20% na 1.4.5.7+ — era 25% na 1.4.4.9).",
      easyObtain: "Atalho: Key of Light (15 Soul of Light) num baú vazio invoca Hallowed Mimic na hora!",
      tip: "Use **Unholy/Jester's Arrows** (Holy Arrows foram nerfadas na 1.4+!)."
    },
    "onyx-blaster": {
      id: "onyx-blaster", name: "Onyx Blaster", namePt: "Blaster de Ônix", sprite: "Onyx_Blaster.png", wikiPage: "Onyx Blaster",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 24, pureDps: 380, buildDps: 920,
      obtain: "Shotgun (Arms Dealer) + 2 Dark Shards + 10 Soul of Night na Bigorna HM.",
      tip: "4 Crystal Bullets + 2 explosões sombrias — incrível contra Twins e Prime!"
    },
    "dart-rifle": {
      id: "dart-rifle", name: "Dart Rifle", namePt: "Rifle de Dardos", sprite: "Dart_Rifle.png", wikiPage: "Dart Rifle",
      category: "weapon", sourceType: "drop", dropRate: "20% (1/5 Corrupt Mimic)", baseDmg: 52, pureDps: 380, buildDps: 980,
      multiNote: "Destroyer (Cursed Darts): 5.000–8.000+ DPS", biome: "corruption", tag: "dps",
      obtain: "Corrupt Mimic (20%). No Carmesim use **Dart Pistol** (mais rápido!).",
      easyObtain: "Atalho: Key of Night (15 Soul of Night) num baú vazio invoca o Mimic maligno!",
      tip: "Com **Cursed Darts** destrói Destroyer melhor que Stormbow! Ichor Darts para Twins/Prime."
    },
    "megashark": {
      id: "megashark", name: "Megashark", namePt: "Megashark", sprite: "Megashark.png", wikiPage: "Megashark",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 25, pureDps: 305, buildDps: 820,
      multiNote: "Crystal Bullets: 460 pura / 1.150 build", tag: "safe",
      obtain: "Minishark + Illegal Gun Parts (Arms Dealer à noite) + 5 Shark Fins + 20 Soul of Might.",
      tip: "Com Chlorophyte Bullets contra Plantera: acerto garantido enquanto você só desvia!"
    },
    "chlorophyte-shotbow": {
      id: "chlorophyte-shotbow", name: "Chlorophyte Shotbow", namePt: "Besta de Clorofita", sprite: "Chlorophyte_Shotbow.png", wikiPage: "Chlorophyte Shotbow",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 34, pureDps: 450, buildDps: 1250, tag: "dps",
      obtain: "12 Chlorophyte Bars na Bigorna HM.",
      tip: "2–4 flechas/tiro! Use com Ichor ou Holy Arrows."
    },
    "super-star-shooter": {
      id: "super-star-shooter", name: "Super Star Shooter", namePt: "Super Canhão de Estrelas", sprite: "Super_Star_Shooter.png", wikiPage: "Super Star Shooter",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 60, pureDps: 365, buildDps: 920,
      multiNote: "Destroyer: 6.000–12.000+ DPS", tag: "dps",
      obtain: "Star Cannon + 12 Hallowed Bars na Bigorna HM (pós-1 Mecânico).",
      tip: "Atravessa tudo + golpe extra de luz (1.75×)! Apaga Destroyer em segundos."
    },
    "tsunami": {
      id: "tsunami", name: "Tsunami", namePt: "Tsunami", sprite: "Tsunami.png", wikiPage: "Tsunami",
      category: "weapon", sourceType: "drop", dropRate: "14.29% (1/7)", baseDmg: 53, pureDps: 880, buildDps: 2450,
      multiNote: "Shroomite Stealth: 3.400+ DPS", tag: "dps",
      obtain: "Drop do Duke Fishron (14.29% na 1.4.5.7+).",
      tip: "5 flechas paralelas por disparo! Use Venom ou Holy Arrows."
    },
    "snowman-cannon": {
      id: "snowman-cannon", name: "Snowman Cannon", namePt: "Canhão de Neve", sprite: "Snowman_Cannon.png", wikiPage: "Snowman Cannon",
      category: "weapon", sourceType: "drop", dropRate: "5.2–10.4% · até 31.1% EXP+", baseDmg: 67, pureDps: 400, buildDps: 1150,
      multiNote: "Eventos/Destroyer: 3.500–5.000+ DPS", tag: "safe",
      obtain: "Drop da Ice Queen (Frost Moon pós-Plantera; 1/4 garantido Wave 14+ Expert+).",
      tip: "Foguetes teleguiados que não quebram blocos (Rocket III / Mini Nukes I)."
    },
    "xenopopper": {
      id: "xenopopper", name: "Xenopopper", namePt: "Xenopopper", sprite: "Xenopopper.png", wikiPage: "Xenopopper",
      category: "weapon", sourceType: "drop", dropRate: "16.67% (1/6)", baseDmg: 45, pureDps: 720, buildDps: 2100, tag: "safe",
      obtain: "Drop do Martian Saucer (Invasão Marciana pós-Golem, 1/6).",
      tip: "Converte cada tiro em 4–5 balas Chlorophyte teleguiadas!"
    },
    "eventide": {
      id: "eventide", name: "Eventide", namePt: "Eventide", sprite: "Eventide.png", wikiPage: "Eventide",
      category: "weapon", sourceType: "drop", dropRate: "25% (1/4)", baseDmg: 50, pureDps: 675, buildDps: 1950,
      multiNote: "Hordas (pierce): 4.000+ DPS",
      obtain: "Drop da Empress of Light (25%).",
      tip: "Use flechas comuns de madeira — vira feixes arco-íris perfurantes!"
    },
    "phantasm": {
      id: "phantasm", name: "Phantasm", namePt: "Fantasma", sprite: "Phantasm.png", wikiPage: "Phantasm",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 50, pureDps: 1650, buildDps: 3800,
      multiNote: "Vortex Stealth: 5.500–7.500+ DPS", tag: "dps",
      obtain: "18 Vortex Fragments (Pilar de Vórtice) no Ancient Manipulator.",
      tip: "Maior DPS Ranged Pré-Moon Lord! Use **Ichor / Venom / Holy Arrows** (Luminite Arrows são pós-ML!)."
    },
    "vortex-beater": {
      id: "vortex-beater", name: "Vortex Beater", namePt: "Batedor de Vórtice", sprite: "Vortex_Beater.png", wikiPage: "Vortex Beater",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 50, pureDps: 875, buildDps: 2450,
      multiNote: "Vortex Armor: 3.400+ DPS", tag: "safe",
      obtain: "18 Vortex Fragments no Ancient Manipulator.",
      tip: "Modo mais fácil contra Moon Lord com Chlorophyte Bullets!"
    },
    "sdmg": {
      id: "sdmg", name: "S.D.M.G.", namePt: "S.D.M.G.", sprite: "S.D.M.G..png", wikiPage: "S.D.M.G.",
      category: "weapon", sourceType: "drop", dropRate: "20% (2/10 armas/kill)", baseDmg: 85, pureDps: 1200, buildDps: 3900,
      multiNote: "Luminite/Crystal + Stealth: 5.800–10k+ DPS", tag: "dps",
      obtain: "Drop do Moon Lord (regra 2 armas/kill: 20% na 1.4.5+ / 22.2% na 1.4.4.9).",
      tip: "66% economia de munição — arma de fogo suprema do jogo!"
    },

    // ===== WEAPONS - SUMMONER =====
    "flinx-staff": {
      id: "flinx-staff", name: "Flinx Staff", namePt: "Cajado de Flinx", sprite: "Flinx_Staff.png", wikiPage: "Flinx Staff",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 8, pureDps: 22, buildDps: 95, tag: "easy",
      obtain: "10 Gold/Platinum Bars + 6 Flinx Fur na Bigorna.",
      easyObtain: "Dia 1 garantido: jogue Living Wood Wand no Shimmer → Finch Staff!",
      tip: "DPS build considera 2 slots (Flinx Coat) + Shark Tooth + tag Snapthorn."
    },
    "abigails-flower": {
      id: "abigails-flower", name: "Abigail's Flower", namePt: "Flor de Abigail", sprite: "Abigail's_Flower.png", wikiPage: "Abigail's Flower",
      category: "weapon", sourceType: "world", dropRate: "Cemitério (Grama)", baseDmg: 6, pureDps: 18, buildDps: 75,
      multiNote: "Hardmode + Firecracker: 700–950 DPS",
      obtain: "Cresce aleatoriamente na grama perto de lápides (bioma Cemitério).",
      tip: "Escala muito bem no Hardmode com vários slots livres + Firecracker!"
    },
    "snapthorn": {
      id: "snapthorn", name: "Snapthorn", namePt: "Espinho-Chicote", sprite: "Snapthorn.png", wikiPage: "Snapthorn",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 18, pureDps: 38, buildDps: 75,
      obtain: "15 Stingers + 3 Vines + 12 Jungle Spores na Bigorna.",
      tip: "+6 tag + +12% vel. ataque + Veneno. Base do Summoner no Pré-Hardmode!"
    },
    "vampire-frog-staff": {
      id: "vampire-frog-staff", name: "Vampire Frog Staff", namePt: "Cajado do Sapo Vampiro", sprite: "Vampire_Frog_Staff.png", wikiPage: "Vampire Frog Staff",
      category: "weapon", sourceType: "fish", dropRate: "12.5% (1/8 Blood Moon)", baseDmg: 11, pureDps: 32, buildDps: 165,
      obtain: "Wandering Eye Fish ou Zombie Merman (pesca na Blood Moon, 12.5%).",
      tip: "Melhor minion terrestre Pré-Hardmode (3 slots + Shark Tooth + Snapthorn)."
    },
    "spinal-tap": {
      id: "spinal-tap", name: "Spinal Tap", namePt: "Punção Espinhal", sprite: "Spinal_Tap.png", wikiPage: "Spinal Tap",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 27, pureDps: 58, buildDps: 155,
      multiNote: "WoF/Hungry: 500+ DPS",
      obtain: "90 Bones + 55 Cobwebs na Bancada (pós-Skeletron).",
      tip: "+7 tag! Melhor chicote do Pré-Hardmode (1.4.5.7+: stack com Silver Bracer)."
    },
    "starcrash": {
      id: "starcrash", name: "Starcrash", namePt: "Starcrash", sprite: "Starcrash.png", wikiPage: "Starcrash",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 18, pureDps: 38, buildDps: 310,
      multiNote: "WoF AoE: 500+ DPS", tag: "v145",
      obtain: "20 Meteorite Bars + 10 Chains + 10 Fallen Stars na Bigorna (1.4.5+).",
      tip: "Chicote novo 1.4.5! Faz meteoritos caírem (1.33×) quando Imps/minions atacam!"
    },
    "imp-staff": {
      id: "imp-staff", name: "Imp Staff", namePt: "Cajado de Diabrete", sprite: "Imp_Staff.png", wikiPage: "Imp Staff",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 17, pureDps: 35, buildDps: 260,
      obtain: "17 Hellstone Bars na Bigorna.",
      tip: "Minion voador que ataca à distância — muito confiável contra Wall of Flesh."
    },
    "sanguine-staff": {
      id: "sanguine-staff", name: "Sanguine Staff", namePt: "Cajado Sanguíneo", sprite: "Sanguine_Staff.png", wikiPage: "Sanguine Staff",
      category: "weapon", sourceType: "fish", dropRate: "50% · 100% EXP+ (Dreadnautilus)", baseDmg: 35, pureDps: 55, buildDps: 950, tag: "safe",
      obtain: "Drop do Dreadnautilus (pesca na Blood Moon HM: 50% Clássico / 100% Expert+).",
      tip: "IA perfeita que nunca erra alvo rápido — brilha com Firecracker!"
    },
    "blade-staff": {
      id: "blade-staff", name: "Blade Staff", namePt: "Cajado de Lâmina", sprite: "Blade_Staff.png", wikiPage: "Blade Staff",
      category: "weapon", sourceType: "drop", dropRate: "25% · 33.3% EXP+", baseDmg: 6, pureDps: 30, buildDps: 1050, tag: "easy",
      obtain: "Drop da Queen Slime (25% Clássico / 33.3% Expert+).",
      easyObtain: "Mais fácil de invocar que Dreadnautilus (Gelatin Crystal no Hallow subterrâneo).",
      tip: "Ignora **25 de defesa**! Escala demais com tag de chicotes (Cool Whip/Durendal)."
    },
    "firecracker": {
      id: "firecracker", name: "Firecracker", namePt: "Firecracker", sprite: "Firecracker.png", wikiPage: "Firecracker",
      category: "weapon", sourceType: "drop", dropRate: "25% (1/4 WoF)", baseDmg: 37, pureDps: 75, buildDps: 160,
      obtain: "Drop da Wall of Flesh (25% em todos os modos).",
      tip: "Explosão 2.75× adiciona +400 a +1.800 DPS com minions de golpe pesado!"
    },
    "cool-whip": {
      id: "cool-whip", name: "Cool Whip", namePt: "Chicote Gelado", sprite: "Cool_Whip.png", wikiPage: "Cool Whip",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 45, pureDps: 125, buildDps: 265,
      obtain: "1 Frost Core + 8 Soul of Light + 8 Soul of Night na Bigorna HM.",
      tip: "+6 tag + floco de neve que causa Frostbite contínuo."
    },
    "optic-staff": {
      id: "optic-staff", name: "Optic Staff", namePt: "Cajado Óptico", sprite: "Optic_Staff.png", wikiPage: "Optic Staff",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 24, pureDps: 75, buildDps: 1150,
      obtain: "Black Lens + 2 Lens + 12 Hallowed Bars + 20 Soul of Sight na Bigorna HM.",
      tip: "Mini-Twins com local i-frames (ótimo com Durendal + Hallowed Hood)."
    },
    "durendal": {
      id: "durendal", name: "Durendal", namePt: "Durendal", sprite: "Durendal.png", wikiPage: "Durendal",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 55, pureDps: 140, buildDps: 340,
      obtain: "12 Hallowed Bars na Bigorna HM.",
      tip: "+9 tag + +25% velocidade de ataque! Excelente chicote intermediário."
    },
    "desert-tiger-staff": {
      id: "desert-tiger-staff", name: "Desert Tiger Staff", namePt: "Cajado do Tigre do Deserto", sprite: "Desert_Tiger_Staff.png", wikiPage: "Desert Tiger Staff",
      category: "weapon", sourceType: "chest", dropRate: "Baú (Key 0.04%)", baseDmg: 41, pureDps: 85, buildDps: 2200, tag: "dps",
      obtain: "Desert Chest na Dungeon pós-Plantera (Desert Key: 1/2500 no Deserto HM).",
      tip: "Um mega-tigre que escala com seus slots — destruidor com **Firecracker**!"
    },
    "tempest-staff": {
      id: "tempest-staff", name: "Tempest Staff", namePt: "Cajado da Tempestade", sprite: "Tempest_Staff.png", wikiPage: "Tempest Staff",
      category: "weapon", sourceType: "drop", dropRate: "14.29% (1/7)", baseDmg: 50, pureDps: 105, buildDps: 1750,
      obtain: "Drop do Duke Fishron (14.29% na 1.4.5.7+).",
      tip: "Mini-Sharknadoes à distância (ótimo antes do Xeno/Dragon)."
    },
    "xeno-staff": {
      id: "xeno-staff", name: "Xeno Staff", namePt: "Cajado Xeno", sprite: "Xeno_Staff.png", wikiPage: "Xeno Staff",
      category: "weapon", sourceType: "drop", dropRate: "16.67% (1/6)", baseDmg: 36, pureDps: 105, buildDps: 2350, tag: "safe",
      obtain: "Drop do Martian Saucer (Invasão Marciana PÓS-Golem, 1/6).",
      tip: "Laser instantâneo com 100% de acerto — perfeito contra Cultista e Empress!"
    },
    "kaleidoscope": {
      id: "kaleidoscope", name: "Kaleidoscope", namePt: "Caleidoscópio", sprite: "Kaleidoscope.png", wikiPage: "Kaleidoscope",
      category: "weapon", sourceType: "drop", dropRate: "25% (1/4)", baseDmg: 180, pureDps: 360, buildDps: 850, tag: "dps",
      obtain: "Drop da Empress of Light (25%).",
      tip: "+20 tag + **+10% crítico para minions** (soma +1k–2k DPS passivo!)."
    },
    "dark-harvest": {
      id: "dark-harvest", name: "Dark Harvest", namePt: "Colheita Sombria", sprite: "Dark_Harvest.png", wikiPage: "Dark Harvest",
      category: "weapon", sourceType: "drop", dropRate: "2.5–12.5% · 6.25–12.5% EXP+", baseDmg: 100, pureDps: 260, buildDps: 680,
      multiNote: "Hordas: 2.000+ DPS",
      obtain: "Drop do Pumpking (Pumpkin Moon; 1/8 garantido Wave 12+ Expert+).",
      tip: "+35% velocidade + energia sombria em área."
    },
    "constellation": {
      id: "constellation", name: "Constellation", namePt: "Constelação", sprite: "Constellation.png", wikiPage: "Constellation",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 130, pureDps: 340, buildDps: 880, tag: "v145",
      obtain: "18 Stardust Fragments no Ancient Manipulator (1.4.5+).",
      tip: "Novo chicote de Pilar! +15 tag + **+15% crítico de invocação** + estrelas teleguiadas."
    },
    "terraprisma": {
      id: "terraprisma", name: "Terraprisma", namePt: "Terraprisma", sprite: "Terraprisma.png", wikiPage: "Terraprisma",
      category: "weapon", sourceType: "drop", dropRate: "100% (EoL de DIA)", baseDmg: 90, pureDps: 185, buildDps: 3400,
      multiNote: "Pós-ML Stardust: 4.400–5.500+ DPS", tag: "dps",
      obtain: "100% garantido derrotando Empress of Light 100% DE DIA (ataques hit-kill!).",
      tip: "Aviso 1.4.4+: esquivas (Hallowed/MNG/Brain) NÃO bloqueiam hits diurnos — vá full dano + mobilidade!"
    },
    "stardust-dragon-staff": {
      id: "stardust-dragon-staff", name: "Stardust Dragon Staff", namePt: "Cajado do Dragão Estelar", sprite: "Stardust_Dragon_Staff.png", wikiPage: "Stardust Dragon Staff",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 40, pureDps: 150, buildDps: 3600,
      multiNote: "Pós-ML: 4.800 · Destroyer: 12k–20k+ DPS", tag: "dps",
      obtain: "18 Stardust Fragments no Ancient Manipulator.",
      tip: "Cada slot extra deixa o dragão maior e absurdamente forte!"
    },
    "stardust-cell-staff": {
      id: "stardust-cell-staff", name: "Stardust Cell Staff", namePt: "Cajado da Célula Estelar", sprite: "Stardust_Cell_Staff.png", wikiPage: "Stardust Cell Staff",
      category: "weapon", sourceType: "craft", dropRate: "Craft", baseDmg: 60, pureDps: 135, buildDps: 2700,
      multiNote: "Pós-ML: 3.400+ DPS", tag: "safe",
      obtain: "18 Stardust Fragments no Ancient Manipulator.",
      tip: "Excelente à distância com DoT acumulativo em alvos muito móveis."
    },

    // ===== ACCESSORIES =====
    "hermes-boots": {
      id: "hermes-boots", name: "Hermes Boots", namePt: "Botas de Hermes", sprite: "Hermes_Boots.png", wikiPage: "Hermes Boots",
      category: "accessory", sourceType: "chest", dropRate: "Baú Ouro / Pesca",
      obtain: "Gold Chests subterrâneos (ou Flurry/Sailfish/Dunerider equivalentes).",
      easyObtain: "Sem sorte nos baús? Pesque Wooden/Ocean Crates para Sailfish Boots!",
      tip: "Base essencial para qualquer luta inicial."
    },
    "cloud-in-a-bottle": {
      id: "cloud-in-a-bottle", name: "Cloud in a Bottle", namePt: "Nuvem na Garrafa", sprite: "Cloud_in_a_Bottle.png", wikiPage: "Cloud in a Bottle",
      category: "accessory", sourceType: "chest", dropRate: "Baú Ouro Subterrâneo",
      obtain: "Gold Chests subterrâneos (Sandstorm/Blizzard são ainda melhores).",
      easyObtain: "Atalho Shimmer: Pharaoh's Mask → Sandstorm in a Bottle! Balloon Pufferfish → Shiny Red Balloon!",
      tip: "Pulo duplo vital contra Eye of Cthulhu."
    },
    "feral-claws": {
      id: "feral-claws", name: "Feral Claws", namePt: "Garras Ferais", sprite: "Feral_Claws.png", wikiPage: "Feral Claws",
      category: "accessory", sourceType: "chest", dropRate: "Ivy Chest (Selva)",
      obtain: "Ivy Chests na Selva subterrânea (ou Jungle Crates).",
      tip: "+12% vel. ataque + auto-swing em espadas e chicotes!"
    },
    "band-of-regeneration": {
      id: "band-of-regeneration", name: "Band of Regeneration", namePt: "Faixa de Regeneração", sprite: "Band_of_Regeneration.png", wikiPage: "Band of Regeneration",
      category: "accessory", sourceType: "chest", dropRate: "Baú Ouro Subterrâneo",
      obtain: "Gold Chests subterrâneos.",
      tip: "Mais tarde evolui para Charm of Myths (com Philosopher's Stone)."
    },
    "band-of-starpower": {
      id: "band-of-starpower", name: "Band of Starpower", namePt: "Faixa do Poder Estelar", sprite: "Band_of_Starpower.png", wikiPage: "Band of Starpower",
      category: "accessory", sourceType: "chest", dropRate: "Shadow Orb (20%)", biome: "corruption",
      obtain: "Shadow Orbs (Corrupção) ou craft no Cemitério (Mana Crystal + Panic Necklace).",
      tip: "Evolui para Mana Regeneration Band → Celestial Cuffs."
    },
    "shark-tooth-necklace": {
      id: "shark-tooth-necklace", name: "Shark Tooth Necklace", namePt: "Colar de Dente de Tubarão", sprite: "Shark_Tooth_Necklace.png", wikiPage: "Shark Tooth Necklace",
      category: "accessory", sourceType: "drop", dropRate: "0.67% · 1.33% EXP+",
      obtain: "Blood Zombie / Drippler durante Blood Moon (1/150 Clássico · 1/75 Expert+).",
      tip: "Ignora 5 de defesa — gigantesco em Minishark, Boomstick e Flinx Staff!"
    },
    "magiluminescence": {
      id: "magiluminescence", name: "Magiluminescence", namePt: "Magiluminescência", sprite: "Magiluminescence.png", wikiPage: "Magiluminescence",
      category: "accessory", sourceType: "craft", dropRate: "Craft", tag: "easy",
      obtain: "12 Demonite/Crimtane Bars + 5 Topaz na Bigorna.",
      tip: "+15% velocidade, aceleração instantânea e aura de luz!"
    },
    "shield-of-cthulhu": {
      id: "shield-of-cthulhu", name: "Shield of Cthulhu", namePt: "Escudo de Cthulhu", sprite: "Shield_of_Cthulhu.png", wikiPage: "Shield of Cthulhu",
      category: "accessory", sourceType: "drop", dropRate: "100% EXP+", expert: true,
      obtain: "Treasure Bag do Eye of Cthulhu (exclusivo Expert/Master).",
      tip: "Dash instantâneo com i-frames ao bater no chefe — carrega até Master Ninja Gear!"
    },
    "worm-scarf": {
      id: "worm-scarf", name: "Worm Scarf", namePt: "Cachecol de Minhoca", sprite: "Worm_Scarf.png", wikiPage: "Worm Scarf",
      category: "accessory", sourceType: "drop", dropRate: "100% EXP+", expert: true, biome: "corruption", tag: "safe",
      obtain: "Treasure Bag do Eater of Worlds (Corrupção, Expert/Master).",
      tip: "Reduz **17% de TODO dano** recebido — forte até o Moon Lord!"
    },
    "brain-of-confusion": {
      id: "brain-of-confusion", name: "Brain of Confusion", namePt: "Cérebro da Confusão", sprite: "Brain_of_Confusion.png", wikiPage: "Brain of Confusion",
      category: "accessory", sourceType: "drop", dropRate: "100% EXP+", expert: true, biome: "crimson", tag: "safe",
      obtain: "Treasure Bag do Brain of Cthulhu (Carmesim, Expert/Master).",
      tip: "16.7% chance de esquiva total + crítico após desviar! (Não bloqueia Empress de dia.)"
    },
    "hive-pack": {
      id: "hive-pack", name: "Hive Pack", namePt: "Mochila de Colmeia", sprite: "Hive_Pack.png", wikiPage: "Hive Pack",
      category: "accessory", sourceType: "drop", dropRate: "100% EXP+", expert: true, tag: "easy",
      obtain: "Treasure Bag da Queen Bee (Expert/Master).",
      tip: "Buff gigante para **The Bee's Knees**, **Beenades** e **Bee Gun** contra Skeletron e WoF!"
    },
    "bone-helm": {
      id: "bone-helm", name: "Bone Helm", namePt: "Elmo Ósseo", sprite: "Bone_Helm.png", wikiPage: "Bone Helm",
      category: "accessory", sourceType: "drop", dropRate: "100% EXP+", expert: true, tag: "safe",
      obtain: "Treasure Bag do Deerclops (Expert/Master).",
      tip: "Gera mãos sombrias automáticas para DPS extra passivo em qualquer classe no Pré-Hardmode!"
    },
    "terraspark-boots": {
      id: "terraspark-boots", name: "Terraspark Boots", namePt: "Botas Terraspark", sprite: "Terraspark_Boots.png", wikiPage: "Terraspark Boots",
      category: "accessory", sourceType: "craft", dropRate: "Craft",
      obtain: "Lightning Boots + Lava Waders na Oficina do Goblin Tinkerer.",
      easyObtain: "Atalho Shimmer: farme **Magma Stone** (Hellbat) → jogue no Shimmer → **Lava Charm** instantâneo!",
      tip: "Mesma velocidade de corrida de Lightning Boots; brilha pela imunidade à lava."
    },
    "amphibian-boots": {
      id: "amphibian-boots", name: "Amphibian Boots", namePt: "Botas Anfíbias", sprite: "Amphibian_Boots.png", wikiPage: "Amphibian Boots",
      category: "accessory", sourceType: "craft", dropRate: "Craft (Pesca)", tag: "easy",
      obtain: "Sailfish Boots (caixas) + Frog Leg (pesca) na Oficina do Goblin.",
      easyObtain: "Muito mais fácil que Terraspark — e MELHOR em chefes com asas!",
      tip: "+32% velocidade de subida vertical com asas!"
    },
    "bundle-of-horseshoe-balloons": {
      id: "bundle-of-horseshoe-balloons", name: "Bundle of Horseshoe Balloons", namePt: "Feixe de Balões c/ Ferradura", sprite: "Bundle_of_Horseshoe_Balloons.png", wikiPage: "Bundle of Horseshoe Balloons",
      category: "accessory", sourceType: "craft", dropRate: "Craft",
      obtain: "Cloud + Blizzard + Sandstorm in a Balloon + Lucky Horseshoe na Oficina.",
      easyObtain: "Shimmer: Pharaoh's Mask → Sandstorm · Balloon Pufferfish → Shiny Red Balloon!",
      tip: "Salto triplo gigante sem dano de queda até chegar às asas."
    },
    "stinger-necklace": {
      id: "stinger-necklace", name: "Stinger Necklace", namePt: "Colar de Ferrão", sprite: "Stinger_Necklace.png", wikiPage: "Stinger Necklace",
      category: "accessory", sourceType: "craft", dropRate: "Craft",
      obtain: "Shark Tooth Necklace + Honeycomb (Queen Bee) na Oficina.",
      tip: "Ignora 5 de defesa e solta abelhas + buff Honey ao levar dano."
    },
    "obsidian-shield": {
      id: "obsidian-shield", name: "Obsidian Shield", namePt: "Escudo de Obsidiana", sprite: "Obsidian_Shield.png", wikiPage: "Obsidian Shield",
      category: "accessory", sourceType: "craft", dropRate: "Craft", tag: "easy",
      obtain: "Cobalt Shield (Dungeon) + Obsidian Skull na Oficina.",
      tip: "Imunidade a knockback e blocos de fogo."
    },
    "mana-flower": {
      id: "mana-flower", name: "Mana Flower", namePt: "Flor de Mana", sprite: "Mana_Flower.png", wikiPage: "Mana Flower",
      category: "accessory", sourceType: "craft", dropRate: "Craft", tag: "easy",
      obtain: "Nature's Gift (flor azul na Selva) + Mana Potion na Oficina.",
      tip: "Bebe poções de mana automaticamente no Pré-Hardmode!"
    },
    "mana-cloak": {
      id: "mana-cloak", name: "Mana Cloak", namePt: "Manto de Mana", sprite: "Mana_Cloak.png", wikiPage: "Mana Cloak",
      category: "accessory", sourceType: "craft", dropRate: "Craft",
      obtain: "Mana Flower + Star Cloak (Mimic HM, 16.7%) na Oficina.",
      tip: "Na **1.4.5.7+**, estrelas de mana também caem ao **acertar feitiços**!"
    },
    "celestial-magnet": {
      id: "celestial-magnet", name: "Celestial Magnet", namePt: "Ímã Celestial", sprite: "Celestial_Magnet.png", wikiPage: "Celestial Magnet",
      category: "accessory", sourceType: "chest", dropRate: "Baú Céu (25%)",
      obtain: "Skyware Chest (Ilha Flutuante #4 garantida!) ou Sky/Azure Crates.",
      tip: "Evolui para Celestial Cuffs / Celestial Emblem."
    },
    "pygmy-necklace": {
      id: "pygmy-necklace", name: "Pygmy Necklace", namePt: "Colar Pigmeu", sprite: "Pygmy_Necklace.png", wikiPage: "Pygmy Necklace",
      category: "accessory", sourceType: "npc", dropRate: "NPC · 20g", tag: "easy",
      obtain: "Comprado do Witch Doctor à noite (20 Gold, após Queen Bee).",
      tip: "+1 slot de invocação ainda no Pré-Hardmode!"
    },
    "fairy-wings": {
      id: "fairy-wings", name: "Fairy Wings", namePt: "Asas (Fairy / Frozen / Harpy)", sprite: "Fairy_Wings.png", wikiPage: "Wings",
      category: "accessory", sourceType: "craft", dropRate: "Craft", tag: "easy",
      obtain: "20 Soul of Flight + 99 Pixie Dust (ou Feather p/ Frozen/Harpy) na Bigorna HM.",
      easyObtain: "Fairy Wings são as mais fáceis! Ou use Gelatinous Pillion da Queen Slime.",
      tip: "Primeira asa essencial para Mecânicos."
    },
    "flame-wings": {
      id: "flame-wings", name: "Flame Wings", namePt: "Asas de Fogo / Morcego", sprite: "Flame_Wings.png", wikiPage: "Wings",
      category: "accessory", sourceType: "craft", dropRate: "Craft (Feather 2%)",
      obtain: "20 Soul of Flight + Fire Feather (Red Devil pós-1 Mecânico, 2%) ou Broken Bat Wing.",
      tip: "Grande salto de voo antes da Plantera."
    },
    "leaf-wings": {
      id: "leaf-wings", name: "Leaf Wings", namePt: "Asas de Folha", sprite: "Leaf_Wings.png", wikiPage: "Wings",
      category: "accessory", sourceType: "npc", dropRate: "NPC · 1.5 Plat", tag: "easy",
      obtain: "Witch Doctor na Selva à noite (1.5 Platinum, PÓS-Plantera).",
      easyObtain: "Zero farm! Buffadas no 1.4.4+ para o tier Spectre/Beetle.",
      tip: "Atalho ótimo para enfrentar o Golem!"
    },
    "steampunk-wings": {
      id: "steampunk-wings", name: "Steampunk Wings", namePt: "Asas Steampunk", sprite: "Steampunk_Wings.png", wikiPage: "Steampunk Wings",
      category: "accessory", sourceType: "npc", dropRate: "NPC · 3 Plat", tag: "easy",
      obtain: "Compradas da Steampunker (3 Platinum, PÓS-Golem).",
      easyObtain: "Mesmos 3.0s de voo das Fishron Wings por zero RNG!",
      tip: "Melhor compra garantida antes do Moon Lord."
    },
    "betsys-wings": {
      id: "betsys-wings", name: "Betsy's Wings", namePt: "Asas de Betsy", sprite: "Betsy's_Wings.png", wikiPage: "Betsy's Wings",
      category: "accessory", sourceType: "drop", dropRate: "25% (1/4 Betsy)", tag: "dps",
      obtain: "Drop independente de Betsy (Old One's Army Tier 3, PÓS-Golem).",
      tip: "Hover horizontal ultra-rápido — incrível para desviar do Moon Lord!"
    },
    "fishron-wings": {
      id: "fishron-wings", name: "Fishron Wings", namePt: "Asas de Fishron", sprite: "Fishron_Wings.png", wikiPage: "Fishron Wings",
      category: "accessory", sourceType: "drop", dropRate: "6.67% · 10% EXP+",
      obtain: "Drop do Duke Fishron (1/15 Clássico · 1/10 Expert+).",
      easyObtain: "Sem paciência? Compre Steampunk Wings (3 Plat) ou use Witch's Broom!",
      tip: "Velocidade excelente e voa rápido embaixo d'água/chuva."
    },
    "berserkers-glove": {
      id: "berserkers-glove", name: "Berserker's Glove", namePt: "Luva do Berserker", sprite: "Berserker's_Glove.png", wikiPage: "Berserker's Glove",
      category: "accessory", sourceType: "craft", dropRate: "Craft", biome: "crimson", tag: "safe",
      obtain: "Power Glove + Flesh Knuckles (Crimson Mimic, 20%) na Oficina.",
      easyObtain: "1.4.5+: jogue Putrid Scent no Shimmer → Flesh Knuckles! (1.4.4.9: Dryad no Cemitério.)",
      tip: "+8 defesa, +12% vel. ataque e auto-swing em Melee/chicotes!"
    },
    "fire-gauntlet": {
      id: "fire-gauntlet", name: "Fire Gauntlet", namePt: "Manopla de Fogo", sprite: "Fire_Gauntlet.png", wikiPage: "Fire Gauntlet",
      category: "accessory", sourceType: "craft", dropRate: "Craft", tag: "dps",
      obtain: "Mechanical Glove (Power Glove + Avenger Emblem) + Magma Stone na Oficina.",
      tip: "+12% dano melee, +12% velocidade e Hellfire."
    },
    "power-glove": {
      id: "power-glove", name: "Power Glove", namePt: "Luva do Poder", sprite: "Power_Glove.png", wikiPage: "Power Glove",
      category: "accessory", sourceType: "craft", dropRate: "Craft (Titan 16.7%)",
      obtain: "Feral Claws + Titan Glove (Normal Mimic, 16.7%) na Oficina.",
      tip: "Upgrade obrigatório antes de Berserker's Glove / Fire Gauntlet."
    },
    "warrior-emblem": {
      id: "warrior-emblem", name: "Warrior Emblem", namePt: "Emblema do Guerreiro", sprite: "Warrior_Emblem.png", wikiPage: "Warrior Emblem",
      category: "accessory", sourceType: "drop", dropRate: "25% (1/4 WoF)",
      obtain: "Drop da Wall of Flesh (25%).",
      easyObtain: "Shimmer: gire qualquer emblema da WoF até cair Warrior!",
      tip: "+15% dano corpo a corpo."
    },
    "sorcerer-emblem": {
      id: "sorcerer-emblem", name: "Sorcerer Emblem", namePt: "Emblema do Feiticeiro", sprite: "Sorcerer_Emblem.png", wikiPage: "Sorcerer Emblem",
      category: "accessory", sourceType: "drop", dropRate: "25% (1/4 WoF)",
      obtain: "Drop da Wall of Flesh (25%).",
      easyObtain: "Shimmer: gire qualquer emblema da WoF até cair Sorcerer!",
      tip: "+15% dano mágico."
    },
    "ranger-emblem": {
      id: "ranger-emblem", name: "Ranger Emblem", namePt: "Emblema do Atirador", sprite: "Ranger_Emblem.png", wikiPage: "Ranger Emblem",
      category: "accessory", sourceType: "drop", dropRate: "25% (1/4 WoF)",
      obtain: "Drop da Wall of Flesh (25%).",
      easyObtain: "Shimmer: gire qualquer emblema da WoF até cair Ranger!",
      tip: "+15% dano à distância."
    },
    "summoner-emblem": {
      id: "summoner-emblem", name: "Summoner Emblem", namePt: "Emblema do Invocador", sprite: "Summoner_Emblem.png", wikiPage: "Summoner Emblem",
      category: "accessory", sourceType: "drop", dropRate: "25% (1/4 WoF)",
      obtain: "Drop da Wall of Flesh (25%).",
      easyObtain: "Shimmer: gire qualquer emblema da WoF até cair Summoner!",
      tip: "+15% dano de invocação."
    },
    "avenger-emblem": {
      id: "avenger-emblem", name: "Avenger Emblem", namePt: "Emblema Vingador", sprite: "Avenger_Emblem.png", wikiPage: "Avenger Emblem",
      category: "accessory", sourceType: "craft", dropRate: "Craft",
      obtain: "Qualquer emblema + 5 Soul of Might + 5 Sight + 5 Fright na Oficina.",
      tip: "+12% dano universal (acumula com emblema da classe!)."
    },
    "charm-of-myths": {
      id: "charm-of-myths", name: "Charm of Myths", namePt: "Amuleto dos Mitos", sprite: "Charm_of_Myths.png", wikiPage: "Charm of Myths",
      category: "accessory", sourceType: "craft", dropRate: "Craft (Stone 16.7%)", tag: "safe",
      obtain: "Band of Regeneration + Philosopher's Stone (Normal Mimic, 16.7%).",
      tip: "Corta cooldown da poção de cura de 60s → **45s**!"
    },
    "frozen-shield": {
      id: "frozen-shield", name: "Frozen Shield", namePt: "Escudo Congelado", sprite: "Frozen_Shield.png", wikiPage: "Frozen Shield",
      category: "accessory", sourceType: "craft", dropRate: "Craft (Shell 2%)", tag: "safe",
      obtain: "Paladin's Shield (Dungeon, 10%/19% EXP+) + Frozen Turtle Shell (Ice Tortoise, 2%).",
      easyObtain: "Muito mais fácil e mais forte em chefes que Ankh Shield!",
      tip: "Imunidade a knockback + **6 def** + **25% DR** abaixo de 50% de vida!"
    },
    "ankh-shield": {
      id: "ankh-shield", name: "Ankh Shield", namePt: "Escudo Ankh", sprite: "Ankh_Shield.png", wikiPage: "Ankh Shield",
      category: "accessory", sourceType: "craft", dropRate: "Craft",
      obtain: "Obsidian Shield + Ankh Charm na Oficina.",
      easyObtain: "Shimmer troca os 5 pares do Ankh Charm (corta o farm pela metade!).",
      tip: "Ótimo para explorar o mapa; em chefes **Frozen Shield / Charm of Myths** vencem."
    },
    "magic-quiver": {
      id: "magic-quiver", name: "Magic Quiver", namePt: "Aljava Mágica", sprite: "Magic_Quiver.png", wikiPage: "Magic Quiver",
      category: "accessory", sourceType: "drop", dropRate: "2.5% (1/40)",
      obtain: "Skeleton Archer nas cavernas do Hardmode (buffado p/ 2.5% na 1.4.4.8+).",
      tip: "+10% dano/velocidade de flechas + 20% economia de munição."
    },
    "stalkers-quiver": {
      id: "stalkers-quiver", name: "Stalker's Quiver", namePt: "Aljava do Espreitador", sprite: "Stalker's_Quiver.png", wikiPage: "Stalker's Quiver",
      category: "accessory", sourceType: "craft", dropRate: "Craft", biome: "corruption",
      obtain: "Magic Quiver + Putrid Scent (Corrupt Mimic, 20%) na Oficina.",
      tip: "Mantém bônus da Magic Quiver + reduz aggro no multiplayer."
    },
    "celestial-cuffs": {
      id: "celestial-cuffs", name: "Celestial Cuffs", namePt: "Algemas Celestiais", sprite: "Celestial_Cuffs.png", wikiPage: "Celestial Cuffs",
      category: "accessory", sourceType: "craft", dropRate: "Craft",
      obtain: "Celestial Magnet + Magic Cuffs (Mana Regen Band + Shackle).",
      tip: "Recupera mana ao levar dano e suga estrelas de longe sem reduzir seu dano."
    },
    "master-ninja-gear": {
      id: "master-ninja-gear", name: "Master Ninja Gear", namePt: "Equipamento Mestre Ninja", sprite: "Master_Ninja_Gear.png", wikiPage: "Master Ninja Gear",
      category: "accessory", sourceType: "craft", dropRate: "Craft (8.3% · 16% EXP+)", tag: "safe",
      obtain: "Tabi + Black Belt (Bone Lee: 8.33% / 15.97% EXP+) + Climbing Claws + Shoe Spikes.",
      easyObtain: "1.4.5+: Climbing Claws ↔ Shoe Spikes no Shimmer!",
      tip: "Dash longo + **10% chance de esquiva total** — top sobrevivência!"
    },
    "celestial-shell": {
      id: "celestial-shell", name: "Celestial Shell", namePt: "Concha Celestial", sprite: "Celestial_Shell.png", wikiPage: "Celestial Shell",
      category: "accessory", sourceType: "craft", dropRate: "Craft (Sun 14.3%)",
      obtain: "Celestial Stone (Sun Stone do Golem 1/7 + Moon Stone Eclipse) + Moon Shell.",
      tip: "Pós-Golem! Bufando praticamente TODOS os atributos ao mesmo tempo."
    },
    "destroyer-emblem": {
      id: "destroyer-emblem", name: "Destroyer Emblem", namePt: "Emblema do Destruidor", sprite: "Destroyer_Emblem.png", wikiPage: "Destroyer Emblem",
      category: "accessory", sourceType: "craft", dropRate: "Craft (Eye 14.3%)", tag: "dps",
      obtain: "Avenger Emblem + Eye of the Golem (Golem, 1/7).",
      tip: "Pós-Golem! +10% dano e +8% crítico."
    },
    "papyrus-scarab": {
      id: "papyrus-scarab", name: "Papyrus Scarab", namePt: "Escaravelho de Papiro", sprite: "Papyrus_Scarab.png", wikiPage: "Papyrus Scarab",
      category: "accessory", sourceType: "craft", dropRate: "Craft", tag: "dps",
      obtain: "Necromantic Scroll + Hercules Beetle (Witch Doctor pós-Plantera).",
      tip: "+1 minion e +15% summon dmg. Acumula com Necromantic Scroll!"
    },
    "necromantic-scroll": {
      id: "necromantic-scroll", name: "Necromantic Scroll", namePt: "Pergaminho Necromântico", sprite: "Necromantic_Scroll.png", wikiPage: "Necromantic Scroll",
      category: "accessory", sourceType: "drop", dropRate: "2.9–20% · 5–20% EXP+",
      obtain: "Mourning Wood (Pumpkin Moon; 1/5 garantido Wave 12+ Expert+).",
      tip: "+1 minion e +10% summon dmg. Use JUNTO com Papyrus Scarab!"
    },
    "recon-scope": {
      id: "recon-scope", name: "Recon Scope", namePt: "Mira de Reconhecimento", sprite: "Recon_Scope.png", wikiPage: "Recon Scope",
      category: "accessory", sourceType: "craft", dropRate: "Craft (Rifle 8.3%/16%)",
      obtain: "Sniper Scope (Rifle Scope + Destroyer Emblem) + Putrid Scent.",
      tip: "+10% dano/crítico Ranged, menos aggro e zoom (1.4.5.8+: tecla Forward Zoom)."
    },
    "star-veil": {
      id: "star-veil", name: "Star Veil", namePt: "Véu Estelar", sprite: "Star_Veil.png", wikiPage: "Star Veil",
      category: "accessory", sourceType: "craft", dropRate: "Craft (Mimic 16.7%)", tag: "safe",
      obtain: "Cross Necklace + Star Cloak (Normal Mimics, 16.7% cada).",
      tip: "Dobra o tempo de invencibilidade após levar dano!"
    },
    "soaring-insignia": {
      id: "soaring-insignia", name: "Soaring Insignia", namePt: "Insígnia Ascendente", sprite: "Soaring_Insignia.png", wikiPage: "Soaring Insignia",
      category: "accessory", sourceType: "drop", dropRate: "100% EXP+", expert: true, tag: "safe",
      obtain: "Treasure Bag da Empress of Light (exclusivo Expert/Master).",
      tip: "Voo INFINITO com asas + aceleração absurda!"
    },
    "celestial-emblem": {
      id: "celestial-emblem", name: "Celestial Emblem", namePt: "Emblema Celestial", sprite: "Celestial_Emblem.png", wikiPage: "Celestial Emblem",
      category: "accessory", sourceType: "craft", dropRate: "Craft", tag: "dps",
      obtain: "Celestial Magnet + Avenger Emblem na Oficina.",
      tip: "+15% dano mágico + ímã de estrelas de mana."
    },

    // ===== MOUNTS =====
    "slimy-saddle": {
      id: "slimy-saddle", name: "Slimy Saddle", namePt: "Sela Pegajosa (Slime)", sprite: "Slimy_Saddle.png", wikiPage: "Slimy Saddle",
      category: "mount", sourceType: "drop", dropRate: "25% · 50% EXP+", tag: "easy",
      obtain: "King Slime (25% Clássico · 50% Expert+).",
      tip: "Segurar BAIXO dobra velocidade de queda + bounce em chefes com i-frames!"
    },
    "gelatinous-pillion": {
      id: "gelatinous-pillion", name: "Gelatinous Pillion", namePt: "Garupa Gelatinosa", sprite: "Gelatinous_Pillion.png", wikiPage: "Gelatinous Pillion",
      category: "mount", sourceType: "drop", dropRate: "25% · 50% EXP+", tag: "safe",
      obtain: "Queen Slime (25% Clássico · 50% Expert+).",
      tip: "2.66s de voo + queda rápida + bounce — substitui asas fracas nos Mecânicos!"
    },
    "witchs-broom": {
      id: "witchs-broom", name: "Witch's Broom", namePt: "Vassoura de Bruxa", sprite: "Witch's_Broom.png", wikiPage: "Witch's Broom",
      category: "mount", sourceType: "drop", dropRate: "5–20% EXP+", expert: true, tag: "safe",
      obtain: "Mourning Wood (Pumpkin Moon, exclusivo Expert/Master).",
      tip: "Voo INFINITO, hitbox pequena e anda na água — libera os slots de Asas + Botas!"
    },
    "cosmic-car-key": {
      id: "cosmic-car-key", name: "Cosmic Car Key", namePt: "Chave do OVNI (UFO)", sprite: "Cosmic_Car_Key.png", wikiPage: "Cosmic Car Key",
      category: "mount", sourceType: "drop", dropRate: "16.67% (1/6)", tag: "safe",
      obtain: "Martian Saucer (Invasão Marciana pós-Golem, funciona no Clássico!).",
      tip: "Melhor voo infinito no Clássico (libera Asas + Botas!)."
    },
    "shrimpy-truffle": {
      id: "shrimpy-truffle", name: "Shrimpy Truffle", namePt: "Trufa Camarão (Fishron)", sprite: "Shrimpy_Truffle.png", wikiPage: "Shrimpy Truffle",
      category: "mount", sourceType: "drop", dropRate: "100% EXP+", expert: true, tag: "dps",
      obtain: "Treasure Bag do Duke Fishron (exclusivo Expert/Master).",
      tip: "**82 mph + 15% dano** na chuva, bolhas d'água ou abaixo de 50% HP!"
    },

    // ===== EXTRA UTILITY / OPTIONAL DROPS =====
    "eye-bone": {
      id: "eye-bone", name: "Eye Bone", namePt: "Osso de Olho (Chester)", sprite: "Eye_Bone.png", wikiPage: "Eye Bone",
      category: "utility", sourceType: "drop", dropRate: "33.3% (1/3)", tag: "easy",
      obtain: "Drop do Deerclops (33.3%).",
      tip: "Invoca o Chester: cofre/Piggy Bank portátil que segue você o jogo inteiro!"
    },
    "guide-critter": {
      id: "guide-critter", name: "Guide to Critter Companionship", namePt: "Guia de Proteção aos Bichos", sprite: "Guide_to_Critter_Companionship.png", wikiPage: "Guide to Critter Companionship",
      category: "utility", sourceType: "npc", dropRate: "NPC · 5g", tag: "easy",
      obtain: "Comprado da Zoologist por 5 Gold (10% do Bestiário).",
      tip: "OBRIGATÓRIO ao farmar **Truffle Worm** e **Prismatic Lacewing** (impede matar sem querer!)."
    },

    // ===== STATIONS =====
    "campfire": {
      id: "campfire", name: "Campfire", namePt: "Fogueira", sprite: "Campfire.png", wikiPage: "Campfire",
      category: "station", sourceType: "craft", dropRate: "Craft",
      obtain: "10 Madeira + 5 Tochas (mão).", tip: "Regeneração passiva obrigatória em toda arena."
    },
    "heart-lantern": {
      id: "heart-lantern", name: "Heart Lantern", namePt: "Lanterna de Coração", sprite: "Heart_Lantern.png", wikiPage: "Heart Lantern",
      category: "station", sourceType: "craft", dropRate: "Craft",
      obtain: "1 Life Crystal + 4 Correntes.", tip: "Acumula com Fogueira!"
    },
    "bast-statue": {
      id: "bast-statue", name: "Bast Statue", namePt: "Estátua de Bast", sprite: "Bast_Statue.png", wikiPage: "Bast Statue",
      category: "station", sourceType: "chest", dropRate: "Baú Deserto",
      obtain: "Cabanas subterrâneas do Deserto ou Oasis Crates.", tip: "+5 de defesa grátis na arena!"
    },
    "star-in-a-bottle": {
      id: "star-in-a-bottle", name: "Star in a Bottle", namePt: "Estrela na Garrafa", sprite: "Star_in_a_Bottle.png", wikiPage: "Star in a Bottle",
      category: "station", sourceType: "craft", dropRate: "Craft",
      obtain: "1 Fallen Star + 1 Bottle.", tip: "Aumenta regeneração de mana na arena."
    },
    "sunflower": {
      id: "sunflower", name: "Sunflower", namePt: "Girassol", sprite: "Sunflower.png", wikiPage: "Sunflower",
      category: "station", sourceType: "world", dropRate: "Superfície",
      obtain: "Floresta (replante na arena).", tip: "Buff Happy!: +10% vel. movimento e menos spawns."
    },
    "honey-bucket": {
      id: "honey-bucket", name: "Honey Bucket", namePt: "Balde de Mel (Poça)", sprite: "Honey_Bucket.png", wikiPage: "Honey",
      category: "station", sourceType: "world", dropRate: "Colmeia",
      obtain: "Selva subterrânea (use Bubble Block da Party Girl).", tip: "Regen forte de vida por 30s."
    },
    "sharpening-station": {
      id: "sharpening-station", name: "Sharpening Station", namePt: "Estação de Afiar", sprite: "Sharpening_Station.png", wikiPage: "Sharpening Station",
      category: "station", sourceType: "npc", dropRate: "NPC / Selva",
      obtain: "Cabanas da Selva ou Merchant no Hardmode.", tip: "+12 penetração de armadura Melee (dura até morrer!)."
    },
    "crystal-ball": {
      id: "crystal-ball", name: "Crystal Ball", namePt: "Bola de Cristal", sprite: "Crystal_Ball.png", wikiPage: "Crystal Ball",
      category: "station", sourceType: "npc", dropRate: "NPC · 10g",
      obtain: "Wizard no Hardmode (10 Gold).", tip: "+20 mana, +6% magic dmg, +2% crit (dura até morrer!)."
    },
    "ammo-box": {
      id: "ammo-box", name: "Ammo Box", namePt: "Caixa de Munição", sprite: "Ammo_Box.png", wikiPage: "Ammo Box",
      category: "station", sourceType: "npc", dropRate: "NPC · 10g",
      obtain: "Arms Dealer no Hardmode (10 Gold — removida do Traveling Merchant na 1.4.4).", tip: "20% econ. munição (dura até morrer!)."
    },
    "bewitching-table": {
      id: "bewitching-table", name: "Bewitching Table", namePt: "Mesa de Feitiçaria", sprite: "Bewitching_Table.png", wikiPage: "Bewitching Table",
      category: "station", sourceType: "npc", dropRate: "Dungeon / NPC",
      obtain: "Dungeon ou Witch Doctor no Hardmode.", tip: "+1 slot de minion grátis (dura até morrer!)."
    },
    "war-table": {
      id: "war-table", name: "War Table", namePt: "Mesa de Guerra", sprite: "War_Table.png", wikiPage: "War Table",
      category: "station", sourceType: "drop", dropRate: "50% · 100% EXP+ (OOA T1)",
      obtain: "Dark Mage (OOA T1: 50%/100% EXP+) ou Ogre T2 (25%/50% na 1.4.5+).", tip: "+1 slot de Sentinela grátis (dura até morrer!)."
    },
    "slice-of-cake": {
      id: "slice-of-cake", name: "Slice of Cake", namePt: "Fatia de Bolo", sprite: "Slice_of_Cake.png", wikiPage: "Slice of Cake",
      category: "station", sourceType: "npc", dropRate: "Festa (Party Girl)",
      obtain: "Fale com a Party Girl durante uma Festa.", tip: "+20% vel. mineração/movimento por 2 min."
    },

    // ===== POTIONS & FOOD =====
    "ironskin-potion": {
      id: "ironskin-potion", name: "Ironskin Potion", namePt: "Poção Pele de Ferro", sprite: "Ironskin_Potion.png", wikiPage: "Ironskin Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft",
      obtain: "Water + Daybloom + Iron/Lead Ore.", tip: "+8 de defesa por 8 min."
    },
    "regeneration-potion": {
      id: "regeneration-potion", name: "Regeneration Potion", namePt: "Poção de Regeneração", sprite: "Regeneration_Potion.png", wikiPage: "Regeneration Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft",
      obtain: "Water + Daybloom + Mushroom.", tip: "+2 HP/s constante por 8 min."
    },
    "swiftness-potion": {
      id: "swiftness-potion", name: "Swiftness Potion", namePt: "Poção de Rapidez", sprite: "Swiftness_Potion.png", wikiPage: "Swiftness Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft",
      obtain: "Water + Blinkroot + Cactus.", tip: "+25% velocidade de movimento por 8 min."
    },
    "endurance-potion": {
      id: "endurance-potion", name: "Endurance Potion", namePt: "Poção de Resistência", sprite: "Endurance_Potion.png", wikiPage: "Endurance Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft (Pesca)",
      obtain: "Water + Blinkroot + Armored Cavefish (pesca subterrânea).", tip: "Reduz **10%** de todo dano recebido!"
    },
    "lifeforce-potion": {
      id: "lifeforce-potion", name: "Lifeforce Potion", namePt: "Poção Força Vital", sprite: "Lifeforce_Potion.png", wikiPage: "Lifeforce Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft (Pesca)",
      obtain: "Water + Prismite (Hallow) + Moonglow + Shiverthorn + Waterleaf.", tip: "+20% HP máximo (600 vida no Hardmode!)."
    },
    "wrath-potion": {
      id: "wrath-potion", name: "Wrath Potion", namePt: "Poção da Ira", sprite: "Wrath_Potion.png", wikiPage: "Wrath Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft (Pesca)", biome: "corruption",
      obtain: "Water + Ebonkoi (Corrupção) + Deathweed.", tip: "+10% de dano em todas as classes."
    },
    "rage-potion": {
      id: "rage-potion", name: "Rage Potion", namePt: "Poção de Fúria", sprite: "Rage_Potion.png", wikiPage: "Rage Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft (Pesca)", biome: "crimson",
      obtain: "Water + Hemopiranha (Carmesim) + Deathweed.", tip: "+10% de crítico."
    },
    "heartreach-potion": {
      id: "heartreach-potion", name: "Heartreach Potion", namePt: "Poção Alcance Cardíaco", sprite: "Heartreach_Potion.png", wikiPage: "Heartreach Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft (Pesca)", biome: "crimson",
      obtain: "Water + Daybloom + Crimson Tigerfish (Carmesim).", tip: "Puxa corações de longe — salva no Destroyer e eventos!"
    },
    "mana-regeneration-potion": {
      id: "mana-regeneration-potion", name: "Mana Regeneration Potion", namePt: "Poção Regen. de Mana", sprite: "Mana_Regeneration_Potion.png", wikiPage: "Mana Regeneration Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft",
      obtain: "Water + Moonglow + Daybloom + Fallen Star.", tip: "Essencial para Mago — reduz dependência de poções de mana."
    },
    "flask-of-ichor": {
      id: "flask-of-ichor", name: "Flask of Ichor", namePt: "Frasco de Ichor", sprite: "Flask_of_Ichor.png", wikiPage: "Flask of Ichor",
      category: "potion", sourceType: "craft", dropRate: "Craft", biome: "crimson",
      obtain: "Water + 2 Ichor na Imbuing Station (Witch Doctor).",
      easyObtain: "Mundo Corrupção? Dryad no Cemitério HM vende sementes de Crimson!",
      tip: "Funciona em armas **Melee E chicotes Summoner** (−15 def no chefe)!"
    },
    "magic-power-potion": {
      id: "magic-power-potion", name: "Magic Power Potion", namePt: "Poção de Poder Mágico", sprite: "Magic_Power_Potion.png", wikiPage: "Magic Power Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft",
      obtain: "Water + Moonglow + Deathweed + Fallen Star.", tip: "+20% de dano mágico!"
    },
    "archery-potion": {
      id: "archery-potion", name: "Archery Potion", namePt: "Poção de Arquearia", sprite: "Archery_Potion.png", wikiPage: "Archery Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft",
      obtain: "Water + Daybloom + Lens.", tip: "+10% dano de arcos e +20% velocidade de flechas."
    },
    "summoning-potion": {
      id: "summoning-potion", name: "Summoning Potion", namePt: "Poção de Invocação", sprite: "Summoning_Potion.png", wikiPage: "Summoning Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft (Pesca)",
      obtain: "Water + Moonglow + Variegated Lardfish (Selva).", tip: "+1 slot de invocação extra por 8 min."
    },
    "golden-delight": {
      id: "golden-delight", name: "Golden Delight", namePt: "Delícia Dourada (Comida)", sprite: "Golden_Delight.png", wikiPage: "Golden Delight",
      category: "potion", sourceType: "craft", dropRate: "Craft",
      obtain: "Qualquer Golden Critter na Cooking Pot (ou use Pumpkin Pie / Bacon / Seafood Dinner).",
      tip: "Buff **Exquisitely Stuffed** (+4 def, +10% dano, +4% crit, +40% vel.!) — comida é obrigatória em Expert/Master!"
    },
    "hunter-potion": {
      id: "hunter-potion", name: "Hunter Potion", namePt: "Poção do Caçador", sprite: "Hunter_Potion.png", wikiPage: "Hunter Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft",
      obtain: "Water + Daybloom + Blinkroot + Shark Fin.", tip: "TRUQUE: destaca apenas o **Brain of Cthulhu** e o **Lunatic Cultist REAIS**!"
    },
    "gravitation-potion": {
      id: "gravitation-potion", name: "Gravitation Potion", namePt: "Poção de Gravidade", sprite: "Gravitation_Potion.png", wikiPage: "Gravitation Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft",
      obtain: "Water + Fireblossom + Deathweed + Blinkroot + Feather.", tip: "Quebra os dashes do Eye of Cthulhu, Twins e Skeletron Prime!"
    },
    "obsidian-skin-potion": {
      id: "obsidian-skin-potion", name: "Obsidian Skin Potion", namePt: "Poção Pele de Obsidiana", sprite: "Obsidian_Skin_Potion.png", wikiPage: "Obsidian Skin Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft",
      obtain: "Water + Fireblossom + Waterleaf + Obsidian.", tip: "Imunidade a lava por 6 min — facilita minerar Hellstone e lutar na WoF."
    },
    "inferno-potion": {
      id: "inferno-potion", name: "Inferno Potion", namePt: "Poção Infernal", sprite: "Inferno_Potion.png", wikiPage: "Inferno Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft (Pesca)",
      obtain: "Water + Flarefin Koi + 2 Obsidifish (lava) + Fireblossom.", tip: "Anel de fogo que queima slimes/Probes/Hungry ao redor automaticamente."
    },
    "super-healing-potion": {
      id: "super-healing-potion", name: "Super Healing Potion", namePt: "Poção de Super Cura", sprite: "Super_Healing_Potion.png", wikiPage: "Super Healing Potion",
      category: "potion", sourceType: "craft", dropRate: "Craft",
      obtain: "4 Greater Healing Potions + 1 de cada Fragmento Lunar.", tip: "Cura **200 HP** (vs 150)! Obrigatória para Moon Lord."
    },

    // ===== SHIMMER UPGRADES & POST-ML SHIMMER =====
    "vital-crystal": {
      id: "vital-crystal", name: "Vital Crystal", namePt: "Cristal Vital", sprite: "Vital_Crystal.png", wikiPage: "Vital Crystal",
      category: "shimmer", sourceType: "shimmer", dropRate: "Shimmer (1x)",
      obtain: "Jogue 1 Life Crystal no Shimmer.", tip: "Permanente: +20% velocidade de regeneração de vida!"
    },
    "arcane-crystal": {
      id: "arcane-crystal", name: "Arcane Crystal", namePt: "Cristal Arcano", sprite: "Arcane_Crystal.png", wikiPage: "Arcane Crystal",
      category: "shimmer", sourceType: "shimmer", dropRate: "Shimmer (1x)",
      obtain: "Jogue 1 Mana Crystal no Shimmer.", tip: "Permanente: regeneração de mana mais rápida!"
    },
    "aegis-fruit": {
      id: "aegis-fruit", name: "Aegis Fruit", namePt: "Fruta Égide", sprite: "Aegis_Fruit.png", wikiPage: "Aegis Fruit",
      category: "shimmer", sourceType: "shimmer", dropRate: "Shimmer (1x)",
      obtain: "Jogue 1 Life Fruit (Selva pós-1 Mecânico) no Shimmer.", tip: "Permanente: **+4 de Defesa** grátis!"
    },
    "ambrosia": {
      id: "ambrosia", name: "Ambrosia", namePt: "Ambrosia", sprite: "Ambrosia.png", wikiPage: "Ambrosia",
      category: "shimmer", sourceType: "shimmer", dropRate: "Shimmer (1x)",
      obtain: "Jogue qualquer Fruta (árvores) no Shimmer.", tip: "Permanente: +5% vel. mineração e construção!"
    },
    "galaxy-pearl": {
      id: "galaxy-pearl", name: "Galaxy Pearl", namePt: "Pérola Galáctica", sprite: "Galaxy_Pearl.png", wikiPage: "Galaxy Pearl",
      category: "shimmer", sourceType: "shimmer", dropRate: "Shimmer (1x)",
      obtain: "Jogue 1 Pink Pearl (Ostras do Oásis) no Shimmer.", tip: "Permanente: +0.03 Sorte (melhor drop raro!)."
    },
    "gummy-worm": {
      id: "gummy-worm", name: "Gummy Worm", namePt: "Minhoca de Goma", sprite: "Gummy_Worm.png", wikiPage: "Gummy Worm",
      category: "shimmer", sourceType: "shimmer", dropRate: "Shimmer (1x)",
      obtain: "Jogue 1 Gold Worm no Shimmer.", tip: "Permanente: +3 Poder de Pesca."
    },
    "peddlers-satchel": {
      id: "peddlers-satchel", name: "Peddler's Satchel", namePt: "Bolsa do Mascate", sprite: "Peddler's_Satchel.png", wikiPage: "Peddler's Satchel",
      category: "shimmer", sourceType: "shimmer", dropRate: "Shimmer (1x mundo)",
      obtain: "Jogue 1 Peddler's Hat no Shimmer.", tip: "Upgrade do mundo: +1 item extra à venda no Traveling Merchant!"
    },
    "advanced-combat-vol2": {
      id: "advanced-combat-vol2", name: "Advanced Combat Techniques: Vol. 2", namePt: "Técnicas de Combate Vol. 2", sprite: "Advanced_Combat_Techniques_Volume_Two.png", wikiPage: "Advanced Combat Techniques: Volume Two",
      category: "shimmer", sourceType: "shimmer", dropRate: "Shimmer (1x mundo)",
      obtain: "Jogue 1 Spell Tome (Wizard) no Shimmer.", tip: "Upgrade do mundo: +6 defesa e +20% dano para TODOS os NPCs!"
    },
    "rod-of-harmony": {
      id: "rod-of-harmony", name: "Rod of Harmony", namePt: "Cajado da Harmonia", sprite: "Rod_of_Harmony.png", wikiPage: "Rod of Harmony",
      category: "shimmer", sourceType: "shimmer", dropRate: "Shimmer Pós-ML",
      obtain: "Jogue Rod of Discord no Shimmer (após Moon Lord).", tip: "Teleporte INFINITO sem dano de Chaos State!"
    },
    "terraformer": {
      id: "terraformer", name: "Terraformer", namePt: "Terraformer", sprite: "Terraformer.png", wikiPage: "Terraformer",
      category: "shimmer", sourceType: "shimmer", dropRate: "Shimmer Pós-ML",
      obtain: "Jogue Clentaminator no Shimmer (após Moon Lord).", tip: "Alcance muito maior e 33% economia de soluções!"
    },
    "bottomless-shimmer-bucket": {
      id: "bottomless-shimmer-bucket", name: "Bottomless Shimmer Bucket", namePt: "Balde Infinito de Shimmer", sprite: "Bottomless_Shimmer_Bucket.png", wikiPage: "Bottomless Shimmer Bucket",
      category: "shimmer", sourceType: "shimmer", dropRate: "Shimmer Pós-ML",
      obtain: "Jogue Bottomless Water Bucket no Shimmer (após Moon Lord).", tip: "Crie seu próprio lago de Shimmer direto na sua base!"
    }
  };

  window.TERRARIA_DATA = {
    version: "1.4.6.2",
    wikiEncode,
    spriteUrl,
    wikiUrl,
    CLASSES,
    ITEMS
  };
})();
