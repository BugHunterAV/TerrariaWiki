(function () {
  "use strict";
  const D = window.TERRARIA_DATA;

  const BOSS_DROPS = {
    "king-slime": {
      groups: [
        {
          bossName: "King Slime",
          biome: null,
          poolNotes: [
            "1 de 3 peças Ninja no Clássico (2 de 3 no Expert+)",
            "1 de 2: Slime Hook ou Slime Gun (independentes no Expert+)"
          ],
          drops: [
            {
              id: "ks-solidifier", itemId: null, name: "Solidifier", namePt: "Solidificador",
              sprite: "Solidifier.png", wikiPage: "Solidifier", kind: "guaranteed", type: "Estação",
              qty: "1", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Estação para craftar móveis de geleia e o **Slime Whip** (1.4.5+)."
            },
            {
              id: "ks-lesser-hp", itemId: null, name: "Lesser Healing Potion", namePt: "Poção de Cura Menor",
              sprite: "Lesser_Healing_Potion.png", wikiPage: "Lesser Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 50 HP. Dropa sempre ao derrotar o boss."
            },
            {
              id: "ks-slimy-saddle", itemId: "slimy-saddle", name: "Slimy Saddle", namePt: "Sela Pegajosa",
              sprite: "Slimy_Saddle.png", wikiPage: "Slimy Saddle", kind: "loot", type: "Montaria",
              qty: "1", rate: { classic: "25%", expert: "50%", master: "50%" }, mode: "all", biome: null, v145: false,
              note: "Queda rápida (segurar Baixo) e bounce em inimigos com i-frames."
            },
            {
              id: "ks-ninja-hood", itemId: null, name: "Ninja Hood", namePt: "Capuz Ninja",
              sprite: "Ninja_Hood.png", wikiPage: "Ninja armor", kind: "loot", type: "Armadura",
              qty: "1", rate: { classic: "33.3%", expert: "66.7%", master: "66.7%" }, mode: "all", biome: null, v145: false,
              note: "Parte do set Ninja (+20% vel. mov. e +9% crit com set completo)."
            },
            {
              id: "ks-ninja-shirt", itemId: null, name: "Ninja Shirt", namePt: "Camisa Ninja",
              sprite: "Ninja_Shirt.png", wikiPage: "Ninja armor", kind: "loot", type: "Armadura",
              qty: "1", rate: { classic: "33.3%", expert: "66.7%", master: "66.7%" }, mode: "all", biome: null, v145: false,
              note: "Parte do set Ninja (+20% vel. mov. e +9% crit com set completo)."
            },
            {
              id: "ks-ninja-pants", itemId: null, name: "Ninja Pants", namePt: "Calça Ninja",
              sprite: "Ninja_Pants.png", wikiPage: "Ninja armor", kind: "loot", type: "Armadura",
              qty: "1", rate: { classic: "33.3%", expert: "66.7%", master: "66.7%" }, mode: "all", biome: null, v145: false,
              note: "Parte do set Ninja (+20% vel. mov. e +9% crit com set completo)."
            },
            {
              id: "ks-slime-hook", itemId: null, name: "Slime Hook", namePt: "Gancho de Geleia",
              sprite: "Slime_Hook.png", wikiPage: "Slime Hook", kind: "loot", type: "Gancho",
              qty: "1", rate: { classic: "33.3%", expert: "50%", master: "50%" }, mode: "all", biome: null, v145: false,
              note: "Dispara até 3 ganchos ao mesmo tempo — ótimo no início."
            },
            {
              id: "ks-slime-gun", itemId: null, name: "Slime Gun", namePt: "Arma de Geleia",
              sprite: "Slime_Gun.png", wikiPage: "Slime Gun", kind: "loot", type: "Diversão",
              qty: "1", rate: { classic: "66.7%", expert: "50%", master: "50%" }, mode: "all", biome: null, v145: false,
              note: "Apenas cosmético (aplica o debuff visual Slime sem causar dano)."
            },
            {
              id: "ks-slime-staff", itemId: null, name: "Slime Staff", namePt: "Cajado de Geleia",
              sprite: "Slime_Staff.png", wikiPage: "Slime Staff", kind: "loot", type: "Summon",
              qty: "1", rate: "3.33%", mode: "all", biome: null, v145: true,
              note: "Adicionado à loot table do King Slime na 1.4.5+! Invoca um Baby Slime."
            },
            {
              id: "ks-royal-gel", itemId: null, name: "Royal Gel", namePt: "Gel Real",
              sprite: "Royal_Gel.png", wikiPage: "Royal Gel", kind: "expert", type: "Acessório",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: torna a maioria dos slimes passivos (exceto Queen/King Slime)."
            },
            {
              id: "ks-relic", itemId: null, name: "King Slime Relic", namePt: "Relíquia do Rei Geleia",
              sprite: "King_Slime_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "ks-royal-delight", itemId: null, name: "Royal Delight", namePt: "Delícia Real",
              sprite: "Royal_Delight.png", wikiPage: "Royal Delight", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Slime Prince."
            },
            {
              id: "ks-mask", itemId: null, name: "King Slime Mask", namePt: "Máscara do Rei Geleia",
              sprite: "King_Slime_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "ks-trophy", itemId: null, name: "King Slime Trophy", namePt: "Troféu do Rei Geleia",
              sprite: "King_Slime_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "eye-of-cthulhu": {
      groups: [
        {
          bossName: "Eye of Cthulhu",
          biome: null,
          poolNotes: [
            "Minério e sementes variam conforme o bioma maligno do mundo"
          ],
          drops: [
            {
              id: "eoc-demonite", itemId: null, name: "Demonite Ore", namePt: "Minério de Demonita",
              sprite: "Demonite_Ore.png", wikiPage: "Demonite Ore", kind: "guaranteed", type: "Material",
              qty: "30–90", rate: "100%", mode: "all", biome: "corruption", v145: false,
              note: "Apenas em mundos de Corrupção. Funde em Demonite Bars."
            },
            {
              id: "eoc-corrupt-seeds", itemId: null, name: "Corrupt Seeds", namePt: "Sementes Corrompidas",
              sprite: "Corrupt_Seeds.png", wikiPage: "Corrupt Seeds", kind: "guaranteed", type: "Semente",
              qty: "1–3", rate: "100%", mode: "all", biome: "corruption", v145: false,
              note: "Apenas em mundos de Corrupção."
            },
            {
              id: "eoc-crimtane", itemId: null, name: "Crimtane Ore", namePt: "Minério de Carmesim",
              sprite: "Crimtane_Ore.png", wikiPage: "Crimtane Ore", kind: "guaranteed", type: "Material",
              qty: "30–90", rate: "100%", mode: "all", biome: "crimson", v145: false,
              note: "Apenas em mundos de Carmesim. Funde em Crimtane Bars."
            },
            {
              id: "eoc-crimson-seeds", itemId: null, name: "Crimson Seeds", namePt: "Sementes Carmesim",
              sprite: "Crimson_Seeds.png", wikiPage: "Crimson Seeds", kind: "guaranteed", type: "Semente",
              qty: "1–3", rate: "100%", mode: "all", biome: "crimson", v145: false,
              note: "Apenas em mundos de Carmesim."
            },
            {
              id: "eoc-unholy-arrow", itemId: null, name: "Unholy Arrow", namePt: "Flecha Profana",
              sprite: "Unholy_Arrow.png", wikiPage: "Unholy Arrow", kind: "guaranteed", type: "Munição",
              qty: "20–50", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Flecha perfurante (atravessa até 5 alvos) — ótima contra EoW!"
            },
            {
              id: "eoc-lesser-hp", itemId: null, name: "Lesser Healing Potion", namePt: "Poção de Cura Menor",
              sprite: "Lesser_Healing_Potion.png", wikiPage: "Lesser Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 50 HP."
            },
            {
              id: "eoc-binoculars", itemId: null, name: "Binoculars", namePt: "Binóculos",
              sprite: "Binoculars.png", wikiPage: "Binoculars", kind: "loot", type: "Ferramenta",
              qty: "1", rate: { classic: "2.5%", expert: "3.33%", master: "3.33%" }, mode: "all", biome: null, v145: false,
              note: "Expande muito o campo de visão ao segurar."
            },
            {
              id: "eoc-badgers-hat", itemId: null, name: "Badger's Hat", namePt: "Chapéu de Texugo",
              sprite: "Badger's_Hat.png", wikiPage: "Badger's Hat", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "100%*", mode: "all", biome: null, v145: false,
              note: "Especial: 100% se derrotar Eye of Cthulhu e Wall of Flesh no **mesmo dia**!"
            },
            {
              id: "eoc-shield", itemId: "shield-of-cthulhu", name: "Shield of Cthulhu", namePt: "Escudo de Cthulhu",
              sprite: "Shield_of_Cthulhu.png", wikiPage: "Shield of Cthulhu", kind: "expert", type: "Acessório",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: dash instantâneo com i-frames."
            },
            {
              id: "eoc-relic", itemId: null, name: "Eye of Cthulhu Relic", namePt: "Relíquia do Olho",
              sprite: "Eye_of_Cthulhu_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "eoc-aviators", itemId: null, name: "0x33's Aviators", namePt: "Óculos Aviador 0x33",
              sprite: "0x33's_Aviators.png", wikiPage: "0x33's Aviators", kind: "master", type: "Vaidade",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Óculos cosméticos garantidos no Master Mode."
            },
            {
              id: "eoc-pet", itemId: null, name: "Suspicious Grinning Eye", namePt: "Olho Sorridente Suspeito",
              sprite: "Suspicious_Grinning_Eye.png", wikiPage: "Suspicious Grinning Eye", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Suspicious Eye."
            },
            {
              id: "eoc-mask", itemId: null, name: "Eye of Cthulhu Mask", namePt: "Máscara do Olho",
              sprite: "Eye_of_Cthulhu_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "eoc-trophy", itemId: null, name: "Eye of Cthulhu Trophy", namePt: "Troféu do Olho",
              sprite: "Eye_of_Cthulhu_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "evil-boss": {
      groups: [
        {
          bossName: "Eater of Worlds",
          biome: "corruption",
          poolNotes: [
            "Segmentos individuais também dropam Demonite Ore e Shadow Scale durante a luta"
          ],
          drops: [
            {
              id: "eow-demonite", itemId: null, name: "Demonite Ore", namePt: "Minério de Demonita",
              sprite: "Demonite_Ore.png", wikiPage: "Demonite Ore", kind: "guaranteed", type: "Material",
              qty: { classic: "20–395", expert: "80–110 +seg", master: "110–135 +seg" }, rate: "100%", mode: "all", biome: "corruption", v145: false,
              note: "No Expert/Master, parte vem dos segmentos e parte da Treasure Bag."
            },
            {
              id: "eow-scale", itemId: null, name: "Shadow Scale", namePt: "Escama Sombria",
              sprite: "Shadow_Scale.png", wikiPage: "Shadow Scale", kind: "guaranteed", type: "Material",
              qty: { classic: "0–134", expert: "20–40 +seg", master: "30–50 +seg" }, rate: "100%", mode: "all", biome: "corruption", v145: false,
              note: "Necessária para Nightmare Pickaxe e Shadow Armor."
            },
            {
              id: "eow-lesser-hp", itemId: null, name: "Lesser Healing Potion", namePt: "Poção de Cura Menor",
              sprite: "Lesser_Healing_Potion.png", wikiPage: "Lesser Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: "corruption", v145: false,
              note: "Cura 50 HP."
            },
            {
              id: "eow-bone", itemId: null, name: "Eater's Bone", namePt: "Osso do Devorador",
              sprite: "Eater's_Bone.png", wikiPage: "Eater's Bone", kind: "loot", type: "Pet",
              qty: "1", rate: "5%", mode: "all", biome: "corruption", v145: false,
              note: "Invoca o pet voador Baby Eater."
            },
            {
              id: "eow-worm-scarf", itemId: "worm-scarf", name: "Worm Scarf", namePt: "Cachecol de Minhoca",
              sprite: "Worm_Scarf.png", wikiPage: "Worm Scarf", kind: "expert", type: "Acessório",
              qty: "1", rate: "100%", mode: "expert", biome: "corruption", v145: false,
              note: "Exclusivo Expert+: reduz 17% de TODO dano recebido."
            },
            {
              id: "eow-relic", itemId: null, name: "Eater of Worlds Relic", namePt: "Relíquia do Devorador",
              sprite: "Eater_of_Worlds_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: "corruption", v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "eow-pet", itemId: null, name: "Writhing Remains", namePt: "Restos Contorcidos",
              sprite: "Writhing_Remains.png", wikiPage: "Writhing Remains", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: "corruption", v145: false,
              note: "Exclusivo Master Mode: invoca o pet Tiny Eater."
            },
            {
              id: "eow-mask", itemId: null, name: "Eater of Worlds Mask", namePt: "Máscara do Devorador",
              sprite: "Eater_of_Worlds_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: "corruption", v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "eow-trophy", itemId: null, name: "Eater of Worlds Trophy", namePt: "Troféu do Devorador",
              sprite: "Eater_of_Worlds_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: "corruption", v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        },
        {
          bossName: "Brain of Cthulhu",
          biome: "crimson",
          poolNotes: [
            "Creepers da Fase 1 também dropam Crimtane Ore e Tissue Sample"
          ],
          drops: [
            {
              id: "boc-crimtane", itemId: null, name: "Crimtane Ore", namePt: "Minério de Carmesim",
              sprite: "Crimtane_Ore.png", wikiPage: "Crimtane Ore", kind: "guaranteed", type: "Material",
              qty: { classic: "40–90 +Cr", expert: "80–110 +Cr", master: "110–135 +Cr" }, rate: "100%", mode: "all", biome: "crimson", v145: false,
              note: "No Expert/Master, parte vem dos Creepers e parte da Treasure Bag."
            },
            {
              id: "boc-sample", itemId: null, name: "Tissue Sample", namePt: "Amostra de Tecido",
              sprite: "Tissue_Sample.png", wikiPage: "Tissue Sample", kind: "guaranteed", type: "Material",
              qty: { classic: "Creepers", expert: "20–40 +Cr", master: "30–50 +Cr" }, rate: "100%", mode: "all", biome: "crimson", v145: false,
              note: "Necessária para Deathbringer Pickaxe e Crimson Armor."
            },
            {
              id: "boc-lesser-hp", itemId: null, name: "Lesser Healing Potion", namePt: "Poção de Cura Menor",
              sprite: "Lesser_Healing_Potion.png", wikiPage: "Lesser Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: "crimson", v145: false,
              note: "Cura 50 HP."
            },
            {
              id: "boc-bone-rattle", itemId: null, name: "Bone Rattle", namePt: "Chocalho de Osso",
              sprite: "Bone_Rattle.png", wikiPage: "Bone Rattle", kind: "loot", type: "Pet",
              qty: "1", rate: "5%", mode: "all", biome: "crimson", v145: false,
              note: "Invoca o pet voador Baby Face Monster."
            },
            {
              id: "boc-confusion", itemId: "brain-of-confusion", name: "Brain of Confusion", namePt: "Cérebro da Confusão",
              sprite: "Brain_of_Confusion.png", wikiPage: "Brain of Confusion", kind: "expert", type: "Acessório",
              qty: "1", rate: "100%", mode: "expert", biome: "crimson", v145: false,
              note: "Exclusivo Expert+: 16.7% chance de esquiva total + crítico."
            },
            {
              id: "boc-relic", itemId: null, name: "Brain of Cthulhu Relic", namePt: "Relíquia do Cérebro",
              sprite: "Brain_of_Cthulhu_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: "crimson", v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "boc-pet", itemId: null, name: "Brain in a Jar", namePt: "Cérebro no Pote",
              sprite: "Brain_in_a_Jar.png", wikiPage: "Brain in a Jar", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: "crimson", v145: false,
              note: "Exclusivo Master Mode: invoca o pet Spider Brain."
            },
            {
              id: "boc-mask", itemId: null, name: "Brain of Cthulhu Mask", namePt: "Máscara do Cérebro",
              sprite: "Brain_of_Cthulhu_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: "crimson", v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "boc-trophy", itemId: null, name: "Brain of Cthulhu Trophy", namePt: "Troféu do Cérebro",
              sprite: "Brain_of_Cthulhu_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: "crimson", v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "queen-bee": {
      groups: [
        {
          bossName: "Queen Bee",
          biome: null,
          poolNotes: [
            "1 de 3 armas garantida: Bee Gun, Bee Keeper ou The Bee's Knees",
            "Expert+: 1 de 3 peças de vaidade Bee garantida + Hive Wand 100%"
          ],
          drops: [
            {
              id: "qb-bee-wax", itemId: null, name: "Bee Wax", namePt: "Cera de Abelha",
              sprite: "Bee_Wax.png", wikiPage: "Bee Wax", kind: "guaranteed", type: "Material",
              qty: { classic: "16–26", expert: "17–30", master: "17–30" }, rate: "100%", mode: "all", biome: null, v145: false,
              note: "Usada para craftar Bee Armor, Hornet Staff e Beenades."
            },
            {
              id: "qb-bottled-honey", itemId: null, name: "Bottled Honey", namePt: "Mel Engarrafado",
              sprite: "Bottled_Honey.png", wikiPage: "Bottled Honey", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 80 HP e dá buff Honey de regeneração."
            },
            {
              id: "qb-beenade", itemId: "beenade", name: "Beenade", namePt: "Beenade",
              sprite: "Beenade.png", wikiPage: "Beenade", kind: "guaranteed", type: "Arma",
              qty: { classic: "10–30", expert: "10–29", master: "10–29" }, rate: { classic: "75%", expert: "100%", master: "100%" }, mode: "all", biome: null, v145: false,
              note: "Derrete Skeletron e Wall of Flesh com Hive Pack!"
            },
            {
              id: "qb-bee-gun", itemId: null, name: "Bee Gun", namePt: "Arma de Abelhas",
              sprite: "Bee_Gun.png", wikiPage: "Bee Gun", kind: "loot", type: "Mage",
              qty: "1", rate: "33.3%", mode: "all", biome: null, v145: false,
              note: "Dispara enxame de abelhas teleguiadas de baixo custo de mana."
            },
            {
              id: "qb-bee-keeper", itemId: null, name: "Bee Keeper", namePt: "Espada Apicultora",
              sprite: "Bee_Keeper.png", wikiPage: "Bee Keeper", kind: "loot", type: "Melee",
              qty: "1", rate: "33.3%", mode: "all", biome: null, v145: false,
              note: "Material da **Zenith**! Solta abelhas e pode confundir inimigos."
            },
            {
              id: "qb-bees-knees", itemId: "the-bees-knees", name: "The Bee's Knees", namePt: "O Joelho da Abelha",
              sprite: "The_Bee's_Knees.png", wikiPage: "The Bee's Knees", kind: "loot", type: "Ranged",
              qty: "1", rate: "33.3%", mode: "all", biome: null, v145: false,
              note: "Converte flechas de madeira em 4–5 abelhas teleguiadas."
            },
            {
              id: "qb-honey-comb", itemId: null, name: "Honey Comb", namePt: "Favo de Mel",
              sprite: "Honey_Comb.png", wikiPage: "Honey Comb", kind: "loot", type: "Acessório",
              qty: "1", rate: "33.3%", mode: "all", biome: null, v145: false,
              note: "Material do Stinger Necklace e Sweetheart Necklace."
            },
            {
              id: "qb-hive-wand", itemId: null, name: "Hive Wand", namePt: "Varinha de Colmeia",
              sprite: "Hive_Wand.png", wikiPage: "Hive Wand", kind: "loot", type: "Ferramenta",
              qty: "1", rate: { classic: "33.3%", expert: "100%", master: "100%" }, mode: "all", biome: null, v145: false,
              note: "Coloca blocos de colmeia (ótimo para farm de mel)."
            },
            {
              id: "qb-honeyed-goggles", itemId: null, name: "Honeyed Goggles", namePt: "Óculos de Mel",
              sprite: "Honeyed_Goggles.png", wikiPage: "Honeyed Goggles", kind: "loot", type: "Montaria",
              qty: "1", rate: { classic: "5%", expert: "11.1%", master: "11.1%" }, mode: "all", biome: null, v145: false,
              note: "Montaria de abelha voadora no Pré-Hardmode!"
            },
            {
              id: "qb-nectar", itemId: null, name: "Nectar", namePt: "Néctar",
              sprite: "Nectar.png", wikiPage: "Nectar", kind: "loot", type: "Pet",
              qty: "1", rate: { classic: "6.7%", expert: "11.1%", master: "11.1%" }, mode: "all", biome: null, v145: false,
              note: "Invoca o pet voador Baby Hornet."
            },
            {
              id: "qb-queen-of-bees", itemId: null, name: "Queen of Bees", namePt: "Rainha das Abelhas (Pet)",
              sprite: "Queen_of_Bees.png", wikiPage: "Queen of Bees", kind: "loot", type: "Vaidade",
              qty: "1", rate: { classic: "6.67%", expert: "11.1%", master: "11.1%" }, mode: "all", biome: null, v145: true,
              note: "Drop adicionado na 1.4.5+! (Item/equipamento temático da Queen Bee.)"
            },
            {
              id: "qb-hive-pack", itemId: "hive-pack", name: "Hive Pack", namePt: "Mochila de Colmeia",
              sprite: "Hive_Pack.png", wikiPage: "Hive Pack", kind: "expert", type: "Acessório",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: buffa todas as armas de abelha!"
            },
            {
              id: "qb-relic", itemId: null, name: "Queen Bee Relic", namePt: "Relíquia da Abelha Rainha",
              sprite: "Queen_Bee_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "qb-pet", itemId: null, name: "Sparkling Honey", namePt: "Mel Cintilante",
              sprite: "Sparkling_Honey.png", wikiPage: "Sparkling Honey", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Honey Bee."
            },
            {
              id: "qb-bee-hat", itemId: null, name: "Bee Hat", namePt: "Chapéu de Abelha",
              sprite: "Bee_Hat.png", wikiPage: "Bee set", kind: "vanity", type: "Vaidade",
              qty: "1", rate: { classic: "11.1%", expert: "33.3%", master: "33.3%" }, mode: "all", biome: null, v145: false,
              note: "Parte do conjunto de vaidade Bee."
            },
            {
              id: "qb-bee-shirt", itemId: null, name: "Bee Shirt", namePt: "Camisa de Abelha",
              sprite: "Bee_Shirt.png", wikiPage: "Bee set", kind: "vanity", type: "Vaidade",
              qty: "1", rate: { classic: "11.1%", expert: "33.3%", master: "33.3%" }, mode: "all", biome: null, v145: false,
              note: "Parte do conjunto de vaidade Bee."
            },
            {
              id: "qb-bee-pants", itemId: null, name: "Bee Pants", namePt: "Calça de Abelha",
              sprite: "Bee_Pants.png", wikiPage: "Bee set", kind: "vanity", type: "Vaidade",
              qty: "1", rate: { classic: "11.1%", expert: "33.3%", master: "33.3%" }, mode: "all", biome: null, v145: false,
              note: "Parte do conjunto de vaidade Bee."
            },
            {
              id: "qb-mask", itemId: null, name: "Queen Bee Mask", namePt: "Máscara da Abelha Rainha",
              sprite: "Queen_Bee_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "qb-trophy", itemId: null, name: "Queen Bee Trophy", namePt: "Troféu da Abelha Rainha",
              sprite: "Queen_Bee_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "deerclops": {
      groups: [
        {
          bossName: "Deerclops",
          biome: null,
          poolNotes: [
            "1 de 4 armas/ferramentas garantida: Pew-matic Horn, Weather Pain, Houndius Shootius ou Lucy the Axe"
          ],
          drops: [
            {
              id: "dc-hp", itemId: null, name: "Healing Potion", namePt: "Poção de Cura",
              sprite: "Healing_Potion.png", wikiPage: "Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 100 HP."
            },
            {
              id: "dc-pewmatic", itemId: null, name: "Pew-matic Horn", namePt: "Buzina Pew-matic",
              sprite: "Pew-matic_Horn.png", wikiPage: "Pew-matic Horn", kind: "loot", type: "Ranged",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "Dispara objetos aleatórios do Don't Starve usando balas."
            },
            {
              id: "dc-weather-pain", itemId: "weather-pain", name: "Weather Pain", namePt: "Dor Climática",
              sprite: "Weather_Pain.png", wikiPage: "Weather Pain", kind: "loot", type: "Mage",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "Furacão passivo que soma DPS grátis junto da arma principal."
            },
            {
              id: "dc-houndius", itemId: null, name: "Houndius Shootius", namePt: "Houndius Shootius",
              sprite: "Houndius_Shootius.png", wikiPage: "Houndius Shootius", kind: "loot", type: "Sentinela",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "Sentinela de fogo excelente no Pré-Hardmode (não usa mana!)."
            },
            {
              id: "dc-lucy", itemId: null, name: "Lucy the Axe", namePt: "Lucy o Machado",
              sprite: "Lucy_the_Axe.png", wikiPage: "Lucy the Axe", kind: "loot", type: "Machado",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "Machado mais rápido do Pré-Hardmode (e conversa com você!)."
            },
            {
              id: "dc-eye-bone", itemId: "eye-bone", name: "Eye Bone", namePt: "Osso de Olho (Chester)",
              sprite: "Eye_Bone.png", wikiPage: "Eye Bone", kind: "loot", type: "Pet",
              qty: "1", rate: "33.3%", mode: "all", biome: null, v145: false,
              note: "Invoca o Chester: cofre/Piggy Bank portátil o jogo inteiro!"
            },
            {
              id: "dc-eyebrella", itemId: null, name: "Eyebrella", namePt: "Guarda-Olho",
              sprite: "Eyebrella.png", wikiPage: "Eyebrella", kind: "loot", type: "Vaidade",
              qty: "1", rate: "33.3%", mode: "all", biome: null, v145: false,
              note: "Chapéu crossover Don't Starve."
            },
            {
              id: "dc-radio-thing", itemId: null, name: "Radio Thing", namePt: "Coisa de Rádio",
              sprite: "Radio_Thing.png", wikiPage: "Radio Thing", kind: "loot", type: "Acessório",
              qty: "1", rate: "33.3%", mode: "all", biome: null, v145: false,
              note: "Aplica o filtro visual sombrio 'The Constant' do Don't Starve."
            },
            {
              id: "dc-chester-gecko", itemId: null, name: "Dizzy's Rare Gecko Chester", namePt: "Chester Lagartixa Raro",
              sprite: "Dizzy's_Rare_Gecko_Chester.png", wikiPage: "Dizzy's Rare Gecko Chester", kind: "loot", type: "Vaidade",
              qty: "1", rate: "7.14%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético raro (1/14 de chance)."
            },
            {
              id: "dc-bone-helm", itemId: "bone-helm", name: "Bone Helm", namePt: "Elmo Ósseo",
              sprite: "Bone_Helm.png", wikiPage: "Bone Helm", kind: "expert", type: "Acessório",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: invoca mãos sombrias para DPS passivo!"
            },
            {
              id: "dc-relic", itemId: null, name: "Deerclops Relic", namePt: "Relíquia do Cerviclope",
              sprite: "Deerclops_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "dc-pet", itemId: null, name: "Deerclops Eyeball", namePt: "Olho de Cerviclope",
              sprite: "Deerclops_Eyeball.png", wikiPage: "Deerclops Eyeball", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Mini Deerclops."
            },
            {
              id: "dc-mask", itemId: null, name: "Deerclops Mask", namePt: "Máscara do Cerviclope",
              sprite: "Deerclops_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "dc-trophy", itemId: null, name: "Deerclops Trophy", namePt: "Troféu do Cerviclope",
              sprite: "Deerclops_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "skeletron": {
      groups: [
        {
          bossName: "Skeletron",
          biome: null,
          poolNotes: [
            "No Clássico: 1 de 3 pode cair (Book, Hand ou Mask) · No Expert+: 1 de 3 é garantido!",
            "Derrotá-lo libera a exploração completa da Dungeon"
          ],
          drops: [
            {
              id: "sk-hp", itemId: null, name: "Healing Potion", namePt: "Poção de Cura",
              sprite: "Healing_Potion.png", wikiPage: "Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 100 HP."
            },
            {
              id: "sk-book", itemId: null, name: "Book of Skulls", namePt: "Livro de Crânios",
              sprite: "Book_of_Skulls.png", wikiPage: "Book of Skulls", kind: "loot", type: "Mage",
              qty: "1", rate: { classic: "10.5%", expert: "33.3%", master: "33.3%" }, mode: "all", biome: null, v145: false,
              note: "Dispara crânios flamejantes que atravessam até 3 inimigos."
            },
            {
              id: "sk-hand", itemId: null, name: "Skeletron Hand", namePt: "Mão de Esqueletron",
              sprite: "Skeletron_Hand.png", wikiPage: "Skeletron Hand", kind: "loot", type: "Gancho",
              qty: "1", rate: { classic: "12.24%", expert: "33.3%", master: "33.3%" }, mode: "all", biome: null, v145: false,
              note: "Gancho com 2 braços e bom alcance no Pré-Hardmode."
            },
            {
              id: "sk-couch", itemId: null, name: "Chippy's Couch", namePt: "Sofá do Chippy",
              sprite: "Chippy's_Couch.png", wikiPage: "Chippy's Couch", kind: "vanity", type: "Móvel",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Item cosmético homenagem a ChippyGaming (1/7 de chance)."
            },
            {
              id: "sk-bone-glove", itemId: null, name: "Bone Glove", namePt: "Luva de Osso",
              sprite: "Bone_Glove.png", wikiPage: "Bone Glove", kind: "expert", type: "Acessório",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: arremessa ossos em X automaticamente ao atacar!"
            },
            {
              id: "sk-relic", itemId: null, name: "Skeletron Relic", namePt: "Relíquia do Esqueletron",
              sprite: "Skeletron_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "sk-pet", itemId: null, name: "Possessed Skull", namePt: "Crânio Possuído",
              sprite: "Possessed_Skull.png", wikiPage: "Possessed Skull", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Skeletron Jr."
            },
            {
              id: "sk-mask", itemId: null, name: "Skeletron Mask", namePt: "Máscara do Esqueletron",
              sprite: "Skeletron_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: { classic: "14.29%", expert: "33.3%", master: "33.3%" }, mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético."
            },
            {
              id: "sk-trophy", itemId: null, name: "Skeletron Trophy", namePt: "Troféu do Esqueletron",
              sprite: "Skeletron_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "wall-of-flesh": {
      groups: [
        {
          bossName: "Wall of Flesh",
          biome: null,
          poolNotes: [
            "1 de 4 armas garantida + 1 de 4 emblemas garantido por kill",
            "Jogue qualquer Emblema no Shimmer para girar até a sua classe!"
          ],
          drops: [
            {
              id: "wof-pwnhammer", itemId: null, name: "Pwnhammer", namePt: "Martelo Pwnhammer",
              sprite: "Pwnhammer.png", wikiPage: "Pwnhammer", kind: "guaranteed", type: "Martelo",
              qty: "1", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Quebra Altares Malignos para gerar minérios do Hardmode!"
            },
            {
              id: "wof-hp", itemId: null, name: "Healing Potion", namePt: "Poção de Cura",
              sprite: "Healing_Potion.png", wikiPage: "Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 100 HP."
            },
            {
              id: "wof-breaker", itemId: null, name: "Breaker Blade", namePt: "Lâmina Quebradora",
              sprite: "Breaker_Blade.png", wikiPage: "Breaker Blade", kind: "loot", type: "Melee",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "Dá 2.5× dano em inimigos com HP cheio (>90%)!"
            },
            {
              id: "wof-car", itemId: null, name: "Clockwork Assault Rifle", namePt: "Rifle de Rajada",
              sprite: "Clockwork_Assault_Rifle.png", wikiPage: "Clockwork Assault Rifle", kind: "loot", type: "Ranged",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "3 tiros por rajada gastando só 1 bala — excelente no início do HM."
            },
            {
              id: "wof-laser", itemId: null, name: "Laser Rifle", namePt: "Rifle Laser",
              sprite: "Laser_Rifle.png", wikiPage: "Laser Rifle", kind: "loot", type: "Mage",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "Versão Hardmode da Space Gun (não fica 0 mana com Meteor)."
            },
            {
              id: "wof-firecracker", itemId: "firecracker", name: "Firecracker", namePt: "Firecracker",
              sprite: "Firecracker.png", wikiPage: "Firecracker", kind: "loot", type: "Summon",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "Chicote explosivo (2.75×) — monstruoso com Abigail/Sanguine/Desert Tiger!"
            },
            {
              id: "wof-warrior", itemId: "warrior-emblem", name: "Warrior Emblem", namePt: "Emblema do Guerreiro",
              sprite: "Warrior_Emblem.png", wikiPage: "Warrior Emblem", kind: "loot", type: "Acessório",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "+15% dano melee (Shimmer gira para outro emblema)."
            },
            {
              id: "wof-ranger", itemId: "ranger-emblem", name: "Ranger Emblem", namePt: "Emblema do Atirador",
              sprite: "Ranger_Emblem.png", wikiPage: "Ranger Emblem", kind: "loot", type: "Acessório",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "+15% dano ranged (Shimmer gira para outro emblema)."
            },
            {
              id: "wof-sorcerer", itemId: "sorcerer-emblem", name: "Sorcerer Emblem", namePt: "Emblema do Feiticeiro",
              sprite: "Sorcerer_Emblem.png", wikiPage: "Sorcerer Emblem", kind: "loot", type: "Acessório",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "+15% dano mágico (Shimmer gira para outro emblema)."
            },
            {
              id: "wof-summoner", itemId: "summoner-emblem", name: "Summoner Emblem", namePt: "Emblema do Invocador",
              sprite: "Summoner_Emblem.png", wikiPage: "Summoner Emblem", kind: "loot", type: "Acessório",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "+15% dano summon (Shimmer gira para outro emblema)."
            },
            {
              id: "wof-demon-heart", itemId: null, name: "Demon Heart", namePt: "Coração Demoníaco",
              sprite: "Demon_Heart.png", wikiPage: "Demon Heart", kind: "expert", type: "Upgrade",
              qty: "1", rate: "100% (1ª)", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: +1 slot de acessório permanente!"
            },
            {
              id: "wof-relic", itemId: null, name: "Wall of Flesh Relic", namePt: "Relíquia da Parede de Carne",
              sprite: "Wall_of_Flesh_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "wof-goat-skull", itemId: null, name: "Goat Skull", namePt: "Crânio de Bode",
              sprite: "Goat_Skull.png", wikiPage: "Goat Skull", kind: "master", type: "Montaria",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: montaria rápida Goat Mount."
            },
            {
              id: "wof-badgers-hat", itemId: null, name: "Badger's Hat", namePt: "Chapéu de Texugo",
              sprite: "Badger's_Hat.png", wikiPage: "Badger's Hat", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "100%*", mode: "all", biome: null, v145: false,
              note: "Especial: 100% se derrotar WoF e Eye of Cthulhu no **mesmo dia**!"
            },
            {
              id: "wof-mask", itemId: null, name: "Wall of Flesh Mask", namePt: "Máscara da Parede de Carne",
              sprite: "Wall_of_Flesh_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "wof-trophy", itemId: null, name: "Wall of Flesh Trophy", namePt: "Troféu da Parede de Carne",
              sprite: "Wall_of_Flesh_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "queen-slime": {
      groups: [
        {
          bossName: "Queen Slime",
          biome: null,
          poolNotes: [
            "1 de 3 peças Crystal Assassin no Clássico (2 de 3 no Expert+)"
          ],
          drops: [
            {
              id: "qs-balloon", itemId: null, name: "Sparkle Slime Balloon", namePt: "Balão de Geleia Brilhante",
              sprite: "Sparkle_Slime_Balloon.png", wikiPage: "Sparkle Slime Balloon", kind: "guaranteed", type: "Diversão",
              qty: "25–75", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Balões decorativos brilhantes (não causam dano)."
            },
            {
              id: "qs-ghp", itemId: null, name: "Greater Healing Potion", namePt: "Poção de Cura Maior",
              sprite: "Greater_Healing_Potion.png", wikiPage: "Greater Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 150 HP."
            },
            {
              id: "qs-ca-hood", itemId: "crystal-assassin-armor", name: "Crystal Assassin Hood", namePt: "Capuz Assassino de Cristal",
              sprite: "Crystal_Assassin_Hood.png", wikiPage: "Crystal Assassin armor", kind: "loot", type: "Armadura",
              qty: "1", rate: { classic: "33.3%", expert: "66.7%", master: "66.7%" }, mode: "all", biome: null, v145: false,
              note: "Parte do set que dá **dash embutido** e +15% dmg/crit universal!"
            },
            {
              id: "qs-ca-shirt", itemId: "crystal-assassin-armor", name: "Crystal Assassin Shirt", namePt: "Peitoral Assassino de Cristal",
              sprite: "Crystal_Assassin_Shirt.png", wikiPage: "Crystal Assassin armor", kind: "loot", type: "Armadura",
              qty: "1", rate: { classic: "33.3%", expert: "66.7%", master: "66.7%" }, mode: "all", biome: null, v145: false,
              note: "Parte do set Crystal Assassin (36 def total)."
            },
            {
              id: "qs-ca-pants", itemId: "crystal-assassin-armor", name: "Crystal Assassin Pants", namePt: "Calça Assassina de Cristal",
              sprite: "Crystal_Assassin_Pants.png", wikiPage: "Crystal Assassin armor", kind: "loot", type: "Armadura",
              qty: "1", rate: { classic: "33.3%", expert: "66.7%", master: "66.7%" }, mode: "all", biome: null, v145: false,
              note: "Parte do set Crystal Assassin (36 def total)."
            },
            {
              id: "qs-blade-staff", itemId: "blade-staff", name: "Blade Staff", namePt: "Cajado de Lâmina",
              sprite: "Blade_Staff.png", wikiPage: "Blade Staff", kind: "loot", type: "Summon",
              qty: "1", rate: { classic: "25%", expert: "33.3%", master: "33.3%" }, mode: "all", biome: null, v145: false,
              note: "Minions ignoram 25 de defesa — absurdo com tag de chicotes!"
            },
            {
              id: "qs-pillion", itemId: "gelatinous-pillion", name: "Gelatinous Pillion", namePt: "Garupa Gelatinosa",
              sprite: "Gelatinous_Pillion.png", wikiPage: "Gelatinous Pillion", kind: "loot", type: "Montaria",
              qty: "1", rate: { classic: "25%", expert: "50%", master: "50%" }, mode: "all", biome: null, v145: false,
              note: "Montaria alada com 2.66s de voo + fast-fall."
            },
            {
              id: "qs-hook", itemId: null, name: "Hook of Dissonance", namePt: "Gancho da Dissonância",
              sprite: "Hook_of_Dissonance.png", wikiPage: "Hook of Dissonance", kind: "loot", type: "Gancho",
              qty: "1", rate: { classic: "33.3%", expert: "50%", master: "50%" }, mode: "all", biome: null, v145: false,
              note: "Teleporta você instantaneamente até o local onde o gancho acertar!"
            },
            {
              id: "qs-gelatin", itemId: null, name: "Volatile Gelatin", namePt: "Gelatina Volátil",
              sprite: "Volatile_Gelatin.png", wikiPage: "Volatile Gelatin", kind: "expert", type: "Acessório",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: dispara projéteis de cristal automaticamente perto de inimigos."
            },
            {
              id: "qs-relic", itemId: null, name: "Queen Slime Relic", namePt: "Relíquia da Geleia Rainha",
              sprite: "Queen_Slime_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "qs-pet", itemId: null, name: "Regal Delicacy", namePt: "Iguaria Real",
              sprite: "Regal_Delicacy.png", wikiPage: "Regal Delicacy", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Slime Princess."
            },
            {
              id: "qs-mask", itemId: null, name: "Queen Slime Mask", namePt: "Máscara da Geleia Rainha",
              sprite: "Queen_Slime_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "qs-trophy", itemId: null, name: "Queen Slime Trophy", namePt: "Troféu da Geleia Rainha",
              sprite: "Queen_Slime_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "the-destroyer": {
      groups: [
        {
          bossName: "The Destroyer",
          biome: null,
          poolNotes: [
            "Desbloqueia Steampunker e craft de Megashark / Super Star Shooter / Hallowed Armor"
          ],
          drops: [
            {
              id: "td-might", itemId: null, name: "Soul of Might", namePt: "Alma do Poder",
              sprite: "Soul_of_Might.png", wikiPage: "Soul of Might", kind: "guaranteed", type: "Material",
              qty: "25–40", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Usada em Megashark, Light Disc, True Night's Edge e Avenger Emblem."
            },
            {
              id: "td-hallowed", itemId: null, name: "Hallowed Bar", namePt: "Barra Consagrada",
              sprite: "Hallowed_Bar.png", wikiPage: "Hallowed Bar", kind: "guaranteed", type: "Material",
              qty: { classic: "15–30", expert: "20–35", master: "20–35" }, rate: "100%", mode: "all", biome: null, v145: false,
              note: "Usada na Hallowed Armor, Durendal, Excalibur e Super Star Shooter."
            },
            {
              id: "td-ghp", itemId: null, name: "Greater Healing Potion", namePt: "Poção de Cura Maior",
              sprite: "Greater_Healing_Potion.png", wikiPage: "Greater Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 150 HP."
            },
            {
              id: "td-wagon", itemId: null, name: "Mechanical Wagon Piece", namePt: "Peça do Vagão Mecânico",
              sprite: "Mechanical_Wagon_Piece.png", wikiPage: "Mechanical Cart", kind: "expert", type: "Material",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: combine as 3 peças mecânicas para criar o Mechanical Cart!"
            },
            {
              id: "td-relic", itemId: null, name: "Destroyer Relic", namePt: "Relíquia do Destruidor",
              sprite: "Destroyer_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "td-pet", itemId: null, name: "Deactivated Probe", namePt: "Sonda Desativada",
              sprite: "Deactivated_Probe.png", wikiPage: "Deactivated Probe", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Destroyer-Lite."
            },
            {
              id: "td-mask", itemId: null, name: "Destroyer Mask", namePt: "Máscara do Destruidor",
              sprite: "Destroyer_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "td-trophy", itemId: null, name: "Destroyer Trophy", namePt: "Troféu do Destruidor",
              sprite: "Destroyer_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "the-twins": {
      groups: [
        {
          bossName: "The Twins",
          biome: null,
          poolNotes: [
            "Cada olho tem seu próprio troféu (10% Retinazer · 10% Spazmatism)"
          ],
          drops: [
            {
              id: "tw-sight", itemId: null, name: "Soul of Sight", namePt: "Alma da Visão",
              sprite: "Soul_of_Sight.png", wikiPage: "Soul of Sight", kind: "guaranteed", type: "Material",
              qty: "25–40", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Usada em Optic Staff, Rainbow Rod, True Night's Edge e Avenger Emblem."
            },
            {
              id: "tw-hallowed", itemId: null, name: "Hallowed Bar", namePt: "Barra Consagrada",
              sprite: "Hallowed_Bar.png", wikiPage: "Hallowed Bar", kind: "guaranteed", type: "Material",
              qty: { classic: "15–30", expert: "20–35", master: "20–35" }, rate: "100%", mode: "all", biome: null, v145: false,
              note: "Usada na Hallowed Armor, Durendal, Excalibur e Super Star Shooter."
            },
            {
              id: "tw-ghp", itemId: null, name: "Greater Healing Potion", namePt: "Poção de Cura Maior",
              sprite: "Greater_Healing_Potion.png", wikiPage: "Greater Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 150 HP."
            },
            {
              id: "tw-wheel", itemId: null, name: "Mechanical Wheel Piece", namePt: "Peça da Roda Mecânica",
              sprite: "Mechanical_Wheel_Piece.png", wikiPage: "Mechanical Cart", kind: "expert", type: "Material",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: combine as 3 peças mecânicas para criar o Mechanical Cart!"
            },
            {
              id: "tw-relic", itemId: null, name: "Twins Relic", namePt: "Relíquia dos Gêmeos",
              sprite: "Twins_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "tw-pet", itemId: null, name: "Pair of Eyeballs", namePt: "Par de Olhos",
              sprite: "Pair_of_Eyeballs.png", wikiPage: "Pair of Eyeballs", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca os pets Mini Retinazer & Spazmatism."
            },
            {
              id: "tw-mask", itemId: null, name: "Twins Mask", namePt: "Máscara dos Gêmeos",
              sprite: "Twins_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "tw-ret-trophy", itemId: null, name: "Retinazer Trophy", namePt: "Troféu do Retinazer",
              sprite: "Retinazer_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            },
            {
              id: "tw-spaz-trophy", itemId: null, name: "Spazmatism Trophy", namePt: "Troféu do Spazmatism",
              sprite: "Spazmatism_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "skeletron-prime": {
      groups: [
        {
          bossName: "Skeletron Prime",
          biome: null,
          poolNotes: [
            "Desbloqueia Flamethrower e completa as 3 almas dos Mecânicos"
          ],
          drops: [
            {
              id: "sp-fright", itemId: null, name: "Soul of Fright", namePt: "Alma do Pavor",
              sprite: "Soul_of_Fright.png", wikiPage: "Soul of Fright", kind: "guaranteed", type: "Material",
              qty: "25–40", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Usada em Flamethrower, True Night's Edge e Avenger Emblem."
            },
            {
              id: "sp-hallowed", itemId: null, name: "Hallowed Bar", namePt: "Barra Consagrada",
              sprite: "Hallowed_Bar.png", wikiPage: "Hallowed Bar", kind: "guaranteed", type: "Material",
              qty: { classic: "15–30", expert: "20–35", master: "20–35" }, rate: "100%", mode: "all", biome: null, v145: false,
              note: "Usada na Hallowed Armor, Durendal, Excalibur e Super Star Shooter."
            },
            {
              id: "sp-ghp", itemId: null, name: "Greater Healing Potion", namePt: "Poção de Cura Maior",
              sprite: "Greater_Healing_Potion.png", wikiPage: "Greater Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 150 HP."
            },
            {
              id: "sp-battery", itemId: null, name: "Mechanical Battery Piece", namePt: "Peça da Bateria Mecânica",
              sprite: "Mechanical_Battery_Piece.png", wikiPage: "Mechanical Cart", kind: "expert", type: "Material",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: combine as 3 peças mecânicas para criar o Mechanical Cart!"
            },
            {
              id: "sp-relic", itemId: null, name: "Skeletron Prime Relic", namePt: "Relíquia do Esqueletron Alfa",
              sprite: "Skeletron_Prime_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "sp-pet", itemId: null, name: "Robotic Skull", namePt: "Crânio Robótico",
              sprite: "Robotic_Skull.png", wikiPage: "Robotic Skull", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Mini Prime."
            },
            {
              id: "sp-mask", itemId: null, name: "Skeletron Prime Mask", namePt: "Máscara do Esqueletron Alfa",
              sprite: "Skeletron_Prime_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "sp-trophy", itemId: null, name: "Skeletron Prime Trophy", namePt: "Troféu do Esqueletron Alfa",
              sprite: "Skeletron_Prime_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "plantera": {
      groups: [
        {
          bossName: "Plantera",
          biome: null,
          poolNotes: [
            "1 de 8 armas garantida (1.4.5+ adicionou Vulgar Display of Flower!)",
            "1ª kill no Clássico sempre dropa Grenade Launcher (+ 50–149 Rocket I)"
          ],
          drops: [
            {
              id: "pl-temple-key", itemId: null, name: "Temple Key", namePt: "Chave do Templo",
              sprite: "Temple_Key.png", wikiPage: "Temple Key", kind: "guaranteed", type: "Chave",
              qty: "1", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Abre o Templo da Selva (Golem) e também cria Biome Keys (com moldes antigos)."
            },
            {
              id: "pl-ghp", itemId: null, name: "Greater Healing Potion", namePt: "Poção de Cura Maior",
              sprite: "Greater_Healing_Potion.png", wikiPage: "Greater Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 150 HP."
            },
            {
              id: "pl-grenade", itemId: null, name: "Grenade Launcher", namePt: "Lança-Granadas",
              sprite: "Grenade_Launcher.png", wikiPage: "Grenade Launcher", kind: "loot", type: "Ranged",
              qty: "1", rate: "12.5%", mode: "all", biome: null, v145: false,
              note: "Vem com 50–149 Rocket I (100% na 1ª kill no Clássico!)."
            },
            {
              id: "pl-venus", itemId: null, name: "Venus Magnum", namePt: "Venus Magnum",
              sprite: "Venus_Magnum.png", wikiPage: "Venus Magnum", kind: "loot", type: "Ranged",
              qty: "1", rate: "12.5%", mode: "all", biome: null, v145: false,
              note: "Pistola forte (converte balas comuns em High Velocity!)."
            },
            {
              id: "pl-nettle", itemId: null, name: "Nettle Burst", namePt: "Explosão de Urtiga",
              sprite: "Nettle_Burst.png", wikiPage: "Nettle Burst", kind: "loot", type: "Mage",
              qty: "1", rate: "12.5%", mode: "all", biome: null, v145: false,
              note: "Evolução da Vilethorn — atravessa paredes e ignora 10 def."
            },
            {
              id: "pl-leaf-blower", itemId: "leaf-blower", name: "Leaf Blower", namePt: "Soprador de Folhas",
              sprite: "Leaf_Blower.png", wikiPage: "Leaf Blower", kind: "loot", type: "Mage",
              qty: "1", rate: "12.5%", mode: "all", biome: null, v145: false,
              note: "Rápido e econômico até Razorpine / Razorblade Typhoon."
            },
            {
              id: "pl-wasp-gun", itemId: null, name: "Wasp Gun", namePt: "Arma de Vespas",
              sprite: "Wasp_Gun.png", wikiPage: "Wasp Gun", kind: "loot", type: "Mage",
              qty: "1", rate: "12.5%", mode: "all", biome: null, v145: false,
              note: "Evolução da Bee Gun — vespas teleguiadas que ignoram 10 def."
            },
            {
              id: "pl-flower-pow", itemId: null, name: "Flower Pow", namePt: "Flower Pow",
              sprite: "Flower_Pow.png", wikiPage: "Flower Pow", kind: "loot", type: "Melee",
              qty: "1", rate: "12.5%", mode: "all", biome: null, v145: false,
              note: "Mangual pesado que dispara pétalas em várias direções."
            },
            {
              id: "pl-seedler", itemId: null, name: "Seedler", namePt: "Seedler",
              sprite: "Seedler.png", wikiPage: "Seedler", kind: "loot", type: "Melee",
              qty: "1", rate: "12.5%", mode: "all", biome: null, v145: false,
              note: "Material obrigatório da **Zenith**! Dispara nozes explosivas."
            },
            {
              id: "pl-vdof", itemId: null, name: "Vulgar Display of Flower", namePt: "Vulgar Display of Flower",
              sprite: "Vulgar_Display_of_Flower.png", wikiPage: "Vulgar Display of Flower", kind: "loot", type: "Summon",
              qty: "1", rate: "12.5%", mode: "all", biome: null, v145: true,
              note: "Novo chicote da 1.4.5+! Minions fazem pétalas perseguidoras brotarem nos alvos."
            },
            {
              id: "pl-pygmy", itemId: null, name: "Pygmy Staff", namePt: "Cajado Pigmeu",
              sprite: "Pygmy_Staff.png", wikiPage: "Pygmy Staff", kind: "loot", type: "Summon",
              qty: "1", rate: { classic: "25%", expert: "50%", master: "50%" }, mode: "all", biome: null, v145: false,
              note: "Desbloqueia **Tiki Armor** e acessórios Summoner no Witch Doctor!"
            },
            {
              id: "pl-thorn-hook", itemId: null, name: "Thorn Hook", namePt: "Gancho de Espinho",
              sprite: "Thorn_Hook.png", wikiPage: "Thorn Hook", kind: "loot", type: "Gancho",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "3 ganchos longos com ótimo alcance."
            },
            {
              id: "pl-the-axe", itemId: null, name: "The Axe", namePt: "O Machado (Guitarra)",
              sprite: "The_Axe.png", wikiPage: "The Axe", kind: "loot", type: "Ferramenta",
              qty: "1", rate: { classic: "2%", expert: "5%", master: "5%" }, mode: "all", biome: null, v145: false,
              note: "Machado/martelo lendário (toca riff de guitarra ao usar!)."
            },
            {
              id: "pl-seedling", itemId: null, name: "Seedling", namePt: "Muda (Pet)",
              sprite: "Seedling.png", wikiPage: "Seedling", kind: "loot", type: "Pet",
              qty: "1", rate: { classic: "5%", expert: "6.67%", master: "6.67%" }, mode: "all", biome: null, v145: false,
              note: "Invoca o pet Sapling."
            },
            {
              id: "pl-spore-sac", itemId: null, name: "Spore Sac", namePt: "Saco de Esporos",
              sprite: "Spore_Sac.png", wikiPage: "Spore Sac", kind: "expert", type: "Acessório",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: cria esporos explosivos automaticamente ao seu redor."
            },
            {
              id: "pl-relic", itemId: null, name: "Plantera Relic", namePt: "Relíquia da Plantera",
              sprite: "Plantera_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "pl-pet", itemId: null, name: "Plantera Seedling", namePt: "Broto de Plantera",
              sprite: "Plantera_Seedling.png", wikiPage: "Plantera Seedling", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Plantera Seedling."
            },
            {
              id: "pl-mask", itemId: null, name: "Plantera Mask", namePt: "Máscara da Plantera",
              sprite: "Plantera_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "pl-trophy", itemId: null, name: "Plantera Trophy", namePt: "Troféu da Plantera",
              sprite: "Plantera_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "golem": {
      groups: [
        {
          bossName: "Golem",
          biome: null,
          poolNotes: [
            "1 de 7 itens garantido por kill (Stynger, Hatchet, Fist, Heat Ray, Staff, Sun Stone ou Eye)",
            "1.4.5+ adicionou Mobius Strip (16.67%) como drop independente!"
          ],
          drops: [
            {
              id: "go-husk", itemId: null, name: "Beetle Husk", namePt: "Casca de Besouro",
              sprite: "Beetle_Husk.png", wikiPage: "Beetle Husk", kind: "guaranteed", type: "Material",
              qty: { classic: "4–8", expert: "18–23", master: "18–23" }, rate: "100%", mode: "all", biome: null, v145: false,
              note: "Upgrade da Turtle Armor → **Beetle Armor** (18 necessárias!)."
            },
            {
              id: "go-ghp", itemId: null, name: "Greater Healing Potion", namePt: "Poção de Cura Maior",
              sprite: "Greater_Healing_Potion.png", wikiPage: "Greater Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 150 HP."
            },
            {
              id: "go-picksaw", itemId: null, name: "Picksaw", namePt: "Picareta-Serra",
              sprite: "Picksaw.png", wikiPage: "Picksaw", kind: "loot", type: "Picareta",
              qty: "1", rate: { classic: "25%", expert: "33.3%", master: "33.3%" }, mode: "all", biome: null, v145: false,
              note: "Drop independente! Quebra Lihzahrd Bricks e o Altar do Templo."
            },
            {
              id: "go-mobius", itemId: null, name: "Mobius Strip", namePt: "Fita de Möbius",
              sprite: "Mobius_Strip.png", wikiPage: "Mobius Strip", kind: "loot", type: "Acessório",
              qty: "1", rate: "16.67%", mode: "all", biome: null, v145: true,
              note: "Novo acessório da 1.4.5.7+! Habilita whip-stacking para Summoner."
            },
            {
              id: "go-stynger", itemId: null, name: "Stynger", namePt: "Stynger",
              sprite: "Stynger.png", wikiPage: "Stynger", kind: "loot", type: "Ranged",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Vem com 60–99 Stynger Bolts explosivos."
            },
            {
              id: "go-hatchet", itemId: null, name: "Possessed Hatchet", namePt: "Machadinha Possuída",
              sprite: "Possessed_Hatchet.png", wikiPage: "Possessed Hatchet", kind: "loot", type: "Melee",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Machadinha bumerangue teleguiada — muito confortável!"
            },
            {
              id: "go-fist", itemId: null, name: "Golem Fist", namePt: "Punho do Golem",
              sprite: "Golem_Fist.png", wikiPage: "Golem Fist", kind: "loot", type: "Melee",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Mangual de soco rápido com alto knockback."
            },
            {
              id: "go-heat-ray", itemId: null, name: "Heat Ray", namePt: "Raio de Calor",
              sprite: "Heat_Ray.png", wikiPage: "Heat Ray", kind: "loot", type: "Mage",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Raio laser instantâneo que perfura inimigos ilimitadamente."
            },
            {
              id: "go-staff-earth", itemId: null, name: "Staff of Earth", namePt: "Cajado da Terra",
              sprite: "Staff_of_Earth.png", wikiPage: "Staff of Earth", kind: "loot", type: "Mage",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Lança pedregulhos rolantes pesados."
            },
            {
              id: "go-sun-stone", itemId: null, name: "Sun Stone", namePt: "Pedra do Sol",
              sprite: "Sun_Stone.png", wikiPage: "Sun Stone", kind: "loot", type: "Acessório",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Material essencial da **Celestial Shell**!"
            },
            {
              id: "go-eye", itemId: null, name: "Eye of the Golem", namePt: "Olho do Golem",
              sprite: "Eye_of_the_Golem.png", wikiPage: "Eye of the Golem", kind: "loot", type: "Acessório",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "+10% crit universal; material do **Destroyer Emblem**!"
            },
            {
              id: "go-shiny-stone", itemId: null, name: "Shiny Stone", namePt: "Pedra Brilhante",
              sprite: "Shiny_Stone.png", wikiPage: "Shiny Stone", kind: "expert", type: "Acessório",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: regeneração absurda quando parado!"
            },
            {
              id: "go-relic", itemId: null, name: "Golem Relic", namePt: "Relíquia do Golem",
              sprite: "Golem_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "go-pet", itemId: null, name: "Guardian Golem", namePt: "Golem Guardião",
              sprite: "Guardian_Golem.png", wikiPage: "Guardian Golem", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Toy Golem."
            },
            {
              id: "go-mask", itemId: null, name: "Golem Mask", namePt: "Máscara do Golem",
              sprite: "Golem_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "go-trophy", itemId: null, name: "Golem Trophy", namePt: "Troféu do Golem",
              sprite: "Golem_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "duke-fishron": {
      groups: [
        {
          bossName: "Duke Fishron",
          biome: null,
          poolNotes: [
            "1 de 7 armas garantida (1.4.5+ adicionou Electric Eel e Kraken!)"
          ],
          drops: [
            {
              id: "df-ghp", itemId: null, name: "Greater Healing Potion", namePt: "Poção de Cura Maior",
              sprite: "Greater_Healing_Potion.png", wikiPage: "Greater Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 150 HP."
            },
            {
              id: "df-bubble-gun", itemId: null, name: "Bubble Gun", namePt: "Arma de Bolhas",
              sprite: "Bubble_Gun.png", wikiPage: "Bubble Gun", kind: "loot", type: "Mage",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "DPS altíssimo de perto! (Em mundos Remix vira Aqua Scepter.)"
            },
            {
              id: "df-flairon", itemId: "flairon", name: "Flairon", namePt: "Flairon",
              sprite: "Flairon.png", wikiPage: "Flairon", kind: "loot", type: "Melee",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Mangual que solta bolhas teleguiadas."
            },
            {
              id: "df-typhoon", itemId: "razorblade-typhoon", name: "Razorblade Typhoon", namePt: "Tufão Lâmina",
              sprite: "Razorblade_Typhoon.png", wikiPage: "Razorblade Typhoon", kind: "loot", type: "Mage",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Tufões teleguiados perfeitos que limpam a tela inteira!"
            },
            {
              id: "df-tempest", itemId: "tempest-staff", name: "Tempest Staff", namePt: "Cajado da Tempestade",
              sprite: "Tempest_Staff.png", wikiPage: "Tempest Staff", kind: "loot", type: "Summon",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Invoca mini-Sharknadoes que disparam tubarões à distância."
            },
            {
              id: "df-tsunami", itemId: "tsunami", name: "Tsunami", namePt: "Tsunami",
              sprite: "Tsunami.png", wikiPage: "Tsunami", kind: "loot", type: "Ranged",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "5 flechas paralelas por disparo — DPS insano com Venom/Holy!"
            },
            {
              id: "df-eel", itemId: null, name: "Electric Eel", namePt: "Enguia Elétrica",
              sprite: "Electric_Eel.png", wikiPage: "Electric Eel", kind: "loot", type: "Summon",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: true,
              note: "Novo chicote da 1.4.5+! Marca alvos com choques que saltam entre inimigos."
            },
            {
              id: "df-kraken", itemId: null, name: "Kraken", namePt: "Kraken (Yoyo)",
              sprite: "Kraken.png", wikiPage: "Kraken", kind: "loot", type: "Melee",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: true,
              note: "Movido para a loot table do Duke Fishron na 1.4.5+! (95 dano base.)"
            },
            {
              id: "df-wings", itemId: "fishron-wings", name: "Fishron Wings", namePt: "Asas de Fishron",
              sprite: "Fishron_Wings.png", wikiPage: "Fishron Wings", kind: "loot", type: "Asas",
              qty: "1", rate: { classic: "6.67%", expert: "10%", master: "10%" }, mode: "all", biome: null, v145: false,
              note: "3.0s de voo e alta velocidade debaixo d'água/chuva."
            },
            {
              id: "df-truffle", itemId: "shrimpy-truffle", name: "Shrimpy Truffle", namePt: "Trufa Camarão",
              sprite: "Shrimpy_Truffle.png", wikiPage: "Shrimpy Truffle", kind: "expert", type: "Montaria",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: 82 mph e +15% dano na chuva / <50% HP!"
            },
            {
              id: "df-relic", itemId: null, name: "Duke Fishron Relic", namePt: "Relíquia do Duque",
              sprite: "Duke_Fishron_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "df-pet", itemId: null, name: "Pork of the Sea", namePt: "Porco do Mar",
              sprite: "Pork_of_the_Sea.png", wikiPage: "Pork of the Sea", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Tiny Fishron."
            },
            {
              id: "df-mask", itemId: null, name: "Duke Fishron Mask", namePt: "Máscara do Duque",
              sprite: "Duke_Fishron_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "df-trophy", itemId: null, name: "Duke Fishron Trophy", namePt: "Troféu do Duque",
              sprite: "Duke_Fishron_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "empress-of-light": {
      groups: [
        {
          bossName: "Empress of Light",
          biome: null,
          poolNotes: [
            "1 de 4 armas garantida: Nightglow, Starlight, Kaleidoscope ou Eventide",
            "Terraprisma é 100% garantida SOMENTE se 100% do dano for causado DE DIA!"
          ],
          drops: [
            {
              id: "eol-terraprisma", itemId: "terraprisma", name: "Terraprisma", namePt: "Terraprisma",
              sprite: "Terraprisma.png", wikiPage: "Terraprisma", kind: "loot", type: "Summon",
              qty: "1", rate: "100% DIA", mode: "daytime", biome: null, v145: false,
              note: "Garantida ao derrotar a Imperatriz 100% DE DIA (ataques hit-kill!)."
            },
            {
              id: "eol-ghp", itemId: null, name: "Greater Healing Potion", namePt: "Poção de Cura Maior",
              sprite: "Greater_Healing_Potion.png", wikiPage: "Greater Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 150 HP."
            },
            {
              id: "eol-nightglow", itemId: null, name: "Nightglow", namePt: "Brilho Noturno",
              sprite: "Nightglow.png", wikiPage: "Nightglow", kind: "loot", type: "Mage",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "Dispara 4 cristais arco-íris teleguiados que atravessam inimigos."
            },
            {
              id: "eol-starlight", itemId: null, name: "Starlight", namePt: "Luz Estelar",
              sprite: "Starlight.png", wikiPage: "Starlight", kind: "loot", type: "Melee",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "Espada curta de altíssima velocidade com curto alcance e DPS enorme!"
            },
            {
              id: "eol-kaleidoscope", itemId: "kaleidoscope", name: "Kaleidoscope", namePt: "Caleidoscópio",
              sprite: "Kaleidoscope.png", wikiPage: "Kaleidoscope", kind: "loot", type: "Summon",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "+20 tag + 10% crit para minions — um dos melhores chicotes do jogo!"
            },
            {
              id: "eol-eventide", itemId: "eventide", name: "Eventide", namePt: "Eventide",
              sprite: "Eventide.png", wikiPage: "Eventide", kind: "loot", type: "Ranged",
              qty: "1", rate: "25%", mode: "all", biome: null, v145: false,
              note: "Converte flechas de madeira em feixes arco-íris perfurantes."
            },
            {
              id: "eol-wings", itemId: null, name: "Empress Wings", namePt: "Asas da Imperatriz",
              sprite: "Empress_Wings.png", wikiPage: "Empress Wings", kind: "loot", type: "Asas",
              qty: "1", rate: { classic: "6.67%", expert: "10%", master: "10%" }, mode: "all", biome: null, v145: false,
              note: "Subida vertical ultra-rápida — excelente mobilidade!"
            },
            {
              id: "eol-stellar-tune", itemId: null, name: "Stellar Tune", namePt: "Melodia Estelar",
              sprite: "Stellar_Tune.png", wikiPage: "Stellar Tune", kind: "loot", type: "Mage",
              qty: "1", rate: { classic: "2%", expert: "5%", master: "5%" }, mode: "all", biome: null, v145: false,
              note: "Guitarra mágica rara que dispara estrelas teleguiadas através de paredes."
            },
            {
              id: "eol-cursor", itemId: null, name: "Rainbow Cursor", namePt: "Cursor Arco-Íris",
              sprite: "Rainbow_Cursor.png", wikiPage: "Rainbow Cursor", kind: "vanity", type: "Acessório",
              qty: "1", rate: "5%", mode: "all", biome: null, v145: false,
              note: "Deixa o cursor do mouse colorido (funciona mesmo no inventário/vanity!)."
            },
            {
              id: "eol-dye", itemId: null, name: "Prismatic Dye", namePt: "Tinta Prismática",
              sprite: "Prismatic_Dye.png", wikiPage: "Prismatic Dye", kind: "vanity", type: "Tintura",
              qty: "3", rate: "25%", mode: "all", biome: null, v145: false,
              note: "Tintura animada com ciclo arco-íris."
            },
            {
              id: "eol-insignia", itemId: "soaring-insignia", name: "Soaring Insignia", namePt: "Insígnia Ascendente",
              sprite: "Soaring_Insignia.png", wikiPage: "Soaring Insignia", kind: "expert", type: "Acessório",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: voo infinito com asas e aceleração absurda!"
            },
            {
              id: "eol-relic", itemId: null, name: "Empress of Light Relic", namePt: "Relíquia da Imperatriz",
              sprite: "Empress_of_Light_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "eol-pet", itemId: null, name: "Jewel of Light", namePt: "Joia da Luz",
              sprite: "Jewel_of_Light.png", wikiPage: "Jewel of Light", kind: "master", type: "Pet de Luz",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca a Fairy Princess (pet de luz)."
            },
            {
              id: "eol-mask", itemId: null, name: "Empress of Light Mask", namePt: "Máscara da Imperatriz",
              sprite: "Empress_of_Light_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "eol-trophy", itemId: null, name: "Empress of Light Trophy", namePt: "Troféu da Imperatriz",
              sprite: "Empress_of_Light_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "lunatic-cultist": {
      groups: [
        {
          bossName: "Lunatic Cultist",
          biome: null,
          poolNotes: [
            "Sem Treasure Bag no Expert — derrota inicia os 4 Pilares Lunares!"
          ],
          drops: [
            {
              id: "lc-manipulator", itemId: null, name: "Ancient Manipulator", namePt: "Manipulador Antigo",
              sprite: "Ancient_Manipulator.png", wikiPage: "Ancient Manipulator", kind: "guaranteed", type: "Estação",
              qty: "1", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Estação obrigatória para craftar todas as armas/armaduras Lunares e Super Healing Potion."
            },
            {
              id: "lc-ghp", itemId: null, name: "Greater Healing Potion", namePt: "Poção de Cura Maior",
              sprite: "Greater_Healing_Potion.png", wikiPage: "Greater Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 150 HP."
            },
            {
              id: "lc-relic", itemId: null, name: "Lunatic Cultist Relic", namePt: "Relíquia do Cultista",
              sprite: "Lunatic_Cultist_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "lc-pet", itemId: null, name: "Tablet Fragment", namePt: "Fragmento de Tabuleta",
              sprite: "Tablet_Fragment.png", wikiPage: "Tablet Fragment", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Phantasmal Dragon."
            },
            {
              id: "lc-mask", itemId: null, name: "Lunatic Cultist Mask", namePt: "Máscara do Cultista",
              sprite: "Lunatic_Cultist_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "lc-trophy", itemId: null, name: "Lunatic Cultist Trophy", namePt: "Troféu do Cultista",
              sprite: "Lunatic_Cultist_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    },

    "moon-lord": {
      groups: [
        {
          bossName: "Moon Lord",
          biome: null,
          poolNotes: [
            "2 de 10 armas DISTINTAS garantidas por kill (1.4.5+ adicionou Possession!)",
            "Único boss com 3 exclusivos Expert+ (Starboard, Tentacle e Gravity Globe)"
          ],
          drops: [
            {
              id: "ml-luminite", itemId: null, name: "Luminite", namePt: "Luminite",
              sprite: "Luminite.png", wikiPage: "Luminite", kind: "guaranteed", type: "Material",
              qty: { classic: "70–90", expert: "90–110", master: "90–110" }, rate: "100%", mode: "all", biome: null, v145: false,
              note: "Funde em Luminite Bars para as 4 armaduras endgame e munição Luminite."
            },
            {
              id: "ml-portal-gun", itemId: null, name: "Portal Gun", namePt: "Arma de Portais",
              sprite: "Portal_Gun.png", wikiPage: "Portal Gun", kind: "guaranteed", type: "Ferramenta",
              qty: "1", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cria 2 portais ligados (no Expert+, cai só se não tiver uma no inventário)."
            },
            {
              id: "ml-shp", itemId: "super-healing-potion", name: "Super Healing Potion", namePt: "Poção de Super Cura",
              sprite: "Super_Healing_Potion.png", wikiPage: "Super Healing Potion", kind: "guaranteed", type: "Poção",
              qty: "5–15", rate: "100%", mode: "all", biome: null, v145: false,
              note: "Cura 200 HP."
            },
            {
              id: "ml-meowmere", itemId: null, name: "Meowmere", namePt: "Meowmere",
              sprite: "Meowmere.png", wikiPage: "Meowmere", kind: "loot", type: "Melee",
              qty: "1", rate: "20%", mode: "all", biome: null, v145: false,
              note: "Material obrigatório da **Zenith**! Dispara gatos arco-íris ricocheteantes."
            },
            {
              id: "ml-star-wrath", itemId: null, name: "Star Wrath", namePt: "Ira Estelar",
              sprite: "Star_Wrath.png", wikiPage: "Star Wrath", kind: "loot", type: "Melee",
              qty: "1", rate: "20%", mode: "all", biome: null, v145: false,
              note: "Material obrigatório da **Zenith**! Chuva de estrelas rosadas."
            },
            {
              id: "ml-terrarian", itemId: null, name: "Terrarian", namePt: "Terrarian (Yoyo)",
              sprite: "Terrarian.png", wikiPage: "Terrarian", kind: "loot", type: "Melee",
              qty: "1", rate: "20%", mode: "all", biome: null, v145: false,
              note: "Yoyo mais forte do jogo (dispara orbes verdes teleguiados)."
            },
            {
              id: "ml-sdmg", itemId: "sdmg", name: "S.D.M.G.", namePt: "S.D.M.G.",
              sprite: "S.D.M.G..png", wikiPage: "S.D.M.G.", kind: "loot", type: "Ranged",
              qty: "1", rate: "20%", mode: "all", biome: null, v145: false,
              note: "Arma de fogo suprema (66% economia de munição)."
            },
            {
              id: "ml-celeb", itemId: null, name: "Celebration Mk2", namePt: "Celebration Mk2",
              sprite: "Celebration_Mk2.png", wikiPage: "Celebration Mk2", kind: "loot", type: "Ranged",
              qty: "1", rate: "20%", mode: "all", biome: null, v145: false,
              note: "Lança-foguetes colorido absurdo para eventos e mineração!"
            },
            {
              id: "ml-last-prism", itemId: "last-prism", name: "Last Prism", namePt: "Último Prisma",
              sprite: "Last_Prism.png", wikiPage: "Last Prism", kind: "loot", type: "Mage",
              qty: "1", rate: "20%", mode: "all", biome: null, v145: false,
              note: "Feixe mágico arco-íris supremo (use com Nebula Armor)."
            },
            {
              id: "ml-lunar-flare", itemId: null, name: "Lunar Flare", namePt: "Clarão Lunar",
              sprite: "Lunar_Flare.png", wikiPage: "Lunar Flare", kind: "loot", type: "Mage",
              qty: "1", rate: "20%", mode: "all", biome: null, v145: false,
              note: "Chuva de feixes lunares que atravessa tetos e paredes."
            },
            {
              id: "ml-rainbow-crystal", itemId: null, name: "Rainbow Crystal Staff", namePt: "Cajado Cristal Arco-Íris",
              sprite: "Rainbow_Crystal_Staff.png", wikiPage: "Rainbow Crystal Staff", kind: "loot", type: "Sentinela",
              qty: "1", rate: "20%", mode: "all", biome: null, v145: false,
              note: "Sentinela endgame de dano explosivo em área."
            },
            {
              id: "ml-lunar-portal", itemId: null, name: "Lunar Portal Staff", namePt: "Cajado Portal Lunar",
              sprite: "Lunar_Portal_Staff.png", wikiPage: "Lunar Portal Staff", kind: "loot", type: "Sentinela",
              qty: "1", rate: "20%", mode: "all", biome: null, v145: false,
              note: "Sentinela que varre a tela com laser giratório."
            },
            {
              id: "ml-possession", itemId: null, name: "Possession", namePt: "Possessão",
              sprite: "Possession.png", wikiPage: "Possession", kind: "loot", type: "Summon",
              qty: "1", rate: "20%", mode: "all", biome: null, v145: true,
              note: "Novo chicote endgame da 1.4.5.8+! Invoca Phantasmal Eyes ao minion acertar."
            },
            {
              id: "ml-minecart", itemId: null, name: "Meowmere Minecart", namePt: "Carrinho Meowmere",
              sprite: "Meowmere_Minecart.png", wikiPage: "Meowmere Minecart", kind: "loot", type: "Carrinho",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Minecart rápido com rastro de arco-íris."
            },
            {
              id: "ml-starboard", itemId: null, name: "Celestial Starboard", namePt: "Prancha Celestial",
              sprite: "Celestial_Starboard.png", wikiPage: "Celestial Starboard", kind: "expert", type: "Asas",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: melhores asas do jogo (hover ultra-rápido!)."
            },
            {
              id: "ml-tentacle", itemId: null, name: "Suspicious Looking Tentacle", namePt: "Tentáculo Suspeito",
              sprite: "Suspicious_Looking_Tentacle.png", wikiPage: "Suspicious Looking Tentacle", kind: "expert", type: "Pet de Luz",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: melhor pet de luz (revela minérios e tesouros!)."
            },
            {
              id: "ml-gravity-globe", itemId: null, name: "Gravity Globe", namePt: "Globo da Gravidade",
              sprite: "Gravity_Globe.png", wikiPage: "Gravity Globe", kind: "expert", type: "Acessório",
              qty: "1", rate: "100%", mode: "expert", biome: null, v145: false,
              note: "Exclusivo Expert+: permite inverter a gravidade infinitamente (tecla Cima)."
            },
            {
              id: "ml-relic", itemId: null, name: "Moon Lord Relic", namePt: "Relíquia do Senhor da Lua",
              sprite: "Moon_Lord_Relic.png", wikiPage: "Relics", kind: "master", type: "Relíquia",
              qty: "1", rate: "100%", mode: "master", biome: null, v145: false,
              note: "Troféu dourado exclusivo do Master Mode."
            },
            {
              id: "ml-pet", itemId: null, name: "Piece of Moon Squid", namePt: "Pedaço de Lula Lunar",
              sprite: "Piece_of_Moon_Squid.png", wikiPage: "Piece of Moon Squid", kind: "master", type: "Pet",
              qty: "1", rate: "25%", mode: "master", biome: null, v145: false,
              note: "Exclusivo Master Mode: invoca o pet Moonling."
            },
            {
              id: "ml-mask", itemId: null, name: "Moon Lord Mask", namePt: "Máscara do Senhor da Lua",
              sprite: "Moon_Lord_Mask.png", wikiPage: "Masks", kind: "vanity", type: "Vaidade",
              qty: "1", rate: "14.29%", mode: "all", biome: null, v145: false,
              note: "Chapéu cosmético (1/7 de chance)."
            },
            {
              id: "ml-trophy", itemId: null, name: "Moon Lord Trophy", namePt: "Troféu do Senhor da Lua",
              sprite: "Moon_Lord_Trophy.png", wikiPage: "Trophies", kind: "vanity", type: "Troféu",
              qty: "1", rate: "10%", mode: "all", biome: null, v145: false,
              note: "Decoração de parede (1/10 de chance)."
            }
          ]
        }
      ]
    }
  };

  // Post-Moon Lord shares Moon Lord's endgame farm drop table
  BOSS_DROPS["post-moonlord"] = BOSS_DROPS["moon-lord"];

  D.BOSS_DROPS = BOSS_DROPS;
})();
