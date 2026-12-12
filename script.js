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

const SKILL_DETAILS = {
  'Acrobatics': {
    summary: 'Covers balance, agility, tumbling, and avoiding or escaping physical restraints.',
    compare: 'Use Acrobatics to stay on your feet or slip free; use Athletics for raw strength like climbing, jumping, or initiating a grapple.',
    examples: [
      { dc: 'DC 10', text: 'Keep your balance on a slick floor or narrow ledge.' },
      { dc: 'DC 15', text: 'Tumble past a hostile creature or land on your feet after a short drop.' },
      { dc: 'DC 20', text: 'Walk across a tightrope in high winds or escape tight bindings.' }
    ]
  },
  'Animal Handling': {
    summary: 'Measures your ability to calm down domesticated animals, keep a mount from spooking, or intuit an animal’s intentions.',
    compare: 'Applies to beasts and mounts; use Persuasion or Intimidation for intelligent humanoids.',
    examples: [
      { dc: 'DC 10', text: 'Calm a nervous horse or coax a friendly dog to follow you.' },
      { dc: 'DC 15', text: 'Control a mount during a chaotic battle or dangerous jump.' },
      { dc: 'DC 20', text: 'Pacify an agitated wild beast without using magic.' }
    ]
  },
  'Arcana': {
    summary: 'Recalls lore about spells, magic items, eldritch symbols, magical traditions, planes of existence, and extraplanar creatures.',
    compare: 'Covers arcane magic and planes; use Religion for deities/undead and Nature for beasts/plants.',
    examples: [
      { dc: 'DC 10', text: 'Recognize a common spell being cast or identify a basic potion.' },
      { dc: 'DC 15', text: 'Decipher a wizard’s sigil or recall a weakness of a construct or elemental.' },
      { dc: 'DC 20', text: 'Understand the mechanics of an ancient planar portal or cursed artifact.' }
    ]
  },
  'Athletics': {
    summary: 'Covers difficult situations encountered while climbing, jumping, swimming, pushing, or grappling.',
    compare: 'Used for initiating and resisting Grapple and Shove actions in combat.',
    examples: [
      { dc: 'DC 10', text: 'Climb a knotted rope or swim across a steady river.' },
      { dc: 'DC 15', text: 'Force open a jammed door or climb a sheer, damp stone wall.' },
      { dc: 'DC 20', text: 'Swim against a raging current or cling to a moving dragon.' }
    ]
  },
  'Deception': {
    summary: 'Determines whether you can convincingly hide the truth, either verbally or through your actions and disguises.',
    compare: 'Often contested directly by the target’s Wisdom (Insight) check.',
    examples: [
      { dc: 'DC 10', text: 'Pass off a plausible half-truth to a distracted passerby.' },
      { dc: 'DC 15', text: 'Bluff a city guard with forged papers or maintain a disguise.' },
      { dc: 'DC 20', text: 'Convince a suspicious noble of an outrageous lie under questioning.' }
    ]
  },
  'History': {
    summary: 'Recalls lore about historical events, legendary people, ancient kingdoms, past disputes, recent wars, and lost civilizations.',
    compare: 'Covers mortal civilizations and lineages; use Arcana or Religion for planar or divine origins.',
    examples: [
      { dc: 'DC 10', text: 'Recognize the coat of arms of a local noble house.' },
      { dc: 'DC 15', text: 'Recall the history of a ruined fortress or a famous treaty.' },
      { dc: 'DC 20', text: 'Know the secret lineage of a forgotten monarch from centuries ago.' }
    ]
  },
  'Insight': {
    summary: 'Determines the true intentions of a creature, such as searching out a lie or predicting someone’s next move.',
    compare: 'Reads body language, speech habits, and demeanor; does not read thoughts directly.',
    examples: [
      { dc: 'DC 10', text: 'Notice that a merchant is nervous or hiding something.' },
      { dc: 'DC 15', text: 'Sense an ambush is about to spring during a tense negotiation.' },
      { dc: 'DC 20', text: 'See through the practiced poker face of a master spy.' }
    ]
  },
  'Intimidation': {
    summary: 'Influences someone through overt threats, hostile actions, and physical violence.',
    compare: 'Pries information or compliance through fear; use Persuasion for diplomacy and goodwill.',
    examples: [
      { dc: 'DC 10', text: 'Frighten a cowardly bandit into dropping their weapon.' },
      { dc: 'DC 15', text: 'Coerce a stubborn tavern keeper into revealing who paid them off.' },
      { dc: 'DC 20', text: 'Make a hardened mercenary captain back down without a fight.' }
    ]
  },
  'Investigation': {
    summary: 'Looks around for clues and makes deductions based on those clues—finding hidden compartments, trap mechanisms, or weak points.',
    compare: 'Perception notices sensory details (sight/sound); Investigation analyzes clues and figures out how things work.',
    examples: [
      { dc: 'DC 10', text: 'Spot a blood trail or deduce what weapon caused a wound.' },
      { dc: 'DC 15', text: 'Find a concealed lever behind a bookshelf or discern an illusion.' },
      { dc: 'DC 20', text: 'Reconstruct a complex mechanical trap trigger to safely disarm it.' }
    ]
  },
  'Medicine': {
    summary: 'Lets you try to stabilize a dying companion, diagnose an illness, or determine cause and time of death.',
    compare: 'Stabilizing a creature at 0 HP requires a DC 10 Wisdom (Medicine) check as an Action.',
    examples: [
      { dc: 'DC 10', text: 'Stabilize a dying creature at 0 HP without a Healer’s Kit.' },
      { dc: 'DC 15', text: 'Identify a rare poison or estimate how long ago a victim died.' },
      { dc: 'DC 20', text: 'Diagnose and treat a magical plague or severe internal injury.' }
    ]
  },
  'Nature': {
    summary: 'Recalls lore about terrain, plants and animals, the weather, and natural cycles.',
    compare: 'Knows facts about beasts, fey flora, and weather; use Survival to track or forage in the wild.',
    examples: [
      { dc: 'DC 10', text: 'Identify edible berries or predict an incoming storm.' },
      { dc: 'DC 15', text: 'Recall the hunting habits and vulnerabilities of an owlbear.' },
      { dc: 'DC 20', text: 'Recognize a rare subterranean fungus used in potent alchemy.' }
    ]
  },
  'Perception': {
    summary: 'Lets you spot, hear, or otherwise detect the presence of something—measuring general awareness and keenness of senses.',
    compare: 'Passive Perception = 10 + Perception bonus. Used against Stealth checks and hidden threats.',
    examples: [
      { dc: 'DC 10', text: 'Hear footsteps approaching down a quiet stone corridor.' },
      { dc: 'DC 15', text: 'Spot a tripwire in dim light or overhear a whispered conversation.' },
      { dc: 'DC 20', text: 'Notice a camouflaged assassin perched in the rafters.' }
    ]
  },
  'Performance': {
    summary: 'Determines how well you can delight an audience with music, dance, acting, storytelling, or other entertainment.',
    compare: 'Can create a distraction for allies or earn coin and favor in taverns and courts.',
    examples: [
      { dc: 'DC 10', text: 'Entertain a friendly tavern crowd for free room and board.' },
      { dc: 'DC 15', text: 'Captivate a noble banquet or stage a convincing distraction.' },
      { dc: 'DC 20', text: 'Deliver a legendary performance that moves a hostile rival.' }
    ]
  },
  'Persuasion': {
    summary: 'Influences someone or a group with tact, social graces, or good nature when acting in good faith.',
    compare: 'Used for honest negotiation, diplomacy, and inspiring cooperation.',
    examples: [
      { dc: 'DC 10', text: 'Convince a friendly guard to let you pass after explaining your errand.' },
      { dc: 'DC 15', text: 'Negotiate a fair discount or secure an audience with a local magistrate.' },
      { dc: 'DC 20', text: 'Persuade a skeptical ruler to commit troops to your cause.' }
    ]
  },
  'Religion': {
    summary: 'Recalls lore about deities, rites and prayers, religious hierarchies, holy symbols, and the practices of secret cults.',
    compare: 'Also covers lore about undead, celestials, and fiends.',
    examples: [
      { dc: 'DC 10', text: 'Identify the holy symbol of a well-known deity.' },
      { dc: 'DC 15', text: 'Recognize the ritual markings of a forbidden cult or undead type.' },
      { dc: 'DC 20', text: 'Recall ancient dogma required to unseal a consecrated temple.' }
    ]
  },
  'Sleight of Hand': {
    summary: 'Covers manual trickery, picking pockets, concealing small objects on your person, or planting items unnoticed.',
    compare: 'Usually contested by the observer’s Wisdom (Perception) check.',
    examples: [
      { dc: 'DC 10', text: 'Palm a small coin or conceal a dagger up your sleeve.' },
      { dc: 'DC 15', text: 'Lift a ring of keys from a distracted guard’s belt.' },
      { dc: 'DC 20', text: 'Plant a tracking token on an alert target in bright light.' }
    ]
  },
  'Stealth': {
    summary: 'Conceals you from enemies, lets you slink past guards, slip away without being noticed, or sneak up unseen and unheard.',
    compare: 'Your Stealth roll sets the DC for enemies’ Wisdom (Perception) checks to spot you.',
    examples: [
      { dc: 'DC 10', text: 'Hide behind thick cover in dim light while guards are distracted.' },
      { dc: 'DC 15', text: 'Sneak across creaky floorboards past a patrolling sentry.' },
      { dc: 'DC 20', text: 'Move silently across open shadows right under a lookout’s gaze.' }
    ]
  },
  'Survival': {
    summary: 'Follows tracks, hunts wild game, guides your group through frozen wastelands, predicts weather, or avoids natural hazards.',
    compare: 'Practical wilderness navigation and tracking; use Nature for academic knowledge of plants/beasts.',
    examples: [
      { dc: 'DC 10', text: 'Follow fresh footprints on a muddy forest trail.' },
      { dc: 'DC 15', text: 'Track a wounded creature across rocky terrain or forage for food.' },
      { dc: 'DC 20', text: 'Navigate through a blinding blizzard without losing your bearings.' }
    ]
  }
};

const SPELL_CATALOG = {
  'vicious mockery': {
    name: 'Vicious Mockery',
    level: 'Enchantment Cantrip',
    castingTime: '1 Action',
    range: '60 feet',
    components: 'V',
    duration: 'Instantaneous',
    concentration: false,
    slotLevel: 0,
    save: 'Wisdom Save',
    damage: '1d4 Psychic (scales at lvl 5, 11, 17)',
    desc: 'You unleash a string of insults laced with subtle enchantments at a creature you can see within range. If the target can hear you (though it need not understand you), it must succeed on a Wisdom saving throw or take 1d4 psychic damage and have Disadvantage on the next attack roll it makes before the end of its next turn.',
    higher: 'Damage increases by 1d4 at 5th level (2d4), 11th level (3d4), and 17th level (4d4).'
  },
  'prestidigitation': {
    name: 'Prestidigitation / Minor Illusion',
    level: 'Transmutation / Illusion Cantrip',
    castingTime: '1 Action',
    range: '10–30 feet',
    components: 'V, S (or S, M)',
    duration: 'Up to 1 hour / 1 minute',
    concentration: false,
    slotLevel: 0,
    save: 'Investigation (for Minor Illusion)',
    damage: 'Utility / Sensory Effect',
    desc: 'Prestidigitation creates minor magical tricks: harmless sensory sparks, lighting/snuffing a candle, cleaning/soiling a 1-ft object, chilling/warming/flavoring food, or making a small mark/trinket. Minor Illusion creates a sound or a static visual image (up to a 5-ft cube) for 1 minute; a creature can use an Action to make an Intelligence (Investigation) check against your Spell Save DC to discern it.',
    higher: 'Cantrip utility; up to 3 non-instantaneous Prestidigitation effects can be active at once.'
  },
  'healing word': {
    name: 'Healing Word',
    level: '1st-Level Evocation',
    castingTime: '1 Bonus Action',
    range: '60 feet',
    components: 'V',
    duration: 'Instantaneous',
    concentration: false,
    slotLevel: 1,
    save: 'None',
    damage: 'Heal 1d4 + Spellcasting Mod',
    desc: 'A creature of your choice that you can see within range regains hit points equal to 1d4 + your spellcasting ability modifier. Because it uses a Bonus Action, you can still cast a Cantrip or make a weapon attack on the same turn.',
    higher: 'When cast using a spell slot of 2nd level or higher, the healing increases by 1d4 for each slot level above 1st.'
  },
  'dissonant whispers': {
    name: 'Dissonant Whispers',
    level: '1st-Level Enchantment',
    castingTime: '1 Action',
    range: '60 feet',
    components: 'V',
    duration: 'Instantaneous',
    concentration: false,
    slotLevel: 1,
    save: 'Wisdom Save',
    damage: '3d6 Psychic (half on save)',
    desc: 'You whisper a discordant melody that only one creature of your choice within range can hear, wracking it with terrible pain. On a failed Wisdom save, it takes 3d6 psychic damage and must immediately use its Reaction, if available, to move as far as its speed allows away from you (provoking Opportunity Attacks from your melee allies!). On a success, it takes half damage and doesn’t move.',
    higher: 'When cast using a spell slot of 2nd level or higher, the damage increases by 1d6 for each slot level above 1st.'
  },
  'faerie fire': {
    name: 'Faerie Fire',
    level: '1st-Level Evocation',
    castingTime: '1 Action',
    range: '60 feet (20-ft cube)',
    components: 'V',
    duration: 'Concentration, up to 1 minute',
    concentration: true,
    slotLevel: 1,
    save: 'Dexterity Save',
    damage: 'Grants Advantage on Attacks',
    desc: 'Each object and creature in a 20-foot cube within range is outlined in blue, green, or violet light on a failed Dexterity save. Affected creatures shed dim light in a 10-ft radius, cannot benefit from being Invisible, and any attack roll against them has Advantage if the attacker can see them.',
    higher: 'No additional scaling when upcast.'
  },
  'shatter': {
    name: 'Shatter',
    level: '2nd-Level Evocation',
    castingTime: '1 Action',
    range: '60 feet (10-ft radius sphere)',
    components: 'V, S, M',
    duration: 'Instantaneous',
    concentration: false,
    slotLevel: 2,
    save: 'Constitution Save',
    damage: '3d8 Thunder (half on save)',
    desc: 'A sudden loud ringing noise erupts from a point of your choice within range. Each creature in a 10-foot-radius sphere must make a Constitution saving throw, taking 3d8 thunder damage on a failed save, or half as much on a success. Creatures made of inorganic material such as stone, crystal, or metal have Disadvantage on this saving throw.',
    higher: 'When cast using a spell slot of 3rd level or higher, the damage increases by 1d8 for each slot level above 2nd.'
  },
  'hold person': {
    name: 'Hold Person',
    level: '2nd-Level Enchantment',
    castingTime: '1 Action',
    range: '60 feet',
    components: 'V, S, M',
    duration: 'Concentration, up to 1 minute',
    concentration: true,
    slotLevel: 2,
    save: 'Wisdom Save',
    damage: 'Paralyzed condition (Auto-Crit in 5 ft!)',
    desc: 'Choose a humanoid that you can see within range. The target must succeed on a Wisdom saving throw or be Paralyzed for the duration (attack rolls against it have Advantage, and any melee attack within 5 feet is an automatic Critical Hit!). At the end of each of its turns, the target can make another Wisdom saving throw to end the effect.',
    higher: 'When cast using a spell slot of 3rd level or higher, you can target one additional humanoid for each slot level above 2nd.'
  }
};

