const ALL_SKILLS = [
  { name: 'Acrobatics', ab: 'DEX' },
  { name: 'Animal Handling', ab: 'WIS' },
  { name: 'Arcana', ab: 'INT' },
  { name: 'Athletics', ab: 'STR' },
  { name: 'Deception', ab: 'CHA' },
  { name: 'History', ab: 'INT' },
  { name: 'Insight', ab: 'WIS' },
  { name: 'Intimidation', ab: 'CHA' },
  { name: 'Investigation', ab: 'INT' },
  { name: 'Medicine', ab: 'WIS' },
  { name: 'Nature', ab: 'INT' },
  { name: 'Perception', ab: 'WIS' },
  { name: 'Performance', ab: 'CHA' },
  { name: 'Persuasion', ab: 'CHA' },
  { name: 'Religion', ab: 'INT' },
  { name: 'Sleight of Hand', ab: 'DEX' },
  { name: 'Stealth', ab: 'DEX' },
  { name: 'Survival', ab: 'WIS' }
];

const FEAT_CATALOG = [
  { id: 'alert', name: 'Alert', desc: '+5 op Initiative, je kunt niet verrast worden en verborgen vijanden hebben geen Advantage op jou.' },
  { id: 'tough', name: 'Tough', desc: 'Je maximum HP stijgt met +2 per character level (nu én bij elk volgend level).' },
  { id: 'lucky', name: 'Lucky', desc: '3 Luck Points per Long Rest om een extra d20 te rollen bij aanvallen, checks of saves.' },
  { id: 'gwm', name: 'Great Weapon Master', desc: 'Bij een Crit of kill krijg je een Bonus Action melee aanval. Kies optioneel -5 Hit voor +10 Damage met heavy wapens.' },
  { id: 'sentinel', name: 'Sentinel', desc: 'Als je een Opportunity Attack raakt, wordt de snelheid van het doelwit 0 voor de rest van de beurt.' },
  { id: 'sharpshooter', name: 'Sharpshooter', desc: 'Geen Disadvantage op lange afstand, negeert half/three-quarters cover, optioneel -5 Hit voor +10 Damage.' },
  { id: 'mobile', name: 'Mobile', desc: '+10 ft snelheid en vijanden die je aanvalt kunnen deze beurt geen Opportunity Attack tegen je doen.' },
  { id: 'heavy_armor', name: 'Heavy Armor Master (+1 STR)', desc: '+1 Strength en niet-magische bludgeoning/piercing/slashing schade wordt met 3 verminderd in Heavy Armor.' }
];

const CHARACTERS = {
  sam: {
    name: 'Sam',
    classId: 'fighter',
    subclass: 'Champion',
    species: 'Human • Folk Hero',
    avatar: 'sam.jpg',
    baseLevel: 3,
    baseMaxHp: 27,
    baseAc: 18,
    baseSpeed: 30,
    hitDie: 10,
    avgHpGain: 6,
    asiLevels: [4, 6, 8, 12, 14, 16, 19],
    stats: { STR: 13, DEX: 10, CON: 13, INT: 10, WIS: 10, CHA: 10 },
    saveProfs: ['STR', 'CON'],
    skillProfs: ['Animal Handling', 'Insight', 'Perception', 'Survival'],
    expertise: [],
    gold: 10,
    consumables: [
      { id: 'pot_heal', name: 'Potion of Healing (2d4 + 2 HP)', count: 2, max: 5, healDice: '2d4', healBonus: 2 },
      { id: 'bolts', name: 'Crossbow Bolts', count: 20, max: 20 },
      { id: 'torches', name: 'Torches', count: 10, max: 10 },
      { id: 'rations', name: 'Days Rations', count: 10, max: 10 }
    ],
    gear: [
      'Chain Mail (AC 16, Stealth Disadvantage)',
      'Shield (+2 AC → Totaal AC 18)',
      'Longsword (1d8 + STR + Dueling)',
      'Light Crossbow (1d8 Piercing, 80/320 ft)',
      "Explorer's Pack (backpack, bedroll, mess kit, tinderbox, waterskin, 50 ft hempen rope)",
      'Shovel, iron pot & common clothes',
      'Keepsake: Smooth lucky river stone uit Oakhaven Valley',
      'Keepsake: Wooden badge van de village militia'
    ],
    profile: [
      '<b>Uiterlijk:</b> 26 jaar, 1m80, 84 kg, licht gebruinde huid, bruine ogen, warrig lichtbruin haar.',
      '<b>Achtergrond (Oakhaven Valley):</b> Opgegroeid in een geïsoleerde bergvallei waar draken, elfen en magie als sprookjes worden gezien. Pas net de wijde wereld ingetrokken.',
      '<b>Roleplay Tip 1:</b> Behandel spreuken van teamgenoten als straatgoocheltrucs (<i>"Hoe heb je dat buskruit in je mouw verstopt?"</i>).',
      '<b>Roleplay Tip 2:</b> Stel onbevangen vragen bij monsters of magie en praat zonder ontzag tegen edelen en magiërs.',
      '<b>Bond:</b> Mijn nieuwe reisgenoten snappen deze gekke wereld — ik zorg dat niemand ze met een vinger aanraakt.'
    ],
    notes: [
      '<b>Champion – Improved Critical:</b> Je scoort al een Critical Hit bij een <b>19 of 20</b> op de d20 (en vanaf level 15 bij <b>18–20</b>)!',
      '<b>Dueling Fighting Style:</b> +2 schade wanneer je een melee wapen in één hand houdt en geen ander wapen draagt (automatisch meegerekend in Longsword).',
      '<b>Proficiencies:</b> All armor, shields, simple & martial weapons, Smith’s tools, Vehicles (land). Talen: Common, Dwarvish.',
      '<b>Rustic Hospitality:</b> Gewone dorpelingen helpen je graag en verstoppen je indien nodig.'
    ]
  },
  waldor: {
    name: 'Waldor Wolfbane',
    classId: 'rogue',
    subclass: 'Soulknife',
    species: 'Variant Human • Chef',
    avatar: 'waldor.jpg',
    baseLevel: 3,
    baseMaxHp: 24,
    baseAc: 15,
    baseSpeed: 30,
    hitDie: 8,
    avgHpGain: 5,
    asiLevels: [4, 8, 10, 12, 16, 19],
    initialFeats: ['alert'],
    stats: { STR: 10, DEX: 17, CON: 14, INT: 12, WIS: 13, CHA: 10 },
    saveProfs: ['DEX', 'INT'],
    skillProfs: ['Acrobatics', 'Investigation', 'Perception', 'Sleight of Hand', 'Stealth'],
    expertise: ['Stealth', 'Sleight of Hand'],
    gold: 15,
    consumables: [
      { id: 'pot_heal', name: 'Potion of Healing (2d4 + 2 HP)', count: 2, max: 5, healDice: '2d4', healBonus: 2 },
      { id: 'rations', name: 'Chef Special Treats (Temp HP)', count: 3, max: 3 }
    ],
    gear: [
      'Studded Leather Armor (AC 12 + DEX)',
      'Daggers (2x)',
      "Thieves' Tools & Cook's Utensils",
      "Burglar's Pack"
    ],
    profile: [
      '<b>Stijl:</b> Sluwe verkenner en kampkok die psionische messen uit het niets oproept en altijd als eerste reageert dankzij zijn Alert-instinct.'
    ],
    notes: [
      '<b>Sneak Attack:</b> 1x per beurt extra schade (schaalt automatisch met je level!) bij Advantage of wanneer een bondgenoot binnen 5 ft van je doelwit staat.',
      '<b>Cunning Action (Bonus Action):</b> Dash, Disengage of Hide als Bonus Action.',
      '<b>Psi-Bolstered Knack:</b> Faal je een skill check met proficiency? Rol 1 Psionic Die en tel die erbij op (alleen verbruikt als het alsnog lukt!).'
    ]
  },
  thrain: {
    name: 'Thrain "Boulder-Breaker"',
    classId: 'barbarian',
    subclass: 'Berserker',
    species: 'Goliath',
    avatar: 'thrain.jpg',
    baseLevel: 3,
    baseMaxHp: 35,
    baseAc: 15,
    baseSpeed: 30,
    hitDie: 12,
    avgHpGain: 7,
    asiLevels: [4, 8, 12, 16, 19],
    stats: { STR: 17, DEX: 14, CON: 16, INT: 8, WIS: 12, CHA: 10 },
    saveProfs: ['STR', 'CON'],
    skillProfs: ['Athletics', 'Intimidation', 'Perception', 'Survival'],
    expertise: [],
    gold: 10,
    consumables: [
      { id: 'pot_heal', name: 'Potion of Healing (2d4 + 2 HP)', count: 2, max: 5, healDice: '2d4', healBonus: 2 },
      { id: 'javelins', name: 'Javelins', count: 4, max: 4 }
    ],
    gear: [
      'Greataxe (1d12 Slashing)',
      'Handaxes (2x)',
      "Explorer's Pack"
    ],
    profile: [
      '<b>Stijl:</b> Bergreus met granieten uithoudingsvermogen die vooraan de klappen opvangt.'
    ],
    notes: [
      '<b>Reckless Attack:</b> Kies bij je eerste aanval voor Advantage op al je Strength-aanvallen deze beurt (aanvallen tegen jou hebben dan ook Advantage).',
      '<b>Danger Sense:</b> Advantage op Dexterity saving throws tegen zichtbare effecten.'
    ]
  }
};

