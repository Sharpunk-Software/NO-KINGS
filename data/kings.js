/* The 16-King cast + Larry — the canonical source. tools/export-game-catalogs.mjs writes
   game/data/kings.json (ROSTER, LARRY, KITS), which game/data/kings.gd loads (moved out of
   kings.gd's GDScript consts 2026-09-29, keys and values unchanged). Selection, Powers and
   Abilities — all LOGIC — stay in kings.gd. Run `node tools/gen-all.mjs` after editing; CI
   fails if the JSON is stale.

   From the Notion GDD "Kings" page (fetched 2026-08-27), four per costume tier.

   NAMES (NO-547, Max 2026-12-07): each Demon King has two name forms, and neither writes him
   whole (#629, Max 2026-12-24: not in comments, ids or file names either). `name` ("Rumpus")
   is the IN-GAME name (board, banners, HUD, King headers, end screens); `guide_name`
   ("Rumpus.T", the letter last since Max 2026-12-22) is for the Guide and mentions (run history, Kings beaten, the reference site,
   catalog text).
   Larry has `name` only ("Illumilarrius Lux Aeterna", Max 2026-12-08, NO-510): both forms read the
   same, no short form; before he unlocks the King picker titles him "King of Tyrants"
   (UI_LARRY_LOCKED_TITLE). The real figures each King is drawn from live in Notion only
   (Max, 2026-09-29: "keep real names in Notion as the inspiration, but remove all mentions
   outside Notion"). `id` is `name` in snake_case (Max, 2026-09-29: "migrate the
   keys"; save_config.gd's v3 -> v4 and v5 -> v6 steps moved saves off the old ids). Ids are saved and
   keyed on, so never rename one without a save migration. The game
   uppercases names at display (Kings.name_of); the data stays title case. */

/* ROSTER — keyed by costume tier, in kings.gd's TIER_ORDER (laurel, hat, uniform, suit).
   ONE costume tier per run (issue 89): a run rolls one tier at start and meets its four
   Kings in shuffled order at the waves in WAVES.kings. */
const ROSTER = {
  laurel: [
    { id: "ebuchadnezzebub", name: "Ebuchadnezzebub", guide_name: "Ebuchadnezzebub.N" },
    { id: "erxius", name: "Erxius", guide_name: "Erxius.X" },
    { id: "inshizuzu", name: "InShiZuzu", guide_name: "InShiZuzu.Q" },
    { id: "eroth", name: "Eroth", guide_name: "Eroth.N" },
  ],
  hat: [
    { id: "handrax", name: "Handrax", guide_name: "Handrax.K" },
    { id: "amerzazel", name: "Amerzazel", guide_name: "Amerzazel.T" },
    { id: "vanilith", name: "Vanilith", guide_name: "Vanilith.I" },
    { id: "apolemon", name: "Apolemon", guide_name: "Apolemon.N" },
  ],
  uniform: [
    { id: "aoloch", name: "Aoloch", guide_name: "Aoloch.M" },
    { id: "talinox", name: "Talinox", guide_name: "Talinox.S" },
    { id: "itleroth", name: "Itleroth", guide_name: "Itleroth.H" },
    { id: "ojodeus", name: "Ojodeus", guide_name: "Ojodeus.T" },
  ],
  suit: [
    { id: "rumpus", name: "Rumpus", guide_name: "Rumpus.T" },
    { id: "etanhyael", name: "Etanhyael", guide_name: "Etanhyael.N" },
    { id: "utinazar", name: "Utinazar", guide_name: "Utinazar.P" },
    { id: "immerius", name: "Immerius", guide_name: "Immerius.K" },
  ],
};

/* LARRY — the 17th boss, at wave 201 (NO-7). DELIBERATELY OUTSIDE ROSTER: roll_run
   shuffles all four entries of the tier it draws, so a Larry inside it could turn up at
   wave 50. He is selected BY WAVE NUMBER, never by the tier draw. */
const LARRY = { id: "larry", name: "Illumilarrius Lux Aeterna" };