const RESOURCE_DETAILS = {
  second_wind: {
    title: 'Second Wind (Fighter Feature)',
    tag: 'Bonus Action • Short or Long Rest',
    desc: 'You have a limited well of stamina that you can draw on to protect yourself from harm. On your turn, you can use a Bonus Action to regain hit points equal to 1d10 + your Fighter level.'
  },
  action_surge: {
    title: 'Action Surge (Fighter Feature)',
    tag: 'Free Action on Your Turn • Short or Long Rest',
    desc: 'You can push yourself beyond your normal limits for a moment. On your turn, you can take one additional Action on top of your regular Action and a possible Bonus Action.'
  },
  indomitable: {
    title: 'Indomitable (Fighter Feature)',
    tag: 'No Action Required • Long Rest',
    desc: 'You can reroll a saving throw that you fail. If you do so, you must use the new roll.'
  },
  psi_dice: {
    title: 'Psionic Power & Energy Dice (Soulknife Rogue)',
    tag: 'Pool of Dice • Long Rest (or 1 die on Short Rest)',
    desc: 'Fuel your Soulknife abilities: (1) Psi-Bolstered Knack: When you fail an ability check using a skill or tool you are proficient in, roll one Psionic Energy die and add it to the total—the die is only expended if the check succeeds! (2) Psychic Whispers: Telepathically link with allies for hours equal to the roll.'
  },
  ki_points: {
    title: 'Ki Points (Way of the Astral Self Monk)',
    tag: 'Pool Equal to Monk Level • Short or Long Rest',
    desc: 'Spend 1 Ki Point for: Flurry of Blows (2 unarmed strikes as a Bonus Action after Attacking), Patient Defense (Dodge as a Bonus Action), Step of the Wind (Disengage or Dash as a Bonus Action + double jump distance), Arms of the Astral Self (10-ft reach Force unarmed strikes & WIS for STR checks/saves), or Stunning Strike (CON save on a melee hit or Stunned until end of your next turn).'
  },
  rage: {
    title: 'Rage (Barbarian Feature)',
    tag: 'Bonus Action • 1 Minute • Long Rest',
    desc: 'While raging (if not wearing heavy armor): you have Advantage on Strength checks and Strength saving throws, gain bonus Rage damage on melee Strength weapon attacks, and have Resistance to bludgeoning, piercing, and slashing damage. Ends early if your turn ends and you haven’t attacked a hostile creature or taken damage since your last turn.'
  },
  stones_endurance: {
    title: "Stone's Endurance (Goliath Trait)",
    tag: 'Reaction • Short or Long Rest',
    desc: 'When you take damage, you can use your Reaction to roll a d12, add your Constitution modifier, and reduce the damage by that total.'
  },
  bardic_insp: {
    title: 'Bardic Inspiration & Cutting Words (College of Lore)',
    tag: 'Bonus Action (Buff) or Reaction (Debuff)',
    desc: 'Bonus Action: Give one creature within 60 ft a Bardic Inspiration die (lasts 10 min) to add to one ability check, attack roll, or saving throw. Reaction (Cutting Words): When a creature within 60 ft makes an attack roll, ability check, or damage roll, spend 1 die and subtract the number rolled from their result!'
  },
  free_reroll: {
    title: 'Free 1d20 Reroll (Special House Perk)',
    tag: '1x per Long Rest',
    desc: 'Reroll any single d20 roll you just made and choose which result to keep.'
  },
  feat_lucky: {
    title: 'Lucky Feat (Luck Points)',
    tag: '3 Points • Long Rest',
    desc: 'Whenever you make an attack roll, ability check, or saving throw, you can spend 1 luck point to roll an additional d20 and choose which die is used. You can also spend 1 point when an attack roll is made against you to roll a d20 and choose whether the attack uses the attacker’s roll or yours.'
  }
};

const CONDITIONS_5E = [
  { name: 'Blinded', desc: 'Cannot see and automatically fails any ability check that requires sight. Attack rolls against the creature have Advantage, and the creature’s attack rolls have Disadvantage.' },
  { name: 'Charmed', desc: 'Cannot attack the charmer or target the charmer with harmful abilities or magical effects. The charmer has Advantage on any ability check to interact socially with the creature.' },
  { name: 'Deafened', desc: 'Cannot hear and automatically fails any ability check that requires hearing.' },
  { name: 'Exhaustion', desc: '6 cumulative levels: Lvl 1 Disadvantage on ability checks; Lvl 2 Speed halved; Lvl 3 Disadvantage on attacks & saves; Lvl 4 HP max halved; Lvl 5 Speed reduced to 0; Lvl 6 Death. Long Rest removes 1 level (with food & drink).' },
  { name: 'Frightened', desc: 'Has Disadvantage on ability checks and attack rolls while the source of its fear is within line of sight. The creature cannot willingly move closer to the source of its fear.' },
  { name: 'Grappled', desc: 'Speed becomes 0, and it cannot benefit from any bonus to its speed. Ends if the grappler is incapacitated or an effect removes the grappled creature from reach.' },
  { name: 'Incapacitated', desc: 'Cannot take Actions or Reactions (also automatically breaks Concentration on spells).' },
  { name: 'Invisible', desc: 'Impossible to see without special sense; heavily obscured for hiding. Attack rolls against the creature have Disadvantage, and the creature’s attack rolls have Advantage.' },
  { name: 'Paralyzed', desc: 'Incapacitated and cannot move or speak. Automatically fails STR and DEX saving throws. Attack rolls against the creature have Advantage, and any attack that hits is a Critical Hit if the attacker is within 5 feet.' },
  { name: 'Petrified', desc: 'Transformed into solid inanimate substance (weight x10). Incapacitated, unaware, automatically fails STR and DEX saves, has Resistance to all damage, and is immune to poison and disease.' },
  { name: 'Poisoned', desc: 'Has Disadvantage on attack rolls and ability checks.' },
  { name: 'Prone', desc: 'Only movement option is to crawl unless it stands up (costs half movement). Has Disadvantage on attack rolls. Attacks against the creature have Advantage if the attacker is within 5 feet; otherwise Disadvantage.' },
  { name: 'Restrained', desc: 'Speed becomes 0. Attack rolls against the creature have Advantage, and the creature’s attack rolls have Disadvantage. Has Disadvantage on DEX saving throws.' },
  { name: 'Stunned', desc: 'Incapacitated, cannot move, and can speak only falteringly. Automatically fails STR and DEX saving throws. Attack rolls against the creature have Advantage.' },
  { name: 'Unconscious', desc: 'Incapacitated, cannot move or speak, unaware of surroundings, drops whatever it’s holding, and falls Prone. Automatically fails STR and DEX saves. Attacks have Advantage, and hits within 5 feet are Critical Hits.' }
];

const FEAT_CATALOG = [
  { id: 'alert', name: 'Alert', desc: '+5 bonus to Initiative, you cannot be surprised while conscious, and unseen attackers do not gain Advantage on attack rolls against you.' },
  { id: 'tough', name: 'Tough', desc: 'Your HP maximum increases by +2 per character level (retroactively and for every future level).' },
  { id: 'lucky', name: 'Lucky', desc: '3 Luck Points per Long Rest to roll an additional d20 on attacks, checks, saves, or incoming attacks.' },
  { id: 'gwm', name: 'Great Weapon Master', desc: 'On a Critical Hit or reducing a creature to 0 HP, make one melee weapon attack as a Bonus Action. Optionally take -5 to hit for +10 damage with heavy melee weapons.' },
  { id: 'sentinel', name: 'Sentinel', desc: 'When you hit a creature with an Opportunity Attack, its speed drops to 0 for the rest of the turn. Enemies provoke Opportunity Attacks even when taking the Disengage action.' },
  { id: 'sharpshooter', name: 'Sharpshooter', desc: 'Attacking at long range imposes no Disadvantage, ranged weapon attacks ignore half and three-quarters cover, and you can optionally take -5 to hit for +10 damage.' },
  { id: 'mobile', name: 'Mobile', desc: '+10 ft speed, Dash ignores difficult terrain, and creatures you make a melee attack against cannot make Opportunity Attacks against you this turn.' },
  { id: 'warcaster', name: 'War Caster', desc: 'Advantage on Constitution saving throws to maintain Concentration on a spell when taking damage, plus spell Opportunity Attacks.' },
  { id: 'heavy_armor', name: 'Heavy Armor Master (+1 STR)', desc: '+1 Strength, and non-magical bludgeoning, piercing, and slashing damage is reduced by 3 while wearing Heavy Armor.' }
];

const BUILTIN_CHARACTERS = {
  sam: {
    name: 'Sam',
    theme: 'sam',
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
      'Shield (+2 AC → Total AC 18)',
      'Longsword (1d8 + STR + Dueling)',
      'Light Crossbow (1d8 Piercing, 80/320 ft)',
      "Explorer's Pack (backpack, bedroll, mess kit, tinderbox, waterskin, 50 ft hempen rope)",
      'Shovel, iron pot & common clothes',
      'Keepsake: Smooth lucky river stone from Oakhaven Valley',
      'Keepsake: Wooden badge from the village militia'
    ],
    profile: [
      '<b>Appearance:</b> 26 years old, 1.80 m, 84 kg, lightly tanned skin, brown eyes, tousled light-brown hair.',
      '<b>Background (Oakhaven Valley):</b> Raised in an isolated mountain valley where dragons, elves, and magic were treated as fairy tales. Only recently stepped out into the wider world.',
      '<b>Roleplay Tip 1:</b> Treat teammates’ spells like clever street-magic tricks (<i>"How did you hide that gunpowder up your sleeve?"</i>).',
      '<b>Roleplay Tip 2:</b> Ask candid questions about monsters or magic and speak plainly without awe to nobles and archmages.',
      '<b>Bond:</b> My new companions understand this crazy world—I’ll make sure nobody lays a finger on them.'
    ],
    notes: [
      '<b>Champion – Improved Critical:</b> Your weapon attacks score a Critical Hit on a roll of <b>19 or 20</b> (and <b>18–20</b> starting at level 15)!',
      '<b>Dueling Fighting Style:</b> +2 damage when wielding a melee weapon in one hand and no other weapons (automatically included in Longsword).',
      '<b>Proficiencies:</b> All armor, shields, simple & martial weapons, Smith’s tools, Vehicles (land). Languages: Common, Dwarvish.',
      '<b>Rustic Hospitality:</b> Common folk gladly shelter and assist you unless you prove to be a danger to them.'
    ]
  },
  waldor: {
    name: 'Waldor Wolfbane',
    theme: 'waldor',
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
      '<b>Style:</b> Cunning scout and camp cook who manifests psychic blades out of thin air and always reacts first thanks to his Alert instincts.'
    ],
    notes: [
      '<b>Sneak Attack:</b> Once per turn deal extra damage (scales automatically with Rogue level!) when you have Advantage or an ally is within 5 ft of the target.',
      '<b>Cunning Action (Bonus Action):</b> Dash, Disengage, or Hide as a Bonus Action.',
      '<b>Psi-Bolstered Knack:</b> Fail a skill check you have proficiency in? Roll 1 Psionic Die and add it to the check (only expended if the roll succeeds!).'
    ]
  },
  guy: {
    name: 'Guy',
    theme: 'guy',
    classId: 'monk',
    subclass: 'Way of the Astral Self',
    species: 'Human • Urchin',
    avatar: 'monk.jpg',
    baseLevel: 3,
    baseMaxHp: 25,
    baseAc: 16,
    baseSpeed: 40,
    hitDie: 8,
    avgHpGain: 5,
    asiLevels: [4, 8, 12, 16, 19],
    stats: { STR: 16, DEX: 17, CON: 16, INT: 11, WIS: 16, CHA: 11 },
    saveProfs: ['STR', 'DEX'],
    skillProfs: ['Acrobatics', 'Insight', 'Sleight of Hand', 'Stealth'],
    expertise: [],
    gold: 10,
    consumables: [
      { id: 'pot_heal', name: 'Potion of Healing (2d4 + 2 HP)', count: 2, max: 5, healDice: '2d4', healBonus: 2 },
      { id: 'darts', name: 'Darts (1d4 + DEX)', count: 10, max: 10 },
      { id: 'torches', name: 'Torches', count: 10, max: 10 },
      { id: 'rations', name: 'Days Rations', count: 10, max: 10 }
    ],
    gear: [
      'Quarterstaff (1d6 / 1d8 Versatile)',
      '10 Darts',
      "Explorer's Pack (backpack, bedroll, mess kit, tinderbox, waterskin, 50 ft hempen rope)",
      'Small knife, map of home city, pet mouse, parents token & common clothes'
    ],
    profile: [
      '<b>Appearance:</b> 35 years old, 1.85 m, 82 kg, green eyes, fair skin. In combat, a translucent blue astral silhouette manifests behind him.',
      '<b>Personality & Ideal:</b> Quiet and observant; believes no one should be forced into a mold and everyone must walk their own path.',
      '<b>Bond:</b> Find his missing mentor, uncover the truth behind his astral powers, and protect his companions.',
      '<b>Flaw:</b> Because his emotions were suppressed for years, he sometimes hesitates in social situations.'
    ],
    notes: [
      '<b>Arms of the Astral Self (1 Ki, Bonus Action, 10 min):</b> Enemies within 10 ft make a DEX save (Ki DC) or take <b>2d4 Force damage</b>. Your Unarmed Strikes gain <b>+5 ft reach (10 ft)</b>, deal <b>Force damage</b>, and you use <b>WIS instead of STR</b> for Strength checks & saves!',
      '<b>Martial Arts:</b> After attacking with a Quarterstaff or Unarmed Strike, make 1 free Unarmed Strike as a Bonus Action.',
      '<b>Flurry of Blows (1 Ki, Bonus Action):</b> Make 2 Unarmed Strikes immediately after your Attack action.',
      '<b>Patient Defense / Step of the Wind (1 Ki, Bonus Action):</b> Take the Dodge action, or Disengage/Dash with doubled jump distance.',
      '<b>Deflect Missiles (Reaction):</b> Reduce ranged weapon damage by 1d10 + DEX + Monk level. If reduced to 0, spend 1 Ki to throw it back.',
      '<b>City Secrets (Urchin):</b> Outside combat, you and your companions travel twice as fast between two locations in a city.'
    ]
  },
  bard: {
    name: 'Exaltio Felix / Dimio Infelix',
    theme: 'bard',
    classId: 'bard',
    subclass: 'College of Lore',
    species: 'Human',
    avatar: 'bardsheet.jpg',
    baseLevel: 3,
    baseMaxHp: 18,
    baseAc: 12,
    baseSpeed: 30,
    hitDie: 8,
    avgHpGain: 5,
    asiLevels: [4, 8, 12, 16, 19],
    stats: { STR: 10, DEX: 13, CON: 11, INT: 11, WIS: 11, CHA: 17 },
    saveProfs: ['DEX', 'CHA'],
    skillProfs: ['Acrobatics', 'Arcana', 'Deception', 'History', 'Insight', 'Intimidation', 'Perception', 'Performance', 'Persuasion', 'Sleight of Hand', 'Stealth'],
    expertise: ['Performance', 'Persuasion'],
    gold: 15,
    spells: [
      'Cantrip: Vicious Mockery (WIS save, 1d4 psychic + Disadvantage on next attack)',
      'Cantrip: Prestidigitation / Minor Illusion',
      'Lvl 1: Healing Word (Bonus Action, 1d4 + CHA heal at 60 ft)',
      'Lvl 1: Dissonant Whispers (WIS save, 3d6 psychic + flees using Reaction)',
      'Lvl 1: Faerie Fire (Concentration, DEX save, grants Advantage on attacks)',
      'Lvl 2: Shatter (CON save, 3d8 thunder in 10-ft radius)',
      'Lvl 2: Hold Person (Concentration, WIS save, Paralyzed!)'
    ],
    consumables: [
      { id: 'pot_heal', name: 'Potion of Healing (2d4 + 2 HP)', count: 2, max: 5, healDice: '2d4', healBonus: 2 }
    ],
    gear: [
      'Rapier (1d8 Piercing, Finesse)',
      'Leather Armor (AC 11 + DEX)',
      'Lute / Musical Instrument (Spellcasting Focus)'
    ],
    profile: [
      '<b>Split Personality (Exaltio ↔ Dimio):</b> Normally plays as <b>Exaltio Felix</b> (charismatic, DEX & CHA save proficiency). Whenever someone loses more than half their Max HP during combat, he flips into <b>Dimio Infelix</b> (CHA save proficiency swaps to <b>CON save proficiency</b>!). After combat he reverts to Exaltio.'
    ],
    notes: [
      '<b>Bardic Inspiration & Cutting Words:</b> Use as a Bonus Action to grant an ally an extra die, or as a <b>Reaction (Cutting Words)</b> to subtract from an enemy’s attack, check, or damage roll!',
      '<b>Jack of All Trades:</b> Add half your proficiency bonus (+1 at lvl 3) to any ability check (including Initiative!) that doesn’t already include your proficiency bonus.',
      '<b>Free 1d20 Reroll:</b> Don’t forget your 1x free 1d20 reroll tracker!'
    ]
  },
  thrain: {
    name: 'Thrain "Boulder-Breaker"',
    theme: 'thrain',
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
      '<b>Style:</b> Mountain giant with granite endurance who holds the front line and absorbs massive punishment.'
    ],
    notes: [
      '<b>Reckless Attack:</b> Choose on your first attack to gain Advantage on all Strength melee attacks this turn (attack rolls against you also have Advantage until your next turn).',
      '<b>Danger Sense:</b> Advantage on Dexterity saving throws against effects you can see.'
    ]
  }
};