const STATE_KEY = 'dnd5e-companion-v3';
let STATE = JSON.parse(localStorage.getItem(STATE_KEY) || '{}');
if (!STATE.activeChar) STATE.activeChar = 'sam';
if (!STATE.chars) STATE.chars = {};
if (!STATE.playStyle) STATE.playStyle = 'digital'; // 'digital' | 'physical'
if (typeof STATE.soundOn !== 'boolean') STATE.soundOn = true;
if (!STATE.party) STATE.party = [
  { id: 'p1', name: 'Human Astral Self Monk', hp: 24, maxHp: 24, ac: 16, conds: [] },
  { id: 'p2', name: 'College of Lore Bard', hp: 21, maxHp: 21, ac: 14, conds: [] }
];
if (!STATE.log) STATE.log = [];

let DICE_MODE = 'norm';
const CONDITIONS = ['Prone', 'Grappled', 'Poisoned', 'Stunned', 'Concentrating', 'Inspired'];

function mod(score) {
  return Math.floor((score - 10) / 2);
}
function fmtMod(m) {
  return (m >= 0 ? '+' : '') + m;
}
function profBonusForLevel(lvl) {
  return Math.floor((lvl - 1) / 4) + 2;
}

// ==========================================
// DYNAMISCHE CHARACTER BEREKENING (OP BASIS VAN LEVEL, ASI, FEATS & ITEMS)
// ==========================================
function getCharData() {
  const id = STATE.activeChar;
  const base = CHARACTERS[id];
  if (!STATE.chars[id]) {
    const consState = {};
    (base.consumables || []).forEach(c => consState[c.id] = c.count);
    STATE.chars[id] = {
      level: base.baseLevel,
      levelHistory: [], // [{ level, hpGain, choiceType, statUps, feat, style }]
      hp: base.baseMaxHp,
      tempHp: 0,
      hitDice: base.baseLevel,
      deathSucc: 0,
      deathFail: 0,
      inspired: false,
      turnUsed: { action: false, bonus: false, reaction: false },
      toggles: { sneakAttack: true, rageActive: false, gwmPower: false },
      weaponBonus: 0,
      armorBonus: 0,
      res: {},
      gold: base.gold ?? 10,
      cons: consState,
      gear: [...(base.gear || [])]
    };
  }
  const dyn = STATE.chars[id];
  if (!dyn.level) dyn.level = base.baseLevel;
  if (!Array.isArray(dyn.levelHistory)) dyn.levelHistory = [];
  if (!dyn.toggles) dyn.toggles = { sneakAttack: true, rageActive: false, gwmPower: false };
  if (!dyn.turnUsed) dyn.turnUsed = { action: false, bonus: false, reaction: false };

  // Stats berekenen inclusief alle level-up ASI's & Feats
  const stats = { ...base.stats };
  const feats = [...(base.initialFeats || [])];
  const extraStyles = [];
  let rolledHpExtra = 0;

  for (const step of dyn.levelHistory) {
    rolledHpExtra += (step.hpGain || 0);
    if (step.statUps) {
      for (const [ab, inc] of Object.entries(step.statUps)) {
        stats[ab] = Math.min(20, (stats[ab] || 10) + inc);
      }
    }
    if (step.feat && !feats.includes(step.feat)) {
      feats.push(step.feat);
      if (step.feat === 'heavy_armor') stats.STR = Math.min(20, stats.STR + 1);
    }
    if (step.style && !extraStyles.includes(step.style)) {
      extraStyles.push(step.style);
    }
  }

  const level = dyn.level;
  const prof = profBonusForLevel(level);
  const conMod = mod(stats.CON);
  const baseConMod = mod(base.stats.CON);
  const conDiffHp = (conMod - baseConMod) * level;
  const toughHp = feats.includes('tough') ? level * 2 : 0;
  const maxHp = Math.max(1, base.baseMaxHp + rolledHpExtra + conDiffHp + toughHp);
  if (dyn.hp > maxHp) dyn.hp = maxHp;

  // AC berekenen
  let ac = base.baseAc + (Number(dyn.armorBonus) || 0);
  if (base.classId === 'rogue') {
    ac = 12 + mod(stats.DEX) + (Number(dyn.armorBonus) || 0);
  } else if (base.classId === 'barbarian') {
    ac = 10 + mod(stats.DEX) + mod(stats.CON) + (Number(dyn.armorBonus) || 0);
  }
  if (extraStyles.includes('Defense (+1 AC)')) ac += 1;

  // Speed berekenen
  let speedNum = base.baseSpeed;
  if (base.classId === 'barbarian' && level >= 5) speedNum += 10;
  if (feats.includes('mobile')) speedNum += 10;

  // Initiative berekenen
  let init = mod(stats.DEX);
  if (feats.includes('alert')) init += 5;
  if (base.classId === 'fighter' && base.subclass === 'Champion' && level >= 7) {
    init += Math.ceil(prof / 2); // Remarkable Athlete
  }

  // Crit range
  let critRange = 20;
  if (base.classId === 'fighter' && base.subclass === 'Champion') {
    critRange = level >= 15 ? 18 : 19;
  }

  // Dynamische Resources op basis van klasse & level
  const resources = [];
  if (base.classId === 'fighter') {
    resources.push({ id: 'second_wind', name: `Second Wind (Bonus Action: 1d10 + ${level} HP)`, max: 1, reset: 'short' });
    resources.push({ id: 'action_surge', name: 'Action Surge (Extra Action in beurt)', max: level >= 17 ? 2 : 1, reset: 'short' });
    if (level >= 9) {
      resources.push({ id: 'indomitable', name: 'Indomitable (Herrol mislukte Saving Throw)', max: level >= 17 ? 3 : (level >= 13 ? 2 : 1), reset: 'long' });
    }
  } else if (base.classId === 'rogue') {
    const psiDie = level >= 17 ? 'd12' : (level >= 11 ? 'd10' : (level >= 5 ? 'd8' : 'd6'));
    resources.push({ id: 'psi_dice', name: `Psionic Energy Dice (${psiDie})`, max: prof * 2, reset: 'long' });
  } else if (base.classId === 'barbarian') {
    const rages = level >= 20 ? 99 : (level >= 17 ? 6 : (level >= 12 ? 5 : (level >= 6 ? 4 : 3)));
    const rageDmg = level >= 16 ? 4 : (level >= 9 ? 3 : 2);
    resources.push({ id: 'rage', name: `Rage (Bonus Action • +${rageDmg} dmg • halve fysieke schade)`, max: rages === 99 ? 10 : rages, reset: 'long' });
    resources.push({ id: 'stones_endurance', name: `Stone's Endurance (Reaction: 1d12 + ${conMod} schade reductie)`, max: 1, reset: 'short' });
  }

  if (feats.includes('lucky')) {
    resources.push({ id: 'feat_lucky', name: 'Lucky Feat (Extra d20 herworp)', max: 3, reset: 'long' });
  }

  resources.forEach(r => {
    if (typeof dyn.res[r.id] !== 'number' || dyn.res[r.id] > r.max) {
      dyn.res[r.id] = r.max;
    }
  });

  // Dynamische Aanvallen & Acties op basis van level, stats & magic bonus
  const wBonus = Number(dyn.weaponBonus) || 0;
  const actions = [];

  if (base.classId === 'fighter') {
    const strMod = mod(stats.STR);
    const dexMod = mod(stats.DEX);
    const atkCount = level >= 20 ? 4 : (level >= 11 ? 3 : (level >= 5 ? 2 : 1));
    const atkLabel = atkCount > 1 ? ` (${atkCount}x Extra Attack)` : '';
    actions.push({
      name: `Longsword${wBonus ? ` +${wBonus}` : ''} (Dueling)${atkLabel}`,
      atkBonus: strMod + prof + wBonus,
      dmgDice: '1d8',
      dmgBonus: strMod + 2 + wBonus,
      critRange,
      note: `Slashing • ${fmtMod(strMod)} STR +2 Dueling${wBonus ? ` +${wBonus} Magic` : ''} • Crit op ${critRange}-20!`
    });
    actions.push({
      name: `Light Crossbow${wBonus ? ` +${wBonus}` : ''} (80/320 ft)`,
      atkBonus: dexMod + prof + wBonus,
      dmgDice: '1d8',
      dmgBonus: dexMod + wBonus,
      critRange,
      note: `Piercing • Loading, Two-Handed • Crit op ${critRange}-20`
    });
    actions.push({
      name: `Second Wind Heal`,
      healDice: '1d10',
      healBonus: level,
      note: `Bonus Action zelfgenezing (1d10 + Fighter level ${level})`
    });
    actions.push({
      name: 'Shove / Grapple (Athletics)',
      skillBonus: strMod + prof,
      note: 'Vervangt 1 aanval • Contested check vs. target'
    });
  } else if (base.classId === 'rogue') {
    const dexMod = mod(stats.DEX);
    const sneakDiceCount = Math.ceil(level / 2);
    const useSneak = Boolean(dyn.toggles.sneakAttack);
    const extraDmgDice = useSneak ? `${sneakDiceCount}d6` : '';
    actions.push({
      name: `Psychic Blade (Main Action)${useSneak ? ` + ${sneakDiceCount}d6 Sneak` : ''}`,
      atkBonus: dexMod + prof + wBonus,
      dmgDice: '1d6',
      extraDmgDice,
      dmgBonus: dexMod + wBonus,
      critRange,
      note: `Psychic • 60 ft bereik${useSneak ? ` • inclusief ${sneakDiceCount}d6 Sneak Attack` : ' • zonder Sneak Attack'}`
    });
    actions.push({
      name: `Psychic Blade (Bonus Action)${useSneak ? ` + ${sneakDiceCount}d6 Sneak` : ''}`,
      atkBonus: dexMod + prof + wBonus,
      dmgDice: '1d4',
      extraDmgDice,
      dmgBonus: dexMod + wBonus,
      critRange,
      note: `Psychic • na aanval met hoofd-blade`
    });
    actions.push({
      name: `Losse Sneak Attack (${sneakDiceCount}d6)`,
      dmgDice: `${sneakDiceCount}d6`,
      dmgBonus: 0,
      note: `Level ${level} Rogue • 1x/beurt bij Advantage of bondgenoot binnen 5 ft`
    });
  } else if (base.classId === 'barbarian') {
    const strMod = mod(stats.STR);
    const rageDmg = level >= 16 ? 4 : (level >= 9 ? 3 : 2);
    const inRage = Boolean(dyn.toggles.rageActive);
    const gwm = Boolean(dyn.toggles.gwmPower) && feats.includes('gwm');
    const atkCount = level >= 5 ? 2 : 1;
    const totalDmgBonus = strMod + wBonus + (inRage ? rageDmg : 0) + (gwm ? 10 : 0);
    const totalAtkBonus = strMod + prof + wBonus - (gwm ? 5 : 0);

    actions.push({
      name: `Greataxe${wBonus ? ` +${wBonus}` : ''}${atkCount > 1 ? ' (2x Extra Attack)' : ''}${inRage ? ' [RAGE]' : ''}`,
      atkBonus: totalAtkBonus,
      dmgDice: '1d12',
      dmgBonus: totalDmgBonus,
      critRange,
      note: `Slashing${inRage ? ` • +${rageDmg} Rage` : ''}${gwm ? ' • GWM (-5 Hit / +10 Dmg)' : ''}`
    });
    if (inRage) {
      actions.push({
        name: 'Frenzy Bonus Attack [RAGE]',
        atkBonus: totalAtkBonus,
        dmgDice: '1d12',
        dmgBonus: totalDmgBonus,
        critRange,
        note: 'Bonus Action aanval tijdens Frenzy Rage'
      });
    }
  }

  // Extra class features op basis van huidig level
  const autoFeatures = [];
  if (base.classId === 'fighter') {
    if (level >= 5) autoFeatures.push('<b>Extra Attack (Lvl 5+):</b> Je valt 2x aan (3x op lvl 11, 4x op lvl 20) telkens als je de Attack actie kiest.');
    if (level >= 7) autoFeatures.push(`<b>Remarkable Athlete (Lvl 7+):</b> +${Math.ceil(prof / 2)} (halve proficiency) op STR/DEX/CON checks zonder proficiency en op Initiative.`);
    if (level >= 9) autoFeatures.push('<b>Indomitable (Lvl 9+):</b> Herrol een mislukte Saving Throw.');
    if (extraStyles.length) autoFeatures.push(`<b>Extra Fighting Style:</b> ${extraStyles.join(', ')}.`);
  } else if (base.classId === 'rogue') {
    const psiDie = level >= 17 ? 'd12' : (level >= 11 ? 'd10' : (level >= 5 ? 'd8' : 'd6'));
    autoFeatures.push(`<b>Sneak Attack (Lvl ${level}):</b> ${Math.ceil(level / 2)}d6 extra schade per beurt.`);
    autoFeatures.push(`<b>Psionic Energy Dice (Lvl ${level}):</b> ${prof * 2}x ${psiDie} per Long Rest.`);
    if (level >= 5) autoFeatures.push('<b>Uncanny Dodge (Lvl 5+):</b> Gebruik je Reaction om schade van een zichtbare aanvaller te halveren.');
    if (level >= 7) autoFeatures.push('<b>Evasion (Lvl 7+):</b> Bij DEX saves voor halve schade neem je 0 schade bij succes en slechts halve schade bij falen.');
    if (level >= 9) autoFeatures.push('<b>Soul Blades (Lvl 9+):</b> <i>Homing Strikes</i> (rol 1 Psi Die om een misser alsnog te raken) & <i>Psychic Teleportation</i> (teleporteer als Bonus Action).');
  } else if (base.classId === 'barbarian') {
    if (level >= 5) autoFeatures.push('<b>Extra Attack & Fast Movement (Lvl 5+):</b> 2 aanvallen per Attack actie en +10 ft bewegingssnelheid.');
    if (level >= 6) autoFeatures.push('<b>Mindless Rage (Lvl 6+):</b> Je kunt niet Charmed of Frightened worden tijdens je Rage.');
    if (level >= 7) autoFeatures.push('<b>Feral Instinct (Lvl 7+):</b> Advantage op Initiative rolls.');
  }
  feats.forEach(fid => {
    const fObj = FEAT_CATALOG.find(x => x.id === fid);
    if (fObj) autoFeatures.push(`<b>Feat – ${fObj.name}:</b> ${fObj.desc}`);
  });

  return {
    base, dyn,
    computed: {
      level, stats, prof, maxHp, ac, init, speed: `${speedNum} ft`,
      hitDie: `d${base.hitDie}`, maxHitDice: level, critRange,
      resources, actions, feats, autoFeatures
    }
  };
}

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(STATE));
}