/* Which wave each King fights at. NOT exported to the game — game/data/waves.gd is the
   source there (its KING_WAVES and LARRY_WAVE); tools/validate-data.mjs checks this
   against it. Kept here for the site. Wave 50 is the win condition; 51-200 are Endless,
   so Kings 2-4 are post-win content. */
const WAVES = { kings: [50, 100, 150, 200], larry: 201 };

/* KING KITS (issue 91) — one Power and one Ability each, mirroring the Army structure
   (user ruling, 2026-09-01: "32, a power and an ability for each king").
     POWER   — static, live for the WHOLE King wave (both segments, ruling 6).
     ABILITY — once per Wave, costs the King one of its Actions (ruling 4).
   The Notion GDD page still describes "2-3 King Abilities" each — an open question for
   Max rather than a bug: the shipped cast is 16 x (1 Power + 1 Ability).

   Fields: power_name, power_desc, and either power_key (a bespoke Power, dispatched in
   kings.gd's power_hook / branch reads) or power_catalog_escalation (King Ability keys,
   data/king_abilities.js); ability_name, ability_desc, and either ability_key (bespoke,
   kings.gd _bespoke_ability) or ability_catalog_key (a King Ability key). */
const KITS = {
  // ---- LAUREL (issue 92) --------------------------------------------------
  ebuchadnezzebub: {
    power_name: "The Babylonian Exile",
    power_desc: "Pieces you Capture this Wave escape before reaching the Medic Tent.",
    power_key: "exile",
    ability_name: "The Dream of the Statue",
    ability_desc: "Your most valuable Piece crumbles to its base form.",
    ability_key: "crumble",
  },
  erxius: {
    power_name: "The Countless Host",
    power_desc: "The Deep State gets +1 Action per Turn this Wave.",
    power_key: "host",
    ability_name: "Whip the Hellespont",
    ability_desc: "Pushes all your Pieces back 1 row.",
    ability_key: "whip",
  },
  inshizuzu: {
    power_name: "The Great Wall",
    power_desc: "Deploys cost Money this Wave: half the Piece's current price.",
    power_key: "wall",
    ability_name: "The Terracotta Army",
    ability_desc: "Summons 3 more officers.",
    ability_key: "terracotta",
  },
  eroth: {
    power_name: "Rome Burns",
    power_desc: "Your Money gains are halved this Wave.",
    power_key: "burns",
    ability_name: "The Fire of Rome",
    ability_desc: "Destroys all your Gear.",
    ability_key: "fire",
  },

  // ---- HAT (issue 93) -----------------------------------------------------
  handrax: {
    power_name: "No Fixed Cities",
    power_desc: "You can't Merge or Fuse this Wave.",
    power_key: "nomerge",
    ability_name: "The Silent Steppe",
    ability_desc: "Removes every Bonus from your Pieces.",
    ability_key: "strip",
  },
  amerzazel: {
    power_name: "Scorched Earth",
    power_desc: "Your Score gains are halved this Wave.",
    power_key: "scorched",
    ability_name: "The Pyramid of Skulls",
    ability_desc: "Destroys your 2 least valuable Pieces.",
    ability_key: "pyramid",
  },
  vanilith: {
    power_name: "The Oprichnina",
    power_desc: "You can't use Gear this Wave.",
    power_key: "noitems",
    ability_name: "Kill the Tsarevich",
    ability_desc: "A random Piece of yours switches to the King's side.",
    ability_key: "turncoat",
  },
  apolemon: {
    power_name: "La Grande Armée",
    power_desc: "State Police officers arriving this Wave get 1 extra Bonus.",
    power_key: "grande",
    ability_name: "Artillery Barrage",
    ability_desc: "Destroys all your Pieces in the column holding the most of them.",
    ability_key: "barrage",
  },

  // ---- UNIFORM (issue 93) -------------------------------------------------
  aoloch: {
    power_name: "Backyard Furnaces",
    power_desc: "Pieces you Deploy this Wave are downgraded to their base form.",
    power_key: "furnaces",
    ability_name: "The Long March",
    ability_desc: "All opposing Pieces advance 1 row toward you.",
    ability_key: "longmarch",
  },
  talinox: {
    power_name: "The Purge",
    power_desc: "Your Pieces can't get Bonuses this Wave.",
    power_key: "purge",
    ability_name: "Order No. 227",
    ability_desc: "Not one step back. Destroys your Pieces on your Back Line.",
    ability_key: "order227",
  },
  itleroth: {
    power_name: "Total War",
    power_desc: "Each Piece you lose this Wave costs $10.",
    power_key: "totalwar",
    ability_name: "Total Mobilization",
    ability_desc: "The Deep State gets +1 Action per Turn for the rest of this Wave.",
    ability_key: "mobilise",
  },
  ojodeus: {
    power_name: "Kamikaze",
    power_desc: "When you Capture: one of your Pieces adjacent to the capturer is destroyed.",
    power_key: "kamikaze",
    ability_name: "Total Attrition",
    ability_desc: "Halves your remaining Clock.",
    ability_key: "attrition",
  },

  // ---- SUIT (ruled in slice 66 + the design session) ----------------------
  rumpus: {
    power_name: "Tariff",
    // "10" is Tuning.KING_TARIFF_STACK_TURNS, spelled out: test_kings.gd and
    // tools/validate-data.mjs both fail if the two disagree.
    power_desc: "Every 10 Turns, another Tariff joins the one he starts with, for the rest of this Wave.",
    // ESCALATING (design 2026-09-09). Ordered by tier so the wave tightens rather than
    // opening at full strength: the six Mild Tariffs first, then the two Moderate ones.
    // Tariff on Gold Gain second (NO-95), so it lands at turn 10. Rumpus is the only King
    // whose Power is a catalog entry at all, so this field is his alone.
    power_catalog_escalation: ["move_cost", "inflation", "capture_cost", "pass_cost",
      "long_range_cost", "ability_cost", "deploy_cost", "fuse_cost"],
    ability_name: "Diplomatic Visit",
    ability_desc: "Destroys your most valuable Piece.",
    ability_catalog_key: "diplomatic_visit",
    // NO-80 (user ruling 2026-09-13): he skips the issue-90 segment and is on the board
    // from turn 0 of his wave — his Tariffs charge from turn 0 and are read off his
    // piece's info panel, which needs him there. His alone.
  },
  etanhyael: {
    power_name: "Iron Dome",
    power_desc: "The King can't be Captured while any of his Pieces still stands.",
    power_key: "dome",
    ability_name: "Targeted Strike",
    ability_desc: "Destroys your Piece closest to the King.",
    ability_key: "strike",
  },
  utinazar: {
    power_name: "Annexation",
    power_desc: "At the end of your Turn: your Pieces in the Deep State's half switch sides.",
    power_key: "annex",
    ability_name: "Disinformation",
    ability_desc: "Shuffles your Pieces' positions on the board.",
    ability_key: "disinfo",
  },
  immerius: {
    power_name: "Juche",
    power_desc: "The Black Market is closed this Wave.",
    power_key: "juche",
    ability_name: "The Parade",
    ability_desc: "Destroys all your Pieces in the 3×3 block holding the most of them.",
    ability_key: "parade",
  },
  // ---- LARRY, the 17th boss at wave 201 (NO-7) ----------------------------
  // Outside the 4x4 cast and outside ROSTER, but the KIT contract is the same.
  // Three stacking phases off his starting army (NO-351): P1 Shop Seized, P2 +
  // Curfew (no Deploy from Stock), P3 + Censorship (Artefacts switch off,
  // total — standing rules included).
  larry: {
    power_name: "Illumilarrius Lux Aeterna's Rules",
    power_desc: "PHASE 1: NO BLACK MARKET\nPHASE 2: NO DEPLOYS\nPHASE 3: NO ARTEFACTS",
    power_key: "larry",
    ability_name: "Confiscation",
    ability_desc: "At the start of Phases 2 and 3: removes every Bonus from your 2 most valuable Pieces.",
    ability_key: "confiscate",
  },
};

if (typeof module !== "undefined" && module.exports) module.exports = { ROSTER, LARRY, WAVES, KITS };