const STATE_KEY = 'dnd5e-companion-v4';
let STATE = JSON.parse(localStorage.getItem(STATE_KEY) || '{}');
if (!STATE.activeChar) STATE.activeChar = 'sam';
if (!STATE.chars) STATE.chars = {};
if (!STATE.customChars) STATE.customChars = {};
if (!STATE.playStyle) STATE.playStyle = 'digital';
if (!STATE.appMode) STATE.appMode = 'player';
if (typeof STATE.soundOn !== 'boolean') STATE.soundOn = true;
if (!Array.isArray(STATE.party)) {
  STATE.party = [
    { id: 'c_waldor', heroId: 'waldor', conds: [] },
    { id: 'c_guy', heroId: 'guy', conds: [] },
    { id: 'c_bard', heroId: 'bard', conds: [] }
  ];
}
if (!STATE.log) STATE.log = [];
if (!STATE.dm) {
  STATE.dm = {
    round: 1,
    activeTurn: 0,
    combatants: [],
    secretRolls: [],
    scratchpad: ''
  };
}
if (!Array.isArray(STATE.dm.combatants)) STATE.dm.combatants = [];
if (!Array.isArray(STATE.dm.secretRolls)) STATE.dm.secretRolls = [];
if (typeof STATE.dm.scratchpad !== 'string') STATE.dm.scratchpad = '';

let DICE_MODE = 'norm';
const CONDITIONS = ['Prone', 'Grappled', 'Poisoned', 'Stunned', 'Concentrating', 'Inspired'];