let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

// Subtiel WebAudio dobbelsteen-geluid (geen externe bestanden nodig)
function playDiceSound(isCrit = false) {
  if (!STATE.soundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime;
    const freqs = isCrit ? [523.25, 659.25, 783.99, 1046.5] : [220, 310, 260];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isCrit ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.045);
      gain.gain.setValueAtTime(0.08, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.15);
    });
  } catch (e) {}
}

function rollDie(sides) {
  const maxValid = Math.floor(0x100000000 / sides) * sides;
  const buf = new Uint32Array(1);
  let val;
  do {
    crypto.getRandomValues(buf);
    val = buf[0];
  } while (val >= maxValid);
  return (val % sides) + 1;
}

// Tabs
const TABS = ['char', 'bag', 'dice', 'party', 'rules'];
function switchTab(target) {
  TABS.forEach(t => {
    document.getElementById(`tab-${t}`).classList.toggle('active', t === target);
    document.getElementById(`view-${t}`).style.display = (t === target) ? 'block' : 'none';
  });
}
TABS.forEach(t => document.getElementById(`tab-${t}`).onclick = () => switchTab(t));

// Playstyle Toggle (Digitaal vs Fysieke Dice)
function updatePlayStyleButtons() {
  const isPhys = STATE.playStyle === 'physical';
  document.getElementById('btnPlayDigital').classList.toggle('active', !isPhys);
  document.getElementById('btnPlayPhysical').classList.toggle('active', isPhys);
}
document.getElementById('btnPlayDigital').onclick = () => {
  STATE.playStyle = 'digital';
  saveState();
  updatePlayStyleButtons();
  renderCharacter();
  showToast('💻 Digitale Dice-modus actief');
};
document.getElementById('btnPlayPhysical').onclick = () => {
  STATE.playStyle = 'physical';
  saveState();
  updatePlayStyleButtons();
  renderCharacter();
  showToast('🎲 Fysieke Dice-modus actief (formules & tafelhulp)');
};

// Character dropdown + avatar fallback
const charSelect = document.getElementById('charSelect');
charSelect.innerHTML = Object.entries(CHARACTERS).map(([k, c]) => `<option value="${k}">${c.name}</option>`).join('');
charSelect.value = STATE.activeChar;
charSelect.onchange = () => {
  STATE.activeChar = charSelect.value;
  saveState();
  renderCharacter();
};

const avatarEl = document.getElementById('charAvatar');
avatarEl.onerror = () => {
  if (avatarEl.src.endsWith('.jpg')) avatarEl.src = avatarEl.src.replace('.jpg', '.png');
  else avatarEl.src = 'icon.svg';
};

