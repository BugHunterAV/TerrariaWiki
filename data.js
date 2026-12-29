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
      color: "#f97316",
      bg: "rgba(249, 115, 22, 0.12)",
      sprite: "Terra_Blade.png",
      weaponModifier: "Legendary",
      altModifier: "Godly (chicotes/lanças/yoyos sem knockback)",
      stationId: "sharpening-station",
      description: "Alta defesa, dano corpo a corpo e projéteis no Hardmode."
    },
    {
      id: "mage",
      name: "Mage",
      label: "Mago",
      color: "#a855f7",
      bg: "rgba(168, 85, 247, 0.12)",
      sprite: "Last_Prism.png",
      weaponModifier: "Mythical",
      altModifier: "Masterful (quando falta mana)",
      stationId: "crystal-ball",
      description: "Dano explosivo e controle de área gerenciando mana."
    },
    {
      id: "ranged",
      name: "Ranged",
      label: "Atirador",
      color: "#22c55e",
      bg: "rgba(34, 197, 94, 0.12)",
      sprite: "Phantasm.png",
      weaponModifier: "Unreal",
      altModifier: "Demonic (armas sem knockback)",
      stationId: "ammo-box",
      description: "DPS consistente a distância com arcos, armas e munições."
    },
    {
      id: "summoner",
      name: "Summoner",
      label: "Invocador",
      color: "#38bdf8",
      bg: "rgba(56, 189, 248, 0.12)",
      sprite: "Stardust_Dragon_Staff.png",
      weaponModifier: "Ruthless",
      altModifier: "Legendary (para chicotes)",
      stationId: "bewitching-table",
      description: "Defesa baixa, foco em desviar e acumular tag de chicotes."
    }
  ];

  const ITEMS = {
    // ===== ARMORS =====
    "gold-armor": {
      id: "gold-armor",
      name: "Gold armor",
      namePt: "Armadura de Ouro",
      sprite: "Gold_armor.png",
      wikiPage: "Gold armor",
      category: "armor",
      obtain: "90 Barras de Ouro na Bigorna (30 elmo, 35 peitoral, 25 grevas).",
      tip: "Platina (Platinum armor) é a equivalente levemente mais forte se houver no mundo."
    },
    "platinum-armor": {
      id: "platinum-armor",
      name: "Platinum armor",
      namePt: "Armadura de Platina",
      sprite: "Platinum_armor.png",
      wikiPage: "Platinum armor",
      category: "armor",
      obtain: "90 Barras de Platina na Bigorna.",
      tip: "Melhor armadura de minério puro no Pré-Boss (+20 de defesa)."
    },
    "flinx-fur-coat": {
      id: "flinx-fur-coat",
      name: "Flinx Fur Coat",
      namePt: "Casaco de Pelo de Flinx",
      sprite: "Flinx_Fur_Coat.png",
      wikiPage: "Flinx Fur Coat",
      category: "armor",
      obtain: "10 Seda + 8 Pelos de Flinx + 8 Barras de Ouro/Platina no Tear.",
      tip: "Correção 1.4.4: +1 invocação e +5% de dano de invocação. Combine com elmo e calça de Ouro/Platina!"
    },
    "jungle-armor": {
      id: "jungle-armor",
      name: "Jungle armor",
      namePt: "Armadura da Selva",
      sprite: "Jungle_armor.png",
      wikiPage: "Jungle armor",
      category: "armor",
      obtain: "32 Esporos da Selva + 12 Ferrões + 2 Videiras na Bigorna.",
      tip: "Excelente redução de consumo de mana e +80 mana máxima."
    },
    "wizard-hat": {
      id: "wizard-hat",
      name: "Wizard Hat",
      namePt: "Chapéu de Mago",
      sprite: "Wizard_Hat.png",
      wikiPage: "Wizard Hat",
      category: "armor",
      obtain: "Drop garantido do inimigo raro Tim no Subterrâneo.",
      tip: "Combine com Robe de Diamante (Diamond Robe) e grevas da Selva para DPS máximo Pré-Skeletron."
    },
    "fossil-armor": {
      id: "fossil-armor",
      name: "Fossil armor",
      namePt: "Armadura Fóssil",
      sprite: "Fossil_armor.png",
      wikiPage: "Fossil armor",
      category: "armor",
      obtain: "60 Fósseis Robustos (Extractinator com Areia/Lama do Deserto) na Bigorna.",
      tip: "20% de chance de não gastar munição e bônus de crítico à distância."
    },
    "shadow-armor": {
      id: "shadow-armor",
      name: "Shadow armor",
      namePt: "Armadura das Sombras",
      sprite: "Shadow_armor.png",
      wikiPage: "Shadow armor",
      category: "armor",
      obtain: "60 Barras de Demonita + 45 Escamas das Sombras (Eater of Worlds) na Bigorna.",
      tip: "No 1.4.4 dá velocidade de ataque corpo a corpo e ótima mobilidade."
    },
    "crimson-armor": {
      id: "crimson-armor",
      name: "Crimson armor",
      namePt: "Armadura Carmesim",
      sprite: "Crimson_armor.png",
      wikiPage: "Crimson armor",
      category: "armor",
      obtain: "60 Barras de Crimtane + 45 Amostras de Tecido (Brain of Cthulhu) na Bigorna.",
      tip: "Regeneração de vida absurda e +6% dano geral (serve até para outras classes)."
    },
    "molten-armor": {
      id: "molten-armor",
      name: "Molten armor",
      namePt: "Armadura Derretida",
      sprite: "Molten_armor.png",
      wikiPage: "Molten armor",
      category: "armor",
      obtain: "45 Barras de Hellstone na Bigorna.",
      tip: "Maior defesa do Pré-Hardmode (25 def) e +17% dano melee."
    },
    "meteor-armor": {
      id: "meteor-armor",
      name: "Meteor armor",
      namePt: "Armadura de Meteoro",
      sprite: "Meteor_armor.png",
      wikiPage: "Meteor armor",
      category: "armor",
      obtain: "45 Barras de Meteorito na Bigorna (após quebrar Orbe/Coração).",
      tip: "Zera o custo de mana da Space Gun e do Gray Zapinator."
    },
    "necro-armor": {
      id: "necro-armor",
      name: "Necro armor",
      namePt: "Armadura Necro",
      sprite: "Necro_armor.png",
      wikiPage: "Necro armor",
      category: "armor",
      obtain: "150 Ossos + 135 Teias de Aranha na Bancada (após Skeletron).",
      tip: "Melhor armadura Ranged do Pré-Hardmode (+15% dano)."
    },
    "bee-armor": {
      id: "bee-armor",
      name: "Bee armor",
      namePt: "Armadura de Abelha",
      sprite: "Bee_armor.png",
      wikiPage: "Bee armor",
      category: "armor",
      obtain: "30 Ceras de Abelha (Queen Bee) na Bigorna.",
      tip: "+2 invocações e +23% dano de invocação. Ótima para quem prefere focar em minions."
    },
    "obsidian-armor": {
      id: "obsidian-armor",
      name: "Obsidian armor",
      namePt: "Armadura de Obsidiana",
      sprite: "Obsidian_armor.png",
      wikiPage: "Obsidian armor",
      category: "armor",
      obtain: "60 Obsidiana + 30 Seda + 20 Escamas das Sombras ou Amostras de Tecido no Tear.",
      tip: "Correção 1.4.4: Melhor armadura agressiva para chicotes (+35% alcance, +15% vel., +1 minion)."
    },
    "frost-armor": {
      id: "frost-armor",
      name: "Frost armor",
      namePt: "Armadura Congelada",
      sprite: "Frost_armor.png",
      wikiPage: "Frost armor",
      category: "armor",
      obtain: "46 Barras de Adamantita/Titânio + 3 Frost Cores (Ice Golem na nevasca) na Bigorna de Mythril/Orichalcum.",
      tip: "Excelente para Melee e Ranged contra os Mecânicos: aplica Frostburn em tudo!"
    },
    "titanium-armor": {
      id: "titanium-armor",
      name: "Titanium armor",
      namePt: "Armadura de Titânio",
      sprite: "Titanium_armor.png",
      wikiPage: "Titanium armor",
      category: "armor",
      obtain: "59 Barras de Titânio na Bigorna de Mythril/Orichalcum.",
      tip: "Bônus Shadow Dodge ajuda muito a aprender os ataques dos chefes mecânicos."
    },
    "adamantite-armor": {
      id: "adamantite-armor",
      name: "Adamantite armor",
      namePt: "Armadura de Adamantita",
      sprite: "Adamantite_armor.png",
      wikiPage: "Adamantite armor",
      category: "armor",
      obtain: "54 Barras de Adamantita na Bigorna de Mythril/Orichalcum.",
      tip: "Bônus ofensivo puro (dano e crítico maiores que Titânio)."
    },
    "spider-armor": {
      id: "spider-armor",
      name: "Spider armor",
      namePt: "Armadura de Aranha",
      sprite: "Spider_armor.png",
      wikiPage: "Spider armor",
      category: "armor",
      obtain: "36 Presas de Aranha (Black Recluse nas cavernas de aranha) na Bigorna.",
      tip: "Primeiro set Hardmode de Summoner (+3 invocações, +28% dano). Super fácil de farmar."
    },
    "hallowed-armor": {
      id: "hallowed-armor",
      name: "Hallowed armor",
      namePt: "Armadura Consagrada",
      sprite: "Hallowed_armor.png",
      wikiPage: "Hallowed armor",
      category: "armor",
      obtain: "54 Barras Consagradas (drop dos Chefes Mecânicos) na Bigorna de Mythril/Orichalcum.",
      tip: "O bônus Holy Protection anula 1 golpe inteiro a cada 30s — ouro puro contra Plantera e Empress!"
    },
    "hallowed-hood": {
      id: "hallowed-hood",
      name: "Hallowed Hood",
      namePt: "Capuz Consagrado",
      sprite: "Hallowed_Hood.png",
      wikiPage: "Hallowed Hood",
      category: "armor",
      obtain: "12 Barras Consagradas na Bigorna de Mythril/Orichalcum (versão Summoner).",
      tip: "Use com peitoral e grevas Consagradas para ter esquiva garantida (Holy Protection) no Summoner."
    },
    "chlorophyte-armor": {
      id: "chlorophyte-armor",
      name: "Chlorophyte armor",
      namePt: "Armadura de Clorofita",
      sprite: "Chlorophyte_armor.png",
      wikiPage: "Chlorophyte armor",
      category: "armor",
      obtain: "54 Barras de Clorofita (Selva subterrânea após os 3 Mecânicos) na Bigorna de Mythril/Orichalcum.",
      tip: "Alternativa mais ofensiva que Hallowed (sem a esquiva gratuita)."
    },
    "turtle-armor": {
      id: "turtle-armor",
      name: "Turtle armor",
      namePt: "Armadura de Tartaruga",
      sprite: "Turtle_armor.png",
      wikiPage: "Turtle armor",
      category: "armor",
      obtain: "54 Barras de Clorofita + 3 Cascos de Tartaruga (Giant Tortoise na Selva).",
      tip: "Alta defesa e material obrigatório para evoluir para a Beetle armor após Golem."
    },
    "beetle-armor": {
      id: "beetle-armor",
      name: "Beetle armor",
      namePt: "Armadura de Besouro",
      sprite: "Beetle_armor.png",
      wikiPage: "Beetle armor",
      category: "armor",
      obtain: "Turtle armor + 18 Cascos de Besouro (drop do Golem).",
      tip: "Beetle Shell para sobrevivência (reduz até 45% de dano) ou Scale Mail para DPS máximo."
    },
    "spectre-armor": {
      id: "spectre-armor",
      name: "Spectre armor",
      namePt: "Armadura Espectral",
      sprite: "Spectre_armor.png",
      wikiPage: "Spectre armor",
      category: "armor",
      obtain: "54 Barras de Clorofita + 54 Ectoplasmas (Dungeon Pós-Plantera).",
      tip: "Leve os dois capacetes: Mask para DPS e Hood para se curar em emergências!"
    },
    "shroomite-armor": {
      id: "shroomite-armor",
      name: "Shroomite armor",
      namePt: "Armadura Shroomite",
      sprite: "Shroomite_armor.png",
      wikiPage: "Shroomite armor",
      category: "armor",
      obtain: "54 Barras de Shroomite (Cogumelo Brilhante + Clorofita no Autohammer).",
      tip: "Escolha o elmo conforme sua arma principal: Arrow (arcos), Bullet (armas) ou Rocket."
    },
    "spooky-armor": {
      id: "spooky-armor",
      name: "Spooky armor",
      namePt: "Armadura Assustadora",
      sprite: "Spooky_armor.png",
      wikiPage: "Spooky armor",
      category: "armor",
      obtain: "750 Madeira Assustadora (Mourning Wood na Pumpkin Moon).",
      tip: "Maior DPS de minions antes do Moon Lord (+58% dano e +4 invocações)."
    },
    "tiki-armor": {
      id: "tiki-armor",
      name: "Tiki armor",
      namePt: "Armadura Tiki",
      sprite: "Tiki_armor.png",
      wikiPage: "Tiki armor",
      category: "armor",
      obtain: "Comprada do Witch Doctor por 1 Platinum e 50 Gold (após Plantera).",
      tip: "Mais alcance de chicote e defesa do que Spooky; ótima para quem luta mais perto."
    },
    "solar-flare-armor": {
      id: "solar-flare-armor",
      name: "Solar Flare armor",
      namePt: "Armadura Solar",
      sprite: "Solar_Flare_armor.png",
      wikiPage: "Solar Flare armor",
      category: "armor",
      obtain: "45 Fragmentos Solares + 36 Barras de Luminite (Pós-Moon Lord).",
      tip: "No Pré-Moon Lord use Beetle armor; faça esta imediatamente após derrotar Moon Lord."
    },
    "nebula-armor": {
      id: "nebula-armor",
      name: "Nebula armor",
      namePt: "Armadura de Nebulosa",
      sprite: "Nebula_armor.png",
      wikiPage: "Nebula armor",
      category: "armor",
      obtain: "45 Fragmentos de Nebulosa + 36 Barras de Luminite (Pós-Moon Lord).",
      tip: "No Pré-Moon Lord use Spectre armor; faça esta para farmar o chefe com facilidade."
    },
    "vortex-armor": {
      id: "vortex-armor",
      name: "Vortex armor",
      namePt: "Armadura Vórtice",
      sprite: "Vortex_armor.png",
      wikiPage: "Vortex armor",
      category: "armor",
      obtain: "45 Fragmentos de Vórtice + 36 Barras de Luminite (Pós-Moon Lord).",
      tip: "No Pré-Moon Lord use Shroomite armor; Vortex libera stealth em movimento."
    },
    "stardust-armor": {
      id: "stardust-armor",
      name: "Stardust armor",
      namePt: "Armadura Poeira Estelar",
      sprite: "Stardust_armor.png",
      wikiPage: "Stardust armor",
      category: "armor",
      obtain: "45 Fragmentos de Poeira Estelar + 36 Barras de Luminite (Pós-Moon Lord).",
      tip: "No Pré-Moon Lord use Spooky armor; Stardust invoca o Guardião automático."
    },

    // ===== WEAPONS - MELEE =====
    "gold-broadsword": {
      id: "gold-broadsword",
      name: "Gold Broadsword",
      namePt: "Espada Larga de Ouro",
      sprite: "Gold_Broadsword.png",
      wikiPage: "Gold Broadsword",
      category: "weapon",
      obtain: "8 Barras de Ouro na Bigorna (ou Platina se for o minério do mundo).",
      tip: "No 1.4.4 ganhou mais alcance e auto-swing."
    },
    "mace": {
      id: "mace",
      name: "Flaming Mace",
      namePt: "Maça Flamejante",
      sprite: "Flaming_Mace.png",
      wikiPage: "Flaming Mace",
      category: "weapon",
      obtain: "Mace (baús de superfície) + 99 Tochas.",
      tip: "Gire em volta para empurrar slimes e causar queimadura constante no King Slime."
    },
    "amazon": {
      id: "amazon",
      name: "Amazon",
      namePt: "Amazona (Yoyo)",
      sprite: "Amazon.png",
      wikiPage: "Amazon",
      category: "weapon",
      obtain: "8 Madeira Rica em Mogno + 12 Ferrões + 1 Videira + 9 Esporos da Selva.",
      tip: "Melhor yoyo barato do início — mantém distância segura do Eye of Cthulhu."
    },
    "blade-of-grass": {
      id: "blade-of-grass",
      name: "Blade of Grass",
      namePt: "Lâmina da Grama",
      sprite: "Blade_of_Grass.png",
      wikiPage: "Blade of Grass",
      category: "weapon",
      obtain: "12 Esporos da Selva + 12 Ferrões + 3 Videiras na Bigorna.",
      tip: "No 1.4.4 dispara folha perfurante! Excelente contra Eater of Worlds / Brain."
    },
    "blood-butcherer": {
      id: "blood-butcherer",
      name: "Blood Butcherer",
      namePt: "Açougueiro de Sangue",
      sprite: "Blood_Butcherer.png",
      wikiPage: "Blood Butcherer",
      category: "weapon",
      obtain: "10 Barras de Crimtane na Bigorna (mundo Carmesim).",
      tip: "No 1.4.4 aplica stack de sangramento em cada golpe. (Light's Bane na Corrupção)."
    },
    "volcano": {
      id: "volcano",
      name: "Volcano",
      namePt: "Vulcão",
      sprite: "Volcano.png",
      wikiPage: "Volcano",
      category: "weapon",
      obtain: "20 Barras de Hellstone na Bigorna (antiga Fiery Greatsword).",
      tip: "Causa explosão de fogo em área! Destrói Skeletron e serve de material da Night's Edge."
    },
    "sunfury": {
      id: "sunfury",
      name: "Sunfury",
      namePt: "Fúria do Sol",
      sprite: "Sunfury.png",
      wikiPage: "Sunfury",
      category: "weapon",
      obtain: "Baús Sombrios (Shadow Chests) no Submundo usando Shadow Key.",
      tip: "Ótima contra os Hungry da Wall of Flesh."
    },
    "nights-edge": {
      id: "nights-edge",
      name: "Night's Edge",
      namePt: "Fio da Noite",
      sprite: "Night's_Edge.png",
      wikiPage: "Night's Edge",
      category: "weapon",
      obtain: "Light's Bane/Blood Butcherer + Muramasa + Blade of Grass + Volcano no Altar Demoníaco/Carmesim.",
      tip: "Rei do Pré-Hardmode no 1.4.4! Arco 360° enorme que derrete Wall of Flesh."
    },
    "shadowflame-knife": {
      id: "shadowflame-knife",
      name: "Shadowflame Knife",
      namePt: "Faca Chama Sombria",
      sprite: "Shadowflame_Knife.png",
      wikiPage: "Shadowflame Knife",
      category: "weapon",
      obtain: "Drop da Goblin Summoner (Goblin Army no Hardmode).",
      tip: "Uma das melhores armas melee contra todos os 3 Chefes Mecânicos (longo alcance + debuff)."
    },
    "bananarang": {
      id: "bananarang",
      name: "Bananarang",
      namePt: "Bananarang",
      sprite: "Bananarang.png",
      wikiPage: "Bananarang",
      category: "weapon",
      obtain: "Drop do Clown durante Blood Moon no Hardmode.",
      tip: "No 1.4.4 funciona em unidade única (não precisa mais farmar 10!)."
    },
    "drippler-crippler": {
      id: "drippler-crippler",
      name: "Drippler Crippler",
      namePt: "Esmagador Gotejante",
      sprite: "Drippler_Crippler.png",
      wikiPage: "Drippler Crippler",
      category: "weapon",
      obtain: "Drop do Blood Eel (pescando na Blood Moon no Hardmode).",
      tip: "Incrível contra The Destroyer por acertar múltiplos segmentos."
    },
    "true-nights-edge": {
      id: "true-nights-edge",
      name: "True Night's Edge",
      namePt: "Verdadeiro Fio da Noite",
      sprite: "True_Night's_Edge.png",
      wikiPage: "True Night's Edge",
      category: "weapon",
      obtain: "Night's Edge + 20 Soul of Might + 20 Soul of Sight + 20 Soul of Fright.",
      tip: "Dispara lâmina giratória gigante; ótimo alternativa/complemento à Terra Blade."
    },
    "terra-blade": {
      id: "terra-blade",
      name: "Terra Blade",
      namePt: "Lâmina Terra",
      sprite: "Terra_Blade.png",
      wikiPage: "Terra Blade",
      category: "weapon",
      obtain: "True Night's Edge + True Excalibur + Broken Hero Sword (Mothron no Eclipse Solar).",
      tip: "Correção 1.4.4: Disponível ANTES da Plantera! Seu projétil perfura e derrete a arena inteira."
    },
    "light-disc": {
      id: "light-disc",
      name: "Light Disc",
      namePt: "Disco de Luz",
      sprite: "Light_Disc.png",
      wikiPage: "Light Disc",
      category: "weapon",
      obtain: "4 Barras Consagradas + 3 Soul of Light + 5 Soul of Might na Bigorna de Mythril/Orichalcum.",
      tip: "Boa opção secundária rápida e que ricocheteia."
    },
    "influx-waver": {
      id: "influx-waver",
      name: "Influx Waver",
      namePt: "Onda de Influxo",
      sprite: "Influx_Waver.png",
      wikiPage: "Influx Waver",
      category: "weapon",
      obtain: "Drop do Martian Saucer (evento Invasão Marciana pós-Golem).",
      tip: "DPS absurdo em alvo único contra Duke Fishron, Cultista e Moon Lord."
    },
    "flairon": {
      id: "flairon",
      name: "Flairon",
      namePt: "Flairon",
      sprite: "Flairon.png",
      wikiPage: "Flairon",
      category: "weapon",
      obtain: "Drop do Duke Fishron (pode ser feito pós-Plantera ou pós-Golem).",
      tip: "As bolhas perseguem o alvo sozinhas — ótimo para focar em desviar."
    },
    "solar-eruption": {
      id: "solar-eruption",
      name: "Solar Eruption",
      namePt: "Erupção Solar",
      sprite: "Solar_Eruption.png",
      wikiPage: "Solar Eruption",
      category: "weapon",
      obtain: "18 Fragmentos Solares (Pilar Solar) no Ancient Manipulator.",
      tip: "Atravessa paredes! Perfeita para bater no Moon Lord escondido sob teto."
    },
    "daybreak": {
      id: "daybreak",
      name: "Daybreak",
      namePt: "Amanhecer",
      sprite: "Daybreak.png",
      wikiPage: "Daybreak",
      category: "weapon",
      obtain: "18 Fragmentos Solares (Pilar Solar) no Ancient Manipulator.",
      tip: "Melhor DPS puro de Warrior contra Moon Lord (empilha dano de queimadura solar)."
    },

    // ===== WEAPONS - MAGE =====
    "ruby-staff": {
      id: "ruby-staff",
      name: "Ruby Staff",
      namePt: "Cajado de Rubi",
      sprite: "Ruby_Staff.png",
      wikiPage: "Ruby Staff",
      category: "weapon",
      obtain: "10 Barras de Ouro + 8 Rubis na Bigorna (Diamante é o mais forte se achar).",
      tip: "Primeiro cajado confiável com projétil perfurante."
    },
    "diamond-staff": {
      id: "diamond-staff",
      name: "Diamond Staff",
      namePt: "Cajado de Diamante",
      sprite: "Diamond_Staff.png",
      wikiPage: "Diamond Staff",
      category: "weapon",
      obtain: "10 Barras de Platina + 8 Diamantes na Bigorna.",
      tip: "Mais forte e rápido que o cajado de rubi; ótimo até o chefe maligno."
    },
    "demon-scythe": {
      id: "demon-scythe",
      name: "Demon Scythe",
      namePt: "Foice Demoníaca",
      sprite: "Demon_Scythe.png",
      wikiPage: "Demon Scythe",
      category: "weapon",
      obtain: "Drop raro (2.86%) de Demons no Submundo.",
      tip: "Segura muito bem até Wall of Flesh se conseguir farmar cedo."
    },
    "vilethorn": {
      id: "vilethorn",
      name: "Vilethorn",
      namePt: "Espinho Vil",
      sprite: "Vilethorn.png",
      wikiPage: "Vilethorn",
      category: "weapon",
      obtain: "Quebrar Orbes Sombrios na Corrupção (ou Crimson Rod no Carmesim).",
      tip: "Atravessa paredes e derrete todos os segmentos do Eater of Worlds."
    },
    "space-gun": {
      id: "space-gun",
      name: "Space Gun",
      namePt: "Arma Espacial",
      sprite: "Space_Gun.png",
      wikiPage: "Space Gun",
      category: "weapon",
      obtain: "20 Barras de Meteorito na Bigorna.",
      tip: "0 de custo de mana quando usada com Meteor armor completa!"
    },
    "water-bolt": {
      id: "water-bolt",
      name: "Water Bolt",
      namePt: "Raio de Água",
      sprite: "Water_Bolt.png",
      wikiPage: "Water Bolt",
      category: "weapon",
      obtain: "Estantes de livros da Dungeon (agora após derrotar Skeletron).",
      tip: "Excelente dentro de túneis e arena fechada contra Wall of Flesh."
    },
    "flamelash": {
      id: "flamelash",
      name: "Flamelash",
      namePt: "Chicote Flamejante",
      sprite: "Flamelash.png",
      wikiPage: "Flamelash",
      category: "weapon",
      obtain: "Shadow Chests no Submundo (com Shadow Key da Dungeon).",
      tip: "Projétil teleguiado explosivo — super confortável contra Wall of Flesh."
    },
    "sky-fracture": {
      id: "sky-fracture",
      name: "Sky Fracture",
      namePt: "Fratura Celeste",
      sprite: "Sky_Fracture.png",
      wikiPage: "Sky Fracture",
      category: "weapon",
      obtain: "Magic Missile + 2 Light Shards + 16 Soul of Light na Bigorna de Mythril/Orichalcum.",
      tip: "Altíssimo crítico e precisão contra The Twins e Skeletron Prime."
    },
    "golden-shower": {
      id: "golden-shower",
      name: "Golden Shower",
      namePt: "Chuva Dourada",
      sprite: "Golden_Shower.png",
      wikiPage: "Golden Shower",
      category: "weapon",
      obtain: "Spell Tome + 15 Ichor + 15 Soul of Night na Estante de Livros (mundo Carmesim).",
      tip: "Reduz a defesa do chefe em 15 (Ichor)! Muitas vezes vale levar mesmo jogando de outra classe."
    },
    "meteor-staff": {
      id: "meteor-staff",
      name: "Meteor Staff",
      namePt: "Cajado de Meteoro",
      sprite: "Meteor_Staff.png",
      wikiPage: "Meteor Staff",
      category: "weapon",
      obtain: "20 Barras de Meteorito + 10 Pixie Dust + 10 Soul of Light na Bigorna de Mythril/Orichalcum.",
      tip: "Obra de arte contra The Destroyer."
    },
    "crystal-serpent": {
      id: "crystal-serpent",
      name: "Crystal Serpent",
      namePt: "Serpente de Cristal",
      sprite: "Crystal_Serpent.png",
      wikiPage: "Crystal Serpent",
      category: "weapon",
      obtain: "Pescada no bioma Hallow no Hardmode (1/200).",
      tip: "Dano sólido e ótimo para quem quer uma arma forte logo ao entrar no Hardmode."
    },
    "rainbow-rod": {
      id: "rainbow-rod",
      name: "Rainbow Rod",
      namePt: "Bastão Arco-Íris",
      sprite: "Rainbow_Rod.png",
      wikiPage: "Rainbow Rod",
      category: "weapon",
      obtain: "10 Crystal Shard + 2 Unicorn Horn + 10 Pixie Dust + 8 Soul of Light + 15 Soul of Sight na Bigorna de Mythril/Orichalcum.",
      tip: "Persegue o inimigo automaticamente após os Twins — incrível contra Plantera!"
    },
    "venom-staff": {
      id: "venom-staff",
      name: "Venom Staff",
      namePt: "Cajado de Veneno",
      sprite: "Venom_Staff.png",
      wikiPage: "Venom Staff",
      category: "weapon",
      obtain: "Poison Staff (Black Recluse) + 14 Chlorophyte Bars na Bigorna de Mythril/Orichalcum.",
      tip: "Disparo em leque devastador de média distância."
    },
    "leaf-blower": {
      id: "leaf-blower",
      name: "Leaf Blower",
      namePt: "Soprador de Folhas",
      sprite: "Leaf_Blower.png",
      wikiPage: "Leaf Blower",
      category: "weapon",
      obtain: "Drop da Plantera.",
      tip: "Excelente DPS rápido pós-Plantera antes da Dungeon e Fishron."
    },
    "razorblade-typhoon": {
      id: "razorblade-typhoon",
      name: "Razorblade Typhoon",
      namePt: "Tufão Lâmina",
      sprite: "Razorblade_Typhoon.png",
      wikiPage: "Razorblade Typhoon",
      category: "weapon",
      obtain: "Drop do Duke Fishron (20%).",
      tip: "Uma das melhores armas mágicas do jogo inteiro: teleguiada e limpa a tela toda."
    },
    "magnet-sphere": {
      id: "magnet-sphere",
      name: "Magnet Sphere",
      namePt: "Esfera Magnética",
      sprite: "Magnet_Sphere.png",
      wikiPage: "Magnet Sphere",
      category: "weapon",
      obtain: "Drop raro de esqueletos armados na Dungeon pós-Plantera.",
      tip: "Lance uma esfera para DPS passivo enquanto usa sua arma principal."
    },
    "nebula-blaze": {
      id: "nebula-blaze",
      name: "Nebula Blaze",
      namePt: "Chama de Nebulosa",
      sprite: "Nebula_Blaze.png",
      wikiPage: "Nebula Blaze",
      category: "weapon",
      obtain: "18 Fragmentos de Nebulosa (Pilar de Nebulosa) no Ancient Manipulator.",
      tip: "Rápida, teleguiada e perfeita contra os olhos do Moon Lord."
    },
    "nebula-arcanum": {
      id: "nebula-arcanum",
      name: "Nebula Arcanum",
      namePt: "Arcanum de Nebulosa",
      sprite: "Nebula_Arcanum.png",
      wikiPage: "Nebula Arcanum",
      category: "weapon",
      obtain: "18 Fragmentos de Nebulosa no Ancient Manipulator.",
      tip: "Dano explosivo contínuo no núcleo do Moon Lord quando ele abre o peito."
    },
    "last-prism": {
      id: "last-prism",
      name: "Last Prism",
      namePt: "Último Prisma",
      sprite: "Last_Prism.png",
      wikiPage: "Last Prism",
      category: "weapon",
      obtain: "Drop do Moon Lord (11.11%).",
      tip: "Arma mágica suprema pós-Moon Lord (não está disponível antes de vencê-lo)."
    },

    // ===== WEAPONS - RANGED =====
    "gold-bow": {
      id: "gold-bow",
      name: "Gold Bow",
      namePt: "Arco de Ouro",
      sprite: "Gold_Bow.png",
      wikiPage: "Gold Bow",
      category: "weapon",
      obtain: "7 Barras de Ouro na Bigorna (ou Platina). Use com Flechas de Gelo (Frostburn).",
      tip: "Flechas Frostburn (Flecha + Ice Torch) quase dobram seu DPS inicial!"
    },
    "minishark": {
      id: "minishark",
      name: "Minishark",
      namePt: "Minishark",
      sprite: "Minishark.png",
      wikiPage: "Minishark",
      category: "weapon",
      obtain: "Comprada do Arms Dealer por 35 Gold.",
      tip: "Carrega o Pré-Hardmode inteiro contra chefes rápidos."
    },
    "boomstick": {
      id: "boomstick",
      name: "Boomstick",
      namePt: "Escopeta Boomstick",
      sprite: "Boomstick.png",
      wikiPage: "Boomstick",
      category: "weapon",
      obtain: "Baús de Hera (Ivy Chests) na Selva subterrânea.",
      tip: "Brutal a curta distância contra Eye of Cthulhu e Brain of Cthulhu."
    },
    "star-cannon": {
      id: "star-cannon",
      name: "Star Cannon",
      namePt: "Canhão de Estrelas",
      sprite: "Star_Cannon.png",
      wikiPage: "Star Cannon",
      category: "weapon",
      obtain: "Minishark + 20 Barras de Meteorito + 5 Fallen Stars na Bigorna.",
      tip: "Derrete qualquer chefe do Pré-Hardmode se você tiver paciência de coletar Fallen Stars."
    },
    "hellwing-bow": {
      id: "hellwing-bow",
      name: "Hellwing Bow",
      namePt: "Arco Asa Infernal",
      sprite: "Hellwing_Bow.png",
      wikiPage: "Hellwing Bow",
      category: "weapon",
      obtain: "Shadow Chests no Submundo (com Shadow Key).",
      tip: "Use flechas comuns de madeira — ele converte em morcegos velozes que atravessam inimigos!"
    },
    "phoenix-blaster": {
      id: "phoenix-blaster",
      name: "Phoenix Blaster",
      namePt: "Blaster Fênix",
      sprite: "Phoenix_Blaster.png",
      wikiPage: "Phoenix Blaster",
      category: "weapon",
      obtain: "Handgun (Dungeon) + 10 Barras de Hellstone na Bigorna.",
      tip: "No 1.4.4 tem auto-fire! Use com Meteor Shot contra a Wall of Flesh."
    },
    "daedalus-stormbow": {
      id: "daedalus-stormbow",
      name: "Daedalus Stormbow",
      namePt: "Arco Tempestade Daedalus",
      sprite: "Daedalus_Stormbow.png",
      wikiPage: "Daedalus Stormbow",
      category: "weapon",
      obtain: "Drop (25%) do Hallowed Mimic (15 Soul of Light em chave num baú vazio).",
      tip: "Com Holy Arrows continua sendo o clássico destruidor do Destroyer e dos Mecânicos."
    },
    "onyx-blaster": {
      id: "onyx-blaster",
      name: "Onyx Blaster",
      namePt: "Blaster de Ônix",
      sprite: "Onyx_Blaster.png",
      wikiPage: "Onyx Blaster",
      category: "weapon",
      obtain: "Shotgun (Arms Dealer) + 2 Dark Shards + 10 Soul of Night na Bigorna de Mythril/Orichalcum.",
      tip: "Incrível contra The Twins e Skeletron Prime usando Crystal Bullets ou Ichor Bullets."
    },
    "dart-rifle": {
      id: "dart-rifle",
      name: "Dart Rifle",
      namePt: "Rifle de Dardos",
      sprite: "Dart_Rifle.png",
      wikiPage: "Dart Rifle",
      category: "weapon",
      obtain: "Drop de Corrupt Mimic (Corrupção). No Carmesim use Dart Pistol.",
      tip: "Combine com Crystal Darts (Destroyer) ou Ichor Darts (chefes individuais)."
    },
    "megashark": {
      id: "megashark",
      name: "Megashark",
      namePt: "Megashark",
      sprite: "Megashark.png",
      wikiPage: "Megashark",
      category: "weapon",
      obtain: "Minishark + Illegal Gun Parts (Arms Dealer à noite) + 5 Shark Fins + 20 Soul of Might.",
      tip: "Combine com Chlorophyte Bullets contra Plantera — acerto garantido enquanto você corre."
    },
    "chlorophyte-shotbow": {
      id: "chlorophyte-shotbow",
      name: "Chlorophyte Shotbow",
      namePt: "Besta de Clorofita",
      sprite: "Chlorophyte_Shotbow.png",
      wikiPage: "Chlorophyte Shotbow",
      category: "weapon",
      obtain: "12 Barras de Clorofita na Bigorna de Mythril/Orichalcum.",
      tip: "Dispara rajada de 2-4 flechas. Use com Holy Arrows ou Ichor Arrows."
    },
    "tsunami": {
      id: "tsunami",
      name: "Tsunami",
      namePt: "Tsunami",
      sprite: "Tsunami.png",
      wikiPage: "Tsunami",
      category: "weapon",
      obtain: "Drop do Duke Fishron (20%).",
      tip: "Dispara 5 flechas simultâneas! Uma das armas Ranged mais fortes até o Moon Lord."
    },
    "xenopopper": {
      id: "xenopopper",
      name: "Xenopopper",
      namePt: "Xenopopper",
      sprite: "Xenopopper.png",
      wikiPage: "Xenopopper",
      category: "weapon",
      obtain: "Drop do Martian Saucer (Invasão Marciana pós-Golem).",
      tip: "Com Chlorophyte Bullets transforma cada tiro em 4-5 balas teleguiadas."
    },
    "eventide": {
      id: "eventide",
      name: "Eventide",
      namePt: "Eventide",
      sprite: "Eventide.png",
      wikiPage: "Eventide",
      category: "weapon",
      obtain: "Drop da Empress of Light (25%).",
      tip: "Transforma flechas de madeira em feixes arco-íris perfurantes lindos e letais."
    },
    "phantasm": {
      id: "phantasm",
      name: "Phantasm",
      namePt: "Fantasma",
      sprite: "Phantasm.png",
      wikiPage: "Phantasm",
      category: "weapon",
      obtain: "18 Fragmentos de Vórtice (Pilar de Vórtice) no Ancient Manipulator.",
      tip: "Maior DPS Ranged contra Moon Lord (combine com Luminite/Holy/Ichor Arrows)."
    },
    "vortex-beater": {
      id: "vortex-beater",
      name: "Vortex Beater",
      namePt: "Batedor de Vórtice",
      sprite: "Vortex_Beater.png",
      wikiPage: "Vortex Beater",
      category: "weapon",
      obtain: "18 Fragmentos de Vórtice no Ancient Manipulator.",
      tip: "Com Chlorophyte Bullets é o modo 'zero mira necessária' para vencer o Moon Lord."
    },

    // ===== WEAPONS - SUMMONER =====
    "flinx-staff": {
      id: "flinx-staff",
      name: "Flinx Staff",
      namePt: "Cajado de Flinx",
      sprite: "Flinx_Staff.png",
      wikiPage: "Flinx Staff",
      category: "weapon",
      obtain: "10 Barras de Ouro/Platina + 6 Pelos de Flinx na Bigorna.",
      tip: "Muito mais consistente e acessível que o raro Slime Staff!"
    },
    "abigails-flower": {
      id: "abigails-flower",
      name: "Abigail's Flower",
      namePt: "Flor de Abigail",
      sprite: "Abigail's_Flower.png",
      wikiPage: "Abigail's Flower",
      category: "weapon",
      obtain: "Cresce aleatoriamente na grama perto de lápides (cemitério).",
      tip: "Fica mais forte a cada slot de invocação livre!"
    },
    "snapthorn": {
      id: "snapthorn",
      name: "Snapthorn",
      namePt: "Espinho-Chicote",
      sprite: "Snapthorn.png",
      wikiPage: "Snapthorn",
      category: "weapon",
      obtain: "12 Ferrões + 3 Videiras + 15 Esporos da Selva na Bigorna.",
      tip: "Dá bônus de +12% velocidade de ataque! Use sempre no combo de chicotes (whip-stacking)."
    },
    "vampire-frog-staff": {
      id: "vampire-frog-staff",
      name: "Vampire Frog Staff",
      namePt: "Cajado do Sapo Vampiro",
      sprite: "Vampire_Frog_Staff.png",
      wikiPage: "Vampire Frog Staff",
      category: "weapon",
      obtain: "Drop (12.5%) de Wandering Eye Fish ou Zombie Merman pescados na Blood Moon.",
      tip: "Melhor minion terrestre contra Eater of Worlds, Brain e Skeletron."
    },
    "spinal-tap": {
      id: "spinal-tap",
      name: "Spinal Tap",
      namePt: "Punção Espinhal",
      sprite: "Spinal_Tap.png",
      wikiPage: "Spinal Tap",
      category: "weapon",
      obtain: "90 Ossos + 55 Teias de Aranha na Bancada (após Skeletron).",
      tip: "Melhor chicote do Pré-Hardmode! Alterne golpes com Snapthorn para manter velocidade máxima."
    },
    "imp-staff": {
      id: "imp-staff",
      name: "Imp Staff",
      namePt: "Cajado de Diabrete",
      sprite: "Imp_Staff.png",
      wikiPage: "Imp Staff",
      category: "weapon",
      obtain: "17 Barras de Hellstone na Bigorna.",
      tip: "Minion voador que ataca à distância — ótimo contra Wall of Flesh."
    },
    "sanguine-staff": {
      id: "sanguine-staff",
      name: "Sanguine Staff",
      namePt: "Cajado Sanguíneo",
      sprite: "Sanguine_Staff.png",
      wikiPage: "Sanguine Staff",
      category: "weapon",
      obtain: "Drop (50% no Clássico / 100% Expert) do Dreadnautilus (Blood Moon Hardmode).",
      tip: "IA perfeita que nunca erra alvo rápido — excelente até Plantera."
    },
    "blade-staff": {
      id: "blade-staff",
      name: "Blade Staff",
      namePt: "Cajado de Lâmina",
      sprite: "Blade_Staff.png",
      wikiPage: "Blade Staff",
      category: "weapon",
      obtain: "Drop (25% / 33% Expert) da Queen Slime.",
      tip: "Ignora 25 de defesa! Combine com chicotes que somam summon tag (Cool Whip/Durendal)."
    },
    "firecracker": {
      id: "firecracker",
      name: "Firecracker",
      namePt: "Firecracker",
      sprite: "Firecracker.png",
      wikiPage: "Firecracker",
      category: "weapon",
      obtain: "Drop da Wall of Flesh (12.5%).",
      tip: "Brilha com minions de dano alto por golpe (como Abigail Hardmode, Desert Tiger e Dragon)."
    },
    "cool-whip": {
      id: "cool-whip",
      name: "Cool Whip",
      namePt: "Chicote Gelado",
      sprite: "Cool_Whip.png",
      wikiPage: "Cool Whip",
      category: "weapon",
      obtain: "1 Frost Core + 8 Soul of Light + 8 Soul of Night na Bigorna de Mythril/Orichalcum.",
      tip: "Invoca um floco de neve que dá DPS extra e aplica Frostburn."
    },
    "optic-staff": {
      id: "optic-staff",
      name: "Optic Staff",
      namePt: "Cajado Óptico",
      sprite: "Optic_Staff.png",
      wikiPage: "Optic Staff",
      category: "weapon",
      obtain: "Black Lens + 2 Lens + 12 Barras Consagradas + 20 Soul of Sight.",
      tip: "Invoca mini-Twins! Divertido e forte em área com Holy Protection."
    },
    "durendal": {
      id: "durendal",
      name: "Durendal",
      namePt: "Durendal",
      sprite: "Durendal.png",
      wikiPage: "Durendal",
      category: "weapon",
      obtain: "12 Barras Consagradas na Bigorna de Mythril/Orichalcum.",
      tip: "Bônus de +25% velocidade de ataque! Base do whip-stacking até o fim do jogo."
    },
    "xeno-staff": {
      id: "xeno-staff",
      name: "Xeno Staff",
      namePt: "Cajado Xeno",
      sprite: "Xeno_Staff.png",
      wikiPage: "Xeno Staff",
      category: "weapon",
      obtain: "Drop do Martian Saucer (Invasão Marciana pós-Golem).",
      tip: "Ótima alternativa precisa antes do Stardust Dragon / Terraprisma."
    },
    "kaleidoscope": {
      id: "kaleidoscope",
      name: "Kaleidoscope",
      namePt: "Caleidoscópio",
      sprite: "Kaleidoscope.png",
      wikiPage: "Kaleidoscope",
      category: "weapon",
      obtain: "Drop da Empress of Light (25%).",
      tip: "Melhor chicote do jogo! +20 summon tag e +10% crítico para todos os minions."
    },
    "dark-harvest": {
      id: "dark-harvest",
      name: "Dark Harvest",
      namePt: "Colheita Sombria",
      sprite: "Dark_Harvest.png",
      wikiPage: "Dark Harvest",
      category: "weapon",
      obtain: "Drop do Pumpking na Pumpkin Moon.",
      tip: "+35% velocidade de ataque e energia sombria que acerta alvos extras."
    },
    "terraprisma": {
      id: "terraprisma",
      name: "Terraprisma",
      namePt: "Terraprisma",
      sprite: "Terraprisma.png",
      wikiPage: "Terraprisma",
      category: "weapon",
      obtain: "100% garantido derrotando a Empress of Light DE DIA (dano 100% letal!).",
      tip: "Opcional e difícil, mas é a arma de invocação mais forte e agressiva do Terraria."
    },
    "stardust-dragon-staff": {
      id: "stardust-dragon-staff",
      name: "Stardust Dragon Staff",
      namePt: "Cajado do Dragão Estelar",
      sprite: "Stardust_Dragon_Staff.png",
      wikiPage: "Stardust Dragon Staff",
      category: "weapon",
      obtain: "18 Fragmentos de Poeira Estelar no Ancient Manipulator.",
      tip: "Cada slot extra deixa o dragão maior e absurdamente mais forte contra Moon Lord."
    },

    // ===== ACCESSORIES =====
    "hermes-boots": {
      id: "hermes-boots",
      name: "Hermes Boots",
      namePt: "Botas de Hermes",
      sprite: "Hermes_Boots.png",
      wikiPage: "Hermes Boots",
      category: "accessory",
      obtain: "Baús dourados no Subterrâneo (ou Flurry/Sailfish/Dunerider equivalentes).",
      tip: "Base essencial para evoluir até Spectre -> Lightning -> Terraspark Boots."
    },
    "cloud-in-a-bottle": {
      id: "cloud-in-a-bottle",
      name: "Cloud in a Bottle",
      namePt: "Nuvem na Garrafa",
      sprite: "Cloud_in_a_Bottle.png",
      wikiPage: "Cloud in a Bottle",
      category: "accessory",
      obtain: "Baús dourados subterrâneos (Sandstorm ou Blizzard são ainda melhores).",
      tip: "Evolua com Balloon + Lucky Horseshoe assim que explorar ilhas flutuantes."
    },
    "feral-claws": {
      id: "feral-claws",
      name: "Feral Claws",
      namePt: "Garras Ferais",
      sprite: "Feral_Claws.png",
      wikiPage: "Feral Claws",
      category: "accessory",
      obtain: "Baús de Hera (Ivy Chests) na Selva subterrânea.",
      tip: "Obrigatório para Melee e Summoner (dá auto-swing em chicotes e +12% vel. ataque!)."
    },
    "band-of-regeneration": {
      id: "band-of-regeneration",
      name: "Band of Regeneration",
      namePt: "Faixa de Regeneração",
      sprite: "Band_of_Regeneration.png",
      wikiPage: "Band of Regeneration",
      category: "accessory",
      obtain: "Baús dourados subterrâneos.",
      tip: "Mais tarde funde com Philosopher's Stone para criar Charm of Myths."
    },
    "band-of-starpower": {
      id: "band-of-starpower",
      name: "Band of Starpower",
      namePt: "Faixa do Poder Estelar",
      sprite: "Band_of_Starpower.png",
      wikiPage: "Band of Starpower",
      category: "accessory",
      obtain: "Quebrar Orbes Sombrios (ou fabricar no cemitério com Mana Crystal + Panic Necklace).",
      tip: "Dá +20 mana e depois evolui para Mana Regeneration Band -> Celestial Cuffs."
    },
    "shark-tooth-necklace": {
      id: "shark-tooth-necklace",
      name: "Shark Tooth Necklace",
      namePt: "Colar de Dente de Tubarão",
      sprite: "Shark_Tooth_Necklace.png",
      wikiPage: "Shark Tooth Necklace",
      category: "accessory",
      obtain: "Drop raro de Blood Zombie / Drippler durante Blood Moon.",
      tip: "Ignora 5 de defesa — gigantesco para Minishark, Boomstick e Flinx Staff!"
    },
    "magiluminescence": {
      id: "magiluminescence",
      name: "Magiluminescence",
      namePt: "Magiluminescência",
      sprite: "Magiluminescence.png",
      wikiPage: "Magiluminescence",
      category: "accessory",
      obtain: "12 Barras de Demonita/Crimtane + 5 Topázios na Bigorna.",
      tip: "Um dos melhores acessórios do Pré-Hardmode: +15% velocidade, aceleração instantânea e luz!"
    },
    "shield-of-cthulhu": {
      id: "shield-of-cthulhu",
      name: "Shield of Cthulhu",
      namePt: "Escudo de Cthulhu",
      sprite: "Shield_of_Cthulhu.png",
      wikiPage: "Shield of Cthulhu",
      category: "accessory",
      expert: true,
      obtain: "Bolsa do Tesouro (Treasure Bag) do Eye of Cthulhu.",
      tip: "Dash instantâneo com invencibilidade ao bater no inimigo. Carrega até Master Ninja Gear!"
    },
    "worm-scarf": {
      id: "worm-scarf",
      name: "Worm Scarf",
      namePt: "Cachecol de Minhoca",
      sprite: "Worm_Scarf.png",
      wikiPage: "Worm Scarf",
      category: "accessory",
      expert: true,
      obtain: "Bolsa do Tesouro do Eater of Worlds (Corrupção).",
      tip: "Reduz 17% de TODO dano recebido. Forte até o Moon Lord!"
    },
    "brain-of-confusion": {
      id: "brain-of-confusion",
      name: "Brain of Confusion",
      namePt: "Cérebro da Confusão",
      sprite: "Brain_of_Confusion.png",
      wikiPage: "Brain of Confusion",
      category: "accessory",
      expert: true,
      obtain: "Bolsa do Tesouro do Brain of Cthulhu (Carmesim).",
      tip: "16.7% de chance de desviar completamente de golpes + bônus de crítico após esquivar!"
    },
    "terraspark-boots": {
      id: "terraspark-boots",
      name: "Terraspark Boots",
      namePt: "Botas Terraspark",
      sprite: "Terraspark_Boots.png",
      wikiPage: "Terraspark Boots",
      category: "accessory",
      obtain: "Lightning Boots + Lava Waders na Oficina do Goblin Tinkerer.",
      tip: "Excelente mobilidade até o meio do Hardmode (Lightning ou Frostspark já servem bem se faltar Lava Charm)."
    },
    "amphibian-boots": {
      id: "amphibian-boots",
      name: "Amphibian Boots",
      namePt: "Botas Anfíbias",
      sprite: "Amphibian_Boots.png",
      wikiPage: "Amphibian Boots",
      category: "accessory",
      obtain: "Sailfish Boots (caixas de pesca) + Frog Leg (pesca) na Oficina do Goblin.",
      tip: "Em lutas de chefe com asas, é MELHOR que Terraspark porque acelera a subida vertical em +32%!"
    },
    "bundle-of-horseshoe-balloons": {
      id: "bundle-of-horseshoe-balloons",
      name: "Bundle of Horseshoe Balloons",
      namePt: "Feixe de Balões c/ Ferradura",
      sprite: "Bundle_of_Horseshoe_Balloons.png",
      wikiPage: "Bundle of Horseshoe Balloons",
      category: "accessory",
      obtain: "Cloud + Blizzard + Sandstorm in a Balloon + Lucky Horseshoe na Oficina.",
      tip: "Salto triplo altíssimo sem dano de queda — ótimo até conseguir asas decentes."
    },
    "stinger-necklace": {
      id: "stinger-necklace",
      name: "Stinger Necklace",
      namePt: "Colar de Ferrão",
      sprite: "Stinger_Necklace.png",
      wikiPage: "Stinger Necklace",
      category: "accessory",
      obtain: "Shark Tooth Necklace + Honeycomb (Queen Bee) na Oficina do Goblin.",
      tip: "Ignora 5 de defesa e solta abelhas + buff Honey ao levar dano."
    },
    "obsidian-shield": {
      id: "obsidian-shield",
      name: "Obsidian Shield",
      namePt: "Escudo de Obsidiana",
      sprite: "Obsidian_Shield.png",
      wikiPage: "Obsidian Shield",
      category: "accessory",
      obtain: "Cobalt Shield (Dungeon) + Obsidian Skull na Oficina do Goblin.",
      tip: "Imunidade a knockback e blocos de fogo (Hellstone)."
    },
    "mana-flower": {
      id: "mana-flower",
      name: "Mana Cloak",
      namePt: "Manto de Mana",
      sprite: "Mana_Cloak.png",
      wikiPage: "Mana Cloak",
      category: "accessory",
      obtain: "Mana Flower (Nature's Gift + Mana Potion) + Star Cloak (Mimic) na Oficina.",
      tip: "No Pré-Hardmode use Mana Flower; no Hardmode evolua para Mana Cloak ou Celestial Cuffs."
    },
    "celestial-magnet": {
      id: "celestial-magnet",
      name: "Celestial Magnet",
      namePt: "Ímã Celestial",
      sprite: "Celestial_Magnet.png",
      wikiPage: "Celestial Magnet",
      category: "accessory",
      obtain: "Comprado do Traveling Merchant (15 Gold) — ou evoluído para Celestial Cuffs.",
      tip: "Aumenta muito o alcance para sugar estrelas de mana."
    },
    "pygmy-necklace": {
      id: "pygmy-necklace",
      name: "Pygmy Necklace",
      namePt: "Colar Pigmeu",
      sprite: "Pygmy_Necklace.png",
      wikiPage: "Pygmy Necklace",
      category: "accessory",
      obtain: "Comprado do Witch Doctor à noite (20 Gold) após derrotar Queen Bee.",
      tip: "+1 slot de invocação no Pré-Hardmode! Essencial para Summoner."
    },
    "fairy-wings": {
      id: "fairy-wings",
      name: "Fairy Wings",
      namePt: "Asas (Fairy / Frozen / Harpy)",
      sprite: "Fairy_Wings.png",
      wikiPage: "Wings",
      category: "accessory",
      obtain: "20 Soul of Flight + 99 Pixie Dust (Fairy) ou Feather (Frozen) na Bigorna de Mythril/Orichalcum.",
      tip: "Priorize Frozen Wings, Fairy Wings ou Harpy Wings logo ao iniciar o Hardmode."
    },
    "flame-wings": {
      id: "flame-wings",
      name: "Flame Wings",
      namePt: "Asas de Fogo / Morcego",
      sprite: "Flame_Wings.png",
      wikiPage: "Wings",
      category: "accessory",
      obtain: "20 Soul of Flight + Fire Feather (Red Devil pós-1 Mecânico) ou Broken Bat Wing (Eclipse).",
      tip: "Grande salto de tempo de voo para Plantera e Golem."
    },
    "fishron-wings": {
      id: "fishron-wings",
      name: "Fishron Wings",
      namePt: "Asas de Fishron",
      sprite: "Fishron_Wings.png",
      wikiPage: "Fishron Wings",
      category: "accessory",
      obtain: "Drop raro (6.67%) do Duke Fishron.",
      tip: "Velocidade excelente e voa rápido na água/chuva. Alternativa: Empress Wings / Betsy's Wings."
    },
    "berserkers-glove": {
      id: "berserkers-glove",
      name: "Berserker's Glove",
      namePt: "Luva do Berserker",
      sprite: "Berserker's_Glove.png",
      wikiPage: "Berserker's Glove",
      category: "accessory",
      obtain: "Power Glove + Flesh Knuckles (Crimson Mimic) na Oficina.",
      tip: "+8 defesa, +12% vel. ataque e auto-swing. Top para Melee e chicotes Summoner!"
    },
    "fire-gauntlet": {
      id: "fire-gauntlet",
      name: "Fire Gauntlet",
      namePt: "Manopla de Fogo",
      sprite: "Fire_Gauntlet.png",
      wikiPage: "Fire Gauntlet",
      category: "accessory",
      obtain: "Mechanical Glove (Power Glove + Avenger Emblem) + Magma Stone na Oficina.",
      tip: "Ótima combinação ofensiva de Warrior (+12% dano, +12% vel. e Hellfire)."
    },
    "power-glove": {
      id: "power-glove",
      name: "Power Glove",
      namePt: "Luva do Poder",
      sprite: "Power_Glove.png",
      wikiPage: "Power Glove",
      category: "accessory",
      obtain: "Feral Claws + Titan Glove (Mimic) na Oficina.",
      tip: "Excelente upgrade antes da Berserker's Glove / Mechanical Glove."
    },
    "warrior-emblem": {
      id: "warrior-emblem",
      name: "Warrior Emblem",
      namePt: "Emblema do Guerreiro",
      sprite: "Warrior_Emblem.png",
      wikiPage: "Warrior Emblem",
      category: "accessory",
      obtain: "Drop da Wall of Flesh (25%).",
      tip: "+15% dano corpo a corpo. Combine com 3 Souls dos Mecânicos para Avenger Emblem."
    },
    "sorcerer-emblem": {
      id: "sorcerer-emblem",
      name: "Sorcerer Emblem",
      namePt: "Emblema do Feiticeiro",
      sprite: "Sorcerer_Emblem.png",
      wikiPage: "Sorcerer Emblem",
      category: "accessory",
      obtain: "Drop da Wall of Flesh (25%).",
      tip: "+15% dano mágico."
    },
    "ranger-emblem": {
      id: "ranger-emblem",
      name: "Ranger Emblem",
      namePt: "Emblema do Atirador",
      sprite: "Ranger_Emblem.png",
      wikiPage: "Ranger Emblem",
      category: "accessory",
      obtain: "Drop da Wall of Flesh (25%).",
      tip: "+15% dano à distância."
    },
    "summoner-emblem": {
      id: "summoner-emblem",
      name: "Summoner Emblem",
      namePt: "Emblema do Invocador",
      sprite: "Summoner_Emblem.png",
      wikiPage: "Summoner Emblem",
      category: "accessory",
      obtain: "Drop da Wall of Flesh (25%).",
      tip: "+15% dano de invocação."
    },
    "avenger-emblem": {
      id: "avenger-emblem",
      name: "Avenger Emblem",
      namePt: "Emblema Vingador",
      sprite: "Avenger_Emblem.png",
      wikiPage: "Avenger Emblem",
      category: "accessory",
      obtain: "Qualquer emblema de classe + 5 Soul of Might + 5 Sight + 5 Fright na Oficina.",
      tip: "+12% dano em todas as classes; acumula com o emblema da sua classe!"
    },
    "charm-of-myths": {
      id: "charm-of-myths",
      name: "Charm of Myths",
      namePt: "Amuleto dos Mitos",
      sprite: "Charm_of_Myths.png",
      wikiPage: "Charm of Myths",
      category: "accessory",
      obtain: "Band of Regeneration + Philosopher's Stone (Mimic) na Oficina.",
      tip: "Reduz o cooldown de poção de cura de 60s para 45s! Muito melhor que Ankh Shield em chefes."
    },
    "ankh-shield": {
      id: "ankh-shield",
      name: "Ankh Shield",
      namePt: "Escudo Ankh",
      sprite: "Ankh_Shield.png",
      wikiPage: "Ankh Shield",
      category: "accessory",
      obtain: "Obsidian Shield + Ankh Charm na Oficina.",
      tip: "Atenção: excelente para explorar o mapa, mas em chefes Charm of Myths / Brain / Worm Scarf salvam mais vidas!"
    },
    "magic-quiver": {
      id: "magic-quiver",
      name: "Magic Quiver",
      namePt: "Aljava Mágica",
      sprite: "Magic_Quiver.png",
      wikiPage: "Magic Quiver",
      category: "accessory",
      obtain: "Drop de Skeleton Archer nas cavernas do Hardmode (1.25%).",
      tip: "Se usar arcos (Daedalus/Shotbow/Tsunami/Phantasm), é obrigatório (+10% dano e flechas mais rápidas)!"
    },
    "stalkers-quiver": {
      id: "stalkers-quiver",
      name: "Stalker's Quiver",
      namePt: "Aljava do Espreitador",
      sprite: "Stalker's_Quiver.png",
      wikiPage: "Stalker's Quiver",
      category: "accessory",
      obtain: "Magic Quiver + Putrid Scent (Corrupt Mimic) na Oficina.",
      tip: "Combina aljava + dano/crítico + menor aggro no multiplayer."
    },
    "celestial-cuffs": {
      id: "celestial-cuffs",
      name: "Celestial Cuffs",
      namePt: "Algemas Celestiais",
      sprite: "Celestial_Cuffs.png",
      wikiPage: "Celestial Cuffs",
      category: "accessory",
      obtain: "Celestial Magnet + Magic Cuffs (Mana Regen Band + Shackle) na Oficina.",
      tip: "Recupera mana ao tomar dano e suga estrelas de longe sem reduzir seu dano mágico (ao contrário de Mana Flower)."
    },
    "master-ninja-gear": {
      id: "master-ninja-gear",
      name: "Master Ninja Gear",
      namePt: "Equipamento Mestre Ninja",
      sprite: "Master_Ninja_Gear.png",
      wikiPage: "Master Ninja Gear",
      category: "accessory",
      obtain: "Tabi + Black Belt (Bone Lee, Dungeon pós-Plantera) + Climbing Claws + Shoe Spikes.",
      tip: "O MELHOR acessório de sobrevivência do endgame: dash longo + 10% chance de esquiva total!"
    },
    "celestial-shell": {
      id: "celestial-shell",
      name: "Celestial Shell",
      namePt: "Concha Celestial",
      sprite: "Celestial_Shell.png",
      wikiPage: "Celestial Shell",
      category: "accessory",
      obtain: "Celestial Stone (Sun Stone do Golem + Moon Stone do Eclipse) + Moon Shell na Oficina.",
      tip: "Dá bônus em praticamente TODOS os atributos ao mesmo tempo. Excelente para qualquer classe."
    },
    "destroyer-emblem": {
      id: "destroyer-emblem",
      name: "Destroyer Emblem",
      namePt: "Emblema do Destruidor",
      sprite: "Destroyer_Emblem.png",
      wikiPage: "Destroyer Emblem",
      category: "accessory",
      obtain: "Avenger Emblem + Eye of the Golem (Golem) na Oficina.",
      tip: "+10% dano e +8% crítico. Melhor que Avenger para Warrior, Mage e Ranged!"
    },
    "papyrus-scarab": {
      id: "papyrus-scarab",
      name: "Papyrus Scarab",
      namePt: "Escaravelho de Papiro",
      sprite: "Papyrus_Scarab.png",
      wikiPage: "Papyrus Scarab",
      category: "accessory",
      obtain: "Necromantic Scroll (Mourning Wood) + Hercules Beetle (Witch Doctor pós-Plantera) na Oficina.",
      tip: "+1 invocação e +15% dano de invocação. Acumula com Necromantic Scroll separadamente!"
    },
    "necromantic-scroll": {
      id: "necromantic-scroll",
      name: "Necromantic Scroll",
      namePt: "Pergaminho Necromântico",
      sprite: "Necromantic_Scroll.png",
      wikiPage: "Necromantic Scroll",
      category: "accessory",
      obtain: "Drop do Mourning Wood (Pumpkin Moon).",
      tip: "+1 invocação e +10% dano. Use JUNTO com Papyrus Scarab!"
    },
    "sniper-scope": {
      id: "sniper-scope",
      name: "Recon Scope",
      namePt: "Mira de Reconhecimento",
      sprite: "Recon_Scope.png",
      wikiPage: "Recon Scope",
      category: "accessory",
      obtain: "Sniper Scope (Rifle Scope + Destroyer Emblem) + Putrid Scent na Oficina.",
      tip: "+15% dano, +15% crítico Ranged e zoom com armas de fogo."
    },
    "star-veil": {
      id: "star-veil",
      name: "Star Veil",
      namePt: "Véu Estelar",
      sprite: "Star_Veil.png",
      wikiPage: "Star Veil",
      category: "accessory",
      obtain: "Cross Necklace (Mimic) + Star Cloak (Mimic) na Oficina.",
      tip: "Dobra o tempo de invencibilidade após levar dano! Ótimo para aprender mecânicas."
    },
    "soaring-insignia": {
      id: "soaring-insignia",
      name: "Soaring Insignia",
      namePt: "Insígnia Ascendente",
      sprite: "Soaring_Insignia.png",
      wikiPage: "Soaring Insignia",
      category: "accessory",
      expert: true,
      obtain: "Bolsa do Tesouro (Treasure Bag) da Empress of Light.",
      tip: "Voo INFINITO com asas + aceleração absurda! Muda completamente a luta do Moon Lord."
    },
    "celestial-emblem": {
      id: "celestial-emblem",
      name: "Celestial Emblem",
      namePt: "Emblema Celestial",
      sprite: "Celestial_Emblem.png",
      wikiPage: "Celestial Emblem",
      category: "accessory",
      obtain: "Celestial Magnet + Avenger Emblem na Oficina.",
      tip: "+15% dano mágico + ímã de estrelas de mana. Ótimo no endgame!"
    },

    // ===== STATIONS =====
    "campfire": {
      id: "campfire",
      name: "Campfire",
      namePt: "Fogueira",
      sprite: "Campfire.png",
      wikiPage: "Campfire",
      category: "station",
      obtain: "10 Madeira + 5 Tochas (mão).",
      tip: "Regeneração passiva barata e obrigatória em toda arena."
    },
    "heart-lantern": {
      id: "heart-lantern",
      name: "Heart Lantern",
      namePt: "Lanterna de Coração",
      sprite: "Heart_Lantern.png",
      wikiPage: "Heart Lantern",
      category: "station",
      obtain: "1 Life Crystal + 4 Correntes.",
      tip: "Acumula com Fogueira!"
    },
    "bast-statue": {
      id: "bast-statue",
      name: "Bast Statue",
      namePt: "Estátua de Bast",
      sprite: "Bast_Statue.png",
      wikiPage: "Bast Statue",
      category: "station",
      obtain: "Cabanas subterrâneas do Deserto (ou pesca em caixas de Oásis).",
      tip: "+5 de defesa grátis na arena inteira."
    },
    "star-in-a-bottle": {
      id: "star-in-a-bottle",
      name: "Star in a Bottle",
      namePt: "Estrela na Garrafa",
      sprite: "Star_in_a_Bottle.png",
      wikiPage: "Star in a Bottle",
      category: "station",
      obtain: "1 Fallen Star + 1 Garrafa.",
      tip: "Aumenta regeneração de mana na arena (essencial para Mago)."
    },
    "sunflower": {
      id: "sunflower",
      name: "Sunflower",
      namePt: "Girassol",
      sprite: "Sunflower.png",
      wikiPage: "Sunflower",
      category: "station",
      obtain: "Superfície de Floresta (replante perto da arena).",
      tip: "Buff Happy!: +10% velocidade de movimento e menos spawn de monstros."
    },
    "honey-fin": {
      id: "honey-fin",
      name: "Honey",
      namePt: "Poça de Mel",
      sprite: "Honey_Bucket.png",
      wikiPage: "Honey",
      category: "station",
      obtain: "Colmeias na Selva subterrânea (use bolha com Bubble Block do Party Girl).",
      tip: "Aumenta fortemente regeneração de vida por 30s."
    },
    "sharpening-station": {
      id: "sharpening-station",
      name: "Sharpening Station",
      namePt: "Estação de Afiar",
      sprite: "Sharpening_Station.png",
      wikiPage: "Sharpening Station",
      category: "station",
      obtain: "Cabanas da Selva ou vendida pelo Merchant no Hardmode.",
      tip: "+12 penetração de armadura para ataques Melee (dura até morrer no 1.4.4!)."
    },
    "crystal-ball": {
      id: "crystal-ball",
      name: "Crystal Ball",
      namePt: "Bola de Cristal",
      sprite: "Crystal_Ball.png",
      wikiPage: "Crystal Ball",
      category: "station",
      obtain: "Comprada do Wizard no Hardmode (10 Gold).",
      tip: "+20 mana, +6% dano mágico, +2% crítico e -2% custo de mana."
    },
    "ammo-box": {
      id: "ammo-box",
      name: "Ammo Box",
      namePt: "Caixa de Munição",
      sprite: "Ammo_Box.png",
      wikiPage: "Ammo Box",
      category: "station",
      obtain: "Comprada do Traveling Merchant (10 Gold) ou Arms Dealer pós-Hardmode.",
      tip: "20% de chance de não consumir munição."
    },
    "bewitching-table": {
      id: "bewitching-table",
      name: "Bewitching Table",
      namePt: "Mesa de Feitiçaria",
      sprite: "Bewitching_Table.png",
      wikiPage: "Bewitching Table",
      category: "station",
      obtain: "Encontrada na Dungeon (ou vendida pelo Witch Doctor no Hardmode).",
      tip: "+1 slot de invocação grátis (dura até morrer no 1.4.4!)."
    },

    // ===== POTIONS =====
    "ironskin-potion": {
      id: "ironskin-potion",
      name: "Ironskin Potion",
      namePt: "Poção Pele de Ferro",
      sprite: "Ironskin_Potion.png",
      wikiPage: "Ironskin Potion",
      category: "potion",
      obtain: "Garrafa de Água + Daybloom + Minério de Ferro/Chumbo.",
      tip: "+8 de defesa por 8 minutos."
    },
    "regeneration-potion": {
      id: "regeneration-potion",
      name: "Regeneration Potion",
      namePt: "Poção de Regeneração",
      sprite: "Regeneration_Potion.png",
      wikiPage: "Regeneration Potion",
      category: "potion",
      obtain: "Garrafa de Água + Daybloom + Cogumelo.",
      tip: "+2 vida/s constante por 8 minutos."
    },
    "swiftness-potion": {
      id: "swiftness-potion",
      name: "Swiftness Potion",
      namePt: "Poção de Rapidez",
      sprite: "Swiftness_Potion.png",
      wikiPage: "Swiftness Potion",
      category: "potion",
      obtain: "Garrafa de Água + Blinkroot + Cactus.",
      tip: "+25% velocidade de movimento por 8 minutos."
    },
    "endurance-potion": {
      id: "endurance-potion",
      name: "Endurance Potion",
      namePt: "Poção de Resistência",
      sprite: "Endurance_Potion.png",
      wikiPage: "Endurance Potion",
      category: "potion",
      obtain: "Garrafa de Água + Blinkroot + Armored Cavefish (pesca subterrânea).",
      tip: "Reduz 10% de todo dano recebido!"
    },
    "lifeforce-potion": {
      id: "lifeforce-potion",
      name: "Lifeforce Potion",
      namePt: "Poção Força Vital",
      sprite: "Lifeforce_Potion.png",
      wikiPage: "Lifeforce Potion",
      category: "potion",
      obtain: "Garrafa de Água + Prismite (pesca no Hallow) + Moonglow + Shiverthorn + Waterleaf.",
      tip: "+20% de vida máxima (600 vida no Hardmode!)."
    },
    "wrath-potion": {
      id: "wrath-potion",
      name: "Wrath Potion",
      namePt: "Poção da Ira",
      sprite: "Wrath_Potion.png",
      wikiPage: "Wrath Potion",
      category: "potion",
      obtain: "Garrafa de Água + Ebonkoi (pesca na Corrupção) + Deathweed.",
      tip: "+10% de dano em todas as classes."
    },
    "rage-potion": {
      id: "rage-potion",
      name: "Rage Potion",
      namePt: "Poção de Fúria",
      sprite: "Rage_Potion.png",
      wikiPage: "Rage Potion",
      category: "potion",
      obtain: "Garrafa de Água + Hemopiranha (pesca no Carmesim) + Deathweed.",
      tip: "+10% de chance de acerto crítico."
    },
    "flask-of-ichor": {
      id: "flask-of-ichor",
      name: "Flask of Ichor",
      namePt: "Frasco de Ichor",
      sprite: "Flask_of_Ichor.png",
      wikiPage: "Flask of Ichor",
      category: "potion",
      obtain: "Garrafa de Água + 2 Ichor na Imbuing Station (Witch Doctor).",
      tip: "Funciona em armas Melee E chicotes de Summoner! (-15 defesa no chefe)."
    },
    "magic-power-potion": {
      id: "magic-power-potion",
      name: "Magic Power Potion",
      namePt: "Poção de Poder Mágico",
      sprite: "Magic_Power_Potion.png",
      wikiPage: "Magic Power Potion",
      category: "potion",
      obtain: "Garrafa de Água + Moonglow + Deathweed + Fallen Star.",
      tip: "+20% de dano mágico!"
    },
    "archery-potion": {
      id: "archery-potion",
      name: "Archery Potion",
      namePt: "Poção de Arquearia",
      sprite: "Archery_Potion.png",
      wikiPage: "Archery Potion",
      category: "potion",
      obtain: "Garrafa de Água + Daybloom + Lente.",
      tip: "+10% dano de arcos e +20% velocidade das flechas."
    },
    "summoning-potion": {
      id: "summoning-potion",
      name: "Summoning Potion",
      namePt: "Poção de Invocação",
      sprite: "Summoning_Potion.png",
      wikiPage: "Summoning Potion",
      category: "potion",
      obtain: "Garrafa de Água + Moonglow + Variegated Lardfish (pesca na Selva).",
      tip: "+1 slot de invocação extra por 8 minutos."
    }
  };

  const STAGES = [
    {
      id: "pre-boss",
      shortTitle: "Pré-Boss",
      title: "Pré-Boss",
      subtitle: "King Slime & Eye of Cthulhu",
      phase: "Pre-Hardmode",
      inOriginalPrint: true,
      bosses: [
        { name: "King Slime", namePt: "Rei Slime", sprite: "Map_Icon_King_Slime.png" },
        { name: "Eye of Cthulhu", namePt: "Olho de Cthulhu", sprite: "Eye_of_Cthulhu.png" }
      ],
      arenaTip: "2 a 3 linhas longas de plataformas + Fogueira + Girassol. No Eye of Cthulhu, corra para um lado na fase 2.",
      builds: {
        melee: {
          armor: ["gold-armor", "platinum-armor"],
          weapons: ["gold-broadsword", "mace", "amazon"],
          accessories: ["hermes-boots", "cloud-in-a-bottle", "band-of-regeneration", "feral-claws", "magiluminescence"],
          note: "Amazon mantém distância segura do Eye."
        },
        mage: {
          armor: ["jungle-armor"],
          weapons: ["diamond-staff", "ruby-staff"],
          accessories: ["hermes-boots", "cloud-in-a-bottle", "band-of-starpower", "celestial-magnet", "magiluminescence"],
          note: "Jungle armor dá para pegar sem matar chefe!"
        },
        ranged: {
          armor: ["fossil-armor", "platinum-armor"],
          weapons: ["gold-bow", "minishark", "boomstick"],
          accessories: ["hermes-boots", "cloud-in-a-bottle", "shark-tooth-necklace", "magiluminescence", "band-of-regeneration"],
          note: "Flechas de Gelo (Frostburn) ajudam muito."
        },
        summoner: {
          armor: ["flinx-fur-coat", "platinum-armor"],
          weapons: ["snapthorn", "flinx-staff", "abigails-flower"],
          accessories: ["hermes-boots", "cloud-in-a-bottle", "feral-claws", "shark-tooth-necklace", "magiluminescence"],
          note: "Correção 1.4.4: Flinx Fur Coat > Gold pura."
        }
      }
    },
    {
      id: "pre-evil",
      shortTitle: "Maligno",
      title: "Pré-Maligno",
      subtitle: "Eater of Worlds / Brain of Cthulhu",
      phase: "Pre-Hardmode",
      inOriginalPrint: false,
      bosses: [
        { name: "Eater of Worlds", namePt: "Devorador de Mundos", sprite: "Map_Icon_Eater_of_Worlds.png" },
        { name: "Brain of Cthulhu", namePt: "Cérebro de Cthulhu", sprite: "Map_Icon_Brain_of_Cthulhu.png" }
      ],
      arenaTip: "Arena subterrânea larga com plataformas espaçadas e Fogueira. Armas perfurantes derretem os dois chefes.",
      builds: {
        melee: {
          armor: ["platinum-armor", "gold-armor"],
          weapons: ["blade-of-grass", "blood-butcherer", "amazon"],
          accessories: ["shield-of-cthulhu", "hermes-boots", "cloud-in-a-bottle", "feral-claws", "magiluminescence", "band-of-regeneration"],
          note: "Blade of Grass perfura os segmentos do Eater."
        },
        mage: {
          armor: ["jungle-armor", "wizard-hat"],
          weapons: ["vilethorn", "demon-scythe", "diamond-staff"],
          accessories: ["shield-of-cthulhu", "hermes-boots", "cloud-in-a-bottle", "mana-flower", "band-of-starpower", "magiluminescence"],
          note: "Vilethorn acerta vários segmentos de uma vez."
        },
        ranged: {
          armor: ["fossil-armor"],
          weapons: ["boomstick", "minishark", "gold-bow"],
          accessories: ["shield-of-cthulhu", "hermes-boots", "cloud-in-a-bottle", "shark-tooth-necklace", "magiluminescence", "band-of-regeneration"],
          note: "Use Jester's Arrows contra o Eater of Worlds!"
        },
        summoner: {
          armor: ["flinx-fur-coat", "gold-armor"],
          weapons: ["snapthorn", "vampire-frog-staff", "flinx-staff"],
          accessories: ["shield-of-cthulhu", "hermes-boots", "cloud-in-a-bottle", "feral-claws", "shark-tooth-necklace", "magiluminescence"],
          note: "Snapthorn limpa os Creepers do Brain fácil."
        }
      }
    },
    {
      id: "pre-skeletron",
      shortTitle: "Skeletron",
      title: "Pré-Skeletron",
      subtitle: "Queen Bee & Skeletron",
      phase: "Pre-Hardmode",
      inOriginalPrint: false,
      bosses: [
        { name: "Skeletron", namePt: "Esqueletron", sprite: "Map_Icon_Skeletron.png" }
      ],
      arenaTip: "Derrote as DUAS mãos antes de focar na cabeça (ela perde defesa). Use dash para sair do giro da cabeça.",
      builds: {
        melee: {
          armor: ["molten-armor", "shadow-armor", "crimson-armor"],
          weapons: ["volcano", "blade-of-grass", "amazon"],
          accessories: ["shield-of-cthulhu", "worm-scarf", "brain-of-confusion", "terraspark-boots", "bundle-of-horseshoe-balloons", "feral-claws"],
          note: "Molten já pode ser feita antes do Skeletron!"
        },
        mage: {
          armor: ["meteor-armor", "jungle-armor"],
          weapons: ["space-gun", "demon-scythe", "diamond-staff"],
          accessories: ["shield-of-cthulhu", "worm-scarf", "brain-of-confusion", "terraspark-boots", "bundle-of-horseshoe-balloons", "celestial-magnet"],
          note: "Space Gun + Meteor = 0 custo de mana."
        },
        ranged: {
          armor: ["fossil-armor", "crimson-armor"],
          weapons: ["minishark", "boomstick", "star-cannon"],
          accessories: ["shield-of-cthulhu", "worm-scarf", "brain-of-confusion", "terraspark-boots", "bundle-of-horseshoe-balloons", "stinger-necklace"],
          note: "Stinger Necklace com Queen Bee sobe muito o DPS."
        },
        summoner: {
          armor: ["obsidian-armor", "bee-armor"],
          weapons: ["snapthorn", "vampire-frog-staff", "imp-staff"],
          accessories: ["shield-of-cthulhu", "worm-scarf", "brain-of-confusion", "terraspark-boots", "pygmy-necklace", "feral-claws"],
          note: "Faça Queen Bee antes para pegar Pygmy Necklace."
        }
      }
    },
    {
      id: "pre-wof",
      shortTitle: "Wall of Flesh",
      title: "Pré-Wall of Flesh",
      subtitle: "Final do Pré-Hardmode",
      phase: "Pre-Hardmode",
      inOriginalPrint: true,
      bosses: [
        { name: "Wall of Flesh", namePt: "Parede de Carne", sprite: "Map_Icon_Wall_of_Flesh.png" }
      ],
      arenaTip: "Ponte reta de 1500+ blocos no Submundo. Evite bloquear a visão; fique atento aos lasers mais rápidos no final.",
      builds: {
        melee: {
          armor: ["molten-armor"],
          weapons: ["nights-edge", "sunfury", "volcano"],
          accessories: ["shield-of-cthulhu", "terraspark-boots", "worm-scarf", "brain-of-confusion", "feral-claws", "obsidian-shield"],
          note: "Night's Edge 1.4.4 derrete WoF com segurança."
        },
        mage: {
          armor: ["jungle-armor", "meteor-armor"],
          weapons: ["flamelash", "water-bolt", "demon-scythe"],
          accessories: ["shield-of-cthulhu", "terraspark-boots", "worm-scarf", "brain-of-confusion", "mana-flower", "celestial-magnet"],
          note: "Flamelash explode os Hungry e foca nos olhos."
        },
        ranged: {
          armor: ["necro-armor"],
          weapons: ["phoenix-blaster", "hellwing-bow", "star-cannon"],
          accessories: ["shield-of-cthulhu", "terraspark-boots", "worm-scarf", "brain-of-confusion", "stinger-necklace", "bundle-of-horseshoe-balloons"],
          note: "Hellwing Bow usa flechas comuns (muito barato)."
        },
        summoner: {
          armor: ["obsidian-armor", "bee-armor"],
          weapons: ["spinal-tap", "snapthorn", "imp-staff"],
          accessories: ["shield-of-cthulhu", "terraspark-boots", "worm-scarf", "brain-of-confusion", "pygmy-necklace", "feral-claws"],
          note: "Correção 1.4.4: Alterne Spinal Tap + Snapthorn!"
        }
      }
    },
    {
      id: "pre-mechs",
      shortTitle: "Mecânicos",
      title: "Pré-Mecânicos",
      subtitle: "Destroyer, Twins & Skeletron Prime",
      phase: "Hardmode",
      inOriginalPrint: true,
      bosses: [
        { name: "The Twins", namePt: "Os Gêmeos", sprite: "Eye_of_Cthulhu.png" },
        { name: "The Destroyer", namePt: "O Destruidor", sprite: "Map_Icon_The_Destroyer.png" },
        { name: "Skeletron Prime", namePt: "Esqueletron Alfa", sprite: "Map_Icon_Skeletron_Prime.png" }
      ],
      arenaTip: "Asas + plataformas longas. Nos Twins, mate o Spazmatism (chama verde) primeiro! No Destroyer, proteja-se no alto.",
      builds: {
        melee: {
          armor: ["frost-armor", "titanium-armor"],
          weapons: ["shadowflame-knife", "bananarang", "drippler-crippler"],
          accessories: ["fairy-wings", "amphibian-boots", "shield-of-cthulhu", "worm-scarf", "warrior-emblem", "power-glove"],
          note: "Shadowflame Knife brilha contra os 3 chefes!"
        },
        mage: {
          armor: ["adamantite-armor", "titanium-armor"],
          weapons: ["sky-fracture", "golden-shower", "meteor-staff"],
          accessories: ["fairy-wings", "amphibian-boots", "shield-of-cthulhu", "worm-scarf", "sorcerer-emblem", "celestial-cuffs"],
          note: "Meteor Staff explode o Destroyer em segundos."
        },
        ranged: {
          armor: ["frost-armor", "titanium-armor"],
          weapons: ["daedalus-stormbow", "onyx-blaster", "dart-rifle"],
          accessories: ["fairy-wings", "amphibian-boots", "shield-of-cthulhu", "brain-of-confusion", "ranger-emblem", "magic-quiver"],
          note: "Daedalus + Holy Arrows; Onyx + Crystal Bullets."
        },
        summoner: {
          armor: ["spider-armor", "obsidian-armor"],
          weapons: ["sanguine-staff", "blade-staff", "cool-whip", "firecracker"],
          accessories: ["fairy-wings", "amphibian-boots", "shield-of-cthulhu", "berserkers-glove", "summoner-emblem", "pygmy-necklace"],
          note: "Sanguine/Blade Staff carregam até Plantera."
        }
      }
    },
    {
      id: "pre-plantera",
      shortTitle: "Plantera",
      title: "Pré-Plantera",
      subtitle: "Selva Subterrânea (pós-3 Mecânicos)",
      phase: "Hardmode",
      inOriginalPrint: true,
      bosses: [
        { name: "Plantera", namePt: "Plantera", sprite: "Map_Icon_Plantera_(first_form).png" }
      ],
      arenaTip: "Cave uma sala ENORME na Selva (não suba para a superfície, ela enraivece!). Gire em círculo na fase 1.",
      builds: {
        melee: {
          armor: ["turtle-armor", "hallowed-armor"],
          weapons: ["terra-blade", "true-nights-edge", "light-disc"],
          accessories: ["flame-wings", "amphibian-boots", "shield-of-cthulhu", "charm-of-myths", "fire-gauntlet", "avenger-emblem"],
          note: "Correção 1.4.4: Terra Blade já é Pré-Plantera!"
        },
        mage: {
          armor: ["hallowed-armor", "chlorophyte-armor"],
          weapons: ["rainbow-rod", "golden-shower", "venom-staff"],
          accessories: ["flame-wings", "amphibian-boots", "shield-of-cthulhu", "charm-of-myths", "sorcerer-emblem", "avenger-emblem"],
          note: "Charm of Myths/Brain > Ankh Shield em chefe."
        },
        ranged: {
          armor: ["hallowed-armor", "chlorophyte-armor"],
          weapons: ["megashark", "chlorophyte-shotbow"],
          accessories: ["flame-wings", "amphibian-boots", "shield-of-cthulhu", "charm-of-myths", "ranger-emblem", "magic-quiver"],
          note: "Megashark + Chlorophyte Bullets = vitória fácil."
        },
        summoner: {
          armor: ["hallowed-armor", "hallowed-hood"],
          weapons: ["optic-staff", "sanguine-staff", "durendal"],
          accessories: ["flame-wings", "amphibian-boots", "shield-of-cthulhu", "berserkers-glove", "summoner-emblem", "pygmy-necklace"],
          note: "Hallowed Hood dá esquiva gratuita contra Plantera."
        }
      }
    },
    {
      id: "pre-golem",
      shortTitle: "Golem/Cultista",
      title: "Pós-Plantera / Pré-Golem",
      subtitle: "Golem, Fishron, Empress & Cultista",
      phase: "Hardmode",
      inOriginalPrint: false,
      bosses: [
        { name: "Golem", namePt: "Golem", sprite: "Map_Icon_Golem.png" },
        { name: "Lunatic Cultist", namePt: "Cultista Lunático", sprite: "Map_Icon_Lunatic_Cultist.png" }
      ],
      arenaTip: "No Golem, foque nos punhos primeiro ou use plataforma alta. Antes do Moon Lord, farme Duke Fishron e Eventos!",
      builds: {
        melee: {
          armor: ["beetle-armor", "turtle-armor"],
          weapons: ["terra-blade", "influx-waver", "flairon"],
          accessories: ["fishron-wings", "master-ninja-gear", "celestial-shell", "fire-gauntlet", "destroyer-emblem", "warrior-emblem"],
          note: "Etapa nova! Preenche o vazio do print até Moon Lord."
        },
        mage: {
          armor: ["spectre-armor"],
          weapons: ["razorblade-typhoon", "leaf-blower", "magnet-sphere"],
          accessories: ["fishron-wings", "master-ninja-gear", "celestial-shell", "celestial-emblem", "destroyer-emblem", "sorcerer-emblem"],
          note: "Troque Spectre Mask/Hood conforme a vida."
        },
        ranged: {
          armor: ["shroomite-armor"],
          weapons: ["tsunami", "xenopopper", "eventide"],
          accessories: ["fishron-wings", "master-ninja-gear", "celestial-shell", "sniper-scope", "stalkers-quiver", "destroyer-emblem"],
          note: "Tsunami + Holy Arrows destrói Golem e Cultista."
        },
        summoner: {
          armor: ["spooky-armor", "tiki-armor"],
          weapons: ["xeno-staff", "kaleidoscope", "dark-harvest"],
          accessories: ["fishron-wings", "master-ninja-gear", "papyrus-scarab", "necromantic-scroll", "berserkers-glove", "summoner-emblem"],
          note: "Papyrus Scarab + Necromantic Scroll acumulam!"
        }
      }
    },
    {
      id: "pre-moonlord",
      shortTitle: "Moon Lord",
      title: "Pré-Moon Lord",
      subtitle: "Pós-Pilares Lunares (Chefe Final)",
      phase: "Hardmode",
      inOriginalPrint: true,
      bosses: [
        { name: "Moon Lord", namePt: "Senhor da Lua", sprite: "Map_Icon_Moon_Lord.png" }
      ],
      arenaTip: "Desarme os 2 olhos das mãos + cabeça quase juntos para não sofrer muito na fase final. Use Soaring Insignia (Expert)!",
      builds: {
        melee: {
          armor: ["beetle-armor"],
          weapons: ["daybreak", "solar-eruption"],
          accessories: ["fishron-wings", "soaring-insignia", "master-ninja-gear", "celestial-shell", "fire-gauntlet", "destroyer-emblem"],
          note: "Daybreak no peito e Solar Eruption através de paredes."
        },
        mage: {
          armor: ["spectre-armor"],
          weapons: ["nebula-blaze", "nebula-arcanum", "razorblade-typhoon"],
          accessories: ["fishron-wings", "soaring-insignia", "master-ninja-gear", "celestial-shell", "celestial-emblem", "sorcerer-emblem"],
          note: "Não use Last Prism aqui — ela dropa do próprio Moon Lord!"
        },
        ranged: {
          armor: ["shroomite-armor"],
          weapons: ["phantasm", "vortex-beater"],
          accessories: ["fishron-wings", "soaring-insignia", "master-ninja-gear", "celestial-shell", "sniper-scope", "stalkers-quiver"],
          note: "Vortex Beater + Chlorophyte = modo fácil."
        },
        summoner: {
          armor: ["spooky-armor"],
          weapons: ["stardust-dragon-staff", "terraprisma", "kaleidoscope"],
          accessories: ["fishron-wings", "soaring-insignia", "master-ninja-gear", "papyrus-scarab", "necromantic-scroll", "summoner-emblem"],
          note: "Com Soaring Insignia, voe mantendo o Dragon atacando."
        }
      }
    }
  ];

  const REFORGES = [
    { target: "Guerreiro (Espadas/Chicotes)", best: "Legendary", alt: "Godly (lanças/yoyos)" },
    { target: "Mago (Cajados/Tomos)", best: "Mythical", alt: "Masterful (menos mana)" },
    { target: "Atirador (Arcos/Armas)", best: "Unreal", alt: "Demonic (sem knockback)" },
    { target: "Invocador (Minions)", best: "Ruthless", alt: "Mythical / Legendary (chicote)" },
    { target: "Acessórios (Ofensivo)", best: "Menacing (+4% dano)", alt: "Lucky (+4% crítico — menos Summoner)" },
    { target: "Acessórios (Defensivo)", best: "Warding (+4 def)", alt: "Excelente no Expert/Master!" }
  ];

  const ARENA_STATIONS = [
    "campfire",
    "heart-lantern",
    "bast-statue",
    "star-in-a-bottle",
    "sunflower",
    "honey-fin",
    "sharpening-station",
    "crystal-ball",
    "ammo-box",
    "bewitching-table"
  ];

  const ESSENTIAL_POTIONS = [
    "ironskin-potion",
    "regeneration-potion",
    "swiftness-potion",
    "endurance-potion",
    "lifeforce-potion",
    "wrath-potion",
    "rage-potion",
    "flask-of-ichor",
    "magic-power-potion",
    "archery-potion",
    "summoning-potion"
  ];

  const PRINT_IMPROVEMENTS = [
    {
      title: "Nomes PT/EN + Como obter + Link oficial",
      desc: "O print original mostra só sprites pequenos difíceis de reconhecer. Agora cada item é clicável, tem nome em português e inglês, receita/drop e link direto para a terraria.wiki.gg."
    },
    {
      title: "3 etapas intermediárias adicionadas",
      desc: "Preenchemos os maiores saltos do print: Pré-Maligno (Eater/Brain), Pré-Skeletron e Pós-Plantera/Pré-Golem & Cultista. Você ainda pode alternar para '5 Etapas (Print)'."
    },
    {
      title: "Correções de meta do Terraria 1.4.4.9",
      desc: "Flinx Fur Coat no início do Summoner, Obsidian Armor + whip-stacking Pré-WoF, Terra Blade já Pré-Plantera, Hallowed Hood com esquiva e armas pós-Pilares reais Pré-Moon Lord (sem depender de loot pós-Moon Lord)."
    },
    {
      title: "Ankh Shield trocado por itens melhores em chefes",
      desc: "O Ankh Shield brilha para explorar o mapa, mas em chefes acessórios como Charm of Myths, Brain of Confusion, Worm Scarf e Master Ninja Gear aumentam muito mais a sobrevivência."
    },
    {
      title: "Modo Clássico / Expert / Master + Checklist",
      desc: "Itens exclusivos de Expert ficam sinalizados (e ocultáveis no Clássico), com limite de 5/6/7 slots. Você pode marcar os itens que já tem (salvo no navegador), buscar rápido e abrir o guia de Poções & Reforjas."
    }
  ];

  window.TERRARIA_DATA = {
    version: "1.4.4.9",
    wikiEncode,
    spriteUrl,
    wikiUrl,
    CLASSES,
    ITEMS,
    STAGES,
    REFORGES,
    ARENA_STATIONS,
    ESSENTIAL_POTIONS,
    PRINT_IMPROVEMENTS
  };
})();