function getAllBaseChars() {
  return { ...BUILTIN_CHARACTERS, ...(STATE.customChars || {}) };
}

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
// DYNAMIC CHARACTER CALCULATION
// ==========================================
function getCharData(targetId = STATE.activeChar) {
  const allBases = getAllBaseChars();
  const id = allBases[targetId] ? targetId : 'sam';
  const base = allBases[id];

  if (!STATE.chars[id]) {
    const consState = {};
    (base.consumables || []).forEach(c => consState[c.id] = c.count);
    STATE.chars[id] = {
      level: base.baseLevel,
      levelHistory: [],
      hp: base.baseMaxHp,
      tempHp: 0,
      hitDice: base.baseLevel,
      deathSucc: 0,
      deathFail: 0,
      inspired: false,
      concentrating: false,
      persona: 'exaltio',
      turnUsed: { action: false, bonus: false, reaction: false },
      toggles: { sneakAttack: true, rageActive: false, gwmPower: false, astralArms: false },
      weaponBonus: 0,
      armorBonus: 0,
      res: {},
      spells: [...(base.spells || [])],
      gold: base.gold ?? 10,
      cons: consState,
      gear: [...(base.gear || [])]
    };
  }
  const dyn = STATE.chars[id];
  if (!dyn.level) dyn.level = base.baseLevel;
  if (!Array.isArray(dyn.levelHistory)) dyn.levelHistory = [];
  if (!dyn.toggles) dyn.toggles = { sneakAttack: true, rageActive: false, gwmPower: false, astralArms: false };
  if (!dyn.turnUsed) dyn.turnUsed = { action: false, bonus: false, reaction: false };
  if (!Array.isArray(dyn.spells)) dyn.spells = [...(base.spells || [])];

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

  const aBonus = Number(dyn.armorBonus) || 0;
  let ac = base.baseAc + aBonus;
  if (base.classId === 'rogue') {
    ac = 12 + mod(stats.DEX) + aBonus;
  } else if (base.classId === 'monk') {
    ac = 10 + mod(stats.DEX) + mod(stats.WIS) + aBonus;
  } else if (base.classId === 'barbarian') {
    ac = 10 + mod(stats.DEX) + mod(stats.CON) + aBonus;
  } else if (base.classId === 'bard') {
    ac = 11 + mod(stats.DEX) + aBonus;
  }
  if (extraStyles.includes('Defense (+1 AC)')) ac += 1;

  let speedNum = base.baseSpeed;
  if (base.classId === 'monk') {
    const monkSpeedBonus = level >= 18 ? 30 : (level >= 14 ? 25 : (level >= 10 ? 20 : (level >= 6 ? 15 : 10)));
    speedNum = 30 + monkSpeedBonus;
  } else if (base.classId === 'barbarian' && level >= 5) {
    speedNum += 10;
  }
  if (feats.includes('mobile')) speedNum += 10;

  let init = mod(stats.DEX);
  if (feats.includes('alert')) init += 5;
  if (base.classId === 'fighter' && base.subclass === 'Champion' && level >= 7) {
    init += Math.ceil(prof / 2);
  }
  if (base.classId === 'bard') {
    init += Math.floor(prof / 2);
  }

  let saveProfs = [...(base.saveProfs || [])];
  if (base.classId === 'bard') {
    saveProfs = dyn.persona === 'dimio' ? ['DEX', 'CON'] : ['DEX', 'CHA'];
  }

  let critRange = 20;
  if (base.classId === 'fighter' && base.subclass === 'Champion') {
    critRange = level >= 15 ? 18 : 19;
  }

  const resources = [];
  if (base.classId === 'fighter') {
    resources.push({ id: 'second_wind', name: `Second Wind (Bonus Action: 1d10 + ${level} HP)`, max: 1, reset: 'short' });
    resources.push({ id: 'action_surge', name: 'Action Surge (Extra Action this turn)', max: level >= 17 ? 2 : 1, reset: 'short' });
    if (level >= 9) {
      resources.push({ id: 'indomitable', name: 'Indomitable (Reroll failed Saving Throw)', max: level >= 17 ? 3 : (level >= 13 ? 2 : 1), reset: 'long' });
    }
  } else if (base.classId === 'rogue') {
    const psiDie = level >= 17 ? 'd12' : (level >= 11 ? 'd10' : (level >= 5 ? 'd8' : 'd6'));
    resources.push({ id: 'psi_dice', name: `Psionic Energy Dice (${psiDie})`, max: prof * 2, reset: 'long' });
  } else if (base.classId === 'monk') {
    const kiDc = 8 + prof + mod(stats.WIS);
    resources.push({ id: 'ki_points', name: `Ki Points (Save DC ${kiDc})`, max: level, reset: 'short' });
  } else if (base.classId === 'barbarian') {
    const rages = level >= 20 ? 10 : (level >= 17 ? 6 : (level >= 12 ? 5 : (level >= 6 ? 4 : 3)));
    const rageDmg = level >= 16 ? 4 : (level >= 9 ? 3 : 2);
    resources.push({ id: 'rage', name: `Rage (Bonus Action • +${rageDmg} dmg • Half physical dmg)`, max: rages, reset: 'long' });
    resources.push({ id: 'stones_endurance', name: `Stone's Endurance (Reaction: 1d12 + ${conMod} dmg reduction)`, max: 1, reset: 'short' });
  } else if (base.classId === 'bard') {
    const inspDie = level >= 15 ? 'd12' : (level >= 10 ? 'd10' : (level >= 5 ? 'd8' : 'd6'));
    const inspMax = Math.max(1, mod(stats.CHA));
    resources.push({
      id: 'bardic_insp',
      name: `Bardic Inspiration / Cutting Words (${inspDie})`,
      max: inspMax,
      reset: level >= 5 ? 'short' : 'long'
    });
    resources.push({ id: 'free_reroll', name: 'Free 1d20 Reroll (Special)', max: 1, reset: 'long' });
    const lvl1Slots = level >= 3 ? 4 : (level === 2 ? 3 : 2);
    const lvl2Slots = level >= 4 ? 3 : (level === 3 ? 2 : 0);
    const lvl3Slots = level >= 6 ? 3 : (level === 5 ? 2 : 0);
    const lvl4Slots = level >= 9 ? 3 : (level === 8 ? 2 : (level === 7 ? 1 : 0));
    const lvl5Slots = level >= 10 ? 2 : (level === 9 ? 1 : 0);
    if (lvl1Slots) resources.push({ id: 'spell_1', name: 'Spell Slots – Level 1', max: lvl1Slots, reset: 'long' });
    if (lvl2Slots) resources.push({ id: 'spell_2', name: 'Spell Slots – Level 2', max: lvl2Slots, reset: 'long' });
    if (lvl3Slots) resources.push({ id: 'spell_3', name: 'Spell Slots – Level 3', max: lvl3Slots, reset: 'long' });
    if (lvl4Slots) resources.push({ id: 'spell_4', name: 'Spell Slots – Level 4', max: lvl4Slots, reset: 'long' });
    if (lvl5Slots) resources.push({ id: 'spell_5', name: 'Spell Slots – Level 5', max: lvl5Slots, reset: 'long' });
  }

  if (feats.includes('lucky')) {
    resources.push({ id: 'feat_lucky', name: 'Lucky Feat (Extra d20 reroll)', max: 3, reset: 'long' });
  }

  resources.forEach(r => {
    if (typeof dyn.res[r.id] !== 'number' || dyn.res[r.id] > r.max) {
      dyn.res[r.id] = r.max;
    }
  });

  // Passives calculation (for DM Mode & Sheet)
  const calcSkillBonus = (skillName, ability) => {
    const isProf = (base.skillProfs || []).includes(skillName);
    const isExp = (base.expertise || []).includes(skillName);
    const isPhysSkill = ['STR', 'DEX', 'CON'].includes(ability);
    const remarkableHalf = (base.classId === 'fighter' && base.subclass === 'Champion' && level >= 7) ? Math.ceil(prof / 2) : 0;
    const jackHalf = (base.classId === 'bard') ? Math.floor(prof / 2) : 0;
    const halfBonus = (!isProf && !isExp) ? (base.classId === 'bard' ? jackHalf : (isPhysSkill ? remarkableHalf : 0)) : 0;
    return mod(stats[ability]) + (isExp ? prof * 2 : (isProf ? prof : halfBonus));
  };

  const passivePerception = 10 + calcSkillBonus('Perception', 'WIS');
  const passiveInvestigation = 10 + calcSkillBonus('Investigation', 'INT');
  const passiveInsight = 10 + calcSkillBonus('Insight', 'WIS');

  // Dynamic Attacks & Actions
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
      note: `Slashing • ${fmtMod(strMod)} STR +2 Dueling${wBonus ? ` +${wBonus} Magic` : ''} • Crit on ${critRange}-20!`
    });
    actions.push({
      name: `Light Crossbow${wBonus ? ` +${wBonus}` : ''} (80/320 ft)`,
      atkBonus: dexMod + prof + wBonus,
      dmgDice: '1d8',
      dmgBonus: dexMod + wBonus,
      critRange,
      note: `Piercing • Loading, Two-Handed • Crit on ${critRange}-20`
    });
    actions.push({
      name: `Second Wind Heal`,
      healDice: '1d10',
      healBonus: level,
      note: `Bonus Action self-heal (1d10 + Fighter level ${level})`
    });
    actions.push({
      name: 'Shove / Grapple (Athletics)',
      skillBonus: strMod + prof,
      note: 'Replaces 1 attack • Contested check vs. target'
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
      note: `Psychic • 60 ft range${useSneak ? ` • includes ${sneakDiceCount}d6 Sneak Attack` : ' • without Sneak Attack'}`
    });
    actions.push({
      name: `Psychic Blade (Bonus Action)${useSneak ? ` + ${sneakDiceCount}d6 Sneak` : ''}`,
      atkBonus: dexMod + prof + wBonus,
      dmgDice: '1d4',
      extraDmgDice,
      dmgBonus: dexMod + wBonus,
      critRange,
      note: `Psychic • after attacking with main blade`
    });
    actions.push({
      name: `Standalone Sneak Attack (${sneakDiceCount}d6)`,
      dmgDice: `${sneakDiceCount}d6`,
      dmgBonus: 0,
      note: `Level ${level} Rogue • 1x/turn with Advantage or ally within 5 ft`
    });
  } else if (base.classId === 'monk') {
    const dexMod = mod(stats.DEX);
    const wisMod = mod(stats.WIS);
    const maDie = level >= 17 ? '1d10' : (level >= 11 ? '1d8' : (level >= 5 ? '1d6' : '1d4'));
    const staffDie = level >= 11 ? '1d8' : '1d6';
    const atkCount = level >= 5 ? 2 : 1;
    const astralOn = Boolean(dyn.toggles.astralArms);
    const kiDc = 8 + prof + wisMod;

    actions.push({
      name: `Quarterstaff${wBonus ? ` +${wBonus}` : ''}${atkCount > 1 ? ' (2x Extra Attack)' : ''}`,
      atkBonus: dexMod + prof + wBonus,
      dmgDice: staffDie,
      dmgBonus: dexMod + wBonus,
      critRange,
      note: `Bludgeoning (1-hand) • 1d8 two-handed • scales with Martial Arts`
    });
    actions.push({
      name: astralOn ? `Astral Unarmed Strike (10 ft • Force)` : `Unarmed Strike / Bonus Attack`,
      atkBonus: dexMod + prof + wBonus,
      dmgDice: maDie,
      dmgBonus: dexMod + wBonus,
      critRange,
      note: astralOn
        ? `Force damage • 10 ft reach • Martial Arts die (${maDie})`
        : `Bludgeoning • Bonus Action after attack, or 2x via Flurry of Blows (1 Ki)`
    });
    actions.push({
      name: `Summon Arms of the Astral Self (1 Ki • DC ${kiDc})`,
      dmgDice: '2d4',
      dmgBonus: 0,
      note: `Bonus Action • Enemies within 10 ft make DEX save (DC ${kiDc}) or take 2d4 Force damage`
    });
    actions.push({
      name: `Deflect Missiles (Reaction Reduction)`,
      healDice: '1d10',
      healBonus: dexMod + level,
      note: `Reduce ranged weapon damage by 1d10 + ${dexMod} DEX + ${level} Monk level`
    });
  } else if (base.classId === 'bard') {
    const dexMod = mod(stats.DEX);
    const chaMod = mod(stats.CHA);
    const inspDie = level >= 15 ? '1d12' : (level >= 10 ? '1d10' : (level >= 5 ? '1d8' : '1d6'));
    const spellDc = 8 + prof + chaMod;
    actions.push({
      name: `Rapier${wBonus ? ` +${wBonus}` : ''}`,
      atkBonus: dexMod + prof + wBonus,
      dmgDice: '1d8',
      dmgBonus: dexMod + wBonus,
      critRange,
      note: `Piercing • Finesse`
    });
    actions.push({
      name: `Vicious Mockery (Cantrip • WIS Save DC ${spellDc})`,
      dmgDice: `${level >= 17 ? 4 : (level >= 11 ? 3 : (level >= 5 ? 2 : 1))}d4`,
      dmgBonus: 0,
      note: `Psychic • Target has Disadvantage on its next attack roll`
    });
    actions.push({
      name: `Bardic Inspiration / Cutting Words (${inspDie})`,
      dmgDice: inspDie,
      dmgBonus: 0,
      note: `Bonus Action buff for an ally, or Reaction penalty (Cutting Words) for an enemy`
    });
    actions.push({
      name: `Healing Word (Lvl 1 Spell • Bonus Action)`,
      healDice: '1d4',
      healBonus: chaMod,
      note: `60 ft range • Uses 1 Level 1+ Spell Slot`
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
        note: 'Bonus Action attack while in Frenzy Rage'
      });
    }
  } else {
    const bestMod = Math.max(mod(stats.STR), mod(stats.DEX));
    actions.push({
      name: `Standard Weapon Attack${wBonus ? ` +${wBonus}` : ''}`,
      atkBonus: bestMod + prof + wBonus,
      dmgDice: '1d8',
      dmgBonus: bestMod + wBonus,
      critRange,
      note: 'Basic attack using highest physical modifier'
    });
  }

  const autoFeatures = [];
  if (base.classId === 'fighter') {
    if (level >= 5) autoFeatures.push('<b>Extra Attack (Lvl 5+):</b> Attack twice (3x at lvl 11, 4x at lvl 20) whenever you take the Attack action.');
    if (level >= 7) autoFeatures.push(`<b>Remarkable Athlete (Lvl 7+):</b> +${Math.ceil(prof / 2)} to non-proficient STR/DEX/CON checks and Initiative.`);
    if (level >= 9) autoFeatures.push('<b>Indomitable (Lvl 9+):</b> Reroll a failed Saving Throw.');
    if (extraStyles.length) autoFeatures.push(`<b>Extra Fighting Style:</b> ${extraStyles.join(', ')}.`);
  } else if (base.classId === 'rogue') {
    const psiDie = level >= 17 ? 'd12' : (level >= 11 ? 'd10' : (level >= 5 ? 'd8' : 'd6'));
    autoFeatures.push(`<b>Sneak Attack (Lvl ${level}):</b> ${Math.ceil(level / 2)}d6 extra damage once per turn.`);
    autoFeatures.push(`<b>Psionic Energy Dice (Lvl ${level}):</b> ${prof * 2}x ${psiDie} per Long Rest.`);
    if (level >= 5) autoFeatures.push('<b>Uncanny Dodge (Lvl 5+):</b> Use your Reaction to halve damage from a visible attacker.');
    if (level >= 7) autoFeatures.push('<b>Evasion (Lvl 7+):</b> Take 0 damage on a successful DEX save for half damage, and half damage on a failure.');
    if (level >= 9) autoFeatures.push('<b>Soul Blades (Lvl 9+):</b> <i>Homing Strikes</i> & <i>Psychic Teleportation</i>.');
  } else if (base.classId === 'monk') {
    const maDie = level >= 17 ? '1d10' : (level >= 11 ? '1d8' : (level >= 5 ? '1d6' : '1d4'));
    autoFeatures.push(`<b>Martial Arts & Ki (Lvl ${level}):</b> Unarmed damage is <b>${maDie}</b>, you have <b>${level} Ki Points</b>, and <b>${speedNum} ft</b> movement speed.`);
    if (level >= 4) autoFeatures.push('<b>Slow Fall (Lvl 4+):</b> Use your Reaction to reduce falling damage by ' + (level * 5) + ' HP.');
    if (level >= 5) autoFeatures.push('<b>Extra Attack & Stunning Strike (Lvl 5+):</b> 2 attacks per Attack action + spend 1 Ki on a hit to force a CON save against Stunned!');
    if (level >= 6) autoFeatures.push('<b>Visage of the Astral Self (Lvl 6+):</b> 1 Ki for Astral Sight (120 ft darkvision through magical darkness), Wisdom of Spirit (Advantage on Insight/Intimidation), & Word of Spirit.');
    if (level >= 7) autoFeatures.push('<b>Evasion & Stillness of Mind (Lvl 7+):</b> 0 damage on successful DEX saves + spend an Action to end Charmed or Frightened.');
  } else if (base.classId === 'bard') {
    const inspDie = level >= 15 ? 'd12' : (level >= 10 ? 'd10' : (level >= 5 ? 'd8' : 'd6'));
    autoFeatures.push(`<b>Bardic Inspiration (Lvl ${level}):</b> Die is <b>${inspDie}</b> (${level >= 5 ? 'recharges on Short and Long Rests!' : 'recharges on a Long Rest'}).`);
    if (level >= 6) autoFeatures.push('<b>Additional Magical Secrets (Lvl 6+):</b> Learn 2 extra spells from any class spell list!');
  } else if (base.classId === 'barbarian') {
    if (level >= 5) autoFeatures.push('<b>Extra Attack & Fast Movement (Lvl 5+):</b> 2 attacks per Attack action and +10 ft movement speed.');
    if (level >= 6) autoFeatures.push('<b>Mindless Rage (Lvl 6+):</b> Immune to Charmed and Frightened while raging.');
    if (level >= 7) autoFeatures.push('<b>Feral Instinct (Lvl 7+):</b> Advantage on Initiative rolls.');
  }

  feats.forEach(fid => {
    const fObj = FEAT_CATALOG.find(x => x.id === fid);
    if (fObj) autoFeatures.push(`<b>Feat – ${fObj.name}:</b> ${fObj.desc}`);
  });

  const saveDcDisplay = base.classId === 'monk'
    ? `Ki DC ${8 + prof + mod(stats.WIS)}`
    : (base.classId === 'bard' ? `Spell DC ${8 + prof + mod(stats.CHA)}` : '—');

  return {
    id, base, dyn,
    computed: {
      level, stats, prof, maxHp, ac, init, speed: `${speedNum} ft`,
      hitDie: `d${base.hitDie}`, maxHitDice: level, critRange, saveProfs,
      resources, actions, feats, autoFeatures,
      spellSaveDc: 8 + prof + mod(stats.CHA),
      spellAtkBonus: prof + mod(stats.CHA),
      saveDcDisplay,
      passivePerception,
      passiveInvestigation,
      passiveInsight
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

// ==========================================
// APP MODE SWITCHER (PLAYER vs DM MODE)
// ==========================================
function setAppMode(mode) {
  STATE.appMode = mode;
  saveState();
  const isDm = mode === 'dm';

  document.getElementById('btnAppModePlayer').classList.toggle('active', !isDm);
  document.getElementById('btnAppModeDm').classList.toggle('active', isDm);

  document.getElementById('playerHeaderIdentity').style.display = isDm ? 'none' : 'flex';
  document.getElementById('playerHeaderControls').style.display = isDm ? 'none' : 'flex';
  document.getElementById('dmHeaderIdentity').style.display = isDm ? 'flex' : 'none';

  document.getElementById('playerToolbar').style.display = isDm ? 'none' : 'block';
  document.getElementById('dmToolbar').style.display = isDm ? 'block' : 'none';

  document.getElementById('playerMain').style.display = isDm ? 'none' : 'block';
  document.getElementById('dmMain').style.display = isDm ? 'block' : 'none';

  if (isDm) {
    document.body.className = 'dm-active';
    renderDmMode();
  } else {
    renderCharacter();
  }
}

document.getElementById('btnAppModePlayer').onclick = () => setAppMode('player');
document.getElementById('btnAppModeDm').onclick = () => setAppMode('dm');

// Player Tabs
const TABS = ['char', 'bag', 'dice', 'party', 'rules'];
function switchTab(target) {
  TABS.forEach(t => {
    document.getElementById(`tab-${t}`).classList.toggle('active', t === target);
    document.getElementById(`view-${t}`).style.display = (t === target) ? 'block' : 'none';
  });
}
TABS.forEach(t => document.getElementById(`tab-${t}`).onclick = () => switchTab(t));

// DM Tabs
const DM_TABS = ['overview', 'secret', 'ref', 'notes'];
function switchDmTab(target) {
  DM_TABS.forEach(t => {
    document.getElementById(`dmtab-${t}`).classList.toggle('active', t === target);
    document.getElementById(`dmview-${t}`).style.display = (t === target) ? 'block' : 'none';
  });
}
DM_TABS.forEach(t => document.getElementById(`dmtab-${t}`).onclick = () => switchDmTab(t));

// Playstyle Toggle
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
  showToast('💻 Digital Dice mode active');
};
document.getElementById('btnPlayPhysical').onclick = () => {
  STATE.playStyle = 'physical';
  saveState();
  updatePlayStyleButtons();
  renderCharacter();
  showToast('🎲 Physical Dice mode active');
};

// ==========================================
// UNIVERSAL INFO MODAL (SKILLS, SPELLS, FEATURES, CONDITIONS)
// ==========================================
function closeInfoModal() {
  document.getElementById('infoModal').style.display = 'none';
}
document.getElementById('infoModal').onclick = (e) => {
  if (e.target.id === 'infoModal') closeInfoModal();
};

function openSkillInfoModal(skillName, ability, totalBonus) {
  const { base, computed } = getCharData();
  const info = SKILL_DETAILS[skillName] || {
    summary: `Ability check using ${ability}.`,
    compare: '',
    examples: []
  };

  const isProf = (base.skillProfs || []).includes(skillName);
  const isExp = (base.expertise || []).includes(skillName);
  const abMod = mod(computed.stats[ability]);
  const profPart = isExp
    ? `Expertise (${fmtMod(computed.prof * 2)})`
    : (isProf ? `Proficient (${fmtMod(computed.prof)})` : `Not Proficient (${fmtMod(totalBonus - abMod)})`);

  document.getElementById('infoModalContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px">
      <div>
        <div class="label" style="color:var(--gold)">SKILL REFERENCE • ${ability}</div>
        <h2>${skillName} (${fmtMod(totalBonus)})</h2>
        <div class="small">${ability} (${fmtMod(abMod)}) + ${profPart}</div>
      </div>
      <button id="btnCloseInfoModal" style="padding:5px 10px">✕</button>
    </div>

    <div class="rule-item"><b>What It Does:</b> ${info.summary}</div>
    ${info.compare ? `<div class="rule-item"><b>Key Distinction:</b> ${info.compare}</div>` : ''}

    ${info.examples && info.examples.length ? `
      <div class="label" style="margin:10px 0 6px">Common Examples &amp; Typical DCs</div>
      ${info.examples.map(ex => `
        <div class="dc-example-row">
          <b style="color:var(--gold);min-width:52px">${ex.dc}</b>
          <span style="flex:1">${ex.text}</span>
        </div>
      `).join('')}
    ` : ''}

    <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
      <button class="primary" style="flex:1" id="btnSkillModalRollNorm">🎲 Roll Normal (${fmtMod(totalBonus)})</button>
      <button style="flex:1" id="btnSkillModalRollAdv">⬆️ Advantage</button>
      <button style="flex:1" id="btnSkillModalRollDis">⬇️ Disadvantage</button>
    </div>
  `;

  document.getElementById('infoModal').style.display = 'flex';
  document.getElementById('btnCloseInfoModal').onclick = closeInfoModal;

  const rollWithMode = (mode) => {
    const prevMode = DICE_MODE;
    DICE_MODE = mode;
    closeInfoModal();
    handleD20Click(`${skillName} (${ability})`, totalBonus);
    DICE_MODE = prevMode;
  };
  document.getElementById('btnSkillModalRollNorm').onclick = () => rollWithMode('norm');
  document.getElementById('btnSkillModalRollAdv').onclick = () => rollWithMode('adv');
  document.getElementById('btnSkillModalRollDis').onclick = () => rollWithMode('dis');
}

function findSpellEntry(spellStr) {
  const lower = spellStr.toLowerCase();
  for (const [key, data] of Object.entries(SPELL_CATALOG)) {
    if (lower.includes(key)) return data;
  }
  const slotMatch = lower.match(/lvl\s*(\d)/);
  const slotLevel = slotMatch ? parseInt(slotMatch[1], 10) : (lower.includes('cantrip') ? 0 : 1);
  return {
    name: spellStr.split('(')[0].replace(/^(Cantrip|Lvl\s*\d):\s*/i, '').trim() || spellStr,
    level: slotLevel === 0 ? 'Cantrip' : `Level ${slotLevel} Spell`,
    castingTime: lower.includes('bonus') ? '1 Bonus Action' : (lower.includes('reaction') ? '1 Reaction' : '1 Action'),
    range: 'See spell text',
    components: 'V, S',
    duration: lower.includes('conc') ? 'Concentration, up to 1 minute' : 'Instantaneous',
    concentration: lower.includes('conc'),
    slotLevel,
    save: lower.includes('save') ? 'See description' : 'None / Attack Roll',
    damage: 'See notes',
    desc: spellStr,
    higher: ''
  };
}

function openSpellInfoModal(spellStr) {
  const { dyn, computed } = getCharData();
  const sp = findSpellEntry(spellStr);
  const slotId = sp.slotLevel > 0 ? `spell_${sp.slotLevel}` : null;
  const slotsLeft = slotId && typeof dyn.res[slotId] === 'number' ? dyn.res[slotId] : null;

  document.getElementById('infoModalContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:6px">
      <div>
        <div class="label" style="color:var(--gold)">${sp.level} ${sp.concentration ? '• CONCENTRATION' : ''}</div>
        <h2>${sp.name}</h2>
        <div class="small">Spell Save DC <b>${computed.spellSaveDc}</b> • Spell Attack <b>${fmtMod(computed.spellAtkBonus)}</b></div>
      </div>
      <button id="btnCloseInfoModal" style="padding:5px 10px">✕</button>
    </div>

    <div class="info-meta-grid">
      <div><span class="muted">Casting Time:</span> <b>${sp.castingTime}</b></div>
      <div><span class="muted">Range:</span> <b>${sp.range}</b></div>
      <div><span class="muted">Components:</span> <b>${sp.components}</b></div>
      <div><span class="muted">Duration:</span> <b>${sp.duration}</b></div>
      <div><span class="muted">Save / Check:</span> <b>${sp.save}</b></div>
      <div><span class="muted">Effect:</span> <b>${sp.damage}</b></div>
    </div>

    <div class="rule-item"><b>Description:</b> ${sp.desc}</div>
    ${sp.higher ? `<div class="rule-item"><b>At Higher Levels:</b> ${sp.higher}</div>` : ''}

    <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
      ${sp.slotLevel === 0 ? `
        <button class="primary" style="flex:1" id="btnCastSpellAction">✨ Cast Cantrip (No Slot Cost)</button>
      ` : `
        <button class="primary" style="flex:1" id="btnCastSpellAction">
          ✨ Cast &amp; Use Lvl ${sp.slotLevel} Slot ${slotsLeft !== null ? `(${slotsLeft} left)` : ''}
        </button>
      `}
      <button id="btnCancelSpellModal">Close</button>
    </div>
  `;

  document.getElementById('infoModal').style.display = 'flex';
  document.getElementById('btnCloseInfoModal').onclick = closeInfoModal;
  document.getElementById('btnCancelSpellModal').onclick = closeInfoModal;

  document.getElementById('btnCastSpellAction').onclick = () => {
    if (slotId && typeof dyn.res[slotId] === 'number') {
      if (dyn.res[slotId] <= 0) {
        showToast(`⚠️ No Level ${sp.slotLevel} Spell Slots remaining!`);
        return;
      }
      dyn.res[slotId] -= 1;
    }
    if (sp.concentration) {
      dyn.concentrating = true;
    }
    saveState();
    renderCharacter();
    closeInfoModal();
    showToast(`✨ Cast ${sp.name}${sp.concentration ? ' (Concentration active!)' : ''}`);
  };
}

function openResourceInfoModal(resId, resName) {
  const info = RESOURCE_DETAILS[resId] || {
    title: resName,
    tag: 'Class Feature / Spell Slots',
    desc: 'Tap the circular pips next to this resource to track uses expended and recovered.'
  };
  document.getElementById('infoModalContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px">
      <div>
        <div class="label" style="color:var(--gold)">${info.tag}</div>
        <h2>${info.title}</h2>
      </div>
      <button id="btnCloseInfoModal" style="padding:5px 10px">✕</button>
    </div>
    <div class="rule-item">${info.desc}</div>
    <div style="text-align:right;margin-top:12px">
      <button class="primary" id="btnOkResModal">Got it</button>
    </div>
  `;
  document.getElementById('infoModal').style.display = 'flex';
  document.getElementById('btnCloseInfoModal').onclick = closeInfoModal;
  document.getElementById('btnOkResModal').onclick = closeInfoModal;
}

function openConditionInfoModal(condObj) {
  document.getElementById('infoModalContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px">
      <div>
        <div class="label" style="color:var(--bad)">5E CONDITION RULES</div>
        <h2>${condObj.name}</h2>
      </div>
      <button id="btnCloseInfoModal" style="padding:5px 10px">✕</button>
    </div>
    <div class="rule-item">${condObj.desc}</div>
    <div style="text-align:right;margin-top:12px">
      <button class="primary" id="btnOkCondModal">Close</button>
    </div>
  `;
  document.getElementById('infoModal').style.display = 'flex';
  document.getElementById('btnCloseInfoModal').onclick = closeInfoModal;
  document.getElementById('btnOkCondModal').onclick = closeInfoModal;
}

// Character dropdown + avatar fallback
const charSelect = document.getElementById('charSelect');
function rebuildCharDropdown() {
  const all = getAllBaseChars();
  charSelect.innerHTML = Object.entries(all).map(([k, c]) => `<option value="${k}">${c.name}</option>`).join('');
  if (!all[STATE.activeChar]) STATE.activeChar = 'sam';
  charSelect.value = STATE.activeChar;
}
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

document.getElementById('btnInspire').onclick = () => {
  const { dyn } = getCharData();
  dyn.inspired = !dyn.inspired;
  saveState();
  renderCharacter();
  showToast(dyn.inspired ? '✦ Heroic Inspiration active!' : 'Heroic Inspiration spent');
};

document.getElementById('btnPersona').onclick = () => {
  const { dyn } = getCharData();
  dyn.persona = dyn.persona === 'dimio' ? 'exaltio' : 'dimio';
  saveState();
  renderCharacter();
  showToast(dyn.persona === 'dimio'
    ? '🌑 Dimio Infelix active! (CON Save proficiency enabled)'
    : '🎭 Exaltio Felix active! (CHA Save proficiency enabled)');
};

document.getElementById('btnConcentrate').onclick = () => {
  const { dyn } = getCharData();
  dyn.concentrating = !dyn.concentrating;
  saveState();
  renderCharacter();
  showToast(dyn.concentrating ? '🔮 Spell Concentration active' : 'Concentration ended');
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
  showToast('New turn: Action, Bonus Action & Reaction ready!');
};

// ==========================================
// RENDER PLAYER CHARACTER SHEET
// ==========================================
function renderCharacter() {
  rebuildCharDropdown();
  const { base, dyn, computed } = getCharData();

  if (STATE.appMode === 'dm') {
    document.body.className = 'dm-active';
    renderDmMode();
    return;
  }

  let themeClass = `theme-${base.theme || 'sam'}`;
  if (base.classId === 'bard' && dyn.persona === 'dimio') themeClass = 'theme-bard-dimio';
  document.body.className = themeClass;
  updatePlayStyleButtons();

  const personaBtn = document.getElementById('btnPersona');
  if (base.classId === 'bard') {
    personaBtn.style.display = 'inline-flex';
    const isDimio = dyn.persona === 'dimio';
    personaBtn.textContent = isDimio ? '🌑 Dimio Infelix' : '🎭 Exaltio Felix';
    personaBtn.classList.toggle('dimio', isDimio);
    document.getElementById('charTitle').textContent = isDimio ? 'Dimio Infelix' : 'Exaltio Felix';
  } else {
    personaBtn.style.display = 'none';
    document.getElementById('charTitle').textContent = base.name;
  }

  document.getElementById('charSub').textContent = `Level ${computed.level} ${base.species} (${base.subclass} ${base.classId[0].toUpperCase() + base.classId.slice(1)})`;
  avatarEl.src = base.avatar || 'icon.svg';

  document.getElementById('btnInspire').classList.toggle('active', Boolean(dyn.inspired));
  document.getElementById('btnConcentrate').classList.toggle('conc-on', Boolean(dyn.concentrating));

  document.querySelectorAll('[data-turn]').forEach(btn => {
    btn.classList.toggle('used', Boolean(dyn.turnUsed[btn.dataset.turn]));
  });

  document.getElementById('btnLevelDown').style.display = dyn.levelHistory.length > 0 ? 'inline-flex' : 'none';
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

  const featNames = computed.feats.map(fid => FEAT_CATALOG.find(x => x.id === fid)?.name || fid);
  document.getElementById('featsSummaryTxt').textContent = featNames.length ? `Feats: ${featNames.join(', ')}` : '';

  const isPhys = STATE.playStyle === 'physical';
  const astralStrSwap = base.classId === 'monk' && Boolean(dyn.toggles.astralArms);
  const abGrid = document.getElementById('abilityGrid');
  abGrid.innerHTML = Object.entries(computed.stats).map(([ab, sc]) => {
    const effectiveScore = (ab === 'STR' && astralStrSwap) ? computed.stats.WIS : sc;
    const m = mod(effectiveScore);
    const tag = (ab === 'STR' && astralStrSwap) ? ' (WIS)' : '';
    return `<div class="ab-box" data-ab="${ab}${tag}" data-mod="${m}">
      <div class="ab-name">${ab}${tag}</div>
      <div class="ab-mod">${fmtMod(m)}</div>
      <div class="ab-score">${sc}${isPhys ? ` • d20${fmtMod(m)}` : ''}</div>
    </div>`;
  }).join('');
  abGrid.querySelectorAll('.ab-box').forEach(box => {
    box.onclick = () => {
      handleD20Click(`${box.dataset.ab} Check`, parseInt(box.dataset.mod, 10));
    };
  });

  // Saving Throws & 18 Skills with ⓘ Info Modal
  const savesGrid = document.getElementById('savesGrid');
  savesGrid.innerHTML = Object.entries(computed.stats).map(([ab, sc]) => {
    const isProf = computed.saveProfs.includes(ab);
    const effectiveScore = (ab === 'STR' && astralStrSwap) ? computed.stats.WIS : sc;
    const bonus = mod(effectiveScore) + (isProf ? computed.prof : 0);
    return `<button class="skill-btn ${isProf ? 'prof' : ''}" data-slabel="${ab} Save" data-sbonus="${bonus}">
      <span>${isProf ? '★ ' : ''}${ab} Save</span><b>${fmtMod(bonus)}</b>
    </button>`;
  }).join('');

  const remarkableHalf = (base.classId === 'fighter' && base.subclass === 'Champion' && computed.level >= 7)
    ? Math.ceil(computed.prof / 2)
    : 0;
  const jackHalf = (base.classId === 'bard') ? Math.floor(computed.prof / 2) : 0;

  const skillsGrid = document.getElementById('skillsGrid');
  skillsGrid.innerHTML = ALL_SKILLS.map(sk => {
    const isProf = (base.skillProfs || []).includes(sk.name);
    const isExp = (base.expertise || []).includes(sk.name);
    const isPhysSkill = ['STR', 'DEX', 'CON'].includes(sk.ab);
    const halfBonus = (!isProf && !isExp) ? (base.classId === 'bard' ? jackHalf : (isPhysSkill ? remarkableHalf : 0)) : 0;
    const effectiveScore = (sk.ab === 'STR' && astralStrSwap) ? computed.stats.WIS : computed.stats[sk.ab];
    const bonus = mod(effectiveScore) + (isExp ? computed.prof * 2 : (isProf ? computed.prof : halfBonus));
    return `
      <div class="skill-row-wrap ${isProf || isExp ? 'prof' : ''}">
        <button class="skill-roll-area" data-slabel="${sk.name} (${sk.ab})" data-sbonus="${bonus}">
          <span>${isExp ? '★★ ' : (isProf ? '★ ' : '')}${sk.name} <span class="muted">(${sk.ab})</span></span>
          <b>${fmtMod(bonus)}</b>
        </button>
        <button class="info-btn" data-skinfo="${sk.name}" data-skab="${sk.ab}" data-skbonus="${bonus}" title="What does ${sk.name} do?">ⓘ</button>
      </div>
    `;
  }).join('');

  document.querySelectorAll('[data-slabel]').forEach(btn => {
    btn.onclick = () => {
      handleD20Click(btn.dataset.slabel, parseInt(btn.dataset.sbonus, 10));
    };
  });
  document.querySelectorAll('[data-skinfo]').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      openSkillInfoModal(btn.dataset.skinfo, btn.dataset.skab, parseInt(btn.dataset.skbonus, 10));
    };
  });

  // Resources with ⓘ Info Modal
  const resList = document.getElementById('resourcesList');
  resList.innerHTML = computed.resources.map(r => {
    const rem = dyn.res[r.id] ?? r.max;
    const pips = Array.from({ length: r.max }, (_, i) => `<div class="pip ${i >= rem ? 'used' : ''}" data-idx="${i}"></div>`).join('');
    return `<div class="res-item">
      <div style="display:flex;align-items:center;gap:8px;flex:1">
        <button class="info-btn" data-resinfo="${r.id}" data-resname="${r.name}" title="Feature details">ⓘ</button>
        <div>
          <div style="font-weight:700;font-size:13px">${r.name}</div>
          <div class="small">Recharges on ${r.reset === 'short' ? 'Short Rest' : 'Long Rest'}</div>
        </div>
      </div>
      <div class="pips" data-rid="${r.id}" data-max="${r.max}">${pips}</div>
    </div>`;
  }).join('');

  resList.querySelectorAll('[data-resinfo]').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      openResourceInfoModal(btn.dataset.resinfo, btn.dataset.resname);
    };
  });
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

  // Spellbook with ⓘ Info Modal
  const spellPanel = document.getElementById('spellbookPanel');
  if (base.classId === 'bard' || (dyn.spells && dyn.spells.length > 0)) {
    spellPanel.style.display = 'block';
    document.getElementById('spellStatsTxt').textContent = `Spell Save DC ${computed.spellSaveDc} • Spell Attack ${fmtMod(computed.spellAtkBonus)}`;
    const spellList = document.getElementById('spellList');
    spellList.innerHTML = dyn.spells.map((sp, idx) => {
      const isConc = sp.toLowerCase().includes('conc');
      return `
        <div class="gear-item">
          <div style="display:flex;align-items:center;gap:8px;flex:1">
            <button class="info-btn" data-spinfo="${idx}" title="Spell description & casting">ⓘ</button>
            <span>${sp}${isConc ? '<span class="conc-pill">CONC</span>' : ''}</span>
          </div>
          <button style="padding:3px 8px;font-size:11px;color:#9ab0c7" data-spdel="${idx}">✕</button>
        </div>
      `;
    }).join('');
    spellList.querySelectorAll('[data-spinfo]').forEach(btn => {
      btn.onclick = () => openSpellInfoModal(dyn.spells[parseInt(btn.dataset.spinfo, 10)]);
    });
    spellList.querySelectorAll('[data-spdel]').forEach(btn => {
      btn.onclick = () => {
        dyn.spells.splice(parseInt(btn.dataset.spdel, 10), 1);
        saveState();
        renderCharacter();
      };
    });
  } else {
    spellPanel.style.display = 'none';
  }

  // Combat Toggles
  const togglesWrap = document.getElementById('actionTogglesWrap');
  const toggleBtns = [];
  if (base.classId === 'rogue') {
    toggleBtns.push(`<button class="toggle-pill ${dyn.toggles.sneakAttack ? 'on' : ''}" data-tog="sneakAttack">🗡️ +${Math.ceil(computed.level / 2)}d6 Sneak Attack</button>`);
  }
  if (base.classId === 'monk') {
    toggleBtns.push(`<button class="toggle-pill ${dyn.toggles.astralArms ? 'on' : ''}" data-tog="astralArms">👻 Arms of the Astral Self (10 ft • WIS)</button>`);
  }
  if (base.classId === 'barbarian') {
    toggleBtns.push(`<button class="toggle-pill ${dyn.toggles.rageActive ? 'on' : ''}" data-tog="rageActive">🔥 Rage Mode</button>`);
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
      physHint = `🎲 Roll d20 ${fmtMod(a.atkBonus)}  |  Damage: ${dmgStr}`;
    } else if (a.healDice) {
      badge = `${a.healDice}${fmtMod(a.healBonus)}`;
      physHint = `🎲 Roll ${a.healDice}${fmtMod(a.healBonus)}`;
    } else if (typeof a.skillBonus === 'number') {
      badge = `Check ${fmtMod(a.skillBonus)}`;
      physHint = `🎲 Roll d20 ${fmtMod(a.skillBonus)}`;
    } else {
      badge = a.dmgDice;
      physHint = `🎲 Roll ${a.dmgDice}`;
    }
    return `<button class="act-btn" data-aidx="${idx}">
      <div>
        <div style="font-weight:700">${a.name}</div>
        <div class="small">${a.note}</div>
        ${isPhys ? `<div class="phys-formula">${physHint}</div>` : ''}
      </div>
      <div class="act-meta">${isPhys ? '🧮 Calc' : badge}</div>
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

  renderInventory();
  renderParty();

  document.getElementById('charProfileBox').innerHTML = `<div class="label" style="margin-bottom:8px">${base.name} – Personality &amp; Roleplay</div>` +
    (base.profile || []).map(n => `<div class="rule-item">${n}</div>`).join('');
  document.getElementById('charNotesBox').innerHTML = `<div class="label" style="margin-bottom:8px">${base.name} – Class Features, Level-Ups &amp; Proficiencies</div>` +
    [...computed.autoFeatures, ...(base.notes || [])].map(n => `<div class="rule-item">${n}</div>`).join('');
}

document.getElementById('btnAddSpell').onclick = () => {
  const inp = document.getElementById('newSpellInput');
  const val = inp.value.trim();
  if (!val) return;
  const { dyn } = getCharData();
  dyn.spells.push(val);
  inp.value = '';
  saveState();
  renderCharacter();
  showToast('Spell added to spellbook');
};

// ==========================================
// RENDER DM MODE
// ==========================================
function renderDmMode() {
  const allChars = getAllBaseChars();

  // 1. Party Cheat-Sheet (Active Hero + Active Party Companions)
  const heroIds = new Set([STATE.activeChar, ...STATE.party.filter(m => m.heroId).map(m => m.heroId)]);
  const partyCardsHtml = Array.from(heroIds).filter(id => allChars[id]).map(hid => {
    const c = getCharData(hid);
    return `
      <div class="dm-hero-card">
        <div style="display:flex;align-items:center;gap:9px">
          <img src="${c.base.avatar || 'icon.svg'}" onerror="this.src='icon.svg'" class="party-avatar" alt="">
          <div style="min-width:0;flex:1">
            <b style="font-size:14px">${c.base.name}</b>
            <div class="small">Lvl ${c.computed.level} ${c.base.subclass}</div>
          </div>
          <b style="color:${c.dyn.hp <= c.computed.maxHp * 0.3 ? '#f87171' : '#6ee7b7'}">${c.dyn.hp}/${c.computed.maxHp} HP</b>
        </div>
        <div class="dm-stat-row">
          <div class="dm-mini-stat"><span>Armor Class</span><b>AC ${c.computed.ac}</b></div>
          <div class="dm-mini-stat"><span>Initiative</span><b>${fmtMod(c.computed.init)}</b></div>
          <div class="dm-mini-stat"><span>Save DC</span><b>${c.computed.saveDcDisplay}</b></div>
          <div class="dm-mini-stat"><span>Pass. Percep</span><b>${c.computed.passivePerception}</b></div>
          <div class="dm-mini-stat"><span>Pass. Invest</span><b>${c.computed.passiveInvestigation}</b></div>
          <div class="dm-mini-stat"><span>Pass. Insight</span><b>${c.computed.passiveInsight}</b></div>
        </div>
      </div>
    `;
  }).join('');
  document.getElementById('dmPartyGrid').innerHTML = partyCardsHtml || '<div class="small">No party heroes selected.</div>';

  // 2. Initiative & Combat Tracker
  document.getElementById('dmRoundBadge').textContent = `Round ${STATE.dm.round || 1}`;
  const initList = document.getElementById('dmInitList');
  if (!STATE.dm.combatants.length) {
    initList.innerHTML = '<div class="small">No combatants in initiative yet. Tap <b>Load Party</b> or add monsters above.</div>';
  } else {
    initList.innerHTML = STATE.dm.combatants.map((c, idx) => {
      const isTurn = (STATE.dm.activeTurn % STATE.dm.combatants.length) === idx;
      let curHp = c.hp;
      let maxHp = c.maxHp;
      let ac = c.ac;
      if (c.heroId && allChars[c.heroId]) {
        const hd = getCharData(c.heroId);
        curHp = hd.dyn.hp;
        maxHp = hd.computed.maxHp;
        ac = hd.computed.ac;
      }
      return `
        <div class="party-card ${isTurn ? 'active-turn' : ''} ${c.heroId ? 'hero-linked' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="pill" style="min-width:44px;padding:3px 6px"><span>INIT</span><b>${c.init}</b></span>
              <div>
                <b style="font-size:15px">${c.name}</b> ${isTurn ? '<span class="conc-pill">ACTIVE TURN</span>' : ''}
                <div class="small">AC ${ac}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">
              <button class="dmg" style="padding:4px 8px" data-dmhp="${idx}" data-d="-5">-5</button>
              <button class="dmg" style="padding:4px 8px" data-dmhp="${idx}" data-d="-1">-1</button>
              <b style="min-width:54px;text-align:center">${curHp}/${maxHp}</b>
              <button class="heal" style="padding:4px 8px" data-dmhp="${idx}" data-d="1">+1</button>
              <button class="heal" style="padding:4px 8px" data-dmhp="${idx}" data-d="5">+5</button>
              <button style="padding:4px 8px;color:#9ab0c7" data-dmdel="${idx}">✕</button>
            </div>
          </div>
          <div class="cond-row">
            ${CONDITIONS.map(cond => `<span class="cond-chip ${(c.conds || []).includes(cond) ? 'on' : ''}" data-dmcidx="${idx}" data-dmcond="${cond}">${cond}</span>`).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  initList.querySelectorAll('[data-dmhp]').forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.dataset.dmhp, 10);
      const d = parseInt(btn.dataset.d, 10);
      const comb = STATE.dm.combatants[idx];
      if (comb.heroId && allChars[comb.heroId]) {
        const hd = getCharData(comb.heroId);
        hd.dyn.hp = Math.max(0, Math.min(hd.computed.maxHp, hd.dyn.hp + d));
      } else {
        comb.hp = Math.max(0, Math.min(comb.maxHp, comb.hp + d));
      }
      saveState();
      renderDmMode();
    };
  });

  initList.querySelectorAll('[data-dmdel]').forEach(btn => {
    btn.onclick = () => {
      STATE.dm.combatants.splice(parseInt(btn.dataset.dmdel, 10), 1);
      saveState();
      renderDmMode();
    };
  });

  initList.querySelectorAll('[data-dmcond]').forEach(chip => {
    chip.onclick = () => {
      const comb = STATE.dm.combatants[parseInt(chip.dataset.dmcidx, 10)];
      comb.conds = comb.conds || [];
      const cond = chip.dataset.dmcond;
      if (comb.conds.includes(cond)) comb.conds = comb.conds.filter(x => x !== cond);
      else comb.conds.push(cond);
      saveState();
      renderDmMode();
    };
  });

  // 3. Secret Roll Log Dropdown & List
  const whoSel = document.getElementById('dmSecretWho');
  const heroOptions = Array.from(heroIds).filter(id => allChars[id]).map(id => `<option value="${allChars[id].name}">${allChars[id].name}</option>`).join('');
  whoSel.innerHTML = `${heroOptions}<option value="Enemy / NPC">Enemy / NPC</option><option value="Environment / Trap">Environment / Trap</option>`;

  document.getElementById('dmSecretList').innerHTML = STATE.dm.secretRolls.map((r, idx) => {
    let outcomeBadge = '';
    if (typeof r.dc === 'number' && !isNaN(r.dc)) {
      const passed = r.roll >= r.dc;
      outcomeBadge = `<span style="color:${passed ? '#3ad7a4' : '#f87171'};font-weight:800">vs DC ${r.dc} (${passed ? 'PASS' : 'FAIL'})</span>`;
    }
    return `
      <div class="log-row" style="align-items:center">
        <div>
          <span class="muted">${r.t}</span> • <b>${r.who}</b> — ${r.skill || 'Secret Check'}
          ${r.note ? `<div class="small" style="color:#cfe0f3">${r.note}</div>` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0">
          <div style="text-align:right">
            <b style="color:var(--gold);font-size:14px">Rolled: ${r.roll}</b>
            <div style="font-size:11px">${outcomeBadge}</div>
          </div>
          <button style="padding:3px 7px;font-size:11px;color:#9ab0c7" data-secdel="${idx}">✕</button>
        </div>
      </div>
    `;
  }).join('') || '<div class="small">No physical secret rolls recorded yet.</div>';

  document.querySelectorAll('[data-secdel]').forEach(b => {
    b.onclick = () => {
      STATE.dm.secretRolls.splice(parseInt(b.dataset.secdel, 10), 1);
      saveState();
      renderDmMode();
    };
  });

  // 4. Conditions Grid
  const condGrid = document.getElementById('dmConditionsGrid');
  condGrid.innerHTML = CONDITIONS_5E.map((c, idx) => `
    <button class="dm-cond-btn" data-dmcondinfo="${idx}">
      <b>${c.name}</b>
      <span style="color:#67b7ff">ⓘ</span>
    </button>
  `).join('');
  condGrid.querySelectorAll('[data-dmcondinfo]').forEach(btn => {
    btn.onclick = () => openConditionInfoModal(CONDITIONS_5E[parseInt(btn.dataset.dmcondinfo, 10)]);
  });

  // 5. Session Scratchpad
  const pad = document.getElementById('dmScratchpad');
  if (pad.value !== STATE.dm.scratchpad) pad.value = STATE.dm.scratchpad;
}