// Heroic Inspiration & Turn Economy
document.getElementById('btnInspire').onclick = () => {
  const { dyn } = getCharData();
  dyn.inspired = !dyn.inspired;
  saveState();
  renderCharacter();
  showToast(dyn.inspired ? '✦ Heroic Inspiration actief!' : 'Heroic Inspiration verbruikt');
};

document.querySelectorAll('[data-turn]').forEach(btn => {
  btn.onclick = () => {
    const { dyn } = getCharData();
    const k = btn.dataset.turn;
    dyn.turnUsed[k] = !dyn.turnUsed[k];
    saveState();
    renderCharacter();
  };
});

document.getElementById('btnResetTurn').onclick = () => {
  const { dyn } = getCharData();
  dyn.turnUsed = { action: false, bonus: false, reaction: false };
  saveState();
  renderCharacter();
  showToast('Nieuwe beurt: Action, Bonus Action & Reaction klaar!');
};

// ==========================================
// RENDER CHARACTER SHEET
// ==========================================
function renderCharacter() {
  const { base, dyn, computed } = getCharData();
  document.body.className = `theme-${STATE.activeChar}`;
  updatePlayStyleButtons();

  document.getElementById('charTitle').textContent = base.name;
  document.getElementById('charSub').textContent = `Level ${computed.level} ${base.species} (${base.subclass} ${base.classId[0].toUpperCase() + base.classId.slice(1)})`;
  avatarEl.src = base.avatar || 'icon.svg';

  const inspBtn = document.getElementById('btnInspire');
  inspBtn.classList.toggle('active', Boolean(dyn.inspired));

  document.querySelectorAll('[data-turn]').forEach(btn => {
    btn.classList.toggle('used', Boolean(dyn.turnUsed[btn.dataset.turn]));
  });

  document.getElementById('btnLevelDown').style.display = dyn.levelHistory.length > 0 ? 'inline-block' : 'none';
  document.getElementById('btnLevelUp').disabled = computed.level >= 20;

  document.getElementById('curHp').textContent = dyn.hp;
  document.getElementById('maxHp').textContent = computed.maxHp;
  document.getElementById('statAc').textContent = computed.ac;
  document.getElementById('statInit').textContent = fmtMod(computed.init);
  document.getElementById('statProf').textContent = fmtMod(computed.prof);
  document.getElementById('statSpeed').textContent = computed.speed;
  document.getElementById('hitDiceTxt').textContent = `${dyn.hitDice}/${computed.maxHitDice} ${computed.hitDie}`;

  const tempBadge = document.getElementById('tempHpBadge');
  if (dyn.tempHp > 0) {
    tempBadge.style.display = 'inline-block';
    tempBadge.textContent = `+${dyn.tempHp} Temp`;
  } else {
    tempBadge.style.display = 'none';
  }

  const pct = Math.max(0, Math.min(100, (dyn.hp / computed.maxHp) * 100));
  const hpBar = document.getElementById('hpBar');
  hpBar.style.width = pct + '%';
  hpBar.parentElement.classList.toggle('low', pct <= 30);

  // Death Saves bij 0 HP
  const deathBox = document.getElementById('deathSavesBox');
  if (dyn.hp === 0) {
    deathBox.style.display = 'block';
    document.getElementById('deathSuccPips').innerHTML = [0, 1, 2].map(i => `<div class="pip ${i < (dyn.deathSucc || 0) ? 'succ' : 'used'}" data-ds="succ"></div>`).join('');
    document.getElementById('deathFailPips').innerHTML = [0, 1, 2].map(i => `<div class="pip ${i < (dyn.deathFail || 0) ? 'fail' : 'used'}" data-ds="fail"></div>`).join('');
    deathBox.querySelectorAll('[data-ds="succ"]').forEach(p => p.onclick = () => {
      dyn.deathSucc = ((dyn.deathSucc || 0) + 1) % 4; saveState(); renderCharacter();
    });
    deathBox.querySelectorAll('[data-ds="fail"]').forEach(p => p.onclick = () => {
      dyn.deathFail = ((dyn.deathFail || 0) + 1) % 4; saveState(); renderCharacter();
    });
  } else {
    deathBox.style.display = 'none';
    dyn.deathSucc = 0;
    dyn.deathFail = 0;
  }

  // Feats samenvatting
  const featNames = computed.feats.map(fid => FEAT_CATALOG.find(x => x.id === fid)?.name || fid);
  document.getElementById('featsSummaryTxt').textContent = featNames.length ? `Feats: ${featNames.join(', ')}` : '';

  // Abilities
  const isPhys = STATE.playStyle === 'physical';
  const abGrid = document.getElementById('abilityGrid');
  abGrid.innerHTML = Object.entries(computed.stats).map(([ab, sc]) => {
    const m = mod(sc);
    return `<div class="ab-box" data-ab="${ab}" data-mod="${m}">
      <div class="ab-name">${ab}</div>
      <div class="ab-mod">${fmtMod(m)}</div>
      <div class="ab-score">${sc}${isPhys ? ` • d20${fmtMod(m)}` : ''}</div>
    </div>`;
  }).join('');
  abGrid.querySelectorAll('.ab-box').forEach(box => {
    box.onclick = () => {
      handleD20Click(`${box.dataset.ab} Check`, parseInt(box.dataset.mod, 10));
    };
  });

  // Saving Throws & 18 Skills
  const savesGrid = document.getElementById('savesGrid');
  savesGrid.innerHTML = Object.entries(computed.stats).map(([ab, sc]) => {
    const isProf = (base.saveProfs || []).includes(ab);
    const bonus = mod(sc) + (isProf ? computed.prof : 0);
    return `<button class="skill-btn ${isProf ? 'prof' : ''}" data-slabel="${ab} Save" data-sbonus="${bonus}">
      <span>${isProf ? '★ ' : ''}${ab} Save</span><b>${fmtMod(bonus)}</b>
    </button>`;
  }).join('');

  const remarkableHalf = (base.classId === 'fighter' && base.subclass === 'Champion' && computed.level >= 7)
    ? Math.ceil(computed.prof / 2)
    : 0;

  const skillsGrid = document.getElementById('skillsGrid');
  skillsGrid.innerHTML = ALL_SKILLS.map(sk => {
    const isProf = (base.skillProfs || []).includes(sk.name);
    const isExp = (base.expertise || []).includes(sk.name);
    const isPhysSkill = ['STR', 'DEX', 'CON'].includes(sk.ab);
    const halfBonus = (!isProf && !isExp && isPhysSkill) ? remarkableHalf : 0;
    const bonus = mod(computed.stats[sk.ab]) + (isExp ? computed.prof * 2 : (isProf ? computed.prof : halfBonus));
    return `<button class="skill-btn ${isProf ? 'prof' : ''}" data-slabel="${sk.name} (${sk.ab})" data-sbonus="${bonus}">
      <span>${isProf ? '★ ' : ''}${sk.name} <span class="muted">(${sk.ab})</span></span><b>${fmtMod(bonus)}</b>
    </button>`;
  }).join('');

  document.querySelectorAll('[data-slabel]').forEach(btn => {
    btn.onclick = () => {
      handleD20Click(btn.dataset.slabel, parseInt(btn.dataset.sbonus, 10));
    };
  });

  // Resources
  const resList = document.getElementById('resourcesList');
  resList.innerHTML = computed.resources.map(r => {
    const rem = dyn.res[r.id] ?? r.max;
    const pips = Array.from({ length: r.max }, (_, i) => `<div class="pip ${i >= rem ? 'used' : ''}" data-idx="${i}"></div>`).join('');
    return `<div class="res-item">
      <div><div style="font-weight:700;font-size:13px">${r.name}</div><div class="small">Herstelt bij ${r.reset === 'short' ? 'Short Rest' : 'Long Rest'}</div></div>
      <div class="pips" data-rid="${r.id}" data-max="${r.max}">${pips}</div>
    </div>`;
  }).join('');
  resList.querySelectorAll('.pips').forEach(wrap => {
    wrap.onclick = () => {
      const id = wrap.dataset.rid;
      const max = parseInt(wrap.dataset.max, 10);
      const cur = dyn.res[id] ?? max;
      dyn.res[id] = cur > 0 ? cur - 1 : max;
      saveState();
      renderCharacter();
    };
  });

  // Combat Toggles (bv. Sneak Attack voor Waldor, Rage voor Thrain, GWM)
  const togglesWrap = document.getElementById('actionTogglesWrap');
  const toggleBtns = [];
  if (base.classId === 'rogue') {
    toggleBtns.push(`<button class="toggle-pill ${dyn.toggles.sneakAttack ? 'on' : ''}" data-tog="sneakAttack">🗡️ +${Math.ceil(computed.level / 2)}d6 Sneak Attack</button>`);
  }
  if (base.classId === 'barbarian') {
    toggleBtns.push(`<button class="toggle-pill ${dyn.toggles.rageActive ? 'on' : ''}" data-tog="rageActive">🔥 Rage Modus</button>`);
  }
  if (computed.feats.includes('gwm')) {
    toggleBtns.push(`<button class="toggle-pill ${dyn.toggles.gwmPower ? 'on' : ''}" data-tog="gwmPower">💥 GWM (-5/+10)</button>`);
  }
  togglesWrap.innerHTML = toggleBtns.join('');
  togglesWrap.querySelectorAll('[data-tog]').forEach(b => {
    b.onclick = () => {
      const k = b.dataset.tog;
      dyn.toggles[k] = !dyn.toggles[k];
      saveState();
      renderCharacter();
    };
  });

  // Actions
  const actList = document.getElementById('actionsList');
  actList.innerHTML = computed.actions.map((a, idx) => {
    let badge = '';
    let physHint = '';
    if (typeof a.atkBonus === 'number') {
      const dmgStr = `${a.dmgDice}${a.extraDmgDice ? ` + ${a.extraDmgDice}` : ''}${a.dmgBonus !== 0 ? fmtMod(a.dmgBonus) : ''}`;
      badge = `Hit ${fmtMod(a.atkBonus)} • ${dmgStr}`;
      physHint = `🎲 Rol d20 ${fmtMod(a.atkBonus)}  |  Schade: ${dmgStr}`;
    } else if (a.healDice) {
      badge = `Heal ${a.healDice}${fmtMod(a.healBonus)}`;
      physHint = `🎲 Rol ${a.healDice}${fmtMod(a.healBonus)}`;
    } else if (typeof a.skillBonus === 'number') {
      badge = `Check ${fmtMod(a.skillBonus)}`;
      physHint = `🎲 Rol d20 ${fmtMod(a.skillBonus)}`;
    } else {
      badge = a.dmgDice;
      physHint = `🎲 Rol ${a.dmgDice}`;
    }
    return `<button class="act-btn" data-aidx="${idx}">
      <div>
        <div style="font-weight:700">${a.name}</div>
        <div class="small">${a.note}</div>
        ${isPhys ? `<div class="phys-formula">${physHint}</div>` : ''}
      </div>
      <div class="act-meta">${isPhys ? '🧮 Rekenhulp' : badge}</div>
    </button>`;
  }).join('');
  actList.querySelectorAll('.act-btn').forEach(btn => {
    btn.onclick = () => {
      const action = computed.actions[parseInt(btn.dataset.aidx, 10)];
      if (STATE.playStyle === 'physical') {
        openPhysicalDiceHelper(action);
      } else {
        triggerActionRoll(action);
        switchTab('dice');
      }
    };
  });

  // Inventory & Gold
  renderInventory();

  // Roleplay & Notes
  document.getElementById('charProfileBox').innerHTML = `<div class="label" style="margin-bottom:8px">${base.name} – Persoonlijkheid &amp; Roleplay</div>` +
    (base.profile || []).map(n => `<div class="rule-item">${n}</div>`).join('');
  document.getElementById('charNotesBox').innerHTML = `<div class="label" style="margin-bottom:8px">${base.name} – Class Features, Level-Ups &amp; Proficiencies</div>` +
    [...computed.autoFeatures, ...base.notes].map(n => `<div class="rule-item">${n}</div>`).join('');
}

