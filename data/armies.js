/* The twelve Mobs (Armies) — the canonical source. tools/export-game-catalogs.mjs writes
   game/data/armies.json, which game/scripts/armies.gd (CATALOG) and game/scripts/tuning.gd
   (ARMIES, START_RESERVE_KIT) load (moved out of their GDScript consts 2026-12-11, #290 slice 9;
   keys, order and values unchanged). Run `node tools/gen-all.mjs` after editing; CI fails if the
   JSON is stale. Mobs are not a Notion catalog. Ids are save keys (armies.gd header): never
   rename one without a save migration. The field docs (power_fires / ability_fires) are in
   armies.gd's header; display text is in strings.csv (UI_MOB_<ID>_<FIELD>).

   CATALOG — per Mob. `baseline_gold` is Starting Gold as a multiple of Tuning.ARMY_BASELINE_GOLD;
   the loader resolves it to `starting_gold` (int(baseline x multiple), the integer division the
   old `ARMY_BASELINE_GOLD / 2` did). */
const CATALOG = {
  Crown: {
    start_artefact: "noahs-ark-bunkbed", // NO-565: its old Power, now an Artefact it starts with
    baseline_gold: 1,
    items: ["promote", "extraction", "tactical_reposition", "rapid_deployment", "sniper", "rewind"], // 0.4.0 (decision 28): the Shop's Item row draws only these
    power_fires: [],
    ability_fires: [],
    ability_targeted: true,
  },
  "Wild Hunt": {
    start_artefact: "phantom-punch-glove", // NO-565: its old Power, now an Artefact it starts with
    baseline_gold: 0.5,
    items: ["tactical_reposition", "decoy_swap", "sniper", "rapid_deployment", "surprise_attack"], // 0.4.0 (decision 28): the Shop's Item row draws only these; Buff Pack left for its own row (Max 2026-11-24)
    power_fires: [],
    ability_fires: [],
    ability_targeted: false, // The Chase: untargeted, confirm modal
  },
  "Old Guard": {
    start_artefact: "elvish-hard-hat", // NO-565: its old Power, now an Artefact it starts with
    baseline_gold: 1,
    items: ["radar_jamming", "extraction", "invert", "rapid_deployment", "rewind"], // 0.4.0 (decision 28): the Shop's Item row draws only these; Buff Pack left for its own row (Max 2026-11-24)
    power_fires: ["on_buff_apply"], // Veterans' Shield
    ability_fires: ["on_buff_apply"], // Counter-Charge applies Counter Attack
    ability_targeted: false, // Counter-Charge: untargeted (a random Shielded Piece), confirm modal
  },
  Syndicate: {
    start_artefact: "money-printer-service-manual", // NO-565: its old Power, now an Artefact it starts with
    baseline_gold: 3,
    items: ["asset_recovery", "demote", "decoy_swap", "air_strike", "sniper", "surprise_attack"], // 0.4.0 (decision 28): the Shop's Item row draws only these
    power_fires: [],
    ability_fires: ["on_gold_zero"],
    ability_targeted: true,
  },
  Cult: {
    start_artefact: "xenu-ot-iii-season-pass", // NO-565: its old Power, now an Artefact it starts with
    baseline_gold: 1,
    starting_random_items: 2, // Max 2026-09-28: 2 random Items (were 2 random Artefacts, issue 68)
    items: ["radar_jamming", "invert", "promote", "demote", "rewind"], // 0.4.0 (decision 28): the Shop's Item row draws only these; Buff Pack left for its own row (Max 2026-11-24)
    power_fires: ["on_buff_apply"], // Communion's Wave Buff
    ability_fires: ["on_buff_apply"],
    ability_targeted: true,
  },
  Knights: { // The Round Table (NO-309, Max 2026-11-10)
    start_artefact: "deja-vu-glitch", // NO-565: its old Power, now an Artefact it starts with
    baseline_gold: 0, // Max: $0, testers judge if too thin
    items: ["tactical_reposition", "promote", "sniper", "decoy_swap", "air_strike", "surprise_attack"], // 0.4.0 (decision 28): the Shop's Item row draws only these
    power_fires: [],
    ability_fires: [],
    ability_targeted: true,
  },
  Bishops: { // The Conclave (0.4.0)
    start_artefact: "holy-grail-coaster", // NO-565: its old Power, now an Artefact it starts with
    baseline_gold: 1,
    items: ["promote", "invert", "radar_jamming", "sniper", "rewind"], // decision 28; Buff Pack left for its own row (Max 2026-11-24)
    power_fires: ["on_buff_apply"], // Holy Aura
    ability_fires: ["on_rank_up"], // Ordination is a real Rank Up
    ability_targeted: true,
  },
  Duchesses: { // The Court (0.4.0)
    start_artefact: "rothschild-family-agenda", // NO-565: its old Power, now an Artefact it starts with
    baseline_gold: 1,
    items: ["promote", "decoy_swap", "asset_recovery", "extraction", "tactical_reposition", "surprise_attack"], // decision 28
    power_fires: [],
    ability_fires: ["on_demote", "on_piece_demoted"], // the Demote Item's own fires
    ability_targeted: true,
  },
  Kraken: { // The Deep (0.4.0)
    start_artefact: "bovine-tractor-beam", // NO-565: its old Power, now an Artefact it starts with
    baseline_gold: 1,
    items: ["tactical_reposition", "decoy_swap", "sniper", "air_strike", "drone_strike"], // decision 28; Buff Pack left for its own row (Max 2026-11-24)
    power_fires: [],
    ability_fires: ["on_buff_apply"],
    ability_targeted: true,
  },
  Lich: { // The Undying (0.4.0)
    start_artefact: "spare-organ-receipt", // NO-565: its old Power, now an Artefact it starts with
    baseline_gold: 0.5,
    items: ["asset_recovery", "demote", "radar_jamming", "extraction", "sniper", "rewind"], // decision 28
    power_fires: [],
    ability_fires: ["on_capture", "on_score_change", "on_gold_change", "on_piece_lost"], // Grave Pact is a capture
    ability_targeted: true,
  },
  Quetzalcoatl: { // The Fifth Sun (0.4.0)
    start_artefact: "golden-buddha-bobblehead", // NO-565: its old Power, now an Artefact it starts with
    baseline_gold: 1,
    items: ["rapid_deployment", "extraction", "tactical_reposition", "invert", "air_strike", "surprise_attack"], // decision 28
    power_fires: ["on_buff_apply"], // Sunrise Offering
    ability_fires: [], // Eclipse
    ability_targeted: true,
  },
  Horde: {
    start_artefact: "alien-pet-rocks", // NO-565: its old Power, now an Artefact it starts with
    baseline_gold: 1,
    items: ["promote", "asset_recovery", "rapid_deployment", "extraction", "air_strike", "drone_strike"], // 0.4.0 (decision 28): the Shop's Item row draws only these
    power_fires: [],
    ability_fires: [],
    ability_targeted: true, // Inversion drill
  },
};