document.getElementById('btnDmImportParty').onclick = () => {
  const allChars = getAllBaseChars();
  const heroIds = Array.from(new Set([STATE.activeChar, ...STATE.party.filter(m => m.heroId).map(m => m.heroId)]));
  let added = 0;
  heroIds.forEach(hid => {
    if (!allChars[hid]) return;
    if (STATE.dm.combatants.some(c => c.heroId === hid)) return;
    const hd = getCharData(hid);
    STATE.dm.combatants.push({
      id: 'dmi_' + hid,
      heroId: hid,
      name: hd.base.name,
      init: 10 + hd.computed.init,
      hp: hd.dyn.hp,
      maxHp: hd.computed.maxHp,
      ac: hd.computed.ac,
      conds: []
    });
    added++;
  });
  saveState();
  renderDmMode();
  showToast(added ? `📥 Added ${added} party heroes to initiative (edit their rolled Init if needed)` : 'All party heroes are already in initiative');
};

document.getElementById('btnDmAddCombatant').onclick = () => {
  const name = document.getElementById('dmInitName').value.trim();
  if (!name) return;
  const init = parseInt(document.getElementById('dmInitVal').value, 10) || 10;
  const maxHp = parseInt(document.getElementById('dmInitHp').value, 10) || 15;
  const ac = parseInt(document.getElementById('dmInitAc').value, 10) || 13;
  STATE.dm.combatants.push({
    id: 'dmc_' + Date.now(),
    name,
    init,
    hp: maxHp,
    maxHp,
    ac,
    conds: []
  });
  document.getElementById('dmInitName').value = '';
  saveState();
  renderDmMode();
};