// ==========================================
// LEVEL-UP WIZARD (LVL 1 T/M 20)
// ==========================================
document.getElementById('btnLevelUp').onclick = () => openLevelUpWizard();
document.getElementById('btnLevelDown').onclick = () => {
  const { dyn } = getCharData();
  if (!dyn.levelHistory.length) return;
  const last = dyn.levelHistory.pop();
  dyn.level = Math.max(1, dyn.level - 1);
  dyn.hitDice = Math.min(dyn.level, dyn.hitDice);
  saveState();
  renderCharacter();
  showToast(`↩ Level-up naar level ${last.level} ongedaan gemaakt`);
};

function openLevelUpWizard() {
  const { base, computed } = getCharData();
  const nextLvl = computed.level + 1;
  if (nextLvl > 20) return showToast('Je hebt het maximale level 20 bereikt!');

  const nextProf = profBonusForLevel(nextLvl);
  const profChanged = nextProf > computed.prof;
  const isAsiLevel = (base.asiLevels || [4, 8, 12, 16, 19]).includes(nextLvl);
  const isFighterStyleLvl = base.classId === 'fighter' && nextLvl === 10;
  const conMod = mod(computed.stats.CON);
  const fixedGain = Math.max(1, base.avgHpGain + conMod);

  // Wat speelt er vrij op dit level?
  const unlocks = [];
  if (profChanged) unlocks.push(`Proficiency Bonus stijgt van <b>+${computed.prof}</b> naar <b>+${nextProf}</b>`);
  if (base.classId === 'fighter') {
    if (nextLvl === 5) unlocks.push('<b>Extra Attack:</b> 2 aanvallen per Attack actie');
    if (nextLvl === 7) unlocks.push('<b>Remarkable Athlete:</b> +halve proficiency op fysieke checks & Initiative');
    if (nextLvl === 9) unlocks.push('<b>Indomitable:</b> Herrol een mislukte Saving Throw');
    if (nextLvl === 11) unlocks.push('<b>Extra Attack (2):</b> 3 aanvallen per Attack actie');
    if (nextLvl === 15) unlocks.push('<b>Superior Critical:</b> Critical Hit al bij 18–20!');
  } else if (base.classId === 'rogue') {
    if (nextLvl % 2 === 1) unlocks.push(`<b>Sneak Attack</b> stijgt naar <b>${Math.ceil(nextLvl / 2)}d6</b>`);
    if (nextLvl === 5) unlocks.push('<b>Uncanny Dodge</b> & Psionic Energy Dice worden <b>d8</b>');
    if (nextLvl === 7) unlocks.push('<b>Evasion</b> (0 schade bij geslaagde DEX save)');
    if (nextLvl === 9) unlocks.push('<b>Soul Blades:</b> Homing Strikes & Psychic Teleportation');
    if (nextLvl === 11) unlocks.push('<b>Reliable Talent</b> & Psionic Energy Dice worden <b>d10</b>');
  } else if (base.classId === 'barbarian') {
    if (nextLvl === 5) unlocks.push('<b>Extra Attack</b> & <b>Fast Movement (+10 ft)</b>');
    if (nextLvl === 6) unlocks.push('<b>Mindless Rage</b> & +1 Rage per dag');
    if (nextLvl === 7) unlocks.push('<b>Feral Instinct</b> (Advantage op Initiative)');
    if (nextLvl === 9) unlocks.push('<b>Brutal Critical</b> & Rage damage wordt <b>+3</b>');
  }

  let wizardState = {
    hpMode: 'fixed',
    rolledRaw: null,
    asiMode: 'plus2', // 'plus2' | 'plus1_1' | 'feat'
    stat1: base.classId === 'rogue' ? 'DEX' : 'STR',
    stat2: 'CON',
    feat: 'alert',
    style: 'Defense (+1 AC)'
  };

  const statOpts = Object.entries(computed.stats)
    .map(([k, v]) => `<option value="${k}">${k} (nu ${v} → ${fmtMod(mod(v))})</option>`)
    .join('');

  document.getElementById('levelModalContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
      <div>
        <div class="label" style="color:var(--gold)">LEVEL-UP WIZARD</div>
        <h2>${base.name}: Level ${computed.level} → Level ${nextLvl}</h2>
      </div>
      <button id="btnCloseLevelModal" style="padding:5px 10px">✕</button>
    </div>

    ${unlocks.length ? `
      <div style="background:rgba(234,203,107,.08);border:1px solid rgba(234,203,107,.35);border-radius:12px;padding:10px 12px;margin-bottom:12px;font-size:12px">
        <div style="font-weight:800;color:var(--gold);margin-bottom:4px">✨ Nieuw op Level ${nextLvl}:</div>
        ${unlocks.map(u => `<div>• ${u}</div>`).join('')}
      </div>
    ` : ''}

    <div class="label" style="margin-bottom:6px">1. Kies je Hit Points stijging (1${computed.hitDie} + ${fmtMod(conMod)} CON)</div>
    <div class="choice-card selected" id="hpOptFixed">
      <b>Vast Gemiddelde: +${fixedGain} Max HP</b>
      <div class="small">Standaard 5e waarde (${base.avgHpGain} + ${conMod} CON)</div>
    </div>
    <div class="choice-card" id="hpOptRoll">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <b id="hpRollTitle">Rol 1${computed.hitDie} live voor HP</b>
          <div class="small" id="hpRollSub">Tik om je Hit Die te rollen (minimaal 1 HP)</div>
        </div>
        <button type="button" id="btnRollLevelHp" class="primary" style="padding:5px 10px;font-size:12px">🎲 Rol ${computed.hitDie}</button>
      </div>
    </div>

    ${isAsiLevel ? `
      <div class="label" style="margin:12px 0 6px">2. Ability Score Improvement of Feat (Level ${nextLvl} Mijlpaal!)</div>
      <div style="display:flex;gap:6px;margin-bottom:8px">
        <button type="button" class="mode-btn active" id="asiTabPlus2">+2 op 1 Stat</button>
        <button type="button" class="mode-btn" id="asiTabPlus11">+1 / +1 Stats</button>
        <button type="button" class="mode-btn" id="asiTabFeat">🏆 Kies Feat</button>
      </div>
      <div id="asiBodyPlus2">
        <select id="selStatPrimary" style="width:100%">${statOpts}</select>
      </div>
      <div id="asiBodyPlus11" style="display:none;grid-template-columns:1fr 1fr;gap:8px">
        <select id="selStatA">${statOpts}</select>
        <select id="selStatB">${statOpts}</select>
      </div>
      <div id="asiBodyFeat" style="display:none">
        <select id="selFeatChoice" style="width:100%;margin-bottom:6px">
          ${FEAT_CATALOG.map(f => `<option value="${f.id}">${f.name}</option>`).join('')}
        </select>
        <div class="small" id="featDescBox">${FEAT_CATALOG[0].desc}</div>
      </div>
    ` : ''}

    ${isFighterStyleLvl ? `
      <div class="label" style="margin:12px 0 6px">Extra Fighting Style (Champion Level 10)</div>
      <select id="selExtraStyle" style="width:100%">
        <option value="Defense (+1 AC)">Defense (+1 AC in armor)</option>
        <option value="Blind Fighting">Blind Fighting (10 ft blindsight)</option>
        <option value="Protection">Protection (Disadvantage op aanval tegen bondgenoot)</option>
      </select>
    ` : ''}

    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px">
      <button type="button" id="btnCancelLevel">Annuleren</button>
      <button type="button" id="btnConfirmLevel" class="primary">✨ Bevestig Level ${nextLvl}</button>
    </div>
  `;

  document.getElementById('levelModal').style.display = 'flex';
  document.getElementById('btnCloseLevelModal').onclick = () => document.getElementById('levelModal').style.display = 'none';
  document.getElementById('btnCancelLevel').onclick = () => document.getElementById('levelModal').style.display = 'none';

  document.getElementById('hpOptFixed').onclick = () => {
    wizardState.hpMode = 'fixed';
    document.getElementById('hpOptFixed').classList.add('selected');
    document.getElementById('hpOptRoll').classList.remove('selected');
  };

  const triggerHpRoll = () => {
    wizardState.hpMode = 'roll';
    document.getElementById('hpOptRoll').classList.add('selected');
    document.getElementById('hpOptFixed').classList.remove('selected');
    if (wizardState.rolledRaw === null) {
      wizardState.rolledRaw = rollDie(base.hitDie);
      playDiceSound(wizardState.rolledRaw === base.hitDie);
    }
    const gain = Math.max(1, wizardState.rolledRaw + conMod);
    document.getElementById('hpRollTitle').textContent = `Gerold: ${wizardState.rolledRaw} + ${conMod} CON = +${gain} Max HP`;
    document.getElementById('hpRollSub').textContent = `1${computed.hitDie}[${wizardState.rolledRaw}] + CON (${fmtMod(conMod)})`;
  };
  document.getElementById('hpOptRoll').onclick = triggerHpRoll;
  document.getElementById('btnRollLevelHp').onclick = (e) => {
    e.stopPropagation();
    wizardState.rolledRaw = rollDie(base.hitDie);
    playDiceSound(wizardState.rolledRaw === base.hitDie);
    triggerHpRoll();
  };

  if (isAsiLevel) {
    document.getElementById('selStatPrimary').value = wizardState.stat1;
    document.getElementById('selStatA').value = wizardState.stat1;
    document.getElementById('selStatB').value = 'CON';

    const setAsiMode = (m) => {
      wizardState.asiMode = m;
      document.getElementById('asiTabPlus2').classList.toggle('active', m === 'plus2');
      document.getElementById('asiTabPlus11').classList.toggle('active', m === 'plus1_1');
      document.getElementById('asiTabFeat').classList.toggle('active', m === 'feat');
      document.getElementById('asiBodyPlus2').style.display = m === 'plus2' ? 'block' : 'none';
      document.getElementById('asiBodyPlus11').style.display = m === 'plus1_1' ? 'grid' : 'none';
      document.getElementById('asiBodyFeat').style.display = m === 'feat' ? 'block' : 'none';
    };
    document.getElementById('asiTabPlus2').onclick = () => setAsiMode('plus2');
    document.getElementById('asiTabPlus11').onclick = () => setAsiMode('plus1_1');
    document.getElementById('asiTabFeat').onclick = () => setAsiMode('feat');
    document.getElementById('selFeatChoice').onchange = (e) => {
      const f = FEAT_CATALOG.find(x => x.id === e.target.value);
      document.getElementById('featDescBox').textContent = f ? f.desc : '';
    };
  }

  document.getElementById('btnConfirmLevel').onclick = () => {
    const { dyn } = getCharData();
    const rawDie = wizardState.hpMode === 'roll'
      ? (wizardState.rolledRaw || rollDie(base.hitDie))
      : base.avgHpGain;
    const hpGain = Math.max(1, rawDie + conMod);

    const step = { level: nextLvl, hpGain };

    if (isAsiLevel) {
      if (wizardState.asiMode === 'plus2') {
        const s1 = document.getElementById('selStatPrimary').value;
        step.statUps = { [s1]: 2 };
      } else if (wizardState.asiMode === 'plus1_1') {
        const sA = document.getElementById('selStatA').value;
        const sB = document.getElementById('selStatB').value;
        step.statUps = sA === sB ? { [sA]: 2 } : { [sA]: 1, [sB]: 1 };
      } else if (wizardState.asiMode === 'feat') {
        step.feat = document.getElementById('selFeatChoice').value;
      }
    }

    if (isFighterStyleLvl) {
      step.style = document.getElementById('selExtraStyle').value;
    }

    dyn.level = nextLvl;
    dyn.levelHistory.push(step);
    dyn.hp += hpGain;
    dyn.hitDice += 1;

    saveState();
    document.getElementById('levelModal').style.display = 'none';
    renderCharacter();
    playDiceSound(true);
    showToast(`🎉 ${base.name} is nu Level ${nextLvl}! (+${hpGain} Max HP)`);
  };
}

// ==========================================
// FYSIEKE DICE REKENHULP & DIGITALE ROLLS
// ==========================================
function handleD20Click(label, bonus) {
  if (STATE.playStyle === 'physical') {
    openPhysicalDiceHelper({ name: label, skillBonus: bonus, note: 'Rol je fysieke d20 aan tafel en tel de bonus erbij op.' });
  } else {
    rollD20Action(label, bonus);
    switchTab('dice');
  }
}

function openPhysicalDiceHelper(a) {
  const { computed } = getCharData();
  const isAttack = typeof a.atkBonus === 'number';
  const bonus = isAttack ? a.atkBonus : (a.skillBonus || 0);
  const critAt = a.critRange || computed.critRange || 20;
  const dmgFormula = a.dmgDice
    ? `${a.dmgDice}${a.extraDmgDice ? ` + ${a.extraDmgDice}` : ''}${a.dmgBonus ? fmtMod(a.dmgBonus) : ''}`
    : (a.healDice ? `${a.healDice}${fmtMod(a.healBonus || 0)}` : '');

  document.getElementById('physDiceContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <div>
        <div class="label" style="color:var(--brand)">🎲 FYSIEKE DICE TAFELHULP</div>
        <h2>${a.name}</h2>
      </div>
      <button id="btnClosePhysModal" style="padding:5px 10px">✕</button>
    </div>
    <div class="small" style="margin-bottom:12px">${a.note || ''}</div>

    ${(isAttack || typeof a.skillBonus === 'number') ? `
      <div style="background:#121821;border:1px solid var(--soft);border-radius:12px;padding:12px;margin-bottom:10px">
        <div class="label">1. Rol je fysieke d20</div>
        <div style="font-size:20px;font-weight:900;color:var(--gold);margin:4px 0">d20 ${fmtMod(bonus)} <span class="small">(Crit op ${critAt}–20)</span></div>
        <div class="bar" style="margin-top:8px">
          <input id="inpPhysD20" type="number" min="1" max="20" placeholder="Wat rolde je op je d20?" style="flex:1">
          <button id="btnPhysCalc" class="primary">Bereken</button>
        </div>
        <div id="physCalcResult" style="margin-top:8px;font-size:14px;font-weight:800;color:#6ee7b7"></div>
      </div>
    ` : ''}

    ${dmgFormula ? `
      <div style="background:#121821;border:1px solid var(--soft);border-radius:12px;padding:12px">
        <div class="label">${isAttack ? '2. Schade bij raak (Damage Dice)' : 'Dobbelsteen formule'}</div>
        <div style="font-size:22px;font-weight:900;color:#f7e7ac;margin:4px 0" id="physDmgFormulaTxt">${dmgFormula}</div>
        <div class="small" id="physCritHint">Bij een Critical Hit (${critAt}–20): verdubbel alle schade-dobbelstenen!</div>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
          <button id="btnTogglePhysCrit" class="dmg" style="font-size:12px">⚡ Toon Crit-formule (2x dice)</button>
          <button id="btnDigitalFallback" style="font-size:12px">💻 Laat app toch rollen</button>
        </div>
      </div>
    ` : ''}
  `;

  document.getElementById('physDiceModal').style.display = 'flex';
  document.getElementById('btnClosePhysModal').onclick = () => document.getElementById('physDiceModal').style.display = 'none';

  const calcBtn = document.getElementById('btnPhysCalc');
  if (calcBtn) {
    calcBtn.onclick = () => {
      const raw = parseInt(document.getElementById('inpPhysD20').value, 10);
      if (isNaN(raw)) return;
      const tot = raw + bonus;
      const isCrit = raw >= critAt;
      const isFumble = raw === 1;
      document.getElementById('physCalcResult').innerHTML = isCrit
        ? `⚡ CRITICAL HIT! Totaal: ${tot} — rol dubbele damage dice!`
        : (isFumble ? `💀 NATURAL 1! Automatische misser (${tot}).` : `✓ Eindtotaal: ${tot} (${raw} ${fmtMod(bonus)})`);
    };
  }

  let showingCrit = false;
  const critBtn = document.getElementById('btnTogglePhysCrit');
  if (critBtn) {
    critBtn.onclick = () => {
      showingCrit = !showingCrit;
      const dbl = (expr) => expr.replace(/(\d+)d(\d+)/g, (_, c, s) => `${parseInt(c, 10) * 2}d${s}`);
      const baseExpr = `${a.dmgDice}${a.extraDmgDice ? ` + ${a.extraDmgDice}` : ''}${a.dmgBonus ? fmtMod(a.dmgBonus) : ''}`;
      document.getElementById('physDmgFormulaTxt').textContent = showingCrit ? `⚡ CRIT: ${dbl(baseExpr)}` : baseExpr;
      critBtn.textContent = showingCrit ? '↩ Normale schade' : '⚡ Toon Crit-formule (2x dice)';
    };
  }

  const digBtn = document.getElementById('btnDigitalFallback');
  if (digBtn) {
    digBtn.onclick = () => {
      document.getElementById('physDiceModal').style.display = 'none';
      triggerActionRoll(a);
      switchTab('dice');
    };
  }
}

// ==========================================
// INVENTORY, MAGIC UPGRADES & POTIONS
// ==========================================
function renderInventory() {
  const { base, dyn } = getCharData();
  document.getElementById('goldCount').textContent = dyn.gold;
  document.getElementById('selWeaponBonus').value = String(dyn.weaponBonus || 0);
  document.getElementById('selArmorBonus').value = String(dyn.armorBonus || 0);

  const consEl = document.getElementById('consumablesList');
  consEl.innerHTML = (base.consumables || []).map(c => {
    const val = dyn.cons[c.id] ?? c.count;
    return `<div class="res-item">
      <div>
        <b>${c.name}</b>
        <div class="small">Max/start: ${c.max}</div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end">
        ${c.healDice ? `<button class="primary" style="padding:4px 9px;font-size:11px" data-drink="${c.id}">🧪 Drink</button>` : ''}
        <button class="dmg" style="padding:4px 10px" data-cid="${c.id}" data-cd="-1">-1</button>
        <b style="min-width:26px;text-align:center;font-size:15px">${val}</b>
        <button class="heal" style="padding:4px 10px" data-cid="${c.id}" data-cd="1">+1</button>
      </div>
    </div>`;
  }).join('') || '<div class="small">Geen munitie of verbruiksitems.</div>';

  consEl.querySelectorAll('[data-cid]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.cid;
      const d = parseInt(btn.dataset.cd, 10);
      dyn.cons[id] = Math.max(0, (dyn.cons[id] || 0) + d);
      saveState();
      renderInventory();
    };
  });

  consEl.querySelectorAll('[data-drink]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.drink;
      const item = (base.consumables || []).find(x => x.id === id);
      const cur = dyn.cons[id] ?? 0;
      if (cur <= 0) return showToast('Geen potions meer over!');
      dyn.cons[id] = cur - 1;
      const h = parseAndRollDice(item.healDice);
      const healed = h.sum + (item.healBonus || 0);
      const { computed } = getCharData();
      dyn.hp = Math.min(computed.maxHp, dyn.hp + healed);
      saveState();
      renderCharacter();
      playDiceSound(false);
      showToast(`🧪 ${item.name}: +${healed} HP hersteld!`);
    };
  });

  const gearEl = document.getElementById('gearList');
  gearEl.innerHTML = (dyn.gear || []).map((item, idx) => `
    <div class="gear-item">
      <span>${item}</span>
      <button style="padding:3px 8px;font-size:11px;color:#9ab0c7" data-gdel="${idx}">✕</button>
    </div>
  `).join('');
  gearEl.querySelectorAll('[data-gdel]').forEach(btn => {
    btn.onclick = () => {
      dyn.gear.splice(parseInt(btn.dataset.gdel, 10), 1);
      saveState();
      renderInventory();
    };
  });
}