/* KITS (Tuning.ARMIES) — grilled 2026-07-03; 16-piece kits, Max 2026-11-12; 0.4.0 decisions 36/37:
   every Army starts with EXACTLY 16 pieces on the board (the two deploy rows, BOARD_W x
   PLAYER_ZONE_ROWS) plus START_RESERVE Pawns in the Stock. Each kit lists the FRONT row first
   (8, at least 4 Pawns; Old Guard is the exception: none, Max 2026-12-01), then the back row, both
   in display order (the order menu cards, Stock and the default layout read). Rule 36: an Army's
   non-Pawn pieces move like its centre piece (a fusion centre: its atoms or ingredients). The
   order here is the Army pick's card order (rows, --army-name); Horde is last. */
const KITS = {
  Crown: [ // Muster: 8 pawn, 2 rook, 2 mage, 4 knight
    "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn",
    "rook", "knight", "wazir", "knight", "knight", "wazir", "knight", "rook"],
  "Wild Hunt": [ // leapers: 8 pawn, 4 kirin (Long Ma), 4 knight
    "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn",
    "kirin", "knight", "kirin", "knight", "knight", "kirin", "knight", "kirin"],
  "Old Guard": [ // Mage + Seer chains, NO Pawns (Max 2026-12-01): 4 mage, 4 seer, 6 sorcerer, 2 archmage
    "wazir", "war-machine", "ferz", "war-machine", "war-machine", "ferz", "war-machine", "wazir",
    "war-machine", "wazir", "champion", "ferz", "ferz", "champion", "wazir", "war-machine"],
  Syndicate: [ // Djinn Army: 8 pawn, 4 bishop, 4 knight (its atoms); Insider Rates and triple Gold
    "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn",
    "bishop", "knight", "bishop", "knight", "knight", "bishop", "knight", "bishop"],
  Cult: [ // Seer chain: 8 pawn, 4 seer, 2 mystic, 2 shaman
    "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn",
    "ferz", "elephant-modern", "high-priestess", "ferz", "ferz", "high-priestess", "elephant-modern", "ferz"],
  Knights: [ // The Round Table: 8 pawn, 8 knight; starts on $0 (armies.gd)
    "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn",
    "knight", "knight", "knight", "knight", "knight", "knight", "knight", "knight"],
  Bishops: [ // The Conclave: 8 pawn, 8 bishop
    "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn",
    "bishop", "bishop", "bishop", "bishop", "bishop", "bishop", "bishop", "bishop"],
  Duchesses: [ // The Court: 8 pawn, 6 duchess, 2 princess (Bodyguard)
    "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn",
    "alibaba", "alibaba", "bodyguard", "alibaba", "alibaba", "bodyguard", "alibaba", "alibaba"],
  Kraken: [ // The Deep: 8 pawn, 4 mage, 2 bishop, 2 cardinal (a Fusion Army: the Kraken is bishop + mage)
    "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn",
    "wazir", "bishop", "wazir", "dragon-horse", "dragon-horse", "wazir", "bishop", "wazir"],
  Lich: [ // The Undying: 8 pawn, 2 rook, 6 knight (a Fusion Army: Dragonlord + knight = Lich)
    "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn",
    "rook", "knight", "knight", "knight", "knight", "knight", "knight", "rook"],
  Quetzalcoatl: [ // The Fifth Sun: 8 pawn, 2 rook, 6 seer (a Fusion Army: seer + rook)
    "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn",
    "rook", "ferz", "ferz", "ferz", "ferz", "ferz", "ferz", "rook"],
  Horde: [ // swarm: 16 pawn, no majors (merge fuel)
    "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn",
    "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn"],
};

/* START_RESERVE_KIT — an Army whose spare Stock pieces are not Pawns: its list, cycled, fills
   Tuning.START_RESERVE (Old Guard: Seer, Mage, Max 2026-12-01). */
const START_RESERVE_KIT = { "Old Guard": ["ferz", "wazir"] };

if (typeof module !== "undefined" && module.exports) module.exports = { CATALOG, KITS, START_RESERVE_KIT };