document.getElementById('btnDmSortInit').onclick = () => {
  STATE.dm.combatants.sort((a, b) => b.init - a.init);
  STATE.dm.activeTurn = 0;
  saveState();
  renderDmMode();
  showToast('⇅ Sorted initiative from highest to lowest');
};

document.getElementById('btnDmNextTurn').onclick = () => {
  if (!STATE.dm.combatants.length) return;
  STATE.dm.activeTurn += 1;
  if (STATE.dm.activeTurn >= STATE.dm.combatants.length) {
    STATE.dm.activeTurn = 0;
    STATE.dm.round = (STATE.dm.round || 1) + 1;
  }
  saveState();
  renderDmMode();
  const current = STATE.dm.combatants[STATE.dm.activeTurn];
  showToast(`⏭️ Round ${STATE.dm.round}: ${current.name}'s turn`);
};

document.getElementById('btnDmResetCombat').onclick = () => {
  STATE.dm.combatants = [];
  STATE.dm.round = 1;
  STATE.dm.activeTurn = 0;
  saveState();
  renderDmMode();
  showToast('Combat tracker cleared');
};

document.getElementById('btnDmLogSecret').onclick = () => {
  const who = document.getElementById('dmSecretWho').value;
  const skill = document.getElementById('dmSecretSkill').value.trim() || 'Secret Check';
  const roll = parseInt(document.getElementById('dmSecretRoll').value, 10);
  const dcRaw = document.getElementById('dmSecretDc').value;
  const dc = dcRaw !== '' ? parseInt(dcRaw, 10) : null;
  const note = document.getElementById('dmSecretNote').value.trim();

  if (isNaN(roll)) {
    showToast('Enter the physical die total first');
    return;
  }
  STATE.dm.secretRolls.unshift({
    t: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
    who,
    skill,
    roll,
    dc,
    note
  });
  if (STATE.dm.secretRolls.length > 40) STATE.dm.secretRolls.pop();
  document.getElementById('dmSecretRoll').value = '';
  document.getElementById('dmSecretNote').value = '';
  saveState();
  renderDmMode();
  showToast('🔒 Secret physical roll logged');
};

