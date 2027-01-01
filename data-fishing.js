(function () {
  "use strict";
  const D = window.TERRARIA_DATA;

  // Fishing System data module — Terraria 1.4.4.9–1.4.6.2
  // Mirrors data-boss-drops.js conventions: local sprites in assets/sprites/, EN primary + PT subtitle.

  const RODS = [
    {
      id: "wooden-fishing-pole",
      name: "Wooden Fishing Pole",
      namePt: "Vara de Madeira",
      sprite: "Wood_Fishing_Pole.png",
      wikiPage: "Wooden Fishing Pole",
      power: 5,
      phase: "Pre-Hardmode",
      biome: null,
      lava: false,
      dropRate: "Craft (8 Madeira)",
      source: "8× qualquer Wood na Bancada.",
      note: "Apenas para começar — troque por Reinforced ou Fisher of Souls/Fleshcatcher logo nos primeiros 5 min!"
    },
    {
      id: "reinforced-fishing-pole",
      name: "Reinforced Fishing Pole",
      namePt: "Vara Reforçada",
      sprite: "Reinforced_Fishing_Pole.png",
      wikiPage: "Reinforced Fishing Pole",
      power: 15,
      phase: "Pre-Hardmode",
      biome: null,
      lava: false,
      dropRate: "Craft (8 Iron/Lead)",
      source: "8× Iron ou Lead Bars na Bigorna.",
      note: "Salto barato de +10 FP logo no dia 1 antes do primeiro boss."
    },
    {
      id: "fisher-of-souls",
      name: "Fisher of Souls",
      namePt: "Pescador de Almas",
      sprite: "Fisher_of_Souls.png",
      wikiPage: "Fisher of Souls",
      power: 20,
      phase: "Pre-Hardmode",
      biome: "corruption",
      lava: false,
      dropRate: "Craft (8 Demonite)",
      source: "8× Demonite Bars na Bigorna (mundos de Corrupção).",
      note: "Excelente vara inicial — já permite pescar crates e peixes de poção sem depender de RNG."
    },
    {
      id: "fleshcatcher",
      name: "Fleshcatcher",
      namePt: "Capturador de Carne",
      sprite: "Fleshcatcher.png",
      wikiPage: "Fleshcatcher",
      power: 22,
      phase: "Pre-Hardmode",
      biome: "crimson",
      lava: false,
      dropRate: "Craft (8 Crimtane)",
      source: "8× Crimtane Bars na Bigorna (mundos de Carmesim).",
      note: "2 pontos acima da Fisher of Souls — melhor vara craftável do Pré-Hardmode!"
    },
    {
      id: "chum-caster",
      name: "Chum Caster",
      namePt: "Lançador de Isca de Sangue",
      sprite: "Chum_Caster.png",
      wikiPage: "Chum Caster",
      power: 25,
      phase: "Pre-Hardmode",
      biome: null,
      lava: false,
      dropRate: "12.5% (Blood Moon)",
      source: "Drop de Wandering Eye Fish ou Zombie Merman (pesca na Blood Moon).",
      note: "**Dobra (2×)** a chance de puxar inimigos da Blood Moon! Essencial para farmar **Sanguine Staff** e **Drippler Crippler** no Hardmode."
    },
    {
      id: "scarab-fishing-rod",
      name: "Scarab Fishing Rod",
      namePt: "Vara Escaravelho",
      sprite: "Scarab_Fishing_Rod.png",
      wikiPage: "Scarab Fishing Rod",
      power: 30,
      phase: "Pre-Hardmode",
      biome: null,
      lava: false,
      dropRate: "12.5% (Oasis/Mirage Crate)",
      source: "Oasis Crates (Pré-HM) ou Mirage Crates (Hardmode) pescadas no Oásis do Deserto.",
      note: "Mesmo poder da Fiberglass (30%) — ótima se aparecer antes de explorar a Selva."
    },
    {
      id: "fiberglass-fishing-pole",
      name: "Fiberglass Fishing Pole",
      namePt: "Vara de Fibra de Vidro",
      sprite: "Fiberglass_Fishing_Pole.png",
      wikiPage: "Fiberglass Fishing Pole",
      power: 30,
      phase: "Pre-Hardmode",
      biome: null,
      lava: false,
      dropRate: "6.7% Baú Selva / 5% Crate",
      source: "Ivy Chests / Jungle Shrines na Selva subterrânea (ou Jungle/Bramble Crates).",
      note: "Melhor vara Pré-Skeletron fácil de achar enquanto busca **Feral Claws** e **Boomstick**!"
    },
    {
      id: "mechanics-rod",
      name: "Mechanic's Rod",
      namePt: "Vara da Mecânica",
      sprite: "Mechanic's_Rod.png",
      wikiPage: "Mechanic's Rod",
      power: 35,
      phase: "Hardmode",
      biome: null,
      lava: false,
      dropRate: "NPC (20 Gold)",
      source: "Comprada da **Mechanic** no **Hardmode**, com **Angler** presente, durante luas **Waning/Waxing Crescent ou Gibbous**.",
      note: "Atalho garantido se você não achou a Sitting Duck's nem completou 30 quests."
    },
    {
      id: "sitting-ducks-fishing-pole",
      name: "Sitting Duck's Fishing Pole",
      namePt: "Vara Pato Sentado",
      sprite: "Sitting_Duck's_Fishing_Pole.png",
      wikiPage: "Sitting Duck's Fishing Pole",
      power: 40,
      phase: "Pre-Hardmode",
      biome: null,
      lava: false,
      dropRate: "Traveling Merchant (35g)",
      source: "Vendida pelo **Traveling Merchant** após derrotar **Skeletron** (35 Gold).",
      note: "**Melhor custo-benefício Pré-Hardmode** (40% FP por 0 RNG de quests — fica só atrás da Golden Rod!)."
    },
    {
      id: "hotline-fishing-hook",
      name: "Hotline Fishing Hook",
      namePt: "Anzol Linha Quente",
      sprite: "Hotline_Fishing_Hook.png",
      wikiPage: "Hotline Fishing Hook",
      power: 45,
      phase: "Hardmode",
      biome: null,
      lava: true,
      dropRate: "Angler (75ª HM / 1/75)",
      source: "Recompensa do Angler no **Hardmode**: garantida na **75ª quest** (1/75 após a 25ª).",
      note: "Pesca direto na **Lava com isca comum**! Na prática, o **Lavaproof Tackle Bag** + Golden Rod (50%) supera ela."
    },
    {
      id: "golden-fishing-rod",
      name: "Golden Fishing Rod",
      namePt: "Vara de Pesca Dourada",
      sprite: "Golden_Fishing_Rod.png",
      wikiPage: "Golden Fishing Rod",
      power: 50,
      phase: "Pre-Hardmode",
      biome: null,
      lava: false,
      dropRate: "Angler (30ª quest 100%)",
      source: "Recompensa **garantida** na **30ª quest do Angler** (por personagem).",
      note: "Melhor vara do jogo (**50% FP**). Combine com **Lavaproof Tackle Bag** para pescar em Água, Mel e Lava no máximo!"
    }
  ];

  const BAITS = [
    {
      id: "apprentice-bait",
      name: "Apprentice Bait",
      namePt: "Isca de Aprendiz",
      sprite: "Apprentice_Bait.png",
      wikiPage: "Apprentice Bait",
      power: 15,
      lava: false,
      dropRate: "Quests / Caixas",
      source: "Recompensa inicial de quests do Angler, Wooden e Iron Crates."
    },
    {
      id: "firefly",
      name: "Firefly",
      namePt: "Vagalume",
      sprite: "Firefly.png",
      wikiPage: "Firefly",
      power: 20,
      lava: false,
      dropRate: "Rede (Noite)",
      source: "Capturado à noite na Floresta com Bug Net (muitos em noites calmas)."
    },
    {
      id: "worm",
      name: "Worm",
      namePt: "Minhoca",
      sprite: "Worm.png",
      wikiPage: "Worm",
      power: 25,
      lava: false,
      dropRate: "Chuva / Pedras",
      source: "Quebrando pedras/arbustos e principalmente durante **Chuva** na superfície. Usada para craftar **Enchanted Nightcrawler**!"
    },
    {
      id: "journeyman-bait",
      name: "Journeyman Bait",
      namePt: "Isca de Viajante",
      sprite: "Journeyman_Bait.png",
      wikiPage: "Journeyman Bait",
      power: 30,
      lava: false,
      dropRate: "Quests / Caixas",
      source: "Quests do Angler, Iron/Mythril e Golden/Titanium Crates."
    },
    {
      id: "enchanted-nightcrawler",
      name: "Enchanted Nightcrawler",
      namePt: "Minhoca Encantada",
      sprite: "Enchanted_Nightcrawler.png",
      wikiPage: "Enchanted Nightcrawler",
      power: 35,
      lava: false,
      dropRate: "Craft (Worm + Star)",
      source: "1× Worm + 1× Fallen Star (à mão). **Melhor isca barata do jogo!**"
    },
    {
      id: "master-bait",
      name: "Master Bait",
      namePt: "Isca Mestre",
      sprite: "Master_Bait.png",
      wikiPage: "Master Bait",
      power: 50,
      lava: false,
      dropRate: "Quests / Golden Crate",
      source: "Recompensa do Angler e caixas raras (Golden/Titanium/Bioma). Guarde para **Chuva/Pico** ou **Sonar + Crate Potion**!"
    },
    {
      id: "hell-butterfly",
      name: "Hell Butterfly",
      namePt: "Borboleta do Inferno",
      sprite: "Hell_Butterfly.png",
      wikiPage: "Hell Butterfly",
      power: 15,
      lava: true,
      dropRate: "Submundo (Lava Net)",
      source: "Capturada no Submundo com **Lavaproof Bug Net** ou **Golden Bug Net**. Permite pescar em Lava com vara comum!"
    },
    {
      id: "lavafly",
      name: "Lavafly",
      namePt: "Mosca de Lava",
      sprite: "Lavafly.png",
      wikiPage: "Lavafly",
      power: 25,
      lava: true,
      dropRate: "Submundo (Lava Net)",
      source: "Capturada no Submundo com **Lavaproof Bug Net** ou **Golden Bug Net**. Boa isca de lava intermediária."
    },
    {
      id: "magma-snail",
      name: "Magma Snail",
      namePt: "Caracol de Magma",
      sprite: "Magma_Snail.png",
      wikiPage: "Magma Snail",
      power: 35,
      lava: true,
      dropRate: "Submundo (Lava Net)",
      source: "Melhor isca de lava natural (35% FP). Use para conseguir o **Lavaproof Fishing Hook** na primeira Obsidian Crate!"
    },
    {
      id: "truffle-worm",
      name: "Truffle Worm",
      namePt: "Minhoca de Trufa",
      sprite: "Truffle_Worm.png",
      wikiPage: "Truffle Worm",
      power: 666,
      lava: false,
      dropRate: "Cogumelo Subt. (HM)",
      source: "Capturada no **Glowing Mushroom subterrâneo (Hardmode)** com Bug Net. **Use Guide to Critter Companionship** para não matá-la!",
      note: "Ao pescar no **Oceano** com ela, invoca imediatamente o **Duke Fishron**!"
    }
  ];

  const GEAR = [
    {
      id: "angler-armor-hat",
      name: "Angler Hat",
      namePt: "Chapéu do Pescador",
      sprite: "Angler_Hat.png",
      wikiPage: "Angler armor",
      category: "Armadura",
      bonus: "+5 Poder de Pesca",
      phase: "Pre-Hardmode",
      dropRate: "Angler (10ª quest 100%)",
      source: "Recompensa garantida na **10ª quest do Angler** (por personagem).",
      note: "Guarde no Loadout **F3** junto com Vest e Pants (+15 FP total)."
    },
    {
      id: "angler-armor-vest",
      name: "Angler Vest",
      namePt: "Colete do Pescador",
      sprite: "Angler_Vest.png",
      wikiPage: "Angler armor",
      category: "Armadura",
      bonus: "+5 Poder de Pesca",
      phase: "Pre-Hardmode",
      dropRate: "Angler (15ª quest 100%)",
      source: "Recompensa garantida na **15ª quest do Angler**.",
      note: "Set completo (Hat + Vest + Pants) soma **+15 FP**."
    },
    {
      id: "angler-armor-pants",
      name: "Angler Pants",
      namePt: "Calça do Pescador",
      sprite: "Angler_Pants.png",
      wikiPage: "Angler armor",
      category: "Armadura",
      bonus: "+5 Poder de Pesca",
      phase: "Pre-Hardmode",
      dropRate: "Angler (20ª quest 100%)",
      source: "Recompensa garantida na **20ª quest do Angler**.",
      note: "Combine com **Tackle Bag + Angler Earring + Bobber** no F3!"
    },
    {
      id: "angler-earring",
      name: "Angler Earring",
      namePt: "Brinco do Pescador",
      sprite: "Angler_Earring.png",
      wikiPage: "Angler Earring",
      category: "Acessório",
      bonus: "+10 Poder de Pesca",
      phase: "Pre-Hardmode",
      dropRate: "Angler (1/30)",
      source: "Recompensa aleatória de quests do Angler (1/30). **Ciclo no Shimmer** com Tackle Box e High Test Fishing Line!",
      note: "**ACUMULA** com Angler Tackle Bag e Lavaproof Tackle Bag (+20 FP!)."
    },
    {
      id: "high-test-fishing-line",
      name: "High Test Fishing Line",
      namePt: "Linha Ultra-Resistente",
      sprite: "High_Test_Fishing_Line.png",
      wikiPage: "High Test Fishing Line",
      category: "Acessório",
      bonus: "Linha NUNCA quebra",
      phase: "Pre-Hardmode",
      dropRate: "Angler (1/30)",
      source: "Recompensa de quests do Angler (1/30). **Ciclo no Shimmer**!",
      note: "Sem isso, cada puxada tem chance de quebrar a linha e perder o peixe raro."
    },
    {
      id: "tackle-box",
      name: "Tackle Box",
      namePt: "Caixa de Pesca",
      sprite: "Tackle_Box.png",
      wikiPage: "Tackle Box",
      category: "Acessório",
      bonus: "−5% consumo de isca",
      phase: "Pre-Hardmode",
      dropRate: "Angler (1/30)",
      source: "Recompensa de quests do Angler (1/30). **Ciclo no Shimmer**!",
      note: "Reduz o gasto de Master Bait em conjunto com a Tackle Bag."
    },
    {
      id: "angler-tackle-bag",
      name: "Angler Tackle Bag",
      namePt: "Bolsa do Pescador",
      sprite: "Angler_Tackle_Bag.png",
      wikiPage: "Angler Tackle Bag",
      category: "Acessório",
      bonus: "+10 FP · Nunca quebra · −5% isca",
      phase: "Pre-Hardmode",
      dropRate: "Craft (Oficina)",
      source: "Angler Earring + High Test Fishing Line + Tackle Box na Tinkerer's Workshop.",
      note: "Se conseguir mais 1 Earring (ou via Shimmer), **equipe junto** para **+20 FP**!"
    },
    {
      id: "lavaproof-fishing-hook",
      name: "Lavaproof Fishing Hook",
      namePt: "Anzol à Prova de Lava",
      sprite: "Lavaproof_Fishing_Hook.png",
      wikiPage: "Lavaproof Fishing Hook",
      category: "Acessório",
      bonus: "Pesca em Lava c/ qualquer vara/isca",
      phase: "Pre-Hardmode",
      dropRate: "19% (Obsidian/Hellstone Crate)",
      source: "Obsidian Crates (Pré-HM) ou Hellstone Crates (HM) pescadas em lava (~1/5).",
      note: "Dispensa caçar insetos de lava para sempre — combine na **Lavaproof Tackle Bag**!"
    },
    {
      id: "lavaproof-tackle-bag",
      name: "Lavaproof Tackle Bag",
      namePt: "Bolsa à Prova de Lava",
      sprite: "Lavaproof_Tackle_Bag.png",
      wikiPage: "Lavaproof Tackle Bag",
      category: "Acessório",
      bonus: "+10 FP · Lava · Nunca quebra · −5% isca",
      phase: "Pre-Hardmode",
      dropRate: "Craft (Oficina)",
      source: "Angler Tackle Bag + Lavaproof Fishing Hook na Tinkerer's Workshop.",
      note: "**Melhor acessório de pesca do jogo!** Permite usar a **Golden Fishing Rod** direto na lava."
    },
    {
      id: "fishing-bobber",
      name: "Fishing Bobber",
      namePt: "Boia de Pesca (+Estilos)",
      sprite: "Fishing_Bobber.png",
      wikiPage: "Fishing Bobbers",
      category: "Acessório",
      bonus: "+10 Poder de Pesca",
      phase: "Pre-Hardmode",
      dropRate: "Angler (1/30)",
      source: "Recompensa do Angler (1/30). Craftável em versões luminosas/coloridas (Glowing, Argon, Krypton, Xenon, Lava Moss etc.).",
      note: "Qualquer variante dá **+10 FP** (não acumulam duas boias entre si). Soma com Angler Tackle Bag + Angler Earring!"
    },
    {
      id: "fishing-potion",
      name: "Fishing Potion",
      namePt: "Poção de Pesca",
      sprite: "Fishing_Potion.png",
      wikiPage: "Fishing Potion",
      category: "Poção",
      bonus: "+15 Poder de Pesca (8 min)",
      phase: "Pre-Hardmode",
      dropRate: "Craft (Alquimia)",
      source: "Bottled Water + Crispy Honey Block + Waterleaf (em garrafa ou Alchemy Table).",
      note: "Super barata e obrigatória em qualquer sessão de pesca!"
    },
    {
      id: "crate-potion",
      name: "Crate Potion",
      namePt: "Poção de Caixas",
      sprite: "Crate_Potion.png",
      wikiPage: "Crate Potion",
      category: "Poção",
      bonus: "Caixa: 10% → 25% (4 min)",
      phase: "Pre-Hardmode",
      dropRate: "Craft (Alquimia)",
      source: "Bottled Water + Amber + Moonglow + Shiverthorn + Waterleaf.",
      note: "Multiplica por **2.5×** a chance de qualquer caixa (inclusive Sky, Jungle, Oasis, Frozen, Dungeon e Obsidian!)."
    },
    {
      id: "sonar-potion",
      name: "Sonar Potion",
      namePt: "Poção de Sonar",
      sprite: "Sonar_Potion.png",
      wikiPage: "Sonar Potion",
      category: "Poção",
      bonus: "Mostra o nome do peixe (8 min)",
      phase: "Pre-Hardmode",
      dropRate: "Craft (Alquimia)",
      source: "Bottled Water + Waterleaf + Coral (praia do Oceano).",
      note: "**O segredo dos pros!** Só puxe a linha quando aparecer o nome da caixa ou peixe raro — economiza **~80% de isca**!"
    },
    {
      id: "chum-bucket",
      name: "Chum Bucket",
      namePt: "Balde de Isca",
      sprite: "Chum_Bucket.png",
      wikiPage: "Chum Bucket",
      category: "Consumível",
      bonus: "+11 / +17 / +20 FP (1/2/3 baldes)",
      phase: "Pre-Hardmode",
      dropRate: "Drop Blood Moon (Pesca)",
      source: "Inimigos pescados na Blood Moon (Wandering Eye Fish, Zombie Merman, Blood Eel, etc.).",
      note: "Jogue até **3 baldes** no lago para ganhar **+20 FP** fixos (entra após os multiplicadores de clima/horário)."
    },
    {
      id: "gummy-worm",
      itemId: "gummy-worm",
      name: "Gummy Worm",
      namePt: "Minhoca de Goma",
      sprite: "Gummy_Worm.png",
      wikiPage: "Gummy Worm",
      category: "Buff Shimmer",
      bonus: "+3 FP permanente (1x)",
      phase: "Pre-Hardmode",
      dropRate: "Shimmer (Gold Worm)",
      source: "Jogue 1 **Gold Worm** no **Shimmer** (Aether) e consuma o item.",
      note: "Upgrade permanente de personagem — dura para sempre!"
    },
    {
      id: "shellphone",
      name: "Fish Finder / Shellphone",
      namePt: "Localizador / Shellphone",
      sprite: "Fish_Finder.png",
      wikiPage: "Fish Finder",
      category: "Utilidade",
      bonus: "Mostra FP, Clima e Fase da Lua",
      phase: "Pre-Hardmode",
      dropRate: "Craft (Angler)",
      source: "Fish Finder = Fisherman's Pocket Guide + Weather Radio + Sextant. **Ciclo no Shimmer!**",
      note: "Evolui para **PDA → Cell Phone → Shellphone** (com Demon Conch da lava + Magic Conch do Deserto)!"
    }
  ];

  const RULES = [
    {
      title: "📏 Tamanho do Lago & Coluna Livre",
      desc: "**300+ blocos** conectados de Água ou Lava eliminam penalidade (mínimo 75). No **Mel**, o ideal é **200+** (mín. 50). No **Oceano**, **1.000+**. Atenção: o jogo conta *reto para baixo* a partir da superfície — blocos sólidos boiando **cortam** o tamanho do lago!"
    },
    {
      title: "🌅 Horário, Clima & Lua (Multiplicadores)",
      desc: "**Pico +30%:** 4h30–6h00 (Amanhecer) e 18h00–19h30 (Entardecer). **Chuva +20%**, Nublado +10%, Lua Cheia +10%. **Evite:** 9h00–15h00 (**−20%**) e 21h00–0h30 (**−20%**). **<50 FP total** começa a puxar Lixo (*Old Shoe, Tin Can, Seaweed*)!"
    },
    {
      title: "🧪 Combo Sonar + Crate + Loadout F3",
      desc: "Deixe um **Loadout F3** só para pesca (Angler Set + Lavaproof Tackle Bag + Angler Earring + Bobber). Beba **Sonar + Fishing + Crate Potion** juntos e **ignore** peixes comuns — você multiplica as caixas raras por 3× sem gastar isca!"
    },
    {
      title: "✨ Regra 1.4+ das Caixas & Shimmer",
      desc: "Guardar caixas Pré-Hardmode **NÃO** dá mais minérios de Hardmode — você precisa pescar **novas caixas** no HM! E no **Shimmer**: Caixas HM viram Pré-HM, e os trios do Angler (**Tackle Box ↔ High Test ↔ Earring** e **Sextant ↔ Weather Radio ↔ Pocket Guide**) trocam entre si!"
    }
  ];

  const EASY_VS_TRAP = [
    {
      topic: "Poções de Combate (Expert/Master)",
      trap: "Tentar vencer só no DPS sem buffs",
      easy: "Pescar Endurance, Lifeforce, Wrath/Rage e Summoning",
      why: "10 minutos pescando garantem **+10% DR, +20% HP, +10% dano/crit e +1 minion** para todos os bosses!"
    },
    {
      topic: "Botas de Mobilidade",
      trap: "Caçar Ice Skates + Lava Charm (Terraspark)",
      easy: "Sailfish Boots (Crate) + Frog Leg (pesca) = Amphibian",
      why: "Bem mais rápido de pegar — e em lutas com asas **Amphibian Boots** (+32% subida) é superior!"
    },
    {
      topic: "Lava Charm / Obsidian Rose",
      trap: "Pescar 20+ Obsidian Crates (5% cada)",
      easy: "Farmar Magma Stone (Hellbat) → jogar no Shimmer",
      why: "Converte instantaneamente em **Lava Charm**! Economiza horas de lava fishing."
    },
    {
      topic: "Reaver Shark (Picareta)",
      trap: "Pescar Reaver Shark achando que pula o Pré-HM",
      easy: "Usar Nightmare/Deathbringer Pickaxe normal",
      why: "Nerfada na 1.4: agora tem **59% power** (não minera mais Hellstone!). Só serve como atalho pré-EoW/BoC."
    },
    {
      topic: "Acessórios do Angler / Shellphone",
      trap: "Reclamar de duplicata nas quests",
      easy: "Deixar repetidos no inventário + ciclar no Shimmer",
      why: "1.4.4+ evita repetir o que está com você, e o **Shimmer** transforma duplicatas na peça que falta!"
    },
    {
      topic: "Pesca de Minérios no Início HM",
      trap: "Cavar 300 blocos com picareta fraca",
      easy: "10–15 min de Crate Potion (Mythril/Titanium Crates)",
      why: "Evita quebrar Altares extras (que espalham maldição no mapa) se você quiser manter o mundo limpo!"
    }
  ];

  // 14 Biomes / Liquids / Events with "what you might catch"
  const BIOMES = [
    {
      id: "surface",
      name: "Forest / Surface",
      namePt: "Floresta / Superfície",
      icon: "🌲",
      phase: "Pre-Hardmode",
      biome: null,
      liquid: "Água",
      minTiles: "300+",
      crateIds: ["wooden-crate", "iron-crate", "golden-crate"],
      strategyTip: "Qualquer lago reto de 300 blocos perto da base serve! Ótimo para farmar **Frog Leg**, **Balloon Pufferfish** e caixas gerais.",
      catches: [
        { id: "frog-leg", itemId: null, name: "Frog Leg", namePt: "Perna de Sapo", sprite: "Frog_Leg.png", wikiPage: "Frog Leg", kind: "accessory", phase: "Pre-Hardmode", rarity: "Raro", chance: "~1/100 (50 FP) · 1/50 (100 FP)", biome: null, use: "Ingrediente de **Amphibian Boots**!", note: "Pesca em **qualquer bioma** de água (não só Floresta). +32% vel. subida das asas!" },
        { id: "balloon-pufferfish", itemId: null, name: "Balloon Pufferfish", namePt: "Baiacu Balão", sprite: "Balloon_Pufferfish.png", wikiPage: "Balloon Pufferfish", kind: "accessory", phase: "Pre-Hardmode", rarity: "Raro", chance: "~1/100 (50 FP) · 1/50 (100 FP)", biome: null, use: "Vira **Shiny Red Balloon** no Shimmer!", note: "Atalho excelente para montar **Bundle of Horseshoe Balloons** sem achar ilhas." },
        { id: "zephyr-fish", itemId: null, name: "Zephyr Fish", namePt: "Peixe Zéfiro", sprite: "Zephyr_Fish.png", wikiPage: "Zephyr Fish", kind: "vanity", phase: "Pre-Hardmode", rarity: "Ext. Raro", chance: "~1/400–1/1560", biome: null, use: "Pet raro voador", note: "Pesca em qualquer bioma — puro cosmético para colecionadores." },
        { id: "bass", itemId: null, name: "Bass", namePt: "Robalo", sprite: "Bass.png", wikiPage: "Bass", kind: "food", phase: "Pre-Hardmode", rarity: "Comum", chance: "Comum", biome: null, use: "Cooked Fish (+20 min Well Fed)", note: "Comida básica — com Sonar Potion, ignore para poupar isca." },
        { id: "wooden-crate-ref", itemId: null, name: "Wooden / Iron / Golden Crate", namePt: "Caixas Gerais (HM: Pearlwood/Mythril/Titanium)", sprite: "Wooden_Crate.png", wikiPage: "Crates", kind: "crate", phase: "Pre-Hardmode", rarity: "Caixa", chance: "10% (25% Crate Potion)", biome: null, use: "Barras, botas, iscas e moedas", note: "Veja a seção **Caixas** abaixo para a tabela completa de loot!" }
      ]
    },
    {
      id: "cavern",
      name: "Underground / Cavern",
      namePt: "Subterrâneo / Caverna",
      icon: "🪨",
      phase: "Pre-Hardmode",
      biome: null,
      liquid: "Água",
      minTiles: "300+",
      crateIds: ["wooden-crate", "iron-crate", "golden-crate"],
      strategyTip: "**PARADA OBRIGATÓRIA!** Aqui se pesca **Armored Cavefish** (Endurance Potion = **−10% dano recebido**!). Monte ao lado da **Cavern Pylon / Shimmer**.",
      catches: [
        { id: "armored-cavefish", itemId: null, name: "Armored Cavefish", namePt: "Peixe Blindado das Cavernas", sprite: "Armored_Cavefish.png", wikiPage: "Armored Cavefish", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Incomum", chance: "Comum–Incomum", biome: null, use: "**Endurance Potion** (−10% dano!)", note: "Uma das melhores poções defensivas do jogo — faça estoque para todos os chefes!" },
        { id: "specular-fish", itemId: null, name: "Specular Fish", namePt: "Peixe Especular", sprite: "Specular_Fish.png", wikiPage: "Specular Fish", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Comum", chance: "Comum", biome: null, use: "**Recall Potion** (teleporte instantâneo!)", note: "Mais rápida que Magic Mirror para fugir da morte em Hardmode!" },
        { id: "golden-carp", itemId: null, name: "Golden Carp", namePt: "Carpa Dourada", sprite: "Golden_Carp.png", wikiPage: "Golden Carp", kind: "sell", phase: "Pre-Hardmode", rarity: "Ext. Raro", chance: "Ext. Raro (~1/200)", biome: null, use: "Vende por **10 Gold** cada!", note: "Ótimo lucro rápido no início — venda num NPC com felicidade 75% por até 13.3 Gold." },
        { id: "rockfish", itemId: null, name: "Rockfish", namePt: "Peixe-Rocha (Martelo)", sprite: "Rockfish.png", wikiPage: "Rockfish", kind: "weapon", phase: "Pre-Hardmode", rarity: "Raro", chance: "~1/100 (50 FP)", biome: null, use: "Martelo 70% (melhor Pré-HM)", note: "Também é uma boa arma corpo a corpo inicial (24 dmg, alto knockback)." },
        { id: "stinkfish", itemId: null, name: "Stinkfish", namePt: "Peixe Fedorento", sprite: "Stinkfish.png", wikiPage: "Stinkfish", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Incomum", chance: "Incomum", biome: null, use: "Stink Potion (brincadeira)", note: "Ignorável em runs de combate — use Sonar para pular." }
      ]
    },
    {
      id: "ocean",
      name: "Ocean",
      namePt: "Oceano",
      icon: "🌊",
      phase: "Pre-Hardmode",
      biome: null,
      liquid: "Água",
      minTiles: "1.000+",
      crateIds: ["ocean-crate"],
      strategyTip: "Precisa de **1.000+ blocos** de água. No Hardmode, pescar aqui com **Truffle Worm** invoca o **Duke Fishron**! (Não esqueça o **Guide to Critter Companionship** ao farmar a minhoca.)",
      catches: [
        { id: "reaver-shark", itemId: null, name: "Reaver Shark", namePt: "Tubarão Saqueador", sprite: "Reaver_Shark.png", wikiPage: "Reaver Shark", kind: "tool", phase: "Pre-Hardmode", rarity: "Raro", chance: "~1/100 (50 FP) · 1/50 (100 FP)", biome: null, use: "Picareta **59%** (nerfada 1.4!)", note: "Aviso: NÃO minera mais Hellstone! Só serve antes de matar EoW/BoC." },
        { id: "sawtooth-shark", itemId: null, name: "Sawtooth Shark", namePt: "Tubarão Serra", sprite: "Sawtooth_Shark.png", wikiPage: "Sawtooth Shark", kind: "tool", phase: "Pre-Hardmode", rarity: "Raro", chance: "~1/100 (50 FP)", biome: null, use: "Machado **70%** (ótima serra!)", note: "Melhor machado do Pré-Hardmode — derruba florestas em segundos." },
        { id: "swordfish", itemId: null, name: "Swordfish", namePt: "Peixe-Espada", sprite: "Swordfish.png", wikiPage: "Swordfish", kind: "weapon", phase: "Pre-Hardmode", rarity: "Raro", chance: "~1/100 (50 FP)", biome: null, use: "Lança Melee (19 dmg)", note: "Decente nos primeiros dias antes de Starfury/Blade of Grass." },
        { id: "pink-jellyfish", itemId: null, name: "Pink Jellyfish", namePt: "Água-Viva Rosa", sprite: "Pink_Jellyfish_(bait).png", wikiPage: "Pink Jellyfish (bait)", kind: "bait", phase: "Pre-Hardmode", rarity: "Incomum", chance: "Incomum", biome: null, use: "Isca 20% / Necklace farm", note: "Pesca-se facilmente para abastecer isca ou vender." },
        { id: "duke-fishron-summon", itemId: "shrimpy-truffle", name: "Duke Fishron (Truffle Worm)", namePt: "Invocar Duque Peixe-Dragão", sprite: "Map_Icon_Duke_Fishron.png", wikiPage: "Duke Fishron", kind: "boss", phase: "Hardmode", rarity: "Chefe", chance: "100% com Truffle Worm", biome: null, use: "Dropa **Tsunami, Typhoon, Flairon, Shrimpy Truffle**", note: "Assim que puxar a boia com Truffle Worm no Oceano (HM), o boss nasce na hora!" }
      ]
    },
    {
      id: "jungle",
      name: "Jungle (Surface & Underground)",
      namePt: "Selva",
      icon: "🌴",
      phase: "Pre-Hardmode",
      biome: null,
      liquid: "Água",
      minTiles: "300+",
      crateIds: ["jungle-crate"],
      strategyTip: "Obrigatório para **Summoner** (**Variegated Lardfish** → **Summoning Potion +1 minion!**) e ótimo para pescar **Fiberglass Fishing Pole**, **Feral Claws** e **Boomstick** em Jungle Crates.",
      catches: [
        { id: "variegated-lardfish", itemId: null, name: "Variegated Lardfish", namePt: "Peixe-Toucinho Variado", sprite: "Variegated_Lardfish.png", wikiPage: "Variegated Lardfish", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Incomum", chance: "Comum–Incomum", biome: null, use: "**Summoning Potion** (+1 minion!)", note: "Fundamental para Summoner (e bom DPS grátis para qualquer outra classe!)." },
        { id: "double-cod", itemId: null, name: "Double Cod", namePt: "Bacalhau Duplo", sprite: "Double_Cod.png", wikiPage: "Double Cod", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Incomum", chance: "Incomum", biome: null, use: "**Ammo Reservation Potion** (20% econ.)", note: "Excelente para Ranged (Star Cannon, Chlorophyte Bullets, Holy Arrows)!" },
        { id: "jungle-crate-ref", itemId: null, name: "Jungle / Bramble Crate", namePt: "Caixa da Selva / Sarça", sprite: "Jungle_Crate.png", wikiPage: "Jungle Crate", kind: "crate", phase: "Pre-Hardmode", rarity: "Caixa", chance: "Raro (2.5× c/ Crate Potion)", biome: null, use: "Boomstick, Feral Claws, Anklet, Fiberglass Rod", note: "Salva quando sua Selva veio sem baús bons!" }
      ]
    },
    {
      id: "snow",
      name: "Snow / Tundra",
      namePt: "Neve / Tundra",
      icon: "❄️",
      phase: "Pre-Hardmode",
      biome: null,
      liquid: "Água",
      minTiles: "300+",
      crateIds: ["frozen-crate"],
      strategyTip: "Pesque **Frozen Crates** para **Ice Skates** (Terraspark) e **Frost Minnow** (**Warmth Potion** reduz 30% do dano do Deerclops e Frost Moon!).",
      catches: [
        { id: "frost-minnow", itemId: null, name: "Frost Minnow", namePt: "Peixinho Gelado", sprite: "Frost_Minnow.png", wikiPage: "Frost Minnow", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Incomum", chance: "Incomum", biome: null, use: "**Warmth Potion** (−30% dano de gelo!)", note: "Reduz muito o dano do **Deerclops** e da **Frost Moon**!" },
        { id: "frost-daggerfish", itemId: null, name: "Frost Daggerfish", namePt: "Peixe-Adaga Gelado", sprite: "Frost_Daggerfish.png", wikiPage: "Frost Daggerfish", kind: "weapon", phase: "Pre-Hardmode", rarity: "Incomum", chance: "Pilha (9–20×)", biome: null, use: "Arremesso Ranged (17 dmg, Frostburn)", note: "Arma inicial rápida e sem custo de munição — ótima contra Eye of Cthulhu." },
        { id: "scaly-truffle", itemId: null, name: "Scaly Truffle", namePt: "Trufa Escamosa (Montaria)", sprite: "Scaly_Truffle.png", wikiPage: "Scaly Truffle", kind: "mount", phase: "Hardmode", rarity: "Ext. Raro", chance: "Ext. Raro (Caverna Gelo + Maligno/Hallow)", biome: null, use: "Montaria **Pigron** (voo + corrida)", note: "Só sai em lago de **Neve Subterrânea infectada** (Corrupt/Crimson/Hallow) no Hardmode!" },
        { id: "atlantic-cod", itemId: null, name: "Atlantic Cod", namePt: "Bacalhau do Atlântico", sprite: "Atlantic_Cod.png", wikiPage: "Atlantic Cod", kind: "food", phase: "Pre-Hardmode", rarity: "Comum", chance: "Comum", biome: null, use: "Cooked Fish / Sashimi", note: "Comida barata — pule com Sonar se quiser só caixas." }
      ]
    },
    {
      id: "oasis",
      name: "Desert / Oasis",
      namePt: "Deserto / Oásis",
      icon: "🏜️",
      phase: "Pre-Hardmode",
      biome: null,
      liquid: "Água",
      minTiles: "300+",
      crateIds: ["oasis-crate"],
      strategyTip: "Abra **Oysters** (Ostras) para conseguir **Pink Pearl** → jogue no **Shimmer** para ganhar **Galaxy Pearl (+0.03 Sorte permanente!)**.",
      catches: [
        { id: "oyster", itemId: null, name: "Oyster", namePt: "Ostra (Pérolas!)", sprite: "Oyster.png", wikiPage: "Oyster", kind: "material", phase: "Pre-Hardmode", rarity: "Raro", chance: "Raro (botão direito abre)", biome: null, use: "White / Black / **Pink Pearl** → Shimmer!", note: "Jogue **Pink Pearl** no Shimmer → **Galaxy Pearl (+0.03 Sorte perm.)**!" },
        { id: "flounder", itemId: null, name: "Flounder", namePt: "Linguado", sprite: "Flounder.png", wikiPage: "Flounder", kind: "food", phase: "Pre-Hardmode", rarity: "Comum", chance: "Comum", biome: null, use: "Sashimi (Plenty Satisfied)", note: "Bom buff de comida (+3 def, +7.5% dano) rápido de conseguir." },
        { id: "oasis-crate-ref", itemId: null, name: "Oasis / Mirage Crate", namePt: "Caixa do Oásis / Miragem", sprite: "Oasis_Crate.png", wikiPage: "Oasis Crate", kind: "crate", phase: "Pre-Hardmode", rarity: "Caixa", chance: "Raro (2.5× c/ Crate Potion)", biome: null, use: "**Scarab Rod**, **Magic Conch**, **Bast Statue**, **Dunerider Boots**", note: "Excelente jeito de garantir **Bast Statue** (+5 def na arena) sem achar cabanas!" }
      ]
    },
    {
      id: "sky",
      name: "Floating Island / Sky",
      namePt: "Ilha Flutuante / Céu",
      icon: "☁️",
      phase: "Pre-Hardmode",
      biome: null,
      liquid: "Água",
      minTiles: "300+",
      crateIds: ["sky-crate"],
      strategyTip: "Se o seu mundo não tiver espaço bom ou faltar **Starfury / Shiny Red Balloon / Celestial Magnet / Lucky Horseshoe**, pesque **Sky Crates** aqui!",
      catches: [
        { id: "damselfish", itemId: null, name: "Damselfish", namePt: "Peixe-Donzela", sprite: "Damselfish.png", wikiPage: "Damselfish", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Incomum", chance: "Incomum", biome: null, use: "**Calming Potion** (reduz spawns)", note: "Útil para construir arenas ou farmar em paz no Submundo." },
        { id: "sky-crate-ref", itemId: null, name: "Sky / Azure Crate", namePt: "Caixa do Céu / Azul", sprite: "Sky_Crate.png", wikiPage: "Sky Crate", kind: "crate", phase: "Pre-Hardmode", rarity: "Caixa", chance: "Raro (2.5× c/ Crate Potion)", biome: null, use: "**Starfury**, **Lucky Horseshoe**, **Shiny Red Balloon**, **Celestial Magnet**", note: "Drops idênticos aos Skyware Chests (1/4 cada = 25%!)." }
      ]
    },
    {
      id: "corruption",
      name: "The Corruption",
      namePt: "A Corrupção",
      icon: "🟣",
      phase: "Pre-Hardmode",
      biome: "corruption",
      liquid: "Água",
      minTiles: "300+",
      crateIds: ["corrupt-crate"],
      strategyTip: "**Ebonkoi = Wrath Potion (+10% dano universal!)**. No mundo Carmesim, use a **Dryad no Cemitério (Hardmode)** para comprar Corrupt Seeds e criar um lago artificial!",
      catches: [
        { id: "ebonkoi", itemId: null, name: "Ebonkoi", namePt: "Ebonkoi (Peixe Corrompido)", sprite: "Ebonkoi.png", wikiPage: "Ebonkoi", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Incomum", chance: "Comum–Incomum", biome: "corruption", use: "**Wrath Potion** (+10% dano!)", note: "Essencial para todas as classes em Expert/Master!" },
        { id: "purple-clubberfish", itemId: null, name: "Purple Clubberfish", namePt: "Peixe-Clava Roxo", sprite: "Purple_Clubberfish.png", wikiPage: "Purple Clubberfish", kind: "weapon", phase: "Pre-Hardmode", rarity: "Raro", chance: "~1/100 (50 FP)", biome: "corruption", use: "Espada Melee (35 dmg, alto KB)", note: "Forte no dia 1 antes da Blade of Grass." },
        { id: "toxikarp", itemId: null, name: "Toxikarp", namePt: "Toxikarp", sprite: "Toxikarp.png", wikiPage: "Toxikarp", kind: "weapon", phase: "Hardmode", rarity: "Muito Raro", chance: "~1/200 (HM)", biome: "corruption", use: "Arma Ranged **sem munição** (55 dmg)", note: "Equivalente à Bladetongue na Corrupção — atira bolhas tóxicas contínuas!" }
      ]
    },
    {
      id: "crimson",
      name: "The Crimson",
      namePt: "O Carmesim",
      icon: "🔴",
      phase: "Pre-Hardmode",
      biome: "crimson",
      liquid: "Água",
      minTiles: "300+",
      crateIds: ["crimson-crate"],
      strategyTip: "O bioma de pesca MAIS forte em poções: **Hemopiranha (Rage +10% crit!)** + **Crimson Tigerfish (Heartreach!)**. No mundo Corrupção, crie um lago artificial via Dryad no Cemitério!",
      catches: [
        { id: "hemopiranha", itemId: null, name: "Hemopiranha", namePt: "Hemopiranha", sprite: "Hemopiranha.png", wikiPage: "Hemopiranha", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Incomum", chance: "Comum–Incomum", biome: "crimson", use: "**Rage Potion** (+10% crit!)", note: "Combina perfeitamente com Wrath Potion (NÃO afeta minions)." },
        { id: "crimson-tigerfish", itemId: null, name: "Crimson Tigerfish", namePt: "Peixe-Tigre Carmesim", sprite: "Crimson_Tigerfish.png", wikiPage: "Crimson Tigerfish", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Comum", chance: "Comum", biome: "crimson", use: "**Heartreach Potion** (puxa corações!)", note: "Salva vidas contra **The Destroyer**, **Moon Lord** e eventos!" },
        { id: "bladetongue", itemId: null, name: "Bladetongue", namePt: "Língua de Lâmina", sprite: "Bladetongue.png", wikiPage: "Bladetongue", kind: "weapon", phase: "Hardmode", rarity: "Muito Raro", chance: "~1/200 (HM)", biome: "crimson", use: "Espada Melee (55 dmg + **Ichor!**)", note: "Excelente espada inicial do Hardmode — dispara jato de Ichor grátis ao acertar!" }
      ]
    },
    {
      id: "hallow",
      name: "The Hallow",
      namePt: "O Sagrado (Hallow)",
      icon: "🌈",
      phase: "Hardmode",
      biome: null,
      liquid: "Água",
      minTiles: "300+",
      crateIds: ["hallowed-crate"],
      strategyTip: "**TOP 1 no Hardmode!** Pesca **Prismite** (**Lifeforce Potion = 600 HP!**), **Chaos Fish** (Teleportation) e a **Crystal Serpent** (melhor arma mágica inicial do HM sem farmar Mimics!).",
      catches: [
        { id: "prismite", itemId: null, name: "Prismite", namePt: "Prismita", sprite: "Prismite.png", wikiPage: "Prismite", kind: "potion-fish", phase: "Hardmode", rarity: "Raro", chance: "Incomum–Raro", biome: null, use: "**Lifeforce Potion** (+20% HP → 600!)", note: "Indispensável contra Mecânicos, Plantera, Fishron, Empress e Moon Lord!" },
        { id: "crystal-serpent-ref", itemId: "crystal-serpent", name: "Crystal Serpent", namePt: "Serpente de Cristal", sprite: "Crystal_Serpent.png", wikiPage: "Crystal Serpent", kind: "weapon", phase: "Hardmode", rarity: "Muito Raro", chance: "~1/200 (0.5%)", biome: null, use: "Cajado Mágico S-tier início HM", note: "40 base dmg — se divide em 3–5 fagulhas explosivas! Carrega até Twins/Prime." },
        { id: "chaos-fish", itemId: null, name: "Chaos Fish", namePt: "Peixe do Caos", sprite: "Chaos_Fish.png", wikiPage: "Chaos Fish", kind: "potion-fish", phase: "Hardmode", rarity: "Incomum", chance: "Incomum (Hallow Subt.)", biome: null, use: "**Teleportation Potion** (aleatório)", note: "Só sai no Hallow **subterrâneo** — ótimo para explorar cavernas rápido." },
        { id: "princess-fish", itemId: null, name: "Princess Fish", namePt: "Peixe Princesa", sprite: "Princess_Fish.png", wikiPage: "Princess Fish", kind: "potion-fish", phase: "Hardmode", rarity: "Incomum", chance: "Incomum", biome: null, use: "Love Potion (cosmético)", note: "Ignorável em combate — use Sonar Potion para pular." }
      ]
    },
    {
      id: "dungeon",
      name: "The Dungeon",
      namePt: "A Masmorra (Dungeon)",
      icon: "💀",
      phase: "Pre-Hardmode",
      biome: null,
      liquid: "Água",
      minTiles: "300+",
      crateIds: ["dungeon-crate"],
      strategyTip: "Faltou **Muramasa, Cobalt Shield, Handgun ou Shadow Key** nos baús dourados da Dungeon? Pesque **Dungeon Crates** — cada uma traz uma **Golden Lock Box garantida**!",
      catches: [
        { id: "alchemy-table", itemId: null, name: "Alchemy Table", namePt: "Mesa de Alquimia", sprite: "Alchemy_Table.png", wikiPage: "Alchemy Table", kind: "station", phase: "Pre-Hardmode", rarity: "Raro", chance: "1/300–1/150 (1/3 chance)", biome: null, use: "**33% de não gastar ingredientes** em poções!", note: "Desde 1.4.5+, também dá para pegar via Shimmer jogando Bewitching Table!" },
        { id: "dungeon-crate-ref", itemId: null, name: "Dungeon / Stockade Crate", namePt: "Caixa da Dungeon / Paliçada", sprite: "Dungeon_Crate.png", wikiPage: "Dungeon Crate", kind: "crate", phase: "Pre-Hardmode", rarity: "Caixa", chance: "Raro (2.5× c/ Crate Potion)", biome: null, use: "**Golden Lock Box garantida** (Cobalt Shield, Handgun, Muramasa!)", note: "Também dropa **Bone Welder** e **Shadow Key**!" }
      ]
    },
    {
      id: "lava",
      name: "Lava (Underworld / Cavern)",
      namePt: "Lava (Submundo / Caverna)",
      icon: "🔥",
      phase: "Pre-Hardmode",
      biome: null,
      liquid: "Lava",
      minTiles: "300+",
      crateIds: ["obsidian-crate"],
      strategyTip: "Para pescar na lava use: **1)** Isca de Lava (Hell Butterfly/Lavafly/Magma Snail) com qualquer vara, **2)** **Lavaproof Fishing Hook / Tackle Bag**, ou **3)** **Hotline Fishing Hook**! Pescar na lava é mais lento que água.",
      catches: [
        { id: "obsidifish", itemId: null, name: "Obsidifish", namePt: "Obsidipeixe", sprite: "Obsidifish.png", wikiPage: "Obsidifish", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Comum", chance: "Comum (Lava)", biome: null, use: "**Inferno Potion** + **Return Potion**!", note: "Precisa de 2× Obsidifish + 1× Flarefin Koi para a **Inferno Potion**!" },
        { id: "flarefin-koi", itemId: null, name: "Flarefin Koi", namePt: "Koi Labareda", sprite: "Flarefin_Koi.png", wikiPage: "Flarefin Koi", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Raro", chance: "Raro (Lava)", biome: null, use: "**Inferno Potion** (anel de fogo!)", note: "Queima slimes/Probes/Hungry ao redor automaticamente em chefes!" },
        { id: "demon-conch", itemId: null, name: "Demon Conch", namePt: "Concha Demoníaca", sprite: "Demon_Conch.png", wikiPage: "Demon Conch", kind: "utility", phase: "Pre-Hardmode", rarity: "Muito Raro", chance: "~1/60–1/100 (Lava)", biome: null, use: "Teleporta para o **Submundo**! Parte do **Shellphone**.", note: "Não consome mana nem tem cooldown!" },
        { id: "obsidian-swordfish", itemId: null, name: "Obsidian Swordfish", namePt: "Peixe-Espada de Obsidiana", sprite: "Obsidian_Swordfish.png", wikiPage: "Obsidian Swordfish", kind: "weapon", phase: "Hardmode", rarity: "Muito Raro", chance: "Raro (HM Lava)", biome: null, use: "Lança Melee fortíssima início HM (**70 base dmg!**)", note: "Uma das armas de início do Hardmode com maior dano bruto (aplica Hellfire)." },
        { id: "bottomless-lava-bucket", itemId: null, name: "Bottomless Lava Bucket", namePt: "Balde de Lava Infinito", sprite: "Bottomless_Lava_Bucket.png", wikiPage: "Bottomless Lava Bucket", kind: "utility", phase: "Pre-Hardmode", rarity: "Ext. Raro", chance: "~1/160 (Lava)", biome: null, use: "Lava infinita para arenas/traps", note: "Excelente para farms AFK de Piratas/Invasões!" },
        { id: "lava-absorbant-sponge", itemId: null, name: "Lava Absorbant Sponge", namePt: "Esponja de Lava", sprite: "Lava_Absorbant_Sponge.png", wikiPage: "Lava Absorbant Sponge", kind: "utility", phase: "Pre-Hardmode", rarity: "Ext. Raro", chance: "~1/160 (Lava)", biome: null, use: "Parte da **Ultra Absorbant Sponge**!", note: "Junte com Super Absorbant + Honey Sponge para limpar qualquer líquido!" }
      ]
    },
    {
      id: "honey",
      name: "Honey (Hive)",
      namePt: "Mel (Colmeia)",
      icon: "🍯",
      phase: "Pre-Hardmode",
      biome: null,
      liquid: "Mel",
      minTiles: "200+ (mín. 50)",
      crateIds: [],
      strategyTip: "O mel exige apenas **50 blocos** (ideal **200+**) e **NÃO gera caixas** — é focado em **Honeyfin** (excelente poção de cura Pré-Hardmode!) e na quest **Bumblebee Tuna** (que pode dropar **Bottomless Honey Bucket**!).",
      catches: [
        { id: "honeyfin", itemId: null, name: "Honeyfin", namePt: "Peixe-Mel", sprite: "Honeyfin.png", wikiPage: "Honeyfin", kind: "potion-fish", phase: "Pre-Hardmode", rarity: "Incomum", chance: "Comum no Mel", biome: null, use: "**Cura 120 HP** (melhor que Healing Potion!)", note: "Super forte contra Skeletron, Wall of Flesh e início do Hardmode (+20 HP extra vs Healing Potion comum)!" },
        { id: "bumblebee-tuna-quest", itemId: null, name: "Bumblebee Tuna (Quest)", namePt: "Atum Abelha (Quest Angler)", sprite: "Bumblebee_Tuna.png", wikiPage: "Bumblebee Tuna", kind: "quest", phase: "Pre-Hardmode", rarity: "Quest", chance: "Apenas no dia da quest", biome: null, use: "Libera chance de **Bottomless Honey Bucket**!", note: "Só no dia em que o Angler pedir Bumblebee Tuna há 1/70 chance do balde infinito de mel (pós-10 quests)." }
      ]
    },
    {
      id: "blood-moon",
      name: "Blood Moon Fishing",
      namePt: "Pesca na Blood Moon",
      icon: "🩸",
      phase: "Pre-Hardmode",
      biome: null,
      liquid: "Água",
      minTiles: "300+",
      crateIds: [],
      strategyTip: "Use **Chum Caster** (2× spawn!) + **Sonar Potion** (boia fica vermelha/exclamação!). Monte uma caixa segura de pesca com **buracos de 1 bloco** para atirar nos mobs. **Bloody Tear** invoca o evento à vontade!",
      catches: [
        { id: "bm-chum-caster", itemId: null, name: "Chum Caster", namePt: "Vara Lançador de Isca", sprite: "Chum_Caster.png", wikiPage: "Chum Caster", kind: "rod", phase: "Pre-Hardmode", rarity: "Raro", chance: "12.5% (Wandering Eye Fish / Merman)", biome: null, use: "**2× spawn** de inimigos da Blood Moon!", note: "Pegue antes de começar o farm do Dreadnautilus!" },
        { id: "bm-vampire-frog", itemId: "vampire-frog-staff", name: "Vampire Frog Staff", namePt: "Cajado do Sapo Vampiro", sprite: "Vampire_Frog_Staff.png", wikiPage: "Vampire Frog Staff", kind: "weapon", phase: "Pre-Hardmode", rarity: "Raro", chance: "12.5% (1/8)", biome: null, use: "Melhor minion terrestre Pré-HM!", note: "Drop de Wandering Eye Fish ou Zombie Merman." },
        { id: "bm-blood-rain-bow", itemId: null, name: "Blood Rain Bow", namePt: "Arco Chuva de Sangue", sprite: "Blood_Rain_Bow.png", wikiPage: "Blood Rain Bow", kind: "weapon", phase: "Pre-Hardmode", rarity: "Raro", chance: "12.5% (1/8)", biome: null, use: "Arco Ranged estilo mini-Stormbow Pré-HM", note: "Chove flechas de sangue do céu (ignora tetos baixos se aberto)." },
        { id: "bm-drippler-crippler", itemId: "drippler-crippler", name: "Drippler Crippler", namePt: "Mangual Drippler", sprite: "Drippler_Crippler.png", wikiPage: "Drippler Crippler", kind: "weapon", phase: "Hardmode", rarity: "Raro", chance: "12.5% (Blood Eel)", biome: null, use: "Derrete o **Destroyer** (3.5k–6k+ DPS!)", note: "Drop exclusivo do **Blood Eel** (pesca Blood Moon HM)." },
        { id: "bm-haemorrhaxe", itemId: null, name: "Haemorrhaxe", namePt: "Hemomachado", sprite: "Haemorrhaxe.png", wikiPage: "Haemorrhaxe", kind: "weapon", phase: "Hardmode", rarity: "Raro", chance: "12.5% (Hemogoblin Shark)", biome: null, use: "Machado + Arma Melee (80 dmg)", note: "Drop exclusivo do **Hemogoblin Shark**." },
        { id: "bm-blood-thorn", itemId: null, name: "Blood Thorn", namePt: "Espinho de Sangue", sprite: "Blood_Thorn.png", wikiPage: "Blood Thorn", kind: "weapon", phase: "Hardmode", rarity: "Raro", chance: "12.5% (Hemogoblin Shark)", biome: null, use: "Magia de chão (estilo Vilethorn HM)", note: "Ótimo controle de área contra eventos e Destroyer." },
        { id: "bm-sanguine-staff", itemId: "sanguine-staff", name: "Sanguine Staff", namePt: "Cajado Sanguíneo", sprite: "Sanguine_Staff.png", wikiPage: "Sanguine Staff", kind: "weapon", phase: "Hardmode", rarity: "Chefe", chance: { classic: "50%", expert: "100%", master: "100%" }, biome: null, use: "IA perfeita — carrega até Plantera!", note: "Drop do mini-boss **Dreadnautilus**. **100% garantido no Expert/Master!**" },
        { id: "bm-chum-bucket", itemId: null, name: "Chum Bucket", namePt: "Balde de Isca", sprite: "Chum_Bucket.png", wikiPage: "Chum Bucket", kind: "consumable", phase: "Pre-Hardmode", rarity: "Incomum", chance: "25–100% (mobs Blood Moon)", biome: null, use: "+11 / +17 / +20 FP no lago!", note: "Estacione até 3 baldes para turbinar sessões de caixas!" }
      ]
    }
  ];

  // All 13 Crate pairs (Pre-Hardmode <-> Hardmode)
  const CRATES = [
    {
      id: "wooden-crate",
      preName: "Wooden Crate", preNamePt: "Caixa de Madeira", preSprite: "Wooden_Crate.png",
      hmName: "Pearlwood Crate", hmNamePt: "Caixa de Madeira Perolada", hmSprite: "Pearlwood_Crate.png",
      wikiPage: "Wooden Crate", biome: null, where: "Qualquer água", tier: "Comum",
      hmBonus: "Barras de minério HM (Cobalt/Palladium, Mythril/Orichalcum) + Gold Coins.",
      loot: [
        { name: "Sailfish Boots", itemId: "hermes-boots", sprite: "Sailfish_Boots.png", wikiPage: "Sailfish Boots", rate: "2.5% (1/40)", note: "Mesma vel. da Hermes Boots! Evolui para **Amphibian Boots**." },
        { name: "Tsunami in a Bottle", itemId: null, sprite: "Tsunami_in_a_Bottle.png", wikiPage: "Tsunami in a Bottle", rate: "2.5% (1/40)", note: "Pulo duplo aquático alternativo à Cloud in a Bottle." },
        { name: "Aglet", itemId: null, sprite: "Aglet.png", wikiPage: "Aglet", rate: "2.2% (1/45)", note: "Parte de **Lightning / Terraspark Boots**." },
        { name: "Radar", itemId: null, sprite: "Radar.png", wikiPage: "Radar", rate: "2.2% (1/45)", note: "Parte do **Shellphone**." },
        { name: "Apprentice / Journeyman Bait", itemId: null, sprite: "Apprentice_Bait.png", wikiPage: "Bait", rate: "~14%", note: "Ótimo para sustentar o ciclo inicial de iscas." }
      ]
    },
    {
      id: "iron-crate",
      preName: "Iron Crate", preNamePt: "Caixa de Ferro", preSprite: "Iron_Crate.png",
      hmName: "Mythril Crate", hmNamePt: "Caixa de Mitril", hmSprite: "Mythril_Crate.png",
      wikiPage: "Iron Crate", biome: null, where: "Qualquer água", tier: "Incomum",
      hmBonus: "Minérios/Barras até **Adamantite / Titanium** (boa fonte sem quebrar altares!).",
      loot: [
        { name: "Ginger Beard", itemId: null, sprite: "Ginger_Beard.png", wikiPage: "Ginger Beard", rate: "4%", note: "Vaidade rara." },
        { name: "Tartar Sauce", itemId: null, sprite: "Tartar_Sauce.png", wikiPage: "Tartar Sauce", rate: "5%", note: "Pet Minotauro." },
        { name: "Falcon Blade", itemId: null, sprite: "Falcon_Blade.png", wikiPage: "Falcon Blade", rate: "6.25% (1/16)", note: "Espada Melee super rápida no dia 1 (25 dmg)!" },
        { name: "Sailfish Boots", itemId: "hermes-boots", sprite: "Sailfish_Boots.png", wikiPage: "Sailfish Boots", rate: "5% (1/20)", note: "2× mais chance que na Wooden Crate!" },
        { name: "Tsunami in a Bottle", itemId: null, sprite: "Tsunami_in_a_Bottle.png", wikiPage: "Tsunami in a Bottle", rate: "5% (1/20)", note: "Pulo duplo garantido sem depender de cavernas." },
        { name: "Master Bait", itemId: null, sprite: "Master_Bait.png", wikiPage: "Master Bait", rate: "~10% (2–4×)", note: "Abastece isca de 50% FP!" }
      ]
    },
    {
      id: "golden-crate",
      preName: "Golden Crate", preNamePt: "Caixa Dourada", preSprite: "Golden_Crate.png",
      hmName: "Titanium Crate", hmNamePt: "Caixa de Titânio", hmSprite: "Titanium_Crate.png",
      wikiPage: "Golden Crate", biome: null, where: "Qualquer água", tier: "Muito Raro",
      hmBonus: "Alta chance de barras **Mythril/Orichalcum/Adamantite/Titanium** + **8–20 Gold**!",
      loot: [
        { name: "Hardy Saddle", itemId: null, sprite: "Hardy_Saddle.png", wikiPage: "Hardy Saddle", rate: "10% (1/10)", note: "Montaria Tartaruga (ótima na água!)." },
        { name: "Enchanted Sword", itemId: null, sprite: "Enchanted_Sword.png", wikiPage: "Enchanted Sword", rate: "2% (1/50)", note: "Ingrediente da **Zenith** sem procurar santuário!" },
        { name: "Sundial (Enchanted)", itemId: null, sprite: "Enchanted_Sundial.png", wikiPage: "Enchanted Sundial", rate: "5% (HM Titanium)", note: "Avança 1 dia inteiro (reseta quest do Angler, Solar Eclipse/Blood Moon!)." },
        { name: "Master Bait", itemId: null, sprite: "Master_Bait.png", wikiPage: "Master Bait", rate: "~33% (3–7×)", note: "Enorme retorno de Master Bait!" },
        { name: "Super/Greater Healing Potion", itemId: null, sprite: "Greater_Healing_Potion.png", wikiPage: "Healing Potions", rate: "50% (HM)", note: "Estoque de cura no Hardmode." }
      ]
    },
    {
      id: "ocean-crate",
      preName: "Ocean Crate", preNamePt: "Caixa do Oceano", preSprite: "Ocean_Crate.png",
      hmName: "Seaside Crate", hmNamePt: "Caixa Litorânea", hmSprite: "Seaside_Crate.png",
      wikiPage: "Ocean Crate", biome: null, where: "Oceano (1.000+ blocos)", tier: "Bioma (Raro)",
      hmBonus: "Também inclui minérios/barras Hardmode + chance de **Enchanted Sundial**.",
      loot: [
        { name: "Water Walking Boots", itemId: "terraspark-boots", sprite: "Water_Walking_Boots.png", wikiPage: "Water Walking Boots", rate: "10% (1/10)", note: "Peça-chave das **Terraspark Boots**!" },
        { name: "Flipper", itemId: null, sprite: "Flipper.png", wikiPage: "Flipper", rate: "10% (1/10)", note: "Combina para Diving Gear." },
        { name: "Breathing Reed", itemId: null, sprite: "Breathing_Reed.png", wikiPage: "Breathing Reed", rate: "10% (1/10)", note: "Fôlego estendido debaixo d'água." },
        { name: "Shark Bait", itemId: null, sprite: "Shark_Bait.png", wikiPage: "Shark Bait", rate: "10% (1/10)", note: "Pet Shark Pup." },
        { name: "Inner Tube / Trident", itemId: null, sprite: "Trident.png", wikiPage: "Trident", rate: "10% cada", note: "Trident e bóia de praia (pula direto para cima!)." }
      ]
    },
    {
      id: "jungle-crate",
      preName: "Jungle Crate", preNamePt: "Caixa da Selva", preSprite: "Jungle_Crate.png",
      hmName: "Bramble Crate", hmNamePt: "Caixa de Sarça", hmSprite: "Bramble_Crate.png",
      wikiPage: "Jungle Crate", biome: null, where: "Selva", tier: "Bioma (Raro)",
      hmBonus: "Inclui barras/minérios HM + itens da Selva subterrânea.",
      loot: [
        { name: "Boomstick", itemId: "boomstick", sprite: "Boomstick.png", wikiPage: "Boomstick", rate: "19%", note: "Escopeta S-tier Pré-Hardmode (derrete EoC/BoC!)." },
        { name: "Feral Claws", itemId: "feral-claws", sprite: "Feral_Claws.png", wikiPage: "Feral Claws", rate: "19%", note: "+12% vel. + auto-swing em espadas e chicotes!" },
        { name: "Anklet of the Wind", itemId: "terraspark-boots", sprite: "Anklet_of_the_Wind.png", wikiPage: "Anklet of the Wind", rate: "19%", note: "Peça das **Lightning / Terraspark Boots**!" },
        { name: "Staff of Regrowth", itemId: null, sprite: "Staff_of_Regrowth.png", wikiPage: "Staff of Regrowth", rate: "19%", note: "Indispensável para **farm de ervas/poções** (vira Axe of Regrowth!)." },
        { name: "Fiberglass Fishing Pole", itemId: null, sprite: "Fiberglass_Fishing_Pole.png", wikiPage: "Fiberglass Fishing Pole", rate: "5% (1/20)", note: "Ótima vara 30% FP!" }
      ]
    },
    {
      id: "sky-crate",
      preName: "Sky Crate", preNamePt: "Caixa do Céu", preSprite: "Sky_Crate.png",
      hmName: "Azure Crate", hmNamePt: "Caixa Azul", hmSprite: "Azure_Crate.png",
      wikiPage: "Sky Crate", biome: null, where: "Ilha Flutuante / Céu", tier: "Bioma (Raro)",
      hmBonus: "Inclui barras/minérios HM + loot Skyware.",
      loot: [
        { name: "Starfury", itemId: "starfury", sprite: "Starfury.png", wikiPage: "Starfury", rate: "25% (1/4)", note: "Carrega o início de Melee + ilumina cavernas!" },
        { name: "Shiny Red Balloon", itemId: "bundle-of-horseshoe-balloons", sprite: "Shiny_Red_Balloon.png", wikiPage: "Shiny Red Balloon", rate: "25% (1/4)", note: "Peça do **Bundle of Horseshoe Balloons**!" },
        { name: "Lucky Horseshoe", itemId: "bundle-of-horseshoe-balloons", sprite: "Lucky_Horseshoe.png", wikiPage: "Lucky Horseshoe", rate: "25% (1/4)", note: "Anula dano de queda." },
        { name: "Celestial Magnet", itemId: "celestial-magnet", sprite: "Celestial_Magnet.png", wikiPage: "Celestial Magnet", rate: "25% (1/4)", note: "Essencial para **Mage** (evolui p/ Celestial Cuffs/Emblem)." }
      ]
    },
    {
      id: "corrupt-crate",
      preName: "Corrupt Crate", preNamePt: "Caixa Corrompida", preSprite: "Corrupt_Crate.png",
      hmName: "Defiled Crate", hmNamePt: "Caixa Profanada", hmSprite: "Defiled_Crate.png",
      wikiPage: "Corrupt Crate", biome: "corruption", where: "Corrupção", tier: "Bioma (Raro)",
      hmBonus: "**Defiled Crate:** pode vir **Soul of Night** e **Cursed Flames**!",
      loot: [
        { name: "Band of Starpower", itemId: "band-of-starpower", sprite: "Band_of_Starpower.png", wikiPage: "Band of Starpower", rate: "20% (1/5)", note: "Parte de **Mana Cuffs / Celestial Cuffs**!" },
        { name: "Musket", itemId: null, sprite: "Musket.png", wikiPage: "Musket", rate: "20% (1/5)", note: "Libera o **Arms Dealer** imediatamente!" },
        { name: "Vilethorn", itemId: "vilethorn", sprite: "Vilethorn.png", wikiPage: "Vilethorn", rate: "20% (1/5)", note: "Ótima magia para **Eater of Worlds**!" },
        { name: "Ball O' Hurt", itemId: null, sprite: "Ball_O'_Hurt.png", wikiPage: "Ball O' Hurt", rate: "20% (1/5)", note: "Mangual inicial sólido." },
        { name: "Shadow Orb", itemId: null, sprite: "Shadow_Orb_(item).png", wikiPage: "Shadow Orb (item)", rate: "20% (1/5)", note: "Pet de luz inicial." }
      ]
    },
    {
      id: "crimson-crate",
      preName: "Crimson Crate", preNamePt: "Caixa Carmesim", preSprite: "Crimson_Crate.png",
      hmName: "Hematic Crate", hmNamePt: "Caixa Hemática", hmSprite: "Hematic_Crate.png",
      wikiPage: "Crimson Crate", biome: "crimson", where: "Carmesim", tier: "Bioma (Raro)",
      hmBonus: "**Hematic Crate:** pode vir **Soul of Night** e **Ichor**!",
      loot: [
        { name: "The Undertaker", itemId: null, sprite: "The_Undertaker.png", wikiPage: "The Undertaker", rate: "20% (1/5)", note: "Libera o **Arms Dealer** imediatamente!" },
        { name: "Crimson Rod", itemId: null, sprite: "Crimson_Rod.png", wikiPage: "Crimson Rod", rate: "20% (1/5)", note: "Nuvem de chuva ácida grátis (DPS passivo)." },
        { name: "Panic Necklace", itemId: null, sprite: "Panic_Necklace.png", wikiPage: "Panic Necklace", rate: "20% (1/5)", note: "+100% velocidade ao levar dano (combina com Sweetheart Necklace!)." },
        { name: "The Rotted Fork", itemId: null, sprite: "The_Rotted_Fork.png", wikiPage: "The Rotted Fork", rate: "20% (1/5)", note: "Lança com ótimo knockback contra Brain/Creepers." },
        { name: "Crimson Heart", itemId: null, sprite: "Crimson_Heart_(item).png", wikiPage: "Crimson Heart (item)", rate: "20% (1/5)", note: "Pet de luz inicial." }
      ]
    },
    {
      id: "hallowed-crate",
      preName: "Hallowed Crate", preNamePt: "Caixa Consagrada", preSprite: "Hallowed_Crate.png",
      hmName: "Divine Crate", hmNamePt: "Caixa Divina", hmSprite: "Divine_Crate.png",
      wikiPage: "Hallowed Crate", biome: null, where: "Hallow (Hardmode)", tier: "Bioma (Raro)",
      hmBonus: "**Divine Crate:** contém **Crystal Shard** e **Soul of Light** (ótimo sem descer na caverna!).",
      loot: [
        { name: "Crystal Shard", itemId: null, sprite: "Crystal_Shard.png", wikiPage: "Crystal Shard", rate: "50% (4–10×)", note: "Crafta **Crystal Bullets** (meta contra Mecânicos!)." },
        { name: "Soul of Light", itemId: null, sprite: "Soul_of_Light_(static).png", wikiPage: "Soul of Light", rate: "25% (2–5×)", note: "Crafta **Key of Light** (Daedalus Stormbow!) e asas." },
        { name: "Titanium / Adamantite Ore", itemId: null, sprite: "Titanium_Ore.png", wikiPage: "Hardmode ores", rate: "Alto (HM)", note: "Minérios/barras Hardmode garantidos na tabela geral." }
      ]
    },
    {
      id: "dungeon-crate",
      preName: "Dungeon Crate", preNamePt: "Caixa da Dungeon", preSprite: "Dungeon_Crate.png",
      hmName: "Stockade Crate", hmNamePt: "Caixa da Paliçada", hmSprite: "Stockade_Crate.png",
      wikiPage: "Dungeon Crate", biome: null, where: "Dungeon (pós-Skeletron)", tier: "Bioma (Raro)",
      hmBonus: "Também entrega **Golden Lock Box** + minérios/barras HM.",
      loot: [
        { name: "Golden Lock Box", itemId: null, sprite: "Golden_Lock_Box.png", wikiPage: "Golden Lock Box", rate: "100% (1/1!)", note: "Contém **Cobalt Shield, Muramasa, Handgun, Aqua Scepter, Magic Missile, Valor**!" },
        { name: "Shadow Key", itemId: null, sprite: "Shadow_Key.png", wikiPage: "Shadow Key", rate: "Via Lock Box", note: "Abre todos os Shadow Chests no Submundo (**Hellwing Bow, Flamelash, Sunfury**)." }
      ]
    },
    {
      id: "frozen-crate",
      preName: "Frozen Crate", preNamePt: "Caixa Congelada", preSprite: "Frozen_Crate.png",
      hmName: "Boreal Crate", hmNamePt: "Caixa Boreal", hmSprite: "Boreal_Crate.png",
      wikiPage: "Frozen Crate", biome: null, where: "Neve / Tundra", tier: "Bioma (Raro)",
      hmBonus: "Inclui barras/minérios HM + itens de baús de gelo.",
      loot: [
        { name: "Ice Skates", itemId: "terraspark-boots", sprite: "Ice_Skates.png", wikiPage: "Ice Skates", rate: "16.7% (1/6)", note: "Peça das **Terraspark Boots**!" },
        { name: "Flurry Boots", itemId: "hermes-boots", sprite: "Flurry_Boots.png", wikiPage: "Flurry Boots", rate: "16.7% (1/6)", note: "Equivalente à Hermes Boots." },
        { name: "Blizzard in a Bottle", itemId: "bundle-of-horseshoe-balloons", sprite: "Blizzard_in_a_Bottle.png", wikiPage: "Blizzard in a Bottle", rate: "16.7% (1/6)", note: "Parte do **Bundle of Horseshoe Balloons**!" },
        { name: "Ice Blade / Boomerang", itemId: null, sprite: "Ice_Blade.png", wikiPage: "Ice Blade", rate: "16.7% cada", note: "Ótima espada de projétil no dia 1." }
      ]
    },
    {
      id: "oasis-crate",
      preName: "Oasis Crate", preNamePt: "Caixa do Oásis", preSprite: "Oasis_Crate.png",
      hmName: "Mirage Crate", hmNamePt: "Caixa de Miragem", hmSprite: "Mirage_Crate.png",
      wikiPage: "Oasis Crate", biome: null, where: "Deserto / Oásis", tier: "Bioma (Raro)",
      hmBonus: "Inclui barras/minérios HM + itens do Deserto subterrâneo.",
      loot: [
        { name: "Dunerider Boots", itemId: "hermes-boots", sprite: "Dunerider_Boots.png", wikiPage: "Dunerider Boots", rate: "12.5% (1/8)", note: "Hermes + **super velocidade na areia**!" },
        { name: "Bast Statue", itemId: "bast-statue", sprite: "Bast_Statue.png", wikiPage: "Bast Statue", rate: "12.5% (1/8)", note: "**+5 de defesa** na arena para todos os bosses!" },
        { name: "Magic Conch", itemId: null, sprite: "Magic_Conch.png", wikiPage: "Magic Conch", rate: "12.5% (1/8)", note: "Teleporta para o **Oceano**! Parte do **Shellphone**." },
        { name: "Scarab Fishing Rod", itemId: null, sprite: "Scarab_Fishing_Rod.png", wikiPage: "Scarab Fishing Rod", rate: "12.5% (1/8)", note: "Vara excelente (**30% FP**)." },
        { name: "Ancient Chisel", itemId: null, sprite: "Ancient_Chisel.png", wikiPage: "Ancient Chisel", rate: "12.5% (1/8)", note: "**+25% vel. mineração** (use no Loadout F2!)." }
      ]
    },
    {
      id: "obsidian-crate",
      preName: "Obsidian Crate", preNamePt: "Caixa de Obsidiana", preSprite: "Obsidian_Crate.png",
      hmName: "Hellstone Crate", hmNamePt: "Caixa de Pedra Infernal", hmSprite: "Hellstone_Crate.png",
      wikiPage: "Obsidian Crate", biome: null, where: "Lava (Submundo / Caverna)", tier: "Lava (Raro)",
      hmBonus: "Inclui barras/minérios HM + **Obsidian Lock Box** garantida!",
      loot: [
        { name: "Lavaproof Fishing Hook", itemId: null, sprite: "Lavaproof_Fishing_Hook.png", wikiPage: "Lavaproof Fishing Hook", rate: "19%", note: "Libera pesca em lava com qualquer vara e isca!" },
        { name: "Lava Charm", itemId: "terraspark-boots", sprite: "Lava_Charm.png", wikiPage: "Lava Charm", rate: "5% (1/20)", note: "**Atalho mais rápido:** farme Magma Stone → jogue no **Shimmer**!" },
        { name: "Superheated Blood", itemId: null, sprite: "Superheated_Blood.png", wikiPage: "Superheated Blood", rate: "19%", note: "Montaria **Lava Shark** (imune a lava + voa na água!)." },
        { name: "Obsidian Lock Box", itemId: null, sprite: "Obsidian_Lock_Box.png", wikiPage: "Obsidian Lock Box", rate: "100% (1/1!)", note: "Loot de Shadow Chest: **Hellwing Bow, Flamelash, Sunfury, Dark Lance, Flower of Fire**!" },
        { name: "Flame Waker Boots", itemId: null, sprite: "Flame_Waker_Boots.png", wikiPage: "Flame Waker Boots", rate: "19%", note: "Cosmético de pegadas em chamas." }
      ]
    }
  ];

  const ANGLER = {
    milestones: [
      { quest: "5ª Quest", name: "Fuzzy Carrot", namePt: "Cenoura Felpuda", sprite: "Fuzzy_Carrot.png", wikiPage: "Fuzzy Carrot", note: "Montaria Coelho inicial (mais rápida que caminhar sem botas)." },
      { quest: "10ª Quest", name: "Angler Hat", namePt: "Chapéu do Pescador", sprite: "Angler_Hat.png", wikiPage: "Angler armor", note: "**+5 Poder de Pesca** (por personagem)." },
      { quest: "15ª Quest", name: "Angler Vest", namePt: "Colete do Pescador", sprite: "Angler_Vest.png", wikiPage: "Angler armor", note: "**+5 Poder de Pesca**." },
      { quest: "20ª Quest", name: "Angler Pants", namePt: "Calça do Pescador", sprite: "Angler_Pants.png", wikiPage: "Angler armor", note: "**+5 Poder de Pesca** (Set completo = **+15 FP**!)." },
      { quest: "25ª Quest", name: "Bottomless Water Bucket", namePt: "Balde de Água Infinito", sprite: "Bottomless_Water_Bucket.png", wikiPage: "Bottomless Water Bucket", note: "Garantido desde **1.4.4**! Jogue no **Shimmer** pós-Moon Lord → **Bottomless Shimmer Bucket**!" },
      { quest: "30ª Quest", name: "Golden Fishing Rod", namePt: "Vara de Pesca Dourada", sprite: "Golden_Fishing_Rod.png", wikiPage: "Golden Fishing Rod", note: "**50% Poder de Pesca** — melhor vara do jogo!" },
      { quest: "75ª Quest (HM)", name: "Hotline Fishing Hook", namePt: "Anzol Linha Quente", sprite: "Hotline_Fishing_Hook.png", wikiPage: "Hotline Fishing Hook", note: "45% FP + pesca na **Lava** com isca comum (1/75 após 25ª no HM)." }
    ],
    rngRewards: [
      { name: "Angler Earring", sprite: "Angler_Earring.png", wikiPage: "Angler Earring", rate: "1/30 (3.3%)", req: "Qualquer quest", note: "+10 FP. **Ciclo Shimmer** ↔ High Test ↔ Tackle Box!" },
      { name: "High Test Fishing Line", sprite: "High_Test_Fishing_Line.png", wikiPage: "High Test Fishing Line", rate: "1/30 (3.3%)", req: "Qualquer quest", note: "Linha nunca quebra. **Ciclo Shimmer**!" },
      { name: "Tackle Box", sprite: "Tackle_Box.png", wikiPage: "Tackle Box", rate: "1/30 (3.3%)", req: "Qualquer quest", note: "−5% gasto de isca. **Ciclo Shimmer**!" },
      { name: "Fisherman's Pocket Guide", sprite: "Fisherman's_Pocket_Guide.png", wikiPage: "Fisherman's Pocket Guide", rate: "1/30 (3.3%)", req: "Qualquer quest", note: "Mostra FP. **Ciclo Shimmer** ↔ Weather Radio ↔ Sextant!" },
      { name: "Weather Radio", sprite: "Weather_Radio.png", wikiPage: "Weather Radio", rate: "1/30 (3.3%)", req: "Qualquer quest", note: "Mostra clima. **Ciclo Shimmer**!" },
      { name: "Sextant", sprite: "Sextant.png", wikiPage: "Sextant", rate: "1/30 (3.3%)", req: "Qualquer quest", note: "Mostra fase da Lua. **Ciclo Shimmer**!" },
      { name: "Fishing Bobber", sprite: "Fishing_Bobber.png", wikiPage: "Fishing Bobbers", rate: "1/30 (3.3%)", req: "Qualquer quest", note: "+10 FP extra (acumula com Tackle Bag + Earring!)." },
      { name: "Super Absorbant Sponge", sprite: "Super_Absorbant_Sponge.png", wikiPage: "Super Absorbant Sponge", rate: "1/70 (1.4%)", req: "Pós-10ª (HM)", note: "Seca água infinitamente!" },
      { name: "Golden Bug Net", sprite: "Golden_Bug_Net.png", wikiPage: "Golden Bug Net", rate: "1/80 (1.25%)", req: "Qualquer quest", note: "Captura insetos na lava + quebra arbustos mais rápido." },
      { name: "Fin Wings", sprite: "Fin_Wings.png", wikiPage: "Fin Wings", rate: "1/70 (1.4%)", req: "Pós-10ª (HM)", note: "Asas sólidas grátis no início do Hardmode!" },
      { name: "Bottomless Honey Bucket", sprite: "Bottomless_Honey_Bucket.png", wikiPage: "Bottomless Honey Bucket", rate: "1/70 (1.4%)", req: "Quest Bumblebee Tuna (10+)", note: "Exclusivo do dia em que o Angler pede **Bumblebee Tuna**!" }
    ],
    tips: [
      "**Truque do Baú (múltiplos peixes de quest/dia):** o jogo só bloqueia pescar outro peixe de quest enquanto houver um **no inventário**. Jogue o peixe no **Piggy Bank / Money Trough / Chester** e pesque 4–5 cópias de uma vez!",
      "**Proteção contra duplicatas (1.4.4+):** mantenha as peças de **Fish Finder** e **Tackle Bag** já ganhas no inventário (ou equipadas) para o Angler priorizar as peças que faltam.",
      "**Ciclos do Shimmer:** sobrou repetido? Jogue no Shimmer — `Tackle Box → High Test → Angler Earring` e `Sextant → Weather Radio → Pocket Guide`!",
      "**Contagem por personagem:** os marcos (5ª, 10ª, 15ª, 20ª, 25ª, 30ª, 75ª) são salvos **no personagem**, não no mundo. Use **Enchanted Sundial** ou cama (5× velocidade!) para adiantar o próximo dia (4h30 AM)."
    ]
  };

  // Cross-links shown inside openItemModal(itemId)
  const ITEM_FISHING_HINTS = {
    "hermes-boots": { summary: "Sem sorte em baús subterrâneos? Pesque **Wooden/Iron Crates** (**Sailfish Boots**), **Frozen Crates** (**Flurry Boots**) ou **Oasis Crates** (**Dunerider Boots** — correm mais rápido na areia!).", section: "crates" },
    "cloud-in-a-bottle": { summary: "Alternativa via pesca: **Tsunami in a Bottle** sai em Wooden (2.5%) e Iron Crates (5%) — funciona exatamente como pulo duplo!", section: "crates" },
    "amphibian-boots": { summary: "Feita com **Sailfish Boots** (Wooden/Iron Crates) + **Frog Leg** (pesca rara em qualquer lago de água, ~1/100 a 50 FP).", section: "biomes" },
    "terraspark-boots": { summary: "Todas as peças raras têm origem em pesca: **Water Walking Boots** (Ocean Crate 10%), **Anklet of the Wind** (Jungle Crate 19%), **Ice Skates** (Frozen Crate 16.7%) e **Lava Charm** (Obsidian Crate 5% — ou *Magma Stone no Shimmer*!).", section: "crates" },
    "bundle-of-horseshoe-balloons": { summary: "Pesque **Sky Crates** (**Shiny Red Balloon** e **Lucky Horseshoe**, 25% cada!), **Frozen Crates** (**Blizzard in a Bottle**, 16.7%) ou **Balloon Pufferfish** → Shimmer → Balloon!", section: "crates" },
    "starfury": { summary: "Além das Ilhas Flutuantes, tem **25% de chance** em cada **Sky Crate / Azure Crate** pescada em lagos do céu!", section: "crates" },
    "feral-claws": { summary: "Não achou Ivy Chest? Pesque **Jungle Crates / Bramble Crates** na Selva (**19% de chance** cada!).", section: "crates" },
    "boomstick": { summary: "Também vem em **Jungle Crates / Bramble Crates** (**19% de chance**!).", section: "crates" },
    "celestial-magnet": { summary: "Tem **25% de chance** em cada **Sky Crate / Azure Crate**!", section: "crates" },
    "bast-statue": { summary: "Acabaram as cabanas do Deserto? **Oasis / Mirage Crates** têm **12.5% de chance** de Bast Statue (+5 def na arena!).", section: "crates" },
    "band-of-starpower": { summary: "No Pré-HM, vem em **Corrupt Crates** (20% cada!).", section: "crates" },
    "vilethorn": { summary: "Também dropa em **Corrupt Crates** (20% cada!).", section: "crates" },
    "crystal-serpent": { summary: "Pescada exclusivamente no bioma **Hallow (Hardmode)** (~1/200). Use **Sonar + Fishing Potion** no pico (4h30/18h)!", section: "biomes" },
    "sanguine-staff": { summary: "Drop do **Dreadnautilus** (pesca na **Blood Moon Hardmode**: 50% Clássico / **100% Expert+**). Use **Chum Caster** para 2× spawn!", section: "bloodlava" },
    "drippler-crippler": { summary: "Drop do **Blood Eel** (12.5%), pescado durante **Blood Moon Hardmode**!", section: "bloodlava" },
    "vampire-frog-staff": { summary: "Drop de **Wandering Eye Fish** ou **Zombie Merman** (12.5%), pescados na **Blood Moon**!", section: "bloodlava" },
    "endurance-potion": { summary: "Usa **Armored Cavefish** (pescado no **Subterrâneo / Caverna**).", section: "biomes" },
    "lifeforce-potion": { summary: "Usa **Prismite** (pescado no **Hallow Hardmode**).", section: "biomes" },
    "wrath-potion": { summary: "Usa **Ebonkoi** (pescado na **Corrupção**).", section: "biomes" },
    "rage-potion": { summary: "Usa **Hemopiranha** (pescado no **Carmesim**).", section: "biomes" },
    "summoning-potion": { summary: "Usa **Variegated Lardfish** (pescado na **Selva**).", section: "biomes" },
    "heartreach-potion": { summary: "Usa **Crimson Tigerfish** (pescado no **Carmesim**).", section: "biomes" },
    "inferno-potion": { summary: "Usa **Flarefin Koi + 2× Obsidifish** (ambos pescados na **Lava**!).", section: "bloodlava" },
    "gummy-worm": { summary: "Upgrade permanente (**+3 Poder de Pesca**)! Jogue 1 **Gold Worm** no Shimmer.", section: "sim" },
    "bottomless-shimmer-bucket": { summary: "Garanta o **Bottomless Water Bucket** na **25ª quest do Angler** (1.4.4+) e jogue no Shimmer pós-Moon Lord!", section: "angler" }
  };

  // Build quick checklist & lookup index
  const ALL_CHECKLIST_IDS = [
    ...RODS.map((r) => r.id),
    ...GEAR.filter((g) => g.category === "Armadura" || g.category === "Acessório" || g.id === "gummy-worm" || g.id === "shellphone").map((g) => g.id),
    "frog-leg", "balloon-pufferfish", "ms-bottomless-water-bucket", "demon-conch", "bottomless-lava-bucket", "lava-absorbant-sponge"
  ];

  D.FISHING = {
    RODS,
    BAITS,
    GEAR,
    RULES,
    EASY_VS_TRAP,
    BIOMES,
    CRATES,
    ANGLER,
    ITEM_FISHING_HINTS,
    ALL_CHECKLIST_IDS
  };
})();