document.getElementById('selWeaponBonus').onchange = (e) => {
  const { dyn } = getCharData();
  dyn.weaponBonus = parseInt(e.target.value, 10) || 0;
  saveState();
  renderCharacter();
  showToast(`Wapenbonus ingesteld op +${dyn.weaponBonus}`);
};

document.getElementById('selArmorBonus').onchange = (e) => {
  const { dyn } = getCharData();
  dyn.armorBonus = parseInt(e.target.value, 10) || 0;
  saveState();
  renderCharacter();
  showToast(`Armor/AC bonus ingesteld op +${dyn.armorBonus}`);
};

document.querySelectorAll('[data-gp]').forEach(btn => {
  btn.onclick = () => {
    const { dyn } = getCharData();
    dyn.gold = Math.max(0, (dyn.gold || 0) + parseInt(btn.dataset.gp, 10));
    saveState();
    renderInventory();
  };
});

document.getElementById('btnAddGear').onclick = () => {
  const inp = document.getElementById('newGearInput');
  const val = inp.value.trim();
  if (!val) return;
  const { dyn } = getCharData();
  dyn.gear.push(val);
  inp.value = '';
  saveState();
  renderInventory();
  showToast('Item toegevoegd aan backpack');
};

// ==========================================
// HP, DEATH SAVES & RESTS
// ==========================================
document.querySelectorAll('[data-hp]').forEach(btn => {
  btn.onclick = () => {
    const { dyn, computed } = getCharData();
    let delta = parseInt(btn.dataset.hp, 10);
    if (delta < 0 && dyn.tempHp > 0) {
      const absorbed = Math.min(dyn.tempHp, Math.abs(delta));
      dyn.tempHp -= absorbed;
      delta += absorbed;
    }
    dyn.hp = Math.max(0, Math.min(computed.maxHp, dyn.hp + delta));
    saveState();
    renderCharacter();
  };
});