document.getElementById('btnDmClearSecrets').onclick = () => {
  STATE.dm.secretRolls = [];
  saveState();
  renderDmMode();
};

document.getElementById('dmScratchpad').oninput = (e) => {
  STATE.dm.scratchpad = e.target.value;
  saveState();
};

// ==========================================
// LEVEL-UP WIZARD (LVL 1 TO 20)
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
  showToast(`↩ Undid level-up to level ${last.level}`);
};

function openLevelUpWizard() {
  const { base, computed } = getCharData();
  const nextLvl = computed.level + 1;
  if (nextLvl > 20) return showToast('You have reached the maximum level 20!');

  const nextProf = profBonusForLevel(nextLvl);
  const profChanged = nextProf > computed.prof;
  const isAsiLevel = (base.asiLevels || [4, 8, 12, 16, 19]).includes(nextLvl);
  const isFighterStyleLvl = base.classId === 'fighter' && nextLvl === 10;
  const conMod = mod(computed.stats.CON);
  const fixedGain = Math.max(1, base.avgHpGain + conMod);

  const unlocks = [];
  if (profChanged) unlocks.push(`Proficiency Bonus increases from <b>+${computed.prof}</b> to <b>+${nextProf}</b>`);
  if (base.classId === 'fighter') {
    if (nextLvl === 5) unlocks.push('<b>Extra Attack:</b> 2 attacks per Attack action');
    if (nextLvl === 7) unlocks.push('<b>Remarkable Athlete:</b> +half proficiency to physical checks & Initiative');
    if (nextLvl === 9) unlocks.push('<b>Indomitable:</b> Reroll a failed Saving Throw');
    if (nextLvl === 11) unlocks.push('<b>Extra Attack (2):</b> 3 attacks per Attack action');
    if (nextLvl === 15) unlocks.push('<b>Superior Critical:</b> Critical Hit on 18–20!');
  } else if (base.classId === 'rogue') {
    if (nextLvl % 2 === 1) unlocks.push(`<b>Sneak Attack</b> increases to <b>${Math.ceil(nextLvl / 2)}d6</b>`);
    if (nextLvl === 5) unlocks.push('<b>Uncanny Dodge</b> & Psionic Energy Dice become <b>d8</b>');
    if (nextLvl === 7) unlocks.push('<b>Evasion</b> (0 damage on a successful DEX save)');
    if (nextLvl === 9) unlocks.push('<b>Soul Blades:</b> Homing Strikes & Psychic Teleportation');
  } else if (base.classId === 'monk') {
    unlocks.push(`<b>Ki Points</b> increase to <b>${nextLvl}</b>`);
    if (nextLvl === 4) unlocks.push('<b>Slow Fall:</b> Reduce falling damage by 20 HP as a Reaction');
    if (nextLvl === 5) unlocks.push('<b>Extra Attack</b>, <b>Stunning Strike (1 Ki)</b> & Martial Arts Die becomes <b>1d6</b>!');
    if (nextLvl === 6) unlocks.push('<b>Visage of the Astral Self</b> & +15 ft Unarmored Movement');
    if (nextLvl === 7) unlocks.push('<b>Evasion</b> & <b>Stillness of Mind</b>');
  } else if (base.classId === 'bard') {
    if (nextLvl === 4) unlocks.push('<b>+1 Level 2 Spell Slot</b> & new Cantrip');
    if (nextLvl === 5) unlocks.push('<b>Font of Inspiration</b> (Bardic Inspiration recharges on Short Rest!), <b>d8</b> Inspiration & <b>Level 3 Spell Slots</b>!');
    if (nextLvl === 6) unlocks.push('<b>Additional Magical Secrets:</b> Learn 2 extra spells from any spell list!');
  } else if (base.classId === 'barbarian') {
    if (nextLvl === 5) unlocks.push('<b>Extra Attack</b> & <b>Fast Movement (+10 ft)</b>');
    if (nextLvl === 6) unlocks.push('<b>Mindless Rage</b> & +1 Rage per day');
    if (nextLvl === 7) unlocks.push('<b>Feral Instinct</b> (Advantage on Initiative)');
    if (nextLvl === 9) unlocks.push('<b>Brutal Critical</b> & Rage damage becomes <b>+3</b>');
  }

  let defaultStat = 'STR';
  if (base.classId === 'rogue' || base.classId === 'monk') defaultStat = 'DEX';
  if (base.classId === 'bard') defaultStat = 'CHA';

  let wizardState = {
    hpMode: 'fixed',
    rolledRaw: null,
    asiMode: 'plus2',
    stat1: defaultStat,
    stat2: base.classId === 'monk' ? 'WIS' : 'CON'
  };

  const statOpts = Object.entries(computed.stats)
    .map(([k, v]) => `<option value="${k}">${k} (now ${v} → ${fmtMod(mod(v))})</option>`)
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
        <div style="font-weight:800;color:var(--gold);margin-bottom:4px">✨ Unlocked at Level ${nextLvl}:</div>
        ${unlocks.map(u => `<div>• ${u}</div>`).join('')}
      </div>
    ` : ''}

    <div class="label" style="margin-bottom:6px">1. Choose Hit Point Increase (1${computed.hitDie} + ${fmtMod(conMod)} CON)</div>
    <div class="choice-card selected" id="hpOptFixed">
      <b>Fixed Average: +${fixedGain} Max HP</b>
      <div class="small">Standard 5e average (${base.avgHpGain} + ${conMod} CON)</div>
    </div>
    <div class="choice-card" id="hpOptRoll">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <b id="hpRollTitle">Roll 1${computed.hitDie} live for HP</b>
          <div class="small" id="hpRollSub">Tap to roll your Hit Die (minimum 1 HP)</div>
        </div>
        <button type="button" id="btnRollLevelHp" class="primary" style="padding:5px 10px;font-size:12px">🎲 Roll ${computed.hitDie}</button>
      </div>
    </div>

    ${isAsiLevel ? `
      <div class="label" style="margin:12px 0 6px">2. Ability Score Improvement or Feat (Level ${nextLvl} Milestone!)</div>
      <div style="display:flex;gap:6px;margin-bottom:8px">
        <button type="button" class="mode-btn active" id="asiTabPlus2">+2 to 1 Stat</button>
        <button type="button" class="mode-btn" id="asiTabPlus11">+1 / +1 Stats</button>
        <button type="button" class="mode-btn" id="asiTabFeat">🏆 Choose Feat</button>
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
      <div class="label" style="margin:12px 0 6px">Additional Fighting Style (Champion Level 10)</div>
      <select id="selExtraStyle" style="width:100%">
        <option value="Defense (+1 AC)">Defense (+1 AC while wearing armor)</option>
        <option value="Blind Fighting">Blind Fighting (10 ft blindsight)</option>
        <option value="Protection">Protection (Impose Disadvantage on attack against ally)</option>
      </select>
    ` : ''}

    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px">
      <button type="button" id="btnCancelLevel">Cancel</button>
      <button type="button" id="btnConfirmLevel" class="primary">✨ Confirm Level ${nextLvl}</button>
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
    document.getElementById('hpRollTitle').textContent = `Rolled: ${wizardState.rolledRaw} + ${conMod} CON = +${gain} Max HP`;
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
    document.getElementById('selStatB').value = wizardState.stat2;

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
    showToast(`🎉 ${base.name} is now Level ${nextLvl}! (+${hpGain} Max HP)`);
  };
}

// ==========================================
// CREATE NEW HERO / COMPANION
// ==========================================
document.getElementById('btnNewChar').onclick = () => {
  document.getElementById('newCharContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
      <h2>+ New Hero / Companion</h2>
      <button id="btnCloseNewChar" style="padding:5px 10px">✕</button>
    </div>
    <div style="display:grid;gap:8px">
      <input id="ncName" type="text" placeholder="Name (e.g., Lyra Moonwhisper)">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <select id="ncClass">
          <option value="fighter">Fighter (d10)</option>
          <option value="rogue">Rogue (d8)</option>
          <option value="monk">Monk (d8)</option>
          <option value="bard">Bard (d8)</option>
          <option value="barbarian">Barbarian (d12)</option>
          <option value="custom">Other Class (d8)</option>
        </select>
        <input id="ncSpecies" type="text" placeholder="Species & Subclass (e.g., Elf Ranger)">
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
        <label class="small">Level<input id="ncLvl" type="number" value="3" min="1" max="20" style="width:100%;margin-top:3px"></label>
        <label class="small">Max HP<input id="ncHp" type="number" value="24" style="width:100%;margin-top:3px"></label>
        <label class="small">AC<input id="ncAc" type="number" value="15" style="width:100%;margin-top:3px"></label>
      </div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px">
        <label class="small">STR<input id="ncSTR" type="number" value="10" style="width:100%;margin-top:2px"></label>
        <label class="small">DEX<input id="ncDEX" type="number" value="14" style="width:100%;margin-top:2px"></label>
        <label class="small">CON<input id="ncCON" type="number" value="14" style="width:100%;margin-top:2px"></label>
        <label class="small">INT<input id="ncINT" type="number" value="10" style="width:100%;margin-top:2px"></label>
        <label class="small">WIS<input id="ncWIS" type="number" value="12" style="width:100%;margin-top:2px"></label>
        <label class="small">CHA<input id="ncCHA" type="number" value="10" style="width:100%;margin-top:2px"></label>
      </div>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px">
      <button id="btnCancelNewChar">Cancel</button>
      <button id="btnSaveNewChar" class="primary">Save &amp; Open</button>
    </div>
  `;
  document.getElementById('newCharModal').style.display = 'flex';
  document.getElementById('btnCloseNewChar').onclick = () => document.getElementById('newCharModal').style.display = 'none';
  document.getElementById('btnCancelNewChar').onclick = () => document.getElementById('newCharModal').style.display = 'none';

  document.getElementById('btnSaveNewChar').onclick = () => {
    const name = document.getElementById('ncName').value.trim();
    if (!name) return showToast('Enter a character name first');
    const classId = document.getElementById('ncClass').value;
    const hitDie = classId === 'barbarian' ? 12 : (classId === 'fighter' ? 10 : 8);
    const avgHpGain = (hitDie / 2) + 1;
    const id = 'custom_' + Date.now();
    STATE.customChars[id] = {
      name,
      theme: 'sam',
      classId,
      subclass: document.getElementById('ncSpecies').value.trim() || 'Adventurer',
      species: document.getElementById('ncSpecies').value.trim() || 'Hero',
      avatar: 'icon.svg',
      baseLevel: parseInt(document.getElementById('ncLvl').value, 10) || 3,
      baseMaxHp: parseInt(document.getElementById('ncHp').value, 10) || 24,
      baseAc: parseInt(document.getElementById('ncAc').value, 10) || 15,
      baseSpeed: 30,
      hitDie,
      avgHpGain,
      asiLevels: [4, 8, 12, 16, 19],
      stats: {
        STR: parseInt(document.getElementById('ncSTR').value, 10) || 10,
        DEX: parseInt(document.getElementById('ncDEX').value, 10) || 10,
        CON: parseInt(document.getElementById('ncCON').value, 10) || 10,
        INT: parseInt(document.getElementById('ncINT').value, 10) || 10,
        WIS: parseInt(document.getElementById('ncWIS').value, 10) || 10,
        CHA: parseInt(document.getElementById('ncCHA').value, 10) || 10
      },
      saveProfs: ['DEX', 'CON'],
      skillProfs: ['Perception', 'Stealth'],
      expertise: [],
      gold: 10,
      consumables: [{ id: 'pot_heal', name: 'Potion of Healing (2d4 + 2 HP)', count: 2, max: 5, healDice: '2d4', healBonus: 2 }],
      gear: ['Standard adventuring gear'],
      profile: ['<b>Custom Character</b>'],
      notes: []
    };
    STATE.activeChar = id;
    STATE.party.push({ id: 'p_' + id, heroId: id, conds: [] });
    saveState();
    document.getElementById('newCharModal').style.display = 'none';
    renderCharacter();
    showToast(`✨ ${name} created & added to roster!`);
  };
};

