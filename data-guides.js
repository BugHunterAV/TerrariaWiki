(function () {
  "use strict";
  const D = window.TERRARIA_DATA;

  const STAGES = [
    {
      id: "king-slime", shortTitle: "King Slime", title: "King Slime", subtitle: "Pré-Boss · Chefe Opcional",
      phase: "Pre-Hardmode", optional: true, inEssential: false, inOriginalPrint: true,
      bosses: [{ name: "King Slime", namePt: "Rei Geleia", sprite: "Map_Icon_King_Slime.png" }],
      ammo: "Frostburn Arrows (alvo único)", mountId: "slimy-saddle",
      bossStats: { hp: { classic: 2000, expert: 2800, master: 3570 }, defense: "10", avgDef: 10, immunities: "Poison, Confused, Bleeding, Shimmering", ichorImmune: false, summon: "Slime Crown / Chuva de Slimes (150 slimes)" },
      keyDrops: ["slimy-saddle"],
      arenaTip: "Corda/plataforma de 25 blocos. Use **Slimy Saddle** depois para queda rápida!",
      strategy: {
        killOrder: "Alvo único! Foque no King Slime e ignore os slimes azuis pequenos (ou empurre com Flaming Mace).",
        safeTactic: "Suba numa **corda de 25–30 blocos** ou plataforma elevada e atire para baixo. Se ele teleportar até você, desça/salte para uma plataforma lateral.",
        arenaSetup: "2 linhas de plataformas de madeira + Fogueira + Girassol + Bast Statue.",
        flaskOrSupport: "Shurikens, Throwing Knives ou Grenades (Demolitionist) derretem ele no dia 1.",
        easyVsMeta: "Pule minerar Gold Armor usando Pumpkin Armor (Cactus no Shimmer) ou corra direto para Starfury em ilhas flutuantes."
      },
      builds: {
        melee: { armor: ["gold-armor", "platinum-armor"], armorDef: 20, primaryWeaponId: "starfury", weapons: ["starfury", "gold-broadsword", "flaming-mace", "amazon"], accessories: ["hermes-boots", "cloud-in-a-bottle", "band-of-regeneration", "feral-claws", "magiluminescence"], note: "Starfury (ilha #2 garantida) carrega o início!" },
        mage: { armor: ["jungle-armor"], armorDef: 17, primaryWeaponId: "diamond-staff", weapons: ["diamond-staff", "ruby-staff"], accessories: ["hermes-boots", "cloud-in-a-bottle", "band-of-starpower", "celestial-magnet", "magiluminescence"], note: "Jungle Armor dá para pegar sem matar chefe!" },
        ranged: { armor: ["fossil-armor", "platinum-armor"], armorDef: 13, primaryWeaponId: "gold-bow", weapons: ["gold-bow", "minishark", "boomstick"], accessories: ["hermes-boots", "cloud-in-a-bottle", "shark-tooth-necklace", "magiluminescence", "band-of-regeneration"], note: "Frostburn Arrows quase dobram seu DPS!" },
        summoner: { armor: ["flinx-fur-coat", "platinum-armor"], armorDef: 11, primaryWeaponId: "flinx-staff", weapons: ["snapthorn", "flinx-staff", "abigails-flower"], accessories: ["hermes-boots", "cloud-in-a-bottle", "feral-claws", "shark-tooth-necklace", "magiluminescence"], note: "Flinx Fur Coat (+1 minion) + elmo/calça Platina." }
      }
    },
    {
      id: "eye-of-cthulhu", shortTitle: "Eye of Cthulhu", title: "Eye of Cthulhu", subtitle: "Primeiro Chefe Essencial",
      phase: "Pre-Hardmode", optional: false, inEssential: true, inOriginalPrint: false,
      bosses: [{ name: "Eye of Cthulhu", namePt: "Olho de Cthulhu", sprite: "Map_Icon_Eye_of_Cthulhu_(first_form).png" }],
      ammo: "Frostburn Arrows · Silver Bullets", mountId: "slimy-saddle",
      bossStats: { hp: { classic: 2800, expert: 3640, master: 4641 }, defense: "P1: 12 · P2: 0", avgDef: 6, immunities: "Confused (vulnerável a Ichor/Fogo/Gelo)", ichorImmune: false, summon: "Suspicious Looking Eye (à noite) / natural (≥200 HP)" },
      keyDrops: ["shield-of-cthulhu"],
      arenaTip: "Corra em linha reta na fase 2! **Gravitation Potion** quebra os dashes dele.",
      strategy: {
        killOrder: "Limpe os Servants of Cthulhu para pegar corações grátis; na fase 2 ele perde defesa (0 def!).",
        safeTactic: "Corra continuamente para um lado com **Hermes Boots** (ou use **Gravitation Potion** caindo na diagonal pelo céu). No Expert+, nunca pule este boss — o **Shield of Cthulhu** é ouro!",
        arenaSetup: "Passarela plana longa ou 2–3 plataformas (2 telas de largura) + Fogueira + Girassol + Heart Lantern.",
        flaskOrSupport: "Poções Ironskin + Regeneration + Swiftness + comida. Pegue Vital Crystal/Arcane Crystal no Shimmer se já tiver!",
        easyVsMeta: "Boomstick ou Starfury + Frostburn Arrows derrubam ele em menos de 1 minuto."
      },
      builds: {
        melee: { armor: ["platinum-armor", "gold-armor"], armorDef: 20, primaryWeaponId: "starfury", weapons: ["starfury", "amazon", "flaming-mace"], accessories: ["hermes-boots", "cloud-in-a-bottle", "band-of-regeneration", "feral-claws", "magiluminescence"], note: "Starfury ou Amazon mantêm distância segura na fase 2." },
        mage: { armor: ["jungle-armor"], armorDef: 17, primaryWeaponId: "diamond-staff", weapons: ["diamond-staff", "ruby-staff"], accessories: ["hermes-boots", "cloud-in-a-bottle", "band-of-starpower", "celestial-magnet", "magiluminescence"], note: "Jungle Armor resolve mana e dá 12% crit." },
        ranged: { armor: ["fossil-armor", "platinum-armor"], armorDef: 13, primaryWeaponId: "boomstick", weapons: ["boomstick", "minishark", "gold-bow"], accessories: ["hermes-boots", "cloud-in-a-bottle", "shark-tooth-necklace", "magiluminescence", "band-of-regeneration"], note: "Boomstick derrete de perto; Minishark para manter distância." },
        summoner: { armor: ["flinx-fur-coat", "platinum-armor"], armorDef: 11, primaryWeaponId: "flinx-staff", weapons: ["snapthorn", "flinx-staff", "abigails-flower"], accessories: ["hermes-boots", "cloud-in-a-bottle", "feral-claws", "shark-tooth-necklace", "magiluminescence"], note: "Snapthorn aplica Veneno + velocidade nos minions." }
      }
    },
    {
      id: "evil-boss", shortTitle: "EoW / BoC", title: "Eater of Worlds / Brain", subtitle: "Chefe do Bioma Maligno",
      phase: "Pre-Hardmode", optional: false, inEssential: true, inOriginalPrint: false,
      bosses: [
        { name: "Eater of Worlds", namePt: "Devorador de Mundos", sprite: "Map_Icon_Eater_of_Worlds.png" },
        { name: "Brain of Cthulhu", namePt: "Cérebro de Cthulhu", sprite: "Map_Icon_Brain_of_Cthulhu.png" }
      ],
      ammo: "Jester's Arrows (EoW) · Silver Bullets (BoC)", mountId: "slimy-saddle",
      bossStats: { hp: { classic: 10050, expert: 15120, master: 19296 }, defense: "EoW: 2–10 · BoC: 14 (Creepers: 10)", avgDef: 8, immunities: "Confused, Bleeding (EoW: vuln. a Fogo/Gelo/Pierce)", ichorImmune: false, summon: "Worm Food / Bloody Spine · quebrar 3 Orbes/Corações" },
      keyDrops: ["worm-scarf", "brain-of-confusion"],
      arenaTip: "EoW: **lute subterrâneo**! Brain: **Hunter Potion** e minions só travam no REAL.",
      strategy: {
        killOrder: "Brain: mate os 20 Creepers primeiro. EoW: acerte de frente em linha reta para perfurar vários segmentos sem dividir demais.",
        safeTactic: "EoW na superfície cospe MUITO Vile Spit no Expert+ — **lute sempre subterrâneo**! No Brain fase 2, use **Hunter Potion** (só o real brilha!) + arma com knockback.",
        arenaSetup: "Arena cavada no subterrâneo do bioma maligno com 2–3 plataformas + Fogueira + Heart Lantern.",
        flaskOrSupport: "Grenades e **Spiky Balls** (Goblin Army) trituram EoW e Creepers!",
        easyVsMeta: "Mesmo se perder, as Escamas/Amostras dos segmentos/Creepers já liberam a picareta Nightmare/Deathbringer!"
      },
      builds: {
        melee: { armor: ["platinum-armor", "gold-armor"], armorDef: 20, primaryWeaponId: "blade-of-grass", weapons: ["blade-of-grass", "blood-butcherer", "starfury"], accessories: ["hermes-boots", "cloud-in-a-bottle", "feral-claws", "magiluminescence", "band-of-regeneration", "shield-of-cthulhu"], note: "Blade of Grass perfura segmentos (300+ DPS no EoW!)." },
        mage: { armor: ["jungle-armor", "wizard-hat"], armorDef: 17, primaryWeaponId: "demon-scythe", weapons: ["vilethorn", "demon-scythe", "diamond-staff"], accessories: ["hermes-boots", "cloud-in-a-bottle", "mana-flower", "band-of-starpower", "magiluminescence", "shield-of-cthulhu"], note: "Vilethorn acerta vários segmentos através da parede!" },
        ranged: { armor: ["fossil-armor"], armorDef: 13, primaryWeaponId: "boomstick", weapons: ["boomstick", "minishark", "gold-bow"], accessories: ["hermes-boots", "cloud-in-a-bottle", "shark-tooth-necklace", "magiluminescence", "band-of-regeneration", "shield-of-cthulhu"], note: "Jester's Arrows = infinito pierce no EoW!" },
        summoner: { armor: ["flinx-fur-coat", "gold-armor"], armorDef: 11, primaryWeaponId: "vampire-frog-staff", weapons: ["snapthorn", "vampire-frog-staff", "flinx-staff"], accessories: ["hermes-boots", "cloud-in-a-bottle", "feral-claws", "shark-tooth-necklace", "magiluminescence", "shield-of-cthulhu"], note: "Minions sempre travam no Brain REAL na fase 2!" }
      }
    },
    {
      id: "queen-bee", shortTitle: "Queen Bee", title: "Queen Bee", subtitle: "Selva · Opcional (Alto Valor!)",
      phase: "Pre-Hardmode", optional: true, inEssential: false, inOriginalPrint: false,
      bosses: [{ name: "Queen Bee", namePt: "Abelha Rainha", sprite: "Map_Icon_Queen_Bee.png" }],
      ammo: "Frostburn Arrows · Silver Bullets", mountId: "slimy-saddle",
      bossStats: { hp: { classic: 3400, expert: 4760, master: 6069 }, defense: "8 (Exp+: sobe até 28 c/ HP baixo)", avgDef: 16, immunities: "Poison, Confused, Bleeding", ichorImmune: false, summon: "Abeemination (Selva) / quebrar Larva na Colmeia" },
      keyDrops: ["the-bees-knees", "beenade", "hive-pack", "bee-armor"],
      arenaTip: "Lute **dentro da Colmeia subterrânea** (enraivece na superfície!). Use a poça de Mel.",
      strategy: {
        killOrder: "Limpe as abelhinhas ao redor; use dash do Shield of Cthulhu **contra** a investida horizontal dela para ganhar i-frames.",
        safeTactic: "Não suba para a superfície! Limpe o interior de uma Colmeia, faça 2–3 plataformas deixando a poça de **Mel** embaixo e use **Slimy Saddle** (fast-fall) nas investidas rápidas.",
        arenaSetup: "Colmeia subterrânea + Fogueira + Heart Lantern + poça de Mel + Bezoar (se tiver, anula Veneno!).",
        flaskOrSupport: "Poção Ironskin + Regen + Swiftness. Libera **Pygmy Necklace** (Witch Doctor à noite)!",
        easyVsMeta: "Vale MUITO fazer antes do Skeletron: **Beenades + The Bee's Knees + Hive Pack** facilitam Skeletron e WoF."
      },
      builds: {
        melee: { armor: ["shadow-armor", "crimson-armor", "molten-armor"], armorDef: 19, primaryWeaponId: "blade-of-grass", weapons: ["blade-of-grass", "blood-butcherer", "amazon"], accessories: ["hermes-boots", "bundle-of-horseshoe-balloons", "feral-claws", "magiluminescence", "band-of-regeneration", "shield-of-cthulhu"], note: "Shadow Armor 1.4.4+ dá +15% crítico + velocidade!" },
        mage: { armor: ["jungle-armor", "meteor-armor"], armorDef: 17, primaryWeaponId: "space-gun", weapons: ["space-gun", "demon-scythe", "diamond-staff"], accessories: ["hermes-boots", "bundle-of-horseshoe-balloons", "mana-flower", "celestial-magnet", "magiluminescence", "shield-of-cthulhu"], note: "Space Gun + Meteor = 0 mana constante." },
        ranged: { armor: ["fossil-armor", "crimson-armor"], armorDef: 13, primaryWeaponId: "minishark", weapons: ["minishark", "boomstick", "gold-bow"], accessories: ["hermes-boots", "bundle-of-horseshoe-balloons", "shark-tooth-necklace", "magiluminescence", "band-of-regeneration", "shield-of-cthulhu"], note: "Shark Tooth é gigante com Minishark!" },
        summoner: { armor: ["obsidian-armor", "flinx-fur-coat"], armorDef: 15, primaryWeaponId: "vampire-frog-staff", weapons: ["snapthorn", "vampire-frog-staff", "flinx-staff"], accessories: ["hermes-boots", "bundle-of-horseshoe-balloons", "feral-claws", "shark-tooth-necklace", "magiluminescence", "shield-of-cthulhu"], note: "Obsidian Armor já dá para fazer com Escamas/Amostras!" }
      }
    },
    {
      id: "deerclops", shortTitle: "Deerclops", title: "Deerclops", subtitle: "Neve · Opcional (Não Desaparece!)",
      phase: "Pre-Hardmode", optional: true, inEssential: false, inOriginalPrint: false,
      bosses: [{ name: "Deerclops", namePt: "Cerviclope", sprite: "Map_Icon_Deerclops.png" }],
      ammo: "Wooden Arrows (Bee's Knees) · Frostburn Arrows", mountId: "slimy-saddle",
      bossStats: { hp: { classic: 7000, expert: 11900, master: 15172 }, defense: "10", avgDef: 10, immunities: "Confused, Shimmering (vuln. a Fogo/Veneno)", ichorImmune: false, summon: "Deer Thing (Neve) / natural em Nevasca à meia-noite" },
      keyDrops: ["bone-helm", "weather-pain", "eye-bone"],
      arenaTip: "Ele **NÃO desaparece quando você morre**! Fique perto das pernas para não ser congelado.",
      strategy: {
        killOrder: "Desvie das ondas de gelo no chão ficando perto ou usando plataforma alta com **Warmth Potion** se quiser menos dano.",
        safeTactic: "Ele fica vivo se você morrer — coloque a **Cama perto da arena** para voltar e terminar! (Não se afaste demais ou ele ignora ataques.)",
        arenaSetup: "Superfície de Neve com 2 plataformas + Fogueira + Heart Lantern + Bast Statue.",
        flaskOrSupport: "Drops sensacionais: **Eye Bone** (Chester = Piggy Bank portátil!), **Weather Pain** e **Bone Helm** (Expert+).",
        easyVsMeta: "Faça com **The Bee's Knees** ou **Volcano** para conseguir Chester cedo."
      },
      builds: {
        melee: { armor: ["molten-armor", "shadow-armor", "crimson-armor"], armorDef: 25, primaryWeaponId: "volcano", weapons: ["volcano", "blade-of-grass", "starfury"], accessories: ["hermes-boots", "bundle-of-horseshoe-balloons", "feral-claws", "magiluminescence", "band-of-regeneration", "shield-of-cthulhu"], note: "Volcano dá dano em área e explode forte!" },
        mage: { armor: ["meteor-armor", "jungle-armor"], armorDef: 16, primaryWeaponId: "space-gun", weapons: ["space-gun", "demon-scythe", "diamond-staff"], accessories: ["hermes-boots", "bundle-of-horseshoe-balloons", "mana-flower", "celestial-magnet", "magiluminescence", "shield-of-cthulhu"], note: "Space Gun + Meteor mantém DPS constante sem parar." },
        ranged: { armor: ["fossil-armor", "crimson-armor"], armorDef: 13, primaryWeaponId: "the-bees-knees", weapons: ["the-bees-knees", "minishark", "beenade"], accessories: ["hermes-boots", "bundle-of-horseshoe-balloons", "stinger-necklace", "magiluminescence", "band-of-regeneration", "hive-pack", "shield-of-cthulhu"], note: "Bee's Knees + Hive Pack derrete o Deerclops!" },
        summoner: { armor: ["obsidian-armor", "bee-armor"], armorDef: 15, primaryWeaponId: "imp-staff", weapons: ["snapthorn", "imp-staff", "vampire-frog-staff"], accessories: ["hermes-boots", "bundle-of-horseshoe-balloons", "pygmy-necklace", "feral-claws", "shark-tooth-necklace", "shield-of-cthulhu"], note: "Imps causam On Fire! constante no Deerclops." }
      }
    },
    {
      id: "skeletron", shortTitle: "Skeletron", title: "Skeletron", subtitle: "Guardião da Dungeon",
      phase: "Pre-Hardmode", optional: false, inEssential: true, inOriginalPrint: false,
      bosses: [{ name: "Skeletron", namePt: "Esqueletron", sprite: "Map_Icon_Skeletron.png" }],
      ammo: "Wooden Arrows (Bee's Knees) · Hellfire Arrows", mountId: "slimy-saddle",
      bossStats: { hp: { classic: 4400, expert: 8800, master: 11220 }, defense: "Cabeça: 10 (+25/mão viva EXP+) · Mãos: 14", avgDef: 18, immunities: "Poison, Confused, Bleeding (vuln. a Fogo/Gelo)", ichorImmune: false, summon: "Fale com Old Man ('Curse') à noite na Dungeon" },
      keyDrops: ["water-bolt", "obsidian-shield", "spinal-tap"],
      arenaTip: "Mate as **DUAS mãos primeiro**! Um **teto sólido pequeno** bloqueia os crânios teleguiados!",
      strategy: {
        killOrder: "OBRIGATÓRIO: mate as **2 mãos primeiro** (no Expert+, cada mão viva soma +25 de defesa na cabeça!).",
        safeTactic: "Truque clássico: um **teto sólido** no meio da arena bloqueia os crânios teleguiados! Ou dê círculos largos / use **trilho de Minecart** no giro.",
        arenaSetup: "3 linhas largas de plataformas na entrada da Dungeon + Fogueira + Heart Lantern + Girassol + Bast Statue.",
        flaskOrSupport: "**Weather Pain** (Deerclops) + **Bone Helm** (Expert) + **Beenades** facilitam absurdamente!",
        easyVsMeta: "Molten Armor (25 def) já pode ser minerada antes! Libera Dungeon (Cobalt Shield, Handgun, Muramasa, Ossos)."
      },
      builds: {
        melee: { armor: ["molten-armor", "shadow-armor", "crimson-armor"], armorDef: 25, primaryWeaponId: "volcano", weapons: ["volcano", "blade-of-grass", "starfury"], accessories: ["amphibian-boots", "bundle-of-horseshoe-balloons", "feral-claws", "magiluminescence", "band-of-regeneration", "shield-of-cthulhu", "bone-helm"], note: "Molten Armor = 25 def + imunidade a fogo!" },
        mage: { armor: ["meteor-armor", "jungle-armor"], armorDef: 16, primaryWeaponId: "space-gun", weapons: ["space-gun", "weather-pain", "demon-scythe"], accessories: ["amphibian-boots", "bundle-of-horseshoe-balloons", "mana-flower", "celestial-magnet", "magiluminescence", "shield-of-cthulhu", "bone-helm"], note: "Weather Pain soma furacão grátis enquanto atira Space Gun!" },
        ranged: { armor: ["fossil-armor", "crimson-armor"], armorDef: 13, primaryWeaponId: "the-bees-knees", weapons: ["the-bees-knees", "beenade", "molten-fury"], accessories: ["amphibian-boots", "bundle-of-horseshoe-balloons", "stinger-necklace", "magiluminescence", "band-of-regeneration", "hive-pack", "shield-of-cthulhu"], note: "Bee's Knees + Hive Pack = foco 100% em desviar!" },
        summoner: { armor: ["obsidian-armor", "bee-armor"], armorDef: 15, primaryWeaponId: "imp-staff", weapons: ["snapthorn", "vampire-frog-staff", "imp-staff"], accessories: ["amphibian-boots", "bundle-of-horseshoe-balloons", "pygmy-necklace", "feral-claws", "shark-tooth-necklace", "bone-helm", "shield-of-cthulhu"], note: "Faça Queen Bee antes para ter Pygmy Necklace!" }
      }
    },
    {
      id: "wall-of-flesh", shortTitle: "Wall of Flesh", title: "Wall of Flesh", subtitle: "Final do Pré-Hardmode",
      phase: "Pre-Hardmode", optional: false, inEssential: true, inOriginalPrint: true,
      bosses: [{ name: "Wall of Flesh", namePt: "Parede de Carne", sprite: "Map_Icon_Wall_of_Flesh.png" }],
      ammo: "Wooden Arrows (Hellwing) · Meteor Shot (Phoenix)", mountId: "slimy-saddle",
      bossStats: { hp: { classic: 8000, expert: 11200, master: 14280 }, defense: "Boca: 12/18 · Olhos: 0/6 (menor def!)", avgDef: 9, immunities: "On Fire!, Hellfire, Confused (vuln. a Ichor/Gelo)", ichorImmune: false, summon: "Jogue Guide Voodoo Doll na lava do Submundo" },
      keyDrops: ["firecracker", "warrior-emblem", "sorcerer-emblem", "ranger-emblem", "summoner-emblem"],
      arenaTip: "Ponte de 1500+ **Planter Boxes** (lava não quebra!) ou **trilho de Minecart**.",
      strategy: {
        killOrder: "Limpe os Hungry primeiro (Night's Edge / Beenades / Hellwing), depois mire nos **Olhos** (0/6 def vs 12/18 na boca!).",
        safeTactic: "Use **Planter Boxes** (Dryad) ou **trilho de Minecart** (libera o slot das Botas!). *(Asphalt NÃO existe no Pré-Hardmode!)*",
        arenaSetup: "Ponte reta cobrindo 40–60% do Submundo sem tetos baixos nos lasers finais. **Obsidian Skin Potion** evita acidentes na lava.",
        flaskOrSupport: "Assim que matar, jogue o **Emblema** errado no **Shimmer** para girar até a sua classe!",
        easyVsMeta: "**Beenades + Hive Pack** ou **Hellwing Bow** (flechas comuns) são bem mais fáceis que farmar estrelas para Star Cannon."
      },
      builds: {
        melee: { armor: ["molten-armor"], armorDef: 25, primaryWeaponId: "nights-edge", weapons: ["nights-edge", "sunfury", "volcano"], accessories: ["terraspark-boots", "bundle-of-horseshoe-balloons", "feral-claws", "obsidian-shield", "magiluminescence", "worm-scarf", "shield-of-cthulhu"], note: "Night's Edge = **900+ DPS** com os Hungry! Reforje grátis no Shimmer." },
        mage: { armor: ["jungle-armor", "meteor-armor"], armorDef: 17, primaryWeaponId: "demon-scythe", weapons: ["flamelash", "water-bolt", "demon-scythe", "weather-pain"], accessories: ["terraspark-boots", "bundle-of-horseshoe-balloons", "mana-flower", "celestial-magnet", "obsidian-shield", "worm-scarf", "shield-of-cthulhu"], note: "Demon Scythe / Flamelash limpam Hungry fácil." },
        ranged: { armor: ["necro-armor"], armorDef: 19, primaryWeaponId: "hellwing-bow", weapons: ["hellwing-bow", "phoenix-blaster", "beenade", "star-cannon"], accessories: ["terraspark-boots", "bundle-of-horseshoe-balloons", "stinger-necklace", "obsidian-shield", "magiluminescence", "hive-pack", "shield-of-cthulhu"], note: "Hellwing Bow usa flechas comuns (pierce infinito!)." },
        summoner: { armor: ["obsidian-armor", "bee-armor"], armorDef: 15, primaryWeaponId: "imp-staff", weapons: ["spinal-tap", "starcrash", "imp-staff"], accessories: ["terraspark-boots", "bundle-of-horseshoe-balloons", "pygmy-necklace", "feral-claws", "stinger-necklace", "bone-helm", "shield-of-cthulhu"], note: "Obsidian + Spinal Tap (ou **Starcrash** 1.4.5+!)." }
      }
    },
    {
      id: "queen-slime", shortTitle: "Queen Slime", title: "Queen Slime", subtitle: "Início Hardmode · Opcional (Alto Valor!)",
      phase: "Hardmode", optional: true, inEssential: false, inOriginalPrint: false,
      bosses: [{ name: "Queen Slime", namePt: "Geleia Rainha", sprite: "Map_Icon_Queen_Slime.png" }],
      ammo: "Crystal Bullets · Ichor/Unholy Arrows", mountId: "gelatinous-pillion",
      bossStats: { hp: { classic: 18000, expert: 28800, master: 36720 }, defense: "26 (P1 & P2)", avgDef: 26, immunities: "Poison, Confused, Bleeding, Shimmering", ichorImmune: false, summon: "Gelatin Crystal (Hallow subterrâneo)" },
      keyDrops: ["crystal-assassin-armor", "gelatinous-pillion", "blade-staff"],
      arenaTip: "Lute numa ponte longa na superfície! Ela **não enraivece** fora do Hallow.",
      strategy: {
        killOrder: "Limpe os slimes voadores na fase 2 para não ficar cercado; use armas rápidas ou piercing.",
        safeTactic: "Reaproveite sua ponte reta da superfície ou **Gravitation Potion** na fase 2. Os 3 drops dela revolucionam o início do Hardmode!",
        arenaSetup: "Passarela longa reta na superfície (1–2 linhas) + Fogueira + Heart Lantern + Bast Statue.",
        flaskOrSupport: "Use a **Dryad no Cemitério** para conseguir **Ichor** cedo se seu mundo for Corrupção!",
        easyVsMeta: "Matar Queen Slime cedo **pula** o farm de minérios Hardmode (Crystal Assassin dá dash!) e entrega **Blade Staff** + **Gelatinous Pillion**."
      },
      builds: {
        melee: { armor: ["titanium-armor", "adamantite-armor", "frost-armor"], armorDef: 49, primaryWeaponId: "shadowflame-knife", weapons: ["shadowflame-knife", "bananarang", "chain-guillotines"], accessories: ["fairy-wings", "amphibian-boots", "warrior-emblem", "power-glove", "star-veil", "worm-scarf", "shield-of-cthulhu"], note: "Shadowflame Knife (43 dmg na 1.4.5!) mantém distância perfeita." },
        mage: { armor: ["adamantite-armor", "titanium-armor"], armorDef: 32, primaryWeaponId: "sky-fracture", weapons: ["crystal-serpent", "sky-fracture", "golden-shower", "nimbus-rod"], accessories: ["fairy-wings", "amphibian-boots", "sorcerer-emblem", "celestial-cuffs", "mana-cloak", "worm-scarf", "shield-of-cthulhu"], note: "Crystal Serpent pesca no próprio Hallow enquanto caça o Cristal!" },
        ranged: { armor: ["frost-armor", "titanium-armor"], armorDef: 43, primaryWeaponId: "onyx-blaster", weapons: ["onyx-blaster", "dart-rifle", "daedalus-stormbow"], accessories: ["fairy-wings", "amphibian-boots", "ranger-emblem", "magic-quiver", "star-veil", "brain-of-confusion", "shield-of-cthulhu"], note: "Onyx Blaster + Crystal Bullets derrete a fase 2!" },
        summoner: { armor: ["spider-armor", "obsidian-armor"], armorDef: 20, primaryWeaponId: "sanguine-staff", weapons: ["sanguine-staff", "cool-whip", "firecracker", "abigails-flower"], accessories: ["fairy-wings", "amphibian-boots", "berserkers-glove", "summoner-emblem", "pygmy-necklace", "star-veil", "shield-of-cthulhu"], note: "Abigail's Flower (5–6 slots + Firecracker) já bate 700–950 DPS!" }
      }
    },
    {
      id: "the-destroyer", shortTitle: "Destroyer", title: "The Destroyer", subtitle: "Chefe Mecânico #1 (Mais Fácil!)",
      phase: "Hardmode", optional: false, inEssential: true, inOriginalPrint: true,
      bosses: [{ name: "The Destroyer", namePt: "O Destruidor", sprite: "Map_Icon_The_Destroyer.png" }],
      ammo: "Cursed Darts (Dart Rifle) · Unholy/Jester's Arrows (Stormbow)", mountId: "gelatinous-pillion",
      bossStats: { hp: { classic: 80000, expert: 120000, master: 153000 }, defense: "Cabeça: 0 · Corpo: 30 · Cauda: 35", avgDef: 30, immunities: "TODOS os debuffs (IMUNE a Ichor/Fogo/Frostbite/Venom!)", ichorImmune: true, summon: "Mechanical Worm (à noite)" },
      keyDrops: ["megashark", "hallowed-armor", "super-star-shooter"],
      arenaTip: "Caixa alta **(~130 blocos acima)** bloqueia lasers do chão! **Imune a Ichor!**",
      strategy: {
        killOrder: "NÃO ignore os **Probes**! Mate-os para dropar corações de vida constantes e impedir cerco.",
        safeTactic: "Plataforma alta (~120–150 blocos) com **blocos sólidos no centro** (bloqueia lasers vindos de baixo). Atenção: **IMUNE a Ichor**, então troque Golden Shower/Flask por dano puro!",
        arenaSetup: "Caixa elevada + **Heartreach Potion** + **Nimbus Rod** + Fogueira + Heart Lantern + Bast Statue.",
        flaskOrSupport: "Faça **Destroyer PRIMEIRO**: libera a **Steampunker** (Blend-O-Matic → **Asphalt** para Twins/Prime) e a **Megashark**!",
        easyVsMeta: "**Holy Arrows no Stormbow foram nerfadas!** Use **Unholy/Jester's Arrows** ou **Dart Rifle/Pistol + Cursed Darts** (5k–8k+ DPS!)."
      },
      builds: {
        melee: { armor: ["frost-armor", "crystal-assassin-armor", "adamantite-armor"], armorDef: 43, primaryWeaponId: "drippler-crippler", weapons: ["drippler-crippler", "shadowflame-knife", "bananarang"], accessories: ["fairy-wings", "amphibian-boots", "warrior-emblem", "power-glove", "star-veil", "worm-scarf", "shield-of-cthulhu"], note: "Drippler Crippler bate **3.500–6.000+ DPS** nos segmentos!" },
        mage: { armor: ["adamantite-armor", "crystal-assassin-armor", "titanium-armor"], armorDef: 32, primaryWeaponId: "meteor-staff", weapons: ["meteor-staff", "nimbus-rod", "tome-of-infinite-wisdom", "crystal-serpent"], accessories: ["fairy-wings", "amphibian-boots", "sorcerer-emblem", "celestial-cuffs", "mana-cloak", "star-veil", "worm-scarf"], note: "Tome of Infinite Wisdom (tornado RMB) + Nimbus Rod derretem ele!" },
        ranged: { armor: ["frost-armor", "crystal-assassin-armor", "titanium-armor"], armorDef: 43, primaryWeaponId: "dart-rifle", weapons: ["dart-rifle", "daedalus-stormbow", "onyx-blaster"], accessories: ["fairy-wings", "amphibian-boots", "ranger-emblem", "magic-quiver", "star-veil", "brain-of-confusion", "shield-of-cthulhu"], note: "Cursed Darts = **5.000–8.000+ DPS**! (Stormbow c/ Unholy = 4k–6.5k!)" },
        summoner: { armor: ["spider-armor", "obsidian-armor"], armorDef: 20, primaryWeaponId: "blade-staff", weapons: ["blade-staff", "sanguine-staff", "cool-whip", "firecracker"], accessories: ["fairy-wings", "amphibian-boots", "berserkers-glove", "summoner-emblem", "pygmy-necklace", "star-veil", "shield-of-cthulhu"], note: "Blade Staff ignora quase toda a defesa do corpo (30→5 def!)." }
      }
    },
    {
      id: "the-twins", shortTitle: "The Twins", title: "The Twins", subtitle: "Chefe Mecânico #2 (Separado!)",
      phase: "Hardmode", optional: false, inEssential: true, inOriginalPrint: false,
      bosses: [
        { name: "Retinazer", namePt: "Retinazer", sprite: "Map_Icon_Retinazer_(first_form).png" },
        { name: "Spazmatism", namePt: "Spazmatism", sprite: "Map_Icon_Spazmatism_(first_form).png" }
      ],
      ammo: "Crystal / Ichor Bullets · Ichor Darts", mountId: "gelatinous-pillion",
      bossStats: { hp: { classic: 43000, expert: 64500, master: 82238 }, defense: "P1: 10 · P2: Ret 20 / Spaz 28", avgDef: 18, immunities: "Poison, Confused, Bleeding (vulnerável a Ichor!)", ichorImmune: false, summon: "Mechanical Eye (à noite)" },
      keyDrops: ["optic-staff", "rainbow-rod", "hallowed-armor"],
      arenaTip: "Mate **Spazmatism (VERDE) primeiro**! Use **Asphalt** ou **Gravitation Potion**.",
      strategy: {
        killOrder: "**REGRA DE OURO:** foque **100% no Spazmatism (chama verde)** até 0 HP antes de jogar Retinazer para a fase 2!",
        safeTactic: "Com **Asphalt** (pós-Destroyer) corra reto fugindo do lança-chamas verde; ou use **Gravitation Potion** alternando cima/baixo no céu!",
        arenaSetup: "Pista reta longa de Asphalt (ou 2 plataformas de céu bem longas) + Fogueira + Heart Lantern + Bast Statue.",
        flaskOrSupport: "Aplique **Ichor (−15 def)**! Diferente do Destroyer, os Twins tomam todos os debuffs principais.",
        easyVsMeta: "**Megashark + Crystal Bullets** (se fez Destroyer antes) ou **Onyx Blaster + Crystal/Ichor** derrubam Spazmatism super rápido."
      },
      builds: {
        melee: { armor: ["frost-armor", "crystal-assassin-armor", "hallowed-armor"], armorDef: 50, primaryWeaponId: "shadowflame-knife", weapons: ["shadowflame-knife", "chain-guillotines", "bananarang"], accessories: ["fairy-wings", "amphibian-boots", "warrior-emblem", "power-glove", "star-veil", "worm-scarf", "shield-of-cthulhu"], note: "Hallowed (Holy Protection) já pode ser feita pós-Destroyer!" },
        mage: { armor: ["adamantite-armor", "crystal-assassin-armor", "hallowed-armor"], armorDef: 32, primaryWeaponId: "sky-fracture", weapons: ["sky-fracture", "golden-shower", "crystal-serpent"], accessories: ["fairy-wings", "amphibian-boots", "sorcerer-emblem", "celestial-cuffs", "mana-cloak", "star-veil", "worm-scarf"], note: "Golden Shower (−15 def) + Sky Fracture (+20% crit nativo!)." },
        ranged: { armor: ["frost-armor", "crystal-assassin-armor", "hallowed-armor"], armorDef: 43, primaryWeaponId: "megashark", weapons: ["megashark", "onyx-blaster", "dart-rifle"], accessories: ["fairy-wings", "amphibian-boots", "ranger-emblem", "magic-quiver", "star-veil", "brain-of-confusion", "shield-of-cthulhu"], note: "Crystal Bullets na Megashark = **1.150 DPS** no Spazmatism!" },
        summoner: { armor: ["spider-armor", "obsidian-armor"], armorDef: 20, primaryWeaponId: "sanguine-staff", weapons: ["sanguine-staff", "blade-staff", "cool-whip", "firecracker"], accessories: ["fairy-wings", "amphibian-boots", "berserkers-glove", "summoner-emblem", "pygmy-necklace", "star-veil", "shield-of-cthulhu"], note: "Sanguine Staff nunca perde o Spazmatism durante os dashes!" }
      }
    },
    {
      id: "skeletron-prime", shortTitle: "Skeletron Prime", title: "Skeletron Prime", subtitle: "Chefe Mecânico #3 (Separado!)",
      phase: "Hardmode", optional: false, inEssential: true, inOriginalPrint: false,
      bosses: [{ name: "Skeletron Prime", namePt: "Esqueletron Alfa", sprite: "Map_Icon_Skeletron_Prime.png" }],
      ammo: "Crystal / Ichor Bullets · Ichor Darts", mountId: "gelatinous-pillion",
      bossStats: { hp: { classic: 28000, expert: 42000, master: 53550 }, defense: "Cabeça: 24 (48 girando!) · Laser: 20 · Saw: 38", avgDef: 26, immunities: "Poison, Confused, Bleeding (vulnerável a Ichor!)", ichorImmune: false, summon: "Mechanical Skull (à noite)" },
      keyDrops: ["hallowed-armor", "durendal", "true-nights-edge"],
      arenaTip: "Quebre o braço **Prime Laser** primeiro! Reaproveite sua pista de **Asphalt**.",
      strategy: {
        killOrder: "Quebre o **Prime Laser** primeiro (única ameaça precisa à distância). Depois foque na cabeça (ou quebre Vice/Saw se atrapalharem).",
        safeTactic: "Voe em círculos amplos ou corra na pista de **Asphalt / Gravitation Potion**. Nunca deixe a cabeça girando encostar em você (48 def e muito dano!).",
        arenaSetup: "Mesma arena dos Twins (Asphalt longa ou 2–3 plataformas aéreas) + Fogueira + Heart Lantern + Bast Statue.",
        flaskOrSupport: "Use **Ichor (−15 def)** (corta quase toda a defesa base dele!) + **Flask of Ichor** para Melee/Chicotes.",
        easyVsMeta: "Pós-Prime, você já pode pegar **Aegis Fruit** (+4 def permanente: Life Fruit no Shimmer) antes da Plantera!"
      },
      builds: {
        melee: { armor: ["hallowed-armor", "frost-armor", "crystal-assassin-armor"], armorDef: 50, primaryWeaponId: "shadowflame-knife", weapons: ["shadowflame-knife", "chain-guillotines", "bananarang"], accessories: ["fairy-wings", "amphibian-boots", "warrior-emblem", "power-glove", "star-veil", "worm-scarf", "shield-of-cthulhu"], note: "Mantenha distância segura com Shadowflame Knife (43 dmg!)." },
        mage: { armor: ["hallowed-armor", "adamantite-armor", "titanium-armor"], armorDef: 31, primaryWeaponId: "sky-fracture", weapons: ["sky-fracture", "golden-shower", "rainbow-rod", "crystal-serpent"], accessories: ["fairy-wings", "amphibian-boots", "sorcerer-emblem", "celestial-cuffs", "mana-cloak", "star-veil", "worm-scarf"], note: "Se matou Twins antes, use Rainbow Rod teleguiado!" },
        ranged: { armor: ["hallowed-armor", "frost-armor", "titanium-armor"], armorDef: 35, primaryWeaponId: "megashark", weapons: ["megashark", "onyx-blaster", "dart-rifle", "super-star-shooter"], accessories: ["fairy-wings", "amphibian-boots", "ranger-emblem", "magic-quiver", "star-veil", "brain-of-confusion", "shield-of-cthulhu"], note: "Megashark + Ichor/Crystal Bullets derrete o Laser e a cabeça." },
        summoner: { armor: ["hallowed-hood", "spider-armor"], armorDef: 27, primaryWeaponId: "blade-staff", weapons: ["blade-staff", "sanguine-staff", "optic-staff", "durendal"], accessories: ["fairy-wings", "amphibian-boots", "berserkers-glove", "summoner-emblem", "pygmy-necklace", "star-veil", "shield-of-cthulhu"], note: "Hallowed Hood + Durendal já desbloqueiam após 1–2 Mecânicos!" }
      }
    },
    {
      id: "plantera", shortTitle: "Plantera", title: "Plantera", subtitle: "Selva Subterrânea (pós-3 Mecânicos)",
      phase: "Hardmode", optional: false, inEssential: true, inOriginalPrint: true,
      bosses: [{ name: "Plantera", namePt: "Plantera", sprite: "Map_Icon_Plantera_(first_form).png" }],
      ammo: "Chlorophyte Bullets (Megashark) · Holy / Ichor Arrows (Shotbow)", mountId: "gelatinous-pillion",
      bossStats: { hp: { classic: 30000, expert: 42000, master: 53550 }, defense: "P1: 36 (72 enraiv.) · P2: 10 (40 enraiv.)", avgDef: 23, immunities: "Poison, Confused, Bleeding (vuln. a Ichor/Fogo/Venom)", ichorImmune: false, summon: "Quebrar Plantera's Bulb na Selva subterrânea" },
      keyDrops: ["leaf-blower", "true-nights-edge"],
      arenaTip: "Câmara gigante com **fosso no fundo** + **OSOGOF Tunnel** ou loop de Teleporters!",
      strategy: {
        killOrder: "Fase 1: gire em círculos contínuos ao redor dela. Fase 2: limpe tentáculos com área/pierce e mantenha distância.",
        safeTactic: "**OSOGOF Tunnel** (túnel reto longo na Selva) ou **2 Teleporters** (~100 blocos) tornam a fase 2 muito segura! Nunca suba para a superfície (ela enraivece!).",
        arenaSetup: "Dinamite uma sala de 1.5–2 telas na Selva subterrânea deixando fosso vazio no fundo para as bolas espinhosas caírem.",
        flaskOrSupport: "Faça **Aegis Fruit** (+4 def permanente no Shimmer!) + **Lifeforce** (600 HP) + **Ichor** (−15 def!).",
        easyVsMeta: "**Hallowed Armor** (Holy Protection) evita cavar Clorofita/Tartaruga! **Terra Blade** é PÓS-Plantera (Mothron!)."
      },
      builds: {
        melee: { armor: ["hallowed-armor", "turtle-armor"], armorDef: 50, primaryWeaponId: "true-nights-edge", weapons: ["true-nights-edge", "true-excalibur", "death-sickle", "yelets", "light-disc"], accessories: ["flame-wings", "amphibian-boots", "charm-of-myths", "fire-gauntlet", "avenger-emblem", "star-veil", "shield-of-cthulhu"], note: "True Night's Edge / True Excalibur: **1.600–1.800+ DPS** na P2!" },
        mage: { armor: ["hallowed-armor", "chlorophyte-armor"], armorDef: 31, primaryWeaponId: "venom-staff", weapons: ["venom-staff", "rainbow-rod", "golden-shower", "nimbus-rod", "tome-of-infinite-wisdom"], accessories: ["flame-wings", "amphibian-boots", "charm-of-myths", "sorcerer-emblem", "avenger-emblem", "star-veil", "shield-of-cthulhu"], note: "Venom Staff acerta todas as presas de média distância!" },
        ranged: { armor: ["hallowed-armor", "chlorophyte-armor"], armorDef: 35, primaryWeaponId: "chlorophyte-shotbow", weapons: ["megashark", "chlorophyte-shotbow", "super-star-shooter"], accessories: ["flame-wings", "amphibian-boots", "charm-of-myths", "ranger-emblem", "magic-quiver", "star-veil", "shield-of-cthulhu"], note: "Megashark + Chlorophyte = modo seguro · Shotbow = mais DPS!" },
        summoner: { armor: ["hallowed-hood", "chlorophyte-visor"], armorDef: 27, primaryWeaponId: "optic-staff", weapons: ["optic-staff", "sanguine-staff", "blade-staff", "durendal"], accessories: ["flame-wings", "amphibian-boots", "berserkers-glove", "summoner-emblem", "pygmy-necklace", "star-veil", "shield-of-cthulhu"], note: "1.4.5+: **Chlorophyte Visor** (+33 def + Leaf Crystal)!" }
      }
    },
    {
      id: "golem", shortTitle: "Golem", title: "Golem", subtitle: "Templo da Selva (Pós-Plantera)",
      phase: "Hardmode", optional: false, inEssential: true, inOriginalPrint: false,
      bosses: [{ name: "Golem", namePt: "Golem", sprite: "Map_Icon_Golem.png" }],
      ammo: "Venom / Holy Arrows · Rocket III (Snowman)", mountId: "witchs-broom",
      bossStats: { hp: { classic: 60000, expert: 90000, master: 114749 }, defense: "Cabeça: 20 · Corpo: 26 · Punhos: 28", avgDef: 24, immunities: "On Fire!, Hellfire, Poison, Confused (vuln. a Ichor!)", ichorImmune: false, summon: "Lihzahrd Power Cell no Altar (pós-Plantera)" },
      keyDrops: ["beetle-armor", "celestial-shell", "destroyer-emblem"],
      arenaTip: "Use **Actuators** nos tijolos do Templo (menos sob o Altar) para ampliar a sala!",
      strategy: {
        killOrder: "Quebre os 2 punhos primeiro (ou ignore com armas perfurantes/teleguiadas), depois Cabeça (P1) → Corpo (P2).",
        safeTactic: "Voe em **figura-8 por cima dele**. Agora **Mothron** nasce no Eclipse → pegue **Terra Blade**! Na Dungeon, pegue Ectoplasma + **Master Ninja Gear** + **Frozen Shield**.",
        arenaSetup: "Use Actuators nos tijolos ao redor + plataforma longa bem alta + Fogueira + Heart Lantern + Bast Statue.",
        flaskOrSupport: "Use **Ichor (−15 def)**! Lembre: Golem é imune a On Fire!/Hellfire, mas vulnerável a Frostbite/Cursed/Ichor/Venom.",
        easyVsMeta: "**Tiki Armor** (comprada!) e **Leaf Wings** (compradas!) dispensam qualquer farm de eventos antes do Golem."
      },
      builds: {
        melee: { armor: ["turtle-armor"], armorDef: 65, primaryWeaponId: "terra-blade", weapons: ["terra-blade", "vampire-knives", "death-sickle"], accessories: ["leaf-wings", "master-ninja-gear", "frozen-shield", "fire-gauntlet", "avenger-emblem", "star-veil", "worm-scarf"], note: "AGORA sim a **Terra Blade** desbloqueia (Mothron pós-Plantera)!" },
        mage: { armor: ["spectre-armor"], armorDef: 42, primaryWeaponId: "razorpine", weapons: ["razorpine", "leaf-blower", "magnet-sphere", "golden-shower"], accessories: ["leaf-wings", "master-ninja-gear", "frozen-shield", "celestial-emblem", "sorcerer-emblem", "star-veil", "worm-scarf"], note: "Troque Spectre Mask (DPS) ↔ Hood (cura 20%)!" },
        ranged: { armor: ["shroomite-armor"], armorDef: 51, primaryWeaponId: "snowman-cannon", weapons: ["snowman-cannon", "chlorophyte-shotbow", "megashark"], accessories: ["leaf-wings", "master-ninja-gear", "frozen-shield", "stalkers-quiver", "ranger-emblem", "star-veil", "brain-of-confusion"], note: "Snowman Cannon (Rocket III) não quebra blocos e persegue!" },
        summoner: { armor: ["spooky-armor", "tiki-armor"], armorDef: 30, primaryWeaponId: "desert-tiger-staff", weapons: ["desert-tiger-staff", "dark-harvest", "firecracker", "optic-staff"], accessories: ["leaf-wings", "master-ninja-gear", "papyrus-scarab", "necromantic-scroll", "berserkers-glove", "summoner-emblem", "worm-scarf"], note: "Papyrus Scarab + Necromantic Scroll acumulam juntos!" }
      }
    },
    {
      id: "duke-fishron", shortTitle: "Duke Fishron", title: "Duke Fishron", subtitle: "Oceano · Opcional (Loot S-Tier!)",
      phase: "Hardmode", optional: true, inEssential: false, inOriginalPrint: false,
      bosses: [{ name: "Duke Fishron", namePt: "Duque Peixe-Dragão", sprite: "Map_Icon_Duke_Fishron.png" }],
      ammo: "Venom / Ichor Arrows · Chlorophyte Bullets", mountId: "shrimpy-truffle",
      bossStats: { hp: { classic: 60000, expert: 78000, master: 99450 }, defense: "P1: 50 · P2: 40 · P3 (EXP+): 0 (enraiv.: 100)", avgDef: 38, immunities: "Confused (vulnerável a Ichor/Fogo/Venom)", ichorImmune: false, summon: "Pescar no Oceano com Truffle Worm" },
      keyDrops: ["tsunami", "razorblade-typhoon", "flairon", "tempest-staff", "fishron-wings", "shrimpy-truffle"],
      arenaTip: "Solte **Sharknadoes nas pontas**! Fase 3 (EXP+) tem padrão fixo **1–2–3 dashes**.",
      strategy: {
        killOrder: "Não saia do Oceano (ele fica enraivecido com 100 def!). Solte os tornados nas extremidades para manter o meio limpo.",
        safeTactic: "Na Fase 3 (invisível, Expert+): padrão FIXO **1 dash → TP atrás → 2 dashes → TP → 3 dashes → TP**! Use **Master Ninja Gear / Shield of Cthulhu** direto nele para ganhar i-frames.",
        arenaSetup: "2 plataformas longas cobrindo o Oceano (use **Guide to Critter Companionship** ao farmar o Truffle Worm!).",
        flaskOrSupport: "**Ichor (−15 def)** brilha muito nas fases 1 e 2 (50/40 def!).",
        easyVsMeta: "Mesmo sendo opcional, **Tsunami, Razorblade Typhoon, Flairon e Shrimpy Truffle** carregam até o Moon Lord!"
      },
      builds: {
        melee: { armor: ["beetle-armor", "turtle-armor"], armorDef: 73, primaryWeaponId: "terra-blade", weapons: ["terra-blade", "influx-waver", "vampire-knives"], accessories: ["steampunk-wings", "master-ninja-gear", "frozen-shield", "celestial-shell", "fire-gauntlet", "destroyer-emblem", "worm-scarf"], note: "Dash de Master Ninja Gear salva a Fase 3!" },
        mage: { armor: ["spectre-armor"], armorDef: 42, primaryWeaponId: "razorpine", weapons: ["razorpine", "betsys-wrath", "golden-shower"], accessories: ["steampunk-wings", "master-ninja-gear", "frozen-shield", "celestial-shell", "celestial-emblem", "destroyer-emblem", "worm-scarf"], note: "Betsy's Wrath (−40 def) praticamente zera a defesa do Fishron!" },
        ranged: { armor: ["shroomite-armor"], armorDef: 51, primaryWeaponId: "xenopopper", weapons: ["xenopopper", "snowman-cannon", "chlorophyte-shotbow"], accessories: ["steampunk-wings", "master-ninja-gear", "frozen-shield", "celestial-shell", "recon-scope", "destroyer-emblem", "brain-of-confusion"], note: "Balas Chlorophyte acertam mesmo quando ele fica invisível!" },
        summoner: { armor: ["spooky-armor", "tiki-armor"], armorDef: 30, primaryWeaponId: "xeno-staff", weapons: ["xeno-staff", "desert-tiger-staff", "dark-harvest", "firecracker"], accessories: ["steampunk-wings", "master-ninja-gear", "papyrus-scarab", "necromantic-scroll", "berserkers-glove", "summoner-emblem", "worm-scarf"], note: "Xeno Staff nunca perde ele no teleporte da Fase 3!" }
      }
    },
    {
      id: "empress-of-light", shortTitle: "Empress of Light", title: "Empress of Light", subtitle: "Hallow · Opcional (Noite & Dia!)",
      phase: "Hardmode", optional: true, inEssential: false, inOriginalPrint: false,
      bosses: [{ name: "Empress of Light", namePt: "Imperatriz da Luz", sprite: "Map_Icon_Empress_of_Light.png" }],
      ammo: "Chlorophyte Bullets · Wooden Arrows (Eventide)", mountId: "witchs-broom",
      bossStats: { hp: { classic: 70000, expert: 98000, master: 124950 }, defense: "P1: 50 · P2: 60", avgDef: 55, immunities: "Confused (vulnerável a Ichor/Fogo/Venom)", ichorImmune: false, summon: "Matar Prismatic Lacewing no Hallow (19h30–00h)" },
      keyDrops: ["soaring-insignia", "kaleidoscope", "eventide", "terraprisma"],
      arenaTip: "**AVISO 1.4.4+:** DE DIA (Terraprisma), **esquivas automáticas NÃO salvam!** Vá full DPS.",
      strategy: {
        killOrder: "À noite dropa **Soaring Insignia** (voo infinito!) e **Kaleidoscope**. DE DIA (100% do dano diurno) garante **Terraprisma**!",
        safeTactic: "**Trilho de Minecart gigante** ou **pista de Asphalt + Witch's Broom**. Use **Guide to Critter Companionship** para não matar a Lacewing antes da hora!",
        arenaSetup: "Passarela longa reta no Hallow ou céu. Contra a versão **diurna**, remova Hallowed/MNG/Brain e equipe **100% DPS + mobilidade**!",
        flaskOrSupport: "Defesa altíssima (50/60): **Ichor (−15)** + **Betsy's Wrath (−40)** aumentam seu DPS em até **+40%**!",
        easyVsMeta: "Faça **à noite primeiro** para pegar a **Soaring Insignia** (Expert) — isso facilita absurdamente o Moon Lord e a tentativa diurna!"
      },
      builds: {
        melee: { armor: ["beetle-armor"], armorDef: 61, primaryWeaponId: "influx-waver", weapons: ["influx-waver", "flairon", "terra-blade"], accessories: ["steampunk-wings", "betsys-wings", "master-ninja-gear", "celestial-shell", "fire-gauntlet", "destroyer-emblem", "frozen-shield"], note: "Beetle Scale Mail para DPS máximo na versão diurna!" },
        mage: { armor: ["spectre-armor"], armorDef: 42, primaryWeaponId: "razorblade-typhoon", weapons: ["razorblade-typhoon", "betsys-wrath", "razorpine"], accessories: ["steampunk-wings", "betsys-wings", "master-ninja-gear", "celestial-shell", "celestial-emblem", "destroyer-emblem", "sorcerer-emblem"], note: "Razorblade Typhoon teleguiado deixa você focar 100% nos padrões." },
        ranged: { armor: ["shroomite-armor"], armorDef: 51, primaryWeaponId: "tsunami", weapons: ["xenopopper", "tsunami", "snowman-cannon"], accessories: ["steampunk-wings", "betsys-wings", "master-ninja-gear", "celestial-shell", "recon-scope", "destroyer-emblem", "ranger-emblem"], note: "Xenopopper + Chlorophyte = zero erro de mira!" },
        summoner: { armor: ["spooky-armor", "tiki-armor"], armorDef: 30, primaryWeaponId: "xeno-staff", weapons: ["xeno-staff", "tempest-staff", "desert-tiger-staff", "dark-harvest"], accessories: ["steampunk-wings", "betsys-wings", "master-ninja-gear", "papyrus-scarab", "necromantic-scroll", "summoner-emblem", "berserkers-glove"], note: "Xeno Staff garante 100% acerto durante os giros!" }
      }
    },
    {
      id: "lunatic-cultist", shortTitle: "Cultist", title: "Lunatic Cultist", subtitle: "Pré-Pilares (Pós-Golem)",
      phase: "Hardmode", optional: false, inEssential: true, inOriginalPrint: false,
      bosses: [{ name: "Lunatic Cultist", namePt: "Cultista Lunático", sprite: "Map_Icon_Lunatic_Cultist.png" }],
      ammo: "Chlorophyte Bullets (Xenopopper) · Venom Arrows", mountId: "cosmic-car-key",
      bossStats: { hp: { classic: 32000, expert: 48000, master: 61200 }, defense: "42 (>50% HP) · 27 (≤50% HP)", avgDef: 36, immunities: "TODOS os debuffs (IMUNE a Ichor/Fogo/Venom!)", ichorImmune: true, summon: "Matar os 4 Cultistas na entrada da Dungeon" },
      keyDrops: ["daybreak", "nebula-blaze", "phantasm", "stardust-dragon-staff"],
      arenaTip: "**Hunter Potion** destaca só o Cultista REAL nos clones! **IMUNE a Ichor!**",
      strategy: {
        killOrder: "No círculo de ilusões, **acerte apenas o REAL** para não invocar o Phantasm Dragon!",
        safeTactic: "Beba **Hunter Potion** — apenas o Cultista verdadeiro brilha! Visualmente ele tem **faixa dourada no capuz**, olhos estreitos e não emite luz própria. Evite armas teleguiadas às cegas durante o ritual.",
        arenaSetup: "Plataforma longa acima da entrada da Dungeon + Fogueira + Heart Lantern + Bast Statue.",
        flaskOrSupport: "Atenção: **IMUNE a TODOS os debuffs** (Ichor, Fogo, Venom). Foque em dano puro e crítico!",
        easyVsMeta: "Assim que matar o Cultista começam os **4 Pilares Lunares** → crafte armas de Pilar + **Super Healing Potion** (200 HP)!"
      },
      builds: {
        melee: { armor: ["beetle-armor"], armorDef: 73, primaryWeaponId: "influx-waver", weapons: ["influx-waver", "flairon", "terra-blade"], accessories: ["steampunk-wings", "betsys-wings", "master-ninja-gear", "celestial-shell", "fire-gauntlet", "destroyer-emblem", "soaring-insignia"], note: "Influx Waver acerta 3× no Cultista parado!" },
        mage: { armor: ["spectre-armor"], armorDef: 42, primaryWeaponId: "razorpine", weapons: ["razorpine", "razorblade-typhoon", "betsys-wrath"], accessories: ["steampunk-wings", "betsys-wings", "master-ninja-gear", "celestial-shell", "celestial-emblem", "destroyer-emblem", "soaring-insignia"], note: "Cuidado com Typhoon no círculo de clones!" },
        ranged: { armor: ["shroomite-armor"], armorDef: 51, primaryWeaponId: "tsunami", weapons: ["tsunami", "xenopopper", "eventide"], accessories: ["steampunk-wings", "betsys-wings", "master-ninja-gear", "celestial-shell", "recon-scope", "destroyer-emblem", "soaring-insignia"], note: "Tsunami + Venom Arrows tem ótimo dano direto (não erra clone!)." },
        summoner: { armor: ["spooky-armor", "tiki-armor"], armorDef: 30, primaryWeaponId: "xeno-staff", weapons: ["xeno-staff", "desert-tiger-staff", "kaleidoscope", "dark-harvest"], accessories: ["steampunk-wings", "betsys-wings", "master-ninja-gear", "papyrus-scarab", "necromantic-scroll", "summoner-emblem", "soaring-insignia"], note: "Xeno Staff e Kaleidoscope varrem o Cultista!" }
      }
    },
    {
      id: "moon-lord", shortTitle: "Moon Lord", title: "Moon Lord", subtitle: "Chefe Final (Pós-Pilares)",
      phase: "Hardmode", optional: false, inEssential: true, inOriginalPrint: true,
      bosses: [{ name: "Moon Lord", namePt: "Senhor da Lua", sprite: "Map_Icon_Moon_Lord.png" }],
      ammo: "Ichor / Venom / Holy Arrows (Phantasm) · Chlorophyte Bullets (Vortex Beater)", mountId: "witchs-broom",
      bossStats: { hp: { classic: 145000, expert: 217500, master: 277311 }, defense: "Mãos: 40 · Testa: 50 · Core: 70", avgDef: 50, immunities: "Confused, Shimmering (VULNERÁVEL a Ichor/Betsy!)", ichorImmune: false, summon: "Destruir os 4 Pilares Lunares / Celestial Sigil" },
      keyDrops: ["last-prism", "sdmg", "solar-flare-armor", "nebula-armor", "vortex-armor", "stardust-armor"],
      arenaTip: "Baixe os **3 olhos até ~10% HP** juntos! O Deathray atravessa blocos desde 1.4!",
      strategy: {
        killOrder: "Enfraqueça **Mão Esq., Mão Dir. e Testa** quase juntos → estoure os 3 → derreta o **Core** no peito (70 def — use Ichor/Betsy!).",
        safeTactic: "**Opção A:** **Witch's Broom** (Expert) ou **UFO** (Clássico) → tire **Asas + Botas** e ganhe +2 slots! **Opção B:** pista de 2000+ blocos de **Asphalt** + casa com **Cama + Nurse + Autopause**!",
        arenaSetup: "Super Healing Potions (200 HP!) + Fogueira + Heart Lantern + Bast Statue + poções completas (Endurance, Lifeforce, Ironskin, Regen, Wrath/Rage).",
        flaskOrSupport: "**Betsy's Wrath (−40 def)** + **Ichor (−15 def)** = absurdo contra os 70 def do Core! *(Lembre: Moon Bite bloqueia lifesteal.)*",
        easyVsMeta: "**Vortex Beater + Chlorophyte Bullets** é o jeito mais fácil do jogo. **Phantasm** dá mais DPS se você mirar bem."
      },
      builds: {
        melee: { armor: ["beetle-armor"], armorDef: 73, primaryWeaponId: "daybreak", weapons: ["daybreak", "solar-eruption", "influx-waver"], accessories: ["fishron-wings", "betsys-wings", "master-ninja-gear", "celestial-shell", "fire-gauntlet", "frozen-shield", "soaring-insignia"], note: "Com Witch's Broom/UFO, troque Asas por **Destroyer Emblem**!" },
        mage: { armor: ["spectre-armor"], armorDef: 42, primaryWeaponId: "nebula-blaze", weapons: ["nebula-blaze", "nebula-arcanum", "betsys-wrath"], accessories: ["fishron-wings", "betsys-wings", "master-ninja-gear", "celestial-shell", "celestial-emblem", "destroyer-emblem", "soaring-insignia"], note: "Nebula Arcanum explode no Core! (Last Prism é pós-ML!)" },
        ranged: { armor: ["shroomite-armor"], armorDef: 51, primaryWeaponId: "phantasm", weapons: ["vortex-beater", "phantasm"], accessories: ["fishron-wings", "betsys-wings", "master-ninja-gear", "celestial-shell", "recon-scope", "stalkers-quiver", "soaring-insignia"], note: "Ichor/Venom/Holy Arrows (Luminite Arrows são pós-ML!)." },
        summoner: { armor: ["spooky-armor"], armorDef: 30, primaryWeaponId: "stardust-dragon-staff", weapons: ["stardust-dragon-staff", "stardust-cell-staff", "kaleidoscope", "constellation", "terraprisma"], accessories: ["fishron-wings", "betsys-wings", "master-ninja-gear", "papyrus-scarab", "necromantic-scroll", "summoner-emblem", "soaring-insignia"], note: "1.4.5+: **Constellation** (+15% crit minion!)." }
      }
    },
    {
      id: "post-moonlord", shortTitle: "Endgame", title: "Pós-Moon Lord (Endgame)", subtitle: "Coleção Suprema · Opcional",
      phase: "Hardmode", optional: true, inEssential: false, inOriginalPrint: false,
      bosses: [{ name: "Moon Lord", namePt: "Pós-Moon Lord", sprite: "Map_Icon_Moon_Lord.png" }],
      ammo: "Luminite Arrows / Luminite Bullets (agora liberadas!)", mountId: "shrimpy-truffle",
      bossStats: { hp: { classic: 145000, expert: 217500, master: 277311 }, defense: "40 / 50 / 70", avgDef: 50, immunities: "Confused, Shimmering", ichorImmune: false, summon: "Celestial Sigil (20 de cada Fragmento Lunar)" },
      keyDrops: ["zenith", "last-prism", "sdmg", "rod-of-harmony", "terraformer", "bottomless-shimmer-bucket"],
      arenaTip: "Crafte as armaduras de Luminite + upgrades de **Shimmer pós-ML** (**Rod of Harmony / Terraformer**).",
      strategy: {
        killOrder: "Farm de Moon Lord para Luminite, Meowmere e Star Wrath (receita da **Zenith**).",
        safeTactic: "Use Shimmer para **Rod of Harmony** (teleporte infinito sem dano!) e **Terraformer**. Monte no **Shrimpy Truffle** na chuva para 82 mph + 15% dano!",
        arenaSetup: "Qualquer arena antiga ou céu livre com Soaring Insignia.",
        flaskOrSupport: "Ankh Shield brilha aqui para explorar o mundo inteiro sem se preocupar com debuffs.",
        easyVsMeta: "Zenith + Solar Flare Armor pulverizam qualquer evento/boss em poucos segundos!"
      },
      builds: {
        melee: { armor: ["solar-flare-armor"], armorDef: 78, primaryWeaponId: "zenith", weapons: ["zenith", "daybreak"], accessories: ["celestial-shell", "fire-gauntlet", "destroyer-emblem", "master-ninja-gear", "ankh-shield", "soaring-insignia", "frozen-shield"], note: "Zenith = **22k DPS** (45k+ glass-cannon)!" },
        mage: { armor: ["nebula-armor"], armorDef: 46, primaryWeaponId: "last-prism", weapons: ["last-prism", "nebula-blaze", "betsys-wrath"], accessories: ["celestial-shell", "celestial-emblem", "destroyer-emblem", "mana-cloak", "master-ninja-gear", "soaring-insignia", "ankh-shield"], note: "Nebula Orbs sustentam o feixe do Last Prism infinito!" },
        ranged: { armor: ["vortex-armor"], armorDef: 62, primaryWeaponId: "sdmg", weapons: ["sdmg", "phantasm"], accessories: ["celestial-shell", "recon-scope", "stalkers-quiver", "destroyer-emblem", "master-ninja-gear", "soaring-insignia", "ankh-shield"], note: "Vortex Stealth + S.D.M.G. + Luminite Bullets!" },
        summoner: { armor: ["stardust-armor"], armorDef: 38, primaryWeaponId: "stardust-dragon-staff", weapons: ["terraprisma", "stardust-dragon-staff", "constellation", "kaleidoscope"], accessories: ["papyrus-scarab", "necromantic-scroll", "summoner-emblem", "berserkers-glove", "master-ninja-gear", "soaring-insignia", "ankh-shield"], note: "Stardust Guardian + Terraprisma + Constellation!" }
      }
    }
  ];

  const WORLD_PROGRESSION = [
    {
      act: "Ato 1 — Início & Exploração (Pré-Boss)",
      phase: "Pre-Hardmode",
      steps: [
        { id: "wp-1", title: "Base + NPCs iniciais + 400 HP / 200 Mana", desc: "Construa 4–5 casas simples, junte Life Crystals (400 HP) e Fallen Stars (200 Mana). No 1.4.5+ NPCs sem-teto já podem aparecer!", tip: "Deixe um baú ao lado da bancada — 1.4.5+ crafta direto dos baús próximos." },
        { id: "wp-2", title: "Ilhas Flutuantes (4 primeiras são fixas!)", desc: "Busque **Shiny Red Balloon**, **Starfury** (ilha #2), **Lucky Horseshoe** e **Celestial Magnet** (ilha #4) — ou pesque Sky Crates.", tip: "Gravitation Potion encontrada em baús ajuda a achar ilhas em minutos." },
        { id: "wp-3", title: "Selva inicial & Deserto", desc: "Pegue **Feral Claws**, **Nature's Gift**, **Boomstick** e **Jungle Armor / Snapthorn** na Selva (e **Sturdy Fossils** no Deserto).", tip: "Evite entrar fundo demais no começo sem Hermes Boots + pulo duplo." },
        { id: "wp-4", title: "Encontrar o Shimmer (Aether) + 5 Buffs Permanentes", desc: "Cave 2–3 poços verticais no **lado da Selva**, entre a selva e o Oceano (camada Caverna). Use **Vital Crystal, Arcane Crystal, Ambrosia, Galaxy Pearl e Gummy Worm**!", tip: "Monte sua Cavern Pylon ao lado do Shimmer junto com o Goblin Tinkerer!" }
      ]
    },
    {
      act: "Ato 2 — Meio do Pré-Hardmode",
      phase: "Pre-Hardmode",
      steps: [
        { id: "wp-5", title: "King Slime (Slimy Saddle) & Eye of Cthulhu", desc: "Pegue **Slimy Saddle** (queda rápida!) e **Shield of Cthulhu** (Expert+ dash obrigatório!).", stageId: "eye-of-cthulhu" },
        { id: "wp-6", title: "Quebrar 1–2 Orbes/Corações + Goblin Army", desc: "Destrua 1–2 Orbes/Corações (spawna Arms Dealer + libera Goblin Army). Resgate o **Goblin Tinkerer** no Subterrâneo e faça a **Tinkerer's Workshop**!", tip: "Goblin + Mechanic + Dye Trader no Subterrâneo comum = **25% OFF máximo nos reforges**!" },
        { id: "wp-7", title: "Eater of Worlds / Brain of Cthulhu → Meteorito", desc: "Derrote o chefe maligno (**Worm Scarf** ou **Brain of Confusion**) para fazer picareta demoníaca/carmesim e liberar a queda de **Meteorito**.", stageId: "evil-boss" },
        { id: "wp-8", title: "Queen Bee & Deerclops (Opcionais de Alto Valor)", desc: "Queen Bee libera **Bee's Knees, Beenades, Hive Pack e Pygmy Necklace**. Deerclops libera **Eye Bone (Chester)**, **Weather Pain** e **Bone Helm**!", stageId: "queen-bee" },
        { id: "wp-9", title: "Skeletron → Dungeon & Hellstone", desc: "Mate as 2 mãos primeiro! Depois saqueie **Cobalt Shield, Muramasa, Handgun, Shadow Key, Water Bolt, Bones** e minere **Hellstone** (com Obsidian Skin Potion).", stageId: "skeletron" }
      ]
    },
    {
      act: "Ato 3 — Reta Final do Pré-Hardmode",
      phase: "Pre-Hardmode",
      steps: [
        { id: "wp-10", title: "Construir Hellbridge + Rede de Pylons", desc: "Monte ponte reta com **Planter Boxes** ou **trilho de Minecart** no Submundo. Deixe Pylons prontos (Forest, Desert, Jungle, Cavern/Shimmer, Ocean, Snow).", tip: "Night's Edge / Terraspark? Reforje **grátis no Shimmer** antes de descer!" },
        { id: "wp-11", title: "Derrotar Wall of Flesh & Iniciar Hardmode", desc: "Pegue **Firecracker** / Emblema de classe (jogue no Shimmer se vier da classe errada!).", stageId: "wall-of-flesh" }
      ]
    },
    {
      act: "Ato 4 — Início do Hardmode & Chefes Mecânicos",
      phase: "Hardmode",
      steps: [
        { id: "wp-12", title: "Quebrar Altares + Forja & Bigorna HM", desc: "Use o Pwnhammer nos altares malignos e crafte Bigorna de Mythril/Orichalcum e Forja de Adamantite/Titanium. Pegue suas **Fairy Wings**!", tip: "Mundo de Corrupção? Coloque a **Dryad num Cemitério** para comprar sementes de Crimson e pegar **Ichor**!" },
        { id: "wp-13", title: "Queen Slime (Atalho OP!)", desc: "Quebre Gelatin Crystal no Hallow subterrâneo para pegar **Crystal Assassin Armor (dash!)**, **Gelatinous Pillion** e **Blade Staff**.", stageId: "queen-slime" },
        { id: "wp-14", title: "The Destroyer (1º Mecânico → Asphalt!)", desc: "Destrua o Destroyer primeiro (lembre: **imune a Ichor!**) para liberar **Steampunker** (Blend-O-Matic → **Asphalt**) e **Megashark**.", stageId: "the-destroyer" },
        { id: "wp-15", title: "The Twins & Skeletron Prime", desc: "Twins: Spazmatism primeiro! Prime: braço Laser primeiro! Crafte **Hallowed Armor** e **Durendal / True Night's Edge / True Excalibur**.", stageId: "the-twins" },
        { id: "wp-16", title: "Pegar Aegis Fruit (+4 def permanente!)", desc: "Colete Life Fruits na Selva (até 500 HP) e jogue 1 no **Shimmer** para ganhar **+4 de defesa permanente** antes da Plantera!", tip: "Aproveite para pegar **Peddler's Satchel** e **Advanced Combat Techniques: Vol. 2** também." }
      ]
    },
    {
      act: "Ato 5 — Selva, Dungeon, Golem & Eventos",
      phase: "Hardmode",
      steps: [
        { id: "wp-17", title: "Plantera (Arena com fosso / OSOGOF)", desc: "Cave uma sala enorme na Selva com fosso no fundo (ou túnel OSOGOF). Desbloqueia **Dungeon pós-Plantera, Templo e Mothron**!", stageId: "plantera" },
        { id: "wp-18", title: "Dungeon, Eclipse Solar & Luas", desc: "Farme **Ectoplasma** (Spectre), **Tabi/Black Belt** (Master Ninja Gear), **Paladin's Shield + Ice Tortoise** (Frozen Shield), **Mothron** (Terra Blade!) e **Pumpkin/Frost Moon** (Witch's Broom, Spooky, Razorpine, Snowman Cannon).", tip: "Prefere zero grind? Compre **Tiki Armor** e **Leaf Wings** do Witch Doctor!" },
        { id: "wp-19", title: "Golem (Actuators!) + Martian / OOA T3", desc: "Derrote Golem (**Beetle Armor, Celestial Shell, Destroyer Emblem**). Depois faça **Invasão Marciana** (Influx Waver, Xenopopper, Xeno Staff, UFO) e **OOA T3** (Betsy's Wrath **−40 def**, Betsy's Wings).", stageId: "golem" },
        { id: "wp-20", title: "Duke Fishron & Empress of Light (Opcionais)", desc: "Use **Guide to Critter Companionship**! Pegue **Tsunami, Razorblade Typhoon, Shrimpy Truffle** (Fishron) e **Soaring Insignia, Kaleidoscope, Terraprisma** (Empress).", stageId: "empress-of-light" }
      ]
    },
    {
      act: "Ato 6 — Reta Final & Endgame",
      phase: "Hardmode",
      steps: [
        { id: "wp-21", title: "Lunatic Cultist (use Hunter Potion!)", desc: "Atenção: **imune a Ichor!** Acerte apenas o Cultista real nos clones para evitar o Phantasm Dragon.", stageId: "lunatic-cultist" },
        { id: "wp-22", title: "4 Pilares Lunares + Super Healing Potion", desc: "Crafte as armas de Pilar (**Daybreak/Solar Eruption, Nebula Blaze/Arcanum, Phantasm/Vortex Beater, Stardust Dragon/Cell/Constellation**) e **Super Healing Potions** (200 HP!)." },
        { id: "wp-23", title: "Moon Lord (Chefe Final!)", desc: "Abaixe os 3 olhos juntos! Use **Witch's Broom/UFO** (+2 slots!) ou **Asphalt + Nurse/Autopause**.", stageId: "moon-lord" },
        { id: "wp-24", title: "Endgame Pós-Moon Lord", desc: "Crafte armaduras de Luminite, **Zenith**, **Last Prism**, **S.D.M.G.** e upgrades de Shimmer (**Rod of Harmony**, **Terraformer**, **Bottomless Shimmer Bucket**).", stageId: "post-moonlord" }
      ]
    }
  ];

  const SHIMMER_GUIDE = {
    howToFind: [
      { title: "Regra 100% garantida de geração", desc: "O bioma **Aether (lago de Shimmer)** sempre gera do **mesmo lado do mapa que a Selva**, na camada **Subterrâneo/Caverna**, entre a Selva e a praia do Oceano." },
      { title: "Técnica dos 2–3 túneis verticais", desc: "Cave um poço reto logo no início da areia do Oceano (lado da Selva). Se não achar até o Submundo, ande ~80–120 blocos em direção à Selva e cave outro. Quando o **fundo ficar cheio de estrelas**, você chegou!" },
      { title: "O que acontece ao cair no Shimmer?", desc: "Você ganha o efeito **Shimmering**: **atravessa todos os blocos para baixo** até sair num espaço aberto (ótimo para evitar morrer por queda em túneis!). Cuidado para não cair dentro de lava no Submundo." }
    ],
    upgrades: [
      { itemId: "vital-crystal", from: "Life Crystal", effect: "+20% vel. regeneração de vida", phase: "Pré-Boss (Personagem)" },
      { itemId: "arcane-crystal", from: "Mana Crystal", effect: "Regeneração de mana mais rápida", phase: "Pré-Boss (Personagem)" },
      { itemId: "ambrosia", from: "Qualquer Fruta (árvore)", effect: "+5% vel. mineração/construção", phase: "Pré-Boss (Personagem)" },
      { itemId: "galaxy-pearl", from: "Pink Pearl (Ostra)", effect: "+0.03 Sorte permanente", phase: "Pré-Boss (Personagem)" },
      { itemId: "gummy-worm", from: "Gold Worm", effect: "+3 Poder de Pesca", phase: "Pré-Boss (Personagem)" },
      { itemId: "aegis-fruit", from: "Life Fruit (Selva)", effect: "+4 de Defesa permanente!", phase: "Pós-1 Mecânico (Personagem)" },
      { itemId: "peddlers-satchel", from: "Peddler's Hat", effect: "+1 slot no Traveling Merchant", phase: "Qualquer hora (Mundo)" },
      { itemId: "advanced-combat-vol2", from: "Spell Tome (Wizard)", effect: "+6 def / +20% dmg p/ NPCs", phase: "Hardmode (Mundo)" }
    ],
    freeReforge: {
      title: "🔨 Como conseguir Reforja GRÁTIS (0 Moedas!) no Shimmer",
      steps: [
        "Tenha uma **Tinkerer's Workshop** ou **Bigorna/Mesa** posicionada ao lado do lago de Shimmer (dica: faça sua vila de **Cavern Pylon** ali!).",
        "Crafte o item (**Night's Edge, True Night's Edge, Terra Blade, Megashark, Vortex Beater, Terraspark Boots, Fire Gauntlet, Zenith**).",
        "Não caiu `Legendary / Mythical / Unreal / Ruthless / Menacing / Warding`? **Jogue no Shimmer** — ele descrafta devolvendo **100% dos materiais**!",
        "Recrie imediatamente e repita até sair o modificador perfeito economizando **dezenas de Platinas**!"
      ],
      note: "Atenção: só funciona em **itens craftáveis**! Itens de drop puro (ex.: *Shadowflame Knife, Tsunami, Razorblade Typhoon, Kaleidoscope*) ainda precisam do **Goblin Tinkerer com 25% OFF**."
    },
    cycles: [
      { category: "Progressão & Bosses", chain: "Warrior Emblem → Ranger Emblem → Sorcerer Emblem → Summoner Emblem", desc: "Nunca mais mate a Wall of Flesh 10 vezes atrás do seu emblema!" },
      { category: "Terraspark Boots", chain: "Magma Stone ↔ Lava Charm", desc: "Farmar Magma Stone (Hellbats) é 5× mais rápido que procurar baús ou pescar na lava!" },
      { category: "Bundle of Balloons", chain: "Pharaoh's Mask → Sandstorm in a Bottle · Pharaoh's Robe → Flying Carpet · Balloon Pufferfish → Shiny Red Balloon", desc: "Economiza horas caçando Pirâmides e Ilhas Flutuantes." },
      { category: "Ankh Charm (5 pares)", chain: "Vitamins ↔ Armor Polish · Adhesive Bandage ↔ Bezoar · Nazar ↔ Megaphone · Trifold Map ↔ Fast Clock · Blindfold ↔ Pocket Mirror", desc: "Sobrou duplicado? Jogue no Shimmer e complete o par!" },
      { category: "Pesca & Shellphone", chain: "Tackle Box → High Test Fishing Line → Angler Earring · Sextant → Weather Radio → Pocket Guide", desc: "Chega de quests repetidas do Angler!" },
      { category: "Piratas & Dinheiro", chain: "Lucky Coin → Gold Ring → Discount Card", desc: "Facilita montar Greedy Ring para farmar moedas." },
      { category: "Atalhos Dia 1", chain: "Living Wood Wand → Finch Staff · Cactus → Pumpkin (Pumpkin Armor!) · Caixas HM → Caixas Pré-HM", desc: "Summoner garantido no início e Pumpkin Armor (+10% dmg) instantânea!" },
      { category: "Novidades 1.4.5+", chain: "Putrid Scent ↔ Flesh Knuckles · Climbing Claws ↔ Shoe Spikes · Axe of Regrowth → Axerang · Bewitching Table → Alchemy Table", desc: "Troque drops do bioma maligno oposto direto no Shimmer!" },
      { category: "Pós-Moon Lord", chain: "Rod of Discord → Rod of Harmony · Clentaminator → Terraformer · Bottomless Water Bucket ↔ Bottomless Shimmer Bucket", desc: "Os 3 melhores upgrades de utilidade do endgame!", itemIds: ["rod-of-harmony", "terraformer", "bottomless-shimmer-bucket"] }
    ]
  };

  const REFORGES = [
    { target: "Warrior — Espadas", best: "Legendary", alt: "Godly (lanças/yoyos c/ KB) · Demonic (sem KB)" },
    { target: "Mage — Cajados / Tomos", best: "Mythical", alt: "Masterful (quando falta mana)" },
    { target: "Ranged — Arcos / Armas", best: "Unreal", alt: "Demonic (armas sem KB)" },
    { target: "Summoner — Minions", best: "Ruthless", alt: "Fabled (novo prefixo 1.4.5+!)" },
    { target: "Summoner — Chicotes", best: "Legendary", alt: "Godly / Ruthless" },
    { target: "Acessórios — Ofensivo", best: "Menacing (+4% dano)", alt: "Lucky (+4% crit — não afeta minions!)" },
    { target: "Acessórios — Defensivo", best: "Warding (+4 def)", alt: "Forte demais em Expert/Master!" }
  ];

  const ARENA_BLUEPRINT = [
    { label: "Plataformas", value: "3–4 fileiras de madeira com 10–12 blocos de altura entre elas, 2–3 telas de largura." },
    { label: "Buffs de área", value: "Campfire + Heart Lantern + Sunflower + Bast Statue (+5 def) + Star in a Bottle (Mage)." },
    { label: "Poça de Mel", value: "1–2 blocos de Mel dentro de **Bubble Blocks** (Party Girl) — você atravessa voando sem frear!" },
    { label: "Estações 1.4.4+", value: "Sharpening Station, Crystal Ball, Ammo Box, Bewitching Table e War Table agora **duram até morrer**!" }
  ];

  const ARENA_STATIONS = [
    "campfire", "heart-lantern", "bast-statue", "star-in-a-bottle",
    "sunflower", "honey-bucket", "sharpening-station", "crystal-ball",
    "ammo-box", "bewitching-table", "war-table", "slice-of-cake"
  ];

  const ESSENTIAL_POTIONS = {
    general: ["ironskin-potion", "regeneration-potion", "swiftness-potion", "endurance-potion", "lifeforce-potion", "wrath-potion", "rage-potion", "golden-delight"],
    classSpecific: ["flask-of-ichor", "magic-power-potion", "mana-regeneration-potion", "archery-potion", "summoning-potion"],
    utility: ["heartreach-potion", "hunter-potion", "gravitation-potion", "obsidian-skin-potion", "inferno-potion", "super-healing-potion"]
  };

  const EASY_VS_META = [
    { category: "Botas", grindTrap: "Terraspark Boots (Lava Charm + Ice Skates)", easyAlt: "Amphibian Boots (pesca) ou Lightning", why: "Mesma velocidade! Em chefes com asas, Amphibian é MELHOR (+32% subida vertical)." },
    { category: "Escudo", grindTrap: "Ankh Shield (10+ drops raros)", easyAlt: "Obsidian Shield → Frozen Shield", why: "Quase nenhum chefe causa debuffs do Ankh. Frozen Shield dá +25% DR < 50% HP!" },
    { category: "Armadura Meio-HM", grindTrap: "Cavar Clorofita / Tartaruga", easyAlt: "Hallowed Armor (até Plantera)", why: "Holy Protection (esquiva 30s CD) salva mais que defesa — usa barras dos Mecânicos!" },
    { category: "Armadura Summoner", grindTrap: "Spooky Armor (Pumpkin Moon)", easyAlt: "Tiki Armor (Witch Doctor, 1.5 Plat)", why: "Zero RNG! Rende ~95% do DPS com mais defesa e alcance de chicote." },
    { category: "Asas Endgame", grindTrap: "Fishron Wings (6.67% Clássico)", easyAlt: "Leaf → Steampunk (3 Plat) / Witch's Broom", why: "Steampunk tem os mesmos 3.0s de voo por zero RNG. Broom/UFO aposentam asas + botas!" },
    { category: "Ranged Moon Lord", grindTrap: "Phantasm (exige mira precisa)", easyAlt: "Vortex Beater + Chlorophyte Bullets", why: "Balas teleguiadas deixam você focar 100% em desviar do Deathray." },
    { category: "Minion Início HM", grindTrap: "Sanguine Staff (pesca Blood Moon)", easyAlt: "Blade Staff (Queen Slime, 25%/33%)", why: "Muito mais fácil invocar Queen Slime! E ignora 25 def com chicotes." }
  ];

  const KEY_EVENTS = [
    { name: "Blood Moon (HM)", sprite: "Dreadnautilus.png", trigger: "Bloody Tear ou chance natural à noite (pesque na água!)", drops: ["sanguine-staff", "drippler-crippler", "bananarang", "vampire-frog-staff", "shark-tooth-necklace"], note: "Dreadnautilus: 50% Clássico / **100% Expert+** para Sanguine Staff!" },
    { name: "Goblin Army (HM)", sprite: "Goblin_Warlock.png", trigger: "Goblin Battle Standard ou invasão natural pós-WoF", drops: ["shadowflame-knife"], note: "Goblin Warlock: 16.7% Clássico / **33.3% Expert+** por arma Shadowflame." },
    { name: "Solar Eclipse", sprite: "Mothron.png", trigger: "Solar Tablet (Templo) ou chance natural pós-1 Mecânico", drops: ["death-sickle", "terra-blade"], note: "Reaper (pós-1 Mecânico). **Mothron (só pós-Plantera!)**: Broken Hero Sword **25% / 43.75% EXP+**." },
    { name: "Old One's Army T1–T3", sprite: "Map_Icon_Betsy.png", trigger: "Eternia Crystal + Stand (Tavernkeep)", drops: ["war-table", "tome-of-infinite-wisdom", "betsys-wrath", "betsys-wings"], note: "T1 Dark Mage (War Table) · T2 Ogre (Tome) · T3 **Betsy** (pós-Golem: Wrath −40 def & Wings 25%)." },
    { name: "Pumpkin Moon", sprite: "Map_Icon_Pumpking.png", trigger: "Pumpkin Moon Medallion à noite (pós-Plantera)", drops: ["spooky-armor", "necromantic-scroll", "witchs-broom", "dark-harvest"], note: "Mourning Wood (Spooky Wood + Witch's Broom **Expert+**) e Pumpking (Dark Harvest)." },
    { name: "Frost Moon", sprite: "Map_Icon_Ice_Queen.png", trigger: "Naughty Present à noite (pós-Plantera)", drops: ["razorpine", "snowman-cannon"], note: "Everscream (Razorpine até **31.1% EXP+**) e Ice Queen (Snowman Cannon até **31.1% EXP+**)." },
    { name: "Martian Madness", sprite: "Map_Icon_Martian_Saucer.png", trigger: "Deixe a Martian Probe escanear você e fugir (pós-Golem)", drops: ["influx-waver", "xenopopper", "xeno-staff", "cosmic-car-key"], note: "Martian Saucer: **16.67% (1/6)** garantido para cada drop!" }
  ];

  const NPC_PYLONS = {
    goblinSetup: {
      sprite: "Goblin_Tinkerer.png",
      title: "Goblin Tinkerer — 25% OFF Máximo nos Reforges!",
      desc: "Hospede **Goblin Tinkerer + Mechanic (ama) + Dye Trader (gosta)** no **Subterrâneo/Caverna comum** (NÃO neve/selva/deserto), a menos de 25 blocos entre si e sem 4º NPC perto. Monte ao lado do **Shimmer** para usar a **Cavern Pylon** como hub central de reforja + descraft! Sempre venda seu loot aqui para ganhar o melhor preço."
    },
    dryadTrick: {
      sprite: "Dryad.png",
      title: "Ichor em Mundo de Corrupção (Dryad no Cemitério)",
      desc: "No Hardmode, coloque a **Dryad** dentro de um mini-bioma **Cemitério** (5+ lápides) e ela vende **sementes do bioma maligno oposto**! Crie um espaço subterrâneo de Crimson para farmar **Ichor** (Golden Shower, Flask of Ichor, Ichor Arrows/Bullets/Darts) sem trocar de mundo."
    },
    pylons: [
      { biome: "Forest", npcs: "Golfer + Zoologist (ou Guide + Merchant)" },
      { biome: "Desert", npcs: "Arms Dealer + Nurse (munição + cura barata!)" },
      { biome: "Jungle", npcs: "Dryad + Painter + Witch Doctor" },
      { biome: "Cavern / Shimmer", npcs: "Goblin Tinkerer + Mechanic + Dye Trader (25% OFF!)" },
      { biome: "Snow", npcs: "Cyborg + Steampunker (ou Mechanic se preferir)" },
      { biome: "Ocean", npcs: "Angler + Stylist + Party Girl" },
      { biome: "Hallow", npcs: "Wizard + Party Girl (ou Arms Dealer + Nurse)" },
      { biome: "Truque Universal", npcs: "Quaisquer **2 Town Pets** (gato/cachorro/coelho/slime) ligam uma Pylon em qualquer lugar!" }
    ]
  };

  const QOL_MECHANICS = [
    { title: "3 Loadouts Instantâneos (F1 / F2 / F3)", desc: "Mantenha **F1 = Combate**, **F2 = Mineração/Construção** (Ambrosia + Mining/Prospector) e **F3 = Pesca** (Angler/Captain + acessórios). Troca armadura e acessórios em 0.1s!" },
    { title: "Farm Seguro de Truffle Worm & Prismatic Lacewing", desc: "Carregue sempre o **Guide to Critter Companionship** (Zoologist, 5g) no inventário! Ele impede que seus minions ou armas matem os critters raros sem querer.", itemId: "guide-critter" },
    { title: "Cofre Portátil (Eye Bone / Chester)", desc: "Mate o **Deerclops** cedo (não desaparece ao morrer) para pegar o **Eye Bone**: um Piggy Bank ambulante para guardar dinheiro e itens raros!", itemId: "eye-bone" },
    { title: "Farm Rápido de Dinheiro & Almas (1.4.4+)", desc: "Pré-HM: spamme **Queen Bee** (Abeeminations) e venda as bolsas/drops num NPC 75%. Hardmode: **Ocean Pirate Farm** (caixa com lava + Water Candle + Battle Potion). Almas: caverna plana no Hallow/Maligno (estátuas e King Slime não dropam mais!)." },
    { title: "Novidades 1.4.5.0–1.4.6.2 (Bigger & Boulder + Crossplay)", desc: "**Craft direto de baús próximos**, UI de crafting com busca, **9 novos chicotes** (*Starcrash, Constellation, Vulgar Display of Flower, Possession*…), **Chlorophyte Visor**, **mana regenerando até atacando** (1.4.5.7), **whip-stacking via acessórios** (*Silver Bracer, Wicked Armlet, Mobius Strip*) e Crossplay (1.4.6)." }
  ];

  D.STAGES = STAGES;
  D.WORLD_PROGRESSION = WORLD_PROGRESSION;
  D.SHIMMER_GUIDE = SHIMMER_GUIDE;
  D.REFORGES = REFORGES;
  D.ARENA_BLUEPRINT = ARENA_BLUEPRINT;
  D.ARENA_STATIONS = ARENA_STATIONS;
  D.ESSENTIAL_POTIONS = ESSENTIAL_POTIONS;
  D.EASY_VS_META = EASY_VS_META;
  D.KEY_EVENTS = KEY_EVENTS;
  D.NPC_PYLONS = NPC_PYLONS;
  D.QOL_MECHANICS = QOL_MECHANICS;
})();