document.getElementById('btnRollDeath').onclick = () => {
  const { dyn } = getCharData();
  const r = rollDie(20);
  if (r === 20) {
    dyn.hp = 1;
    dyn.deathSucc = 0;
    dyn.deathFail = 0;
    playDiceSound(true);
    showToast('⚡ NAT 20! Je komt direct bij met 1 HP!');
  } else if (r === 1) {
    dyn.deathFail = Math.min(3, (dyn.deathFail || 0) + 2);
    playDiceSound(false);
    showToast('💀 NAT 1! 2 Death Save Failures!');
  } else if (r >= 10) {
    dyn.deathSucc = Math.min(3, (dyn.deathSucc || 0) + 1);
    playDiceSound(false);
    showToast(`✓ Death Save Succes (${r})`);
  } else {
    dyn.deathFail = Math.min(3, (dyn.deathFail || 0) + 1);
    playDiceSound(false);
    showToast(`✕ Death Save Failure (${r})`);
  }
  saveState();
  renderCharacter();
};

document.getElementById('btnTempHp').onclick = () => {
  const { dyn } = getCharData();
  const val = parseInt(prompt('Hoeveel Temporary HP instellen?', '5'), 10);
  if (!isNaN(val) && val >= 0) {
    dyn.tempHp = val;
    saveState();
    renderCharacter();
    showToast(`Temporary HP ingesteld op +${val}`);
  }
};

document.getElementById('btnShortRest').onclick = () => {
  const { base, dyn, computed } = getCharData();
  computed.resources.forEach(r => { if (r.reset === 'short') dyn.res[r.id] = r.max; });
  if (dyn.hitDice > 0 && dyn.hp < computed.maxHp) {
    const roll = rollDie(base.hitDie);
    const conMod = mod(computed.stats.CON);
    const healed = Math.max(1, roll + conMod);
    dyn.hitDice -= 1;
    dyn.hp = Math.min(computed.maxHp, dyn.hp + healed);
    playDiceSound(false);
    showToast(`Short Rest: Abilities hersteld + ${healed} HP (1${computed.hitDie}[${roll}]+${conMod})`);
  } else {
    showToast('Short Rest: Short-rest abilities hersteld!');
  }
  saveState();
  renderCharacter();
};