// ==========================================
// PHYSICAL DICE HELPER & DIGITAL ROLLS
// ==========================================
function handleD20Click(label, bonus) {
  if (STATE.playStyle === 'physical') {
    openPhysicalDiceHelper({ name: label, skillBonus: bonus, note: 'Roll your physical d20 at the table and add the modifier.' });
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
        <div class="label" style="color:var(--brand)">🎲 PHYSICAL DICE TABLE HELPER</div>
        <h2>${a.name}</h2>
      </div>
      <button id="btnClosePhysModal" style="padding:5px 10px">✕</button>
    </div>
    <div class="small" style="margin-bottom:12px">${a.note || ''}</div>

    ${(isAttack || typeof a.skillBonus === 'number') ? `
      <div style="background:#121821;border:1px solid var(--soft);border-radius:12px;padding:12px;margin-bottom:10px">
        <div class="label">1. Roll your physical d20</div>
        <div style="font-size:20px;font-weight:900;color:var(--gold);margin:4px 0">d20 ${fmtMod(bonus)} <span class="small">(Crit on ${critAt}–20)</span></div>
        <div class="bar" style="margin-top:8px">
          <input id="inpPhysD20" type="number" min="1" max="20" placeholder="What did your d20 roll?" style="flex:1">
          <button id="btnPhysCalc" class="primary">Calculate</button>
        </div>
        <div id="physCalcResult" style="margin-top:8px;font-size:14px;font-weight:800;color:#6ee7b7"></div>
      </div>
    ` : ''}

    ${dmgFormula ? `
      <div style="background:#121821;border:1px solid var(--soft);border-radius:12px;padding:12px">
        <div class="label">${isAttack ? '2. Damage on Hit (Damage Dice)' : 'Dice Formula'}</div>
        <div style="font-size:22px;font-weight:900;color:#f7e7ac;margin:4px 0" id="physDmgFormulaTxt">${dmgFormula}</div>
        <div class="small">On a Critical Hit (${critAt}–20): roll all damage dice twice!</div>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
          <button id="btnTogglePhysCrit" class="dmg" style="font-size:12px">⚡ Show Crit Formula (2x dice)</button>
          <button id="btnDigitalFallback" style="font-size:12px">💻 Roll digitally instead</button>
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
        ? `⚡ CRITICAL HIT! Total: ${tot} — roll double damage dice!`
        : (isFumble ? `💀 NATURAL 1! Automatic miss (${tot}).` : `✓ Final Total: ${tot} (${raw} ${fmtMod(bonus)})`);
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
      critBtn.textContent = showingCrit ? '↩ Normal damage' : '⚡ Show Crit Formula (2x dice)';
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
        <div class="small">Max/Starting: ${c.max}</div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end">
        ${c.healDice ? `<button class="primary" style="padding:4px 9px;font-size:11px" data-drink="${c.id}">🧪 Drink</button>` : ''}
        <button class="dmg" style="padding:4px 10px" data-cid="${c.id}" data-cd="-1">-1</button>
        <b style="min-width:26px;text-align:center;font-size:15px">${val}</b>
        <button class="heal" style="padding:4px 10px" data-cid="${c.id}" data-cd="1">+1</button>
      </div>
    </div>`;
  }).join('') || '<div class="small">No ammunition or consumables.</div>';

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
      if (cur <= 0) return showToast('No potions remaining!');
      dyn.cons[id] = cur - 1;
      const h = parseAndRollDice(item.healDice);
      const healed = h.sum + (item.healBonus || 0);
      const { computed } = getCharData();
      dyn.hp = Math.min(computed.maxHp, dyn.hp + healed);
      saveState();
      renderCharacter();
      playDiceSound(false);
      showToast(`🧪 ${item.name}: Restored +${healed} HP!`);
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
  showToast(`Weapon bonus set to +${dyn.weaponBonus}`);
};

document.getElementById('selArmorBonus').onchange = (e) => {
  const { dyn } = getCharData();
  dyn.armorBonus = parseInt(e.target.value, 10) || 0;
  saveState();
  renderCharacter();
  showToast(`Armor/AC bonus set to +${dyn.armorBonus}`);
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
  showToast('Item added to backpack');
};

// ==========================================
// HP, CONCENTRATION CHECK, DEATH SAVES & RESTS
// ==========================================
document.querySelectorAll('[data-hp]').forEach(btn => {
  btn.onclick = () => {
    const { dyn, computed } = getCharData();
    const rawDelta = parseInt(btn.dataset.hp, 10);
    let delta = rawDelta;
    if (delta < 0 && dyn.tempHp > 0) {
      const absorbed = Math.min(dyn.tempHp, Math.abs(delta));
      dyn.tempHp -= absorbed;
      delta += absorbed;
    }
    dyn.hp = Math.max(0, Math.min(computed.maxHp, dyn.hp + delta));
    saveState();
    renderCharacter();

    if (rawDelta < 0 && dyn.concentrating && dyn.hp > 0) {
      const dc = Math.max(10, Math.floor(Math.abs(rawDelta) / 2));
      const conSave = mod(computed.stats.CON) + (computed.saveProfs.includes('CON') ? computed.prof : 0);
      showToast(`🔮 Concentration Check required! Roll CON Save (${fmtMod(conSave)}) vs DC ${dc}`);
    }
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
    showToast('⚡ NAT 20! You immediately regain 1 HP!');
  } else if (r === 1) {
    dyn.deathFail = Math.min(3, (dyn.deathFail || 0) + 2);
    playDiceSound(false);
    showToast('💀 NAT 1! 2 Death Save Failures!');
  } else if (r >= 10) {
    dyn.deathSucc = Math.min(3, (dyn.deathSucc || 0) + 1);
    playDiceSound(false);
    showToast(`✓ Death Save Success (${r})`);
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
  const val = parseInt(prompt('Set Temporary HP amount:', '5'), 10);
  if (!isNaN(val) && val >= 0) {
    dyn.tempHp = val;
    saveState();
    renderCharacter();
    showToast(`Temporary HP set to +${val}`);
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
    showToast(`Short Rest: Abilities restored + ${healed} HP (1${computed.hitDie}[${roll}]+${conMod})`);
  } else {
    showToast('Short Rest: Short-rest abilities restored!');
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
  dyn.concentrating = false;
  dyn.hitDice = Math.min(computed.maxHitDice, dyn.hitDice + Math.max(1, Math.floor(computed.maxHitDice / 2)));
  computed.resources.forEach(r => dyn.res[r.id] = r.max);
  saveState();
  renderCharacter();
  showToast('Long Rest complete: Full HP & abilities restored!');
};

// ==========================================
// DIGITAL DICE ENGINE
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
    const atk = rollD20Action(`${a.name} – Attack`, a.atkBonus, a.critRange);
    const dmg = parseAndRollDice(a.dmgDice);
    const extra = a.extraDmgDice ? parseAndRollDice(a.extraDmgDice) : { sum: 0, rolls: [] };
    const critBase = atk.isCrit ? parseAndRollDice(a.dmgDice) : { sum: 0, rolls: [] };
    const critExtra = (atk.isCrit && a.extraDmgDice) ? parseAndRollDice(a.extraDmgDice) : { sum: 0, rolls: [] };

    const totalDmg = dmg.sum + extra.sum + critBase.sum + critExtra.sum + (a.dmgBonus || 0);
    const extraTxt = a.extraDmgDice ? ` + ${a.extraDmgDice}[${extra.rolls.join('+')}]` : '';
    const critTag = atk.isCrit ? ` ⚡ CRIT! (+[${[...critBase.rolls, ...critExtra.rolls].join('+')}])` : '';
    document.getElementById('rollDetail').textContent += `  |  Damage: ${totalDmg} (${a.dmgDice}[${dmg.rolls.join('+')}]${extraTxt}${fmtMod(a.dmgBonus || 0)}${critTag})`;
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
  STATE.log.unshift({ t: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), label, res });
  if (STATE.log.length > 25) STATE.log.pop();
  saveState();
  renderLog();
}

function renderLog() {
  document.getElementById('rollLog').innerHTML = STATE.log.map(item =>
    `<div class="log-row"><span><span class="muted">${item.t}</span> <b>${item.label}</b></span><span style="color:var(--gold);font-weight:700;text-align:right">${item.res}</span></div>`
  ).join('') || '<div class="small">No rolls logged yet.</div>';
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
      rollD20Action('Flat d20', 0, 20);
    } else {
      const r = rollDie(sides);
      playDiceSound(r === sides);
      displayRoll(`Flat d${sides}`, r, `1d${sides}[${r}]`);
    }
  };
});

const soundBtn = document.getElementById('btnSoundToggle');
function updateSoundBtn() {
  soundBtn.textContent = STATE.soundOn ? '🔊 Sound' : '🔇 Muted';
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
// PARTY & LIVE COMPANIONS
// ==========================================
function renderParty() {
  const allChars = getAllBaseChars();

  const rosterEl = document.getElementById('rosterChips');
  rosterEl.innerHTML = Object.entries(allChars).map(([cid, c]) => {
    const inParty = STATE.party.some(p => p.heroId === cid);
    return `<button class="roster-chip ${inParty ? 'in-party' : ''}" data-tog-hero="${cid}">
      ${inParty ? '✓' : '+'} ${c.name} ${cid === STATE.activeChar ? '(Active Hero)' : ''}
    </button>`;
  }).join('');

  rosterEl.querySelectorAll('[data-tog-hero]').forEach(btn => {
    btn.onclick = () => {
      const cid = btn.dataset.togHero;
      const existingIdx = STATE.party.findIndex(p => p.heroId === cid);
      if (existingIdx >= 0) {
        STATE.party.splice(existingIdx, 1);
        showToast(`${allChars[cid].name} removed from party`);
      } else {
        STATE.party.push({ id: 'c_' + cid, heroId: cid, conds: [] });
        showToast(`${allChars[cid].name} added as Companion!`);
      }
      saveState();
      renderParty();
    };
  });

  const list = document.getElementById('partyList');
  list.innerHTML = STATE.party.map((m, idx) => {
    let name = m.name;
    let hp = m.hp;
    let maxHp = m.maxHp;
    let ac = m.ac;
    let subTag = 'NPC / Enemy';
    let avatar = '';

    if (m.heroId && allChars[m.heroId]) {
      const cData = getCharData(m.heroId);
      name = cData.base.name;
      hp = cData.dyn.hp;
      maxHp = cData.computed.maxHp;
      ac = cData.computed.ac;
      avatar = cData.base.avatar || 'icon.svg';
      subTag = `Lvl ${cData.computed.level} ${cData.base.subclass}`;
    }

    return `
    <div class="party-card ${m.heroId ? 'hero-linked' : ''}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:10px">
          ${avatar ? `<img src="${avatar}" onerror="this.src='icon.svg'" class="party-avatar" alt="">` : ''}
          <div>
            <b style="font-size:15px">${name}</b>
            <div class="small">${subTag} • AC ${ac}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          ${m.heroId ? `<button class="primary" style="padding:4px 9px;font-size:11px" data-play-hero="${m.heroId}">🎮 Play as Hero</button>` : ''}
          <button class="dmg" style="padding:4px 9px" data-pidx="${idx}" data-d="-5">-5</button>
          <button class="dmg" style="padding:4px 9px" data-pidx="${idx}" data-d="-1">-1</button>
          <b style="min-width:54px;text-align:center">${hp}/${maxHp}</b>
          <button class="heal" style="padding:4px 9px" data-pidx="${idx}" data-d="1">+1</button>
          <button style="padding:4px 8px;color:#9ab0c7" data-del="${idx}">✕</button>
        </div>
      </div>
      <div class="cond-row">
        ${CONDITIONS.map(c => `<span class="cond-chip ${(m.conds || []).includes(c) ? 'on' : ''}" data-pidx="${idx}" data-cond="${c}">${c}</span>`).join('')}
      </div>
    </div>
  `;
  }).join('') || '<div class="small">No companions or enemies in the party. Tap a hero in the roster above!</div>';

  list.querySelectorAll('[data-play-hero]').forEach(b => {
    b.onclick = () => {
      STATE.activeChar = b.dataset.playHero;
      saveState();
      renderCharacter();
      switchTab('char');
      showToast(`Switched active Hero to ${getAllBaseChars()[STATE.activeChar].name}`);
    };
  });

  list.querySelectorAll('[data-d]').forEach(b => {
    b.onclick = () => {
      const m = STATE.party[parseInt(b.dataset.pidx, 10)];
      const delta = parseInt(b.dataset.d, 10);
      if (m.heroId && allChars[m.heroId]) {
        const cData = getCharData(m.heroId);
        cData.dyn.hp = Math.max(0, Math.min(cData.computed.maxHp, cData.dyn.hp + delta));
        saveState();
        renderCharacter();
      } else {
        m.hp = Math.max(0, Math.min(m.maxHp, m.hp + delta));
        saveState();
        renderParty();
      }
    };
  });

  list.querySelectorAll('[data-del]').forEach(b => {
    b.onclick = () => {
      STATE.party.splice(parseInt(b.dataset.del, 10), 1);
      saveState();
      renderParty();
    };
  });

  list.querySelectorAll('[data-cond]').forEach(chip => {
    chip.onclick = () => {
      const m = STATE.party[parseInt(chip.dataset.pidx, 10)];
      m.conds = m.conds || [];
      const c = chip.dataset.cond;
      if (m.conds.includes(c)) m.conds = m.conds.filter(x => x !== c);
      else m.conds.push(c);
      saveState();
      renderParty();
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
  saveState();
  renderParty();
};

// ==========================================
// JSON EXPORT & IMPORT (SESSION SYNC)
// ==========================================
document.getElementById('btnExportJson').onclick = () => {
  const blob = new Blob([JSON.stringify(STATE, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `dnd5e-party-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  showToast('💾 Backup exported!');
};

document.getElementById('inpImportJson').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (parsed && typeof parsed === 'object' && parsed.chars) {
        STATE = parsed;
        if (!STATE.dm) STATE.dm = { round: 1, activeTurn: 0, combatants: [], secretRolls: [], scratchpad: '' };
        saveState();
        setAppMode(STATE.appMode || 'player');
        renderLog();
        showToast('📂 Party & characters imported successfully!');
      } else {
        showToast('Invalid backup file');
      }
    } catch (err) {
      showToast('Error reading JSON file');
    }
  };
  reader.readAsText(file);
};

// Init
setAppMode(STATE.appMode || 'player');
renderLog();