document.getElementById('btnLongRest').onclick = () => {
  const { dyn, computed } = getCharData();
  dyn.hp = computed.maxHp;
  dyn.tempHp = 0;
  dyn.deathSucc = 0;
  dyn.deathFail = 0;
  dyn.hitDice = Math.min(computed.maxHitDice, dyn.hitDice + Math.max(1, Math.floor(computed.maxHitDice / 2)));
  computed.resources.forEach(r => dyn.res[r.id] = r.max);
  saveState();
  renderCharacter();
  showToast('Long Rest voltooid: Volledige HP & abilities hersteld!');
};

// ==========================================
// DIGITALE DOBBELSTENEN ENGINE
// ==========================================
function parseAndRollDice(expr) {
  const [countStr, sidesStr] = expr.toLowerCase().split('d');
  const count = parseInt(countStr || '1', 10);
  const sides = parseInt(sidesStr, 10);
  const rolls = [];
  for (let i = 0; i < count; i++) rolls.push(rollDie(sides));
  return { sum: rolls.reduce((a, b) => a + b, 0), rolls };
}

function rollD20Action(label, bonus = 0, customCritRange = null) {
  const { computed } = getCharData();
  const r1 = rollDie(20);
  const r2 = rollDie(20);
  let chosen = r1;
  let rollText = `d20(${r1})`;
  if (DICE_MODE === 'adv') { chosen = Math.max(r1, r2); rollText = `2d20↑(${r1}, ${r2} → ${chosen})`; }
  if (DICE_MODE === 'dis') { chosen = Math.min(r1, r2); rollText = `2d20↓(${r1}, ${r2} → ${chosen})`; }

  const total = chosen + bonus;
  const critAt = customCritRange || computed.critRange || 20;
  const isCrit = chosen >= critAt;
  const isFumble = chosen === 1;

  playDiceSound(isCrit);
  displayRoll(label, total, `${rollText} ${bonus !== 0 ? fmtMod(bonus) : ''}`, isCrit ? 'crit' : (isFumble ? 'fumble' : ''));
  return { chosen, total, isCrit };
}

function triggerActionRoll(a) {
  if (typeof a.atkBonus === 'number') {
    const atk = rollD20Action(`${a.name} – Aanval`, a.atkBonus, a.critRange);
    const dmg = parseAndRollDice(a.dmgDice);
    const extra = a.extraDmgDice ? parseAndRollDice(a.extraDmgDice) : { sum: 0, rolls: [] };
    const critBase = atk.isCrit ? parseAndRollDice(a.dmgDice) : { sum: 0, rolls: [] };
    const critExtra = (atk.isCrit && a.extraDmgDice) ? parseAndRollDice(a.extraDmgDice) : { sum: 0, rolls: [] };

    const totalDmg = dmg.sum + extra.sum + critBase.sum + critExtra.sum + (a.dmgBonus || 0);
    const extraTxt = a.extraDmgDice ? ` + ${a.extraDmgDice}[${extra.rolls.join('+')}]` : '';
    const critTag = atk.isCrit ? ` ⚡ CRIT! (+[${[...critBase.rolls, ...critExtra.rolls].join('+')}])` : '';
    document.getElementById('rollDetail').textContent += `  |  Schade: ${totalDmg} (${a.dmgDice}[${dmg.rolls.join('+')}]${extraTxt}${fmtMod(a.dmgBonus || 0)}${critTag})`;
    addLog(`${a.name}`, `Hit ${atk.total}${atk.isCrit ? ' CRIT' : ''} • Dmg ${totalDmg}`);
  } else if (a.healDice) {
    const h = parseAndRollDice(a.healDice);
    const tot = h.sum + (a.healBonus || 0);
    playDiceSound(false);
    displayRoll(a.name, tot, `${a.healDice}[${h.rolls.join('+')}] ${fmtMod(a.healBonus || 0)}`);
  } else if (typeof a.skillBonus === 'number') {
    rollD20Action(a.name, a.skillBonus);
  } else {
    const d = parseAndRollDice(a.dmgDice);
    playDiceSound(false);
    displayRoll(a.name, d.sum, `${a.dmgDice}[${d.rolls.join('+')}]`);
  }
}

function displayRoll(formula, total, detail, stateClass = '') {
  const box = document.getElementById('diceResultBox');
  box.classList.remove('pop');
  void box.offsetWidth;
  box.classList.add('pop');

  document.getElementById('rollFormula').textContent = formula;
  const totEl = document.getElementById('rollTotal');
  totEl.textContent = total;
  totEl.className = 'roll-total ' + stateClass;
  document.getElementById('rollDetail').textContent = detail;
  addLog(formula, `${total} (${detail})`);
}

function addLog(label, res) {
  STATE.log.unshift({ t: new Date().toLocaleTimeString('nl-BE', { hour: '2-digit', minute: '2-digit' }), label, res });
  if (STATE.log.length > 25) STATE.log.pop();
  saveState();
  renderLog();
}

function renderLog() {
  document.getElementById('rollLog').innerHTML = STATE.log.map(item =>
    `<div class="log-row"><span><span class="muted">${item.t}</span> <b>${item.label}</b></span><span style="color:var(--gold);font-weight:700;text-align:right">${item.res}</span></div>`
  ).join('') || '<div class="small">Nog geen worpen gelogd.</div>';
}

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.onclick = () => {
    DICE_MODE = btn.dataset.mode;
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b === btn));
  };
});

document.querySelectorAll('.die-btn[data-die]').forEach(btn => {
  btn.onclick = () => {
    const sides = parseInt(btn.dataset.die, 10);
    if (sides === 20) {
      rollD20Action('Losse d20', 0, 20);
    } else {
      const r = rollDie(sides);
      playDiceSound(r === sides);
      displayRoll(`Losse d${sides}`, r, `1d${sides}[${r}]`);
    }
  };
});

const soundBtn = document.getElementById('btnSoundToggle');
function updateSoundBtn() {
  soundBtn.textContent = STATE.soundOn ? '🔊 Geluid' : '🔇 Stil';
}
updateSoundBtn();
soundBtn.onclick = () => {
  STATE.soundOn = !STATE.soundOn;
  saveState();
  updateSoundBtn();
  if (STATE.soundOn) playDiceSound(false);
};

document.getElementById('btnClearLog').onclick = () => { STATE.log = []; saveState(); renderLog(); };

// ==========================================
// PARTY & VIJANDEN
// ==========================================
function renderParty() {
  const list = document.getElementById('partyList');
  list.innerHTML = STATE.party.map((m, idx) => `
    <div class="party-card">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><b style="font-size:15px">${m.name}</b> <span class="small">• AC ${m.ac}</span></div>
        <div style="display:flex;align-items:center;gap:6px">
          <button class="dmg" style="padding:4px 9px" data-pidx="${idx}" data-d="-5">-5</button>
          <button class="dmg" style="padding:4px 9px" data-pidx="${idx}" data-d="-1">-1</button>
          <b style="min-width:54px;text-align:center">${m.hp}/${m.maxHp}</b>
          <button class="heal" style="padding:4px 9px" data-pidx="${idx}" data-d="1">+1</button>
          <button style="padding:4px 8px;color:#9ab0c7" data-del="${idx}">✕</button>
        </div>
      </div>
      <div class="cond-row">
        ${CONDITIONS.map(c => `<span class="cond-chip ${(m.conds || []).includes(c) ? 'on' : ''}" data-pidx="${idx}" data-cond="${c}">${c}</span>`).join('')}
      </div>
    </div>
  `).join('');

  list.querySelectorAll('[data-d]').forEach(b => {
    b.onclick = () => {
      const m = STATE.party[parseInt(b.dataset.pidx, 10)];
      m.hp = Math.max(0, Math.min(m.maxHp, m.hp + parseInt(b.dataset.d, 10)));
      saveState(); renderParty();
    };
  });
  list.querySelectorAll('[data-del]').forEach(b => {
    b.onclick = () => {
      STATE.party.splice(parseInt(b.dataset.del, 10), 1);
      saveState(); renderParty();
    };
  });
  list.querySelectorAll('[data-cond]').forEach(chip => {
    chip.onclick = () => {
      const m = STATE.party[parseInt(chip.dataset.pidx, 10)];
      m.conds = m.conds || [];
      const c = chip.dataset.cond;
      if (m.conds.includes(c)) m.conds = m.conds.filter(x => x !== c);
      else m.conds.push(c);
      saveState(); renderParty();
    };
  });
}

document.getElementById('btnAddMember').onclick = () => {
  const name = document.getElementById('newMemberName').value.trim();
  const maxHp = parseInt(document.getElementById('newMemberHp').value, 10) || 15;
  const ac = parseInt(document.getElementById('newMemberAc').value, 10) || 13;
  if (!name) return;
  STATE.party.push({ id: 'm' + Date.now(), name, hp: maxHp, maxHp, ac, conds: [] });
  document.getElementById('newMemberName').value = '';
  saveState(); renderParty();
};

// Init
renderCharacter();
renderLog();
renderParty();
