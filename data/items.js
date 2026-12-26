/* Items + Piece Buffs catalog — the canonical source. tools/export-game-catalogs.mjs
   writes game/data/items.json, which game/data/items.gd loads (moved out of
   items.gd's GDScript consts 2026-09-28, keys and values unchanged). Run
   `node tools/gen-all.mjs` after editing; CI fails if the JSON is stale.

   From the Notion GDD catalogs (STATUS triage synced 2026-07-14: only KEEP items
   ship; REWORK/REMOVE entries deleted — the Notion Items DB is the source of
   truth for their return). The Notion Items DB is the source of truth for names,
   tiers and effects — when it disagrees with this file, Notion wins and this
   file changes (user call 2026-08-27; last name+effect audit 2026-08-27, Blitz
   and Demote resynced).

   Item fields: key, name, tier, description, target, action_cost (default 1
     if omitted — the Actions it costs to USE the item itself; separate from
     whatever effect it grants on its target). target:
     "" (instant) · "tile" (pick one tile) · "pair" (pick a piece, then a
     destination) · "multi" (picks: exactly that many, when set) · "area"

   `fires` / `suppresses` (issue 94) — the PRODUCER half of the hook graph.
   `ArtefactHooks.REGISTRY` records what each Artefact LISTENS to; these record
   what an Item or Piece Buff CAUSES, in the same 34-name vocabulary, so
   "using this reaches that Artefact" is answerable instead of remembered.
     fires      — hooks this effect makes fire. Every Item carries
                  on_item_consume (game.gd's _consume_item is the single choke
                  point every Item leaves through) plus whatever its own effect
                  reaches: Air Strike's _destroy, Merge Up's on_rank_up.
     suppresses — hooks this effect DENIES to everything listening on them.
                  Shield repels the capture attempt before the capture branch
                  is reached, so the 22 on_capture Artefacts see nothing.
   Every entry was traced to a real ArtefactHooks.run() call site, not inferred
   from the description text. NOTE (FLAGS): `suppresses` has no consumer yet and
   no test asserts it — a wrong entry there is invisible by construction.
   Two hooks can never appear here: `on_box_open` and `on_shop_restock` are
   declared in HOOKS but fired nowhere in game/scripts, and nothing listens on
   them either. Dead vocabulary, found while deriving this.

   Key order inside each entry is kept as it was in items.gd: the game's
   snapshot test (test_items.gd) compares var_to_str of the loaded catalog. */

var ITEMS = [
  { key: "asset_recovery", name: "Group Chat", tier: "Tactical", target: "tile",
    fires: ["on_item_consume"],
    description: "Copy any Piece on the board into your Stock." },
  { key: "demote", name: "Unmask", tier: "Tactical", target: "tile",
    fires: ["on_item_consume", "on_demote", "on_piece_demoted"],
    description: "Turn any Piece back into its base form." },
  { key: "promote", name: "Merge", tier: "Tactical", target: "tile",
    fires: ["on_item_consume", "on_rank_up"],
    description: "Merge one of your Pieces into its next stage on the spot, no twin needed." },
  { key: "invert", name: "Backflip", tier: "Tactical", target: "tile",
    fires: ["on_item_consume"],
    description: "Invert any Piece into its Void form, or back, if it has one." },
  { key: "extraction", name: "Scatter", tier: "Tactical", target: "multi",
    fires: ["on_item_consume"],
    description: "Return any number of your Pieces from the board to your Stock." },
  { key: "tactical_reposition", name: "Crowd Surge", tier: "Tactical", target: "pair",
    fires: ["on_item_consume"],
    description: "Move any Piece to an empty tile adjacent to it." },
  { key: "air_strike", name: "Brick", tier: "Strategic", target: "tile",
    fires: ["on_item_consume", "on_destroy"],
    description: "Destroy an opposing Piece. No Score or Money." },
  { key: "sniper", name: "Slingshot", tier: "Strategic", target: "tile",
    fires: ["on_item_consume", "on_destroy"],
    description: "Destroy an opposing Piece one of yours can Capture. No Score or Money." },
  { key: "radar_jamming", name: "Saline Eye Wash", tier: "Strategic", target: "tile",
    fires: ["on_item_consume", "on_buff_removal"],
    description: "Remove every Bonus and Malus from a Piece." },
  { key: "rapid_deployment", name: "Flash Mob", tier: "Strategic", target: "pair",
    fires: ["on_item_consume"],
    description: "Move one of your Pieces to any Deploy tile." },
  { key: "decoy_swap", name: "Switcheroo", tier: "Strategic", target: "pair",
    fires: ["on_item_consume"],
    description: "Swap any 2 Pieces on the board." },
  { key: "drone_strike", name: "Molotov Cocktail", tier: "Decisive", target: "area",
    fires: ["on_item_consume", "on_destroy", "on_piece_lost"],
    description: "Destroy every Piece in a 3×3 area, yours too." },
  { key: "surprise_attack", name: "Sucker Punch", tier: "Decisive", target: "multi", picks: 2,
    fires: ["on_item_consume", "on_buff_apply"],
    description: "Up to 2 of your Pieces get Counter Attack." },
  { key: "buff_box", name: "Perk Pack", tier: "Strategic", target: "tile",
    fires: ["on_item_consume", "on_buff_apply"],
    description: "Pick 1 of 3 Bonuses, then pick any Piece to get it." },
  // Feedback 2026-10-17: Ctrl+Z for a Turn. fires nothing: game.gd's _rewind
  // restores the previous Turn's snapshot instead of passing through
  // _consume_item, since the restore would erase whatever a hook did there.
  { key: "rewind", name: "Do-Over", tier: "Decisive", target: "", action_cost: 0,
    fires: [],
    description: "Go back to the start of your previous Turn. The Clock keeps running." },
];

/* Piece Buffs — one-shot effects that ride on a single board piece, delivered
   by the Buff Pack item (GDD Piece Buffs DB). Two models:
     dormant — sits on the piece until its trigger fires, then resolves and is
               consumed. No expiry: it can wait forever.
     timed   — activates on application and runs for a fixed window.
   "Reduced movement range" (Slow, Smog) means the piece moves and captures
   exactly like a Pawn — ruled 2026-08-28, see the Notion Piece Buffs pages.
   `turns` on a timed buff is its life in player turns. */
var PIECE_BUFFS = [
  { key: "shield", name: "Shield", tier: "Tactical", model: "dormant",
    fires: ["on_buff_consume"], suppresses: ["on_capture"],
    description: "Blocks the next Capture attempt on this Piece. Both Pieces stay put." },
  { key: "critical", name: "Critical", tier: "Tactical", model: "dormant",
    fires: ["on_buff_consume"],
    description: "After this Piece's next move: Stun every opposing Piece adjacent to it." },
  { key: "multicapture", name: "Multicapture", tier: "Strategic", model: "dormant",
    fires: ["on_buff_consume", "on_capture", "on_score_change", "on_gold_change"],
    description: "This Piece's next Capture also takes an opposing Piece adjacent to the Captured one." },
  { key: "blitz", name: "Blitz", tier: "Tactical", model: "dormant",
    fires: ["on_buff_consume"],
    description: "This Piece's next move or Capture costs no Action, even if it already moved this Turn." },
  { key: "taunt", name: "Taunt", tier: "Tactical", model: "dormant",
    fires: [],
    description: "Opposing Pieces that can Capture this Piece must take it first." },
  { key: "stun", name: "Stun", tier: "Tactical", model: "dormant",
    fires: [],
    description: "The Piece that Captures this one is Stunned for its next 2 Turns." },
  { key: "bomb", name: "Bomb", tier: "Decisive", model: "dormant",
    fires: ["on_buff_consume", "on_destroy", "on_piece_lost"],
    description: "When this Piece Captures or is Captured: it explodes, destroying both Pieces and everything within 1 tile." },
  { key: "trap", name: "Trap", tier: "Decisive", model: "dormant",
    fires: ["on_buff_consume", "on_piece_lost"],
    description: "When this Piece is Captured: the attacker is Captured too." },
  { key: "range", name: "Range", tier: "Tactical", model: "dormant",
    fires: ["on_buff_consume"],
    description: "Its next Capture can also reach any opposing Piece adjacent to one it could Capture." },
  { key: "reflect", name: "Reflect", tier: "Decisive", model: "dormant",
    fires: ["on_buff_consume", "on_piece_lost"], suppresses: ["on_capture"],
    description: "Stops the next Capture attempt, then Captures the attacker and moves onto its tile." },
  { key: "counter_attack", name: "Counter Attack", tier: "Decisive", model: "dormant",
    fires: ["on_buff_consume", "on_capture", "on_score_change", "on_gold_change", "on_piece_lost"],
    description: "Immediately Captures an opposing Piece as it moves into its Capture range." },
  { key: "slow", name: "Slow", tier: "Tactical", model: "timed", turns: 1,
    // A DEBUFF on its own holder (ruled 2026-08-28) — a RANDOM artefact grant
    // must never hand a piece this by accident (see artefact_hooks.gd's
    // _random_buff_key); the player's own Buff Pack pick still offers it
    // (game.gd _open_buff_pick reads PIECE_BUFFS directly), since choosing Slow
    // deliberately (e.g. onto an enemy) is legitimate. Smog debuffs *adjacent
    // enemies*, not its holder, so it stays a genuine buff and carries no flag.
    self_harming: true,
    fires: [],
    description: "Makes this Piece Slowed: for its next Turn, it moves and Captures like a Pawn." },
  { key: "aura", name: "Aura", tier: "Strategic", model: "timed", turns: 2,
    fires: [],
    // Max 2026-11-25 (Army rework): no longer doubles Score; adjacent allies' rides pass through pieces.
    description: "For its next 2 Turns, Pieces of its side adjacent to it can slide through other Pieces." },
  { key: "smog", name: "Tear Gas", tier: "Strategic", model: "timed", turns: 2,
    fires: [],
    description: "For its next 2 Turns, it makes opposing Pieces adjacent to it Gassed: they move and Capture like a Pawn." },
  // Keyed "piece_bounty", NOT "bounty" — historically a legacy core Artefact
  // held that key. User ruling (issue 48, 2026-08-29): the Buff takes the NAME
  // "Bounty". Issue 69 removed that Artefact entirely; "piece_bounty" stays
  // as-is regardless, a rename now would be pure save-format churn.
  { key: "piece_bounty", name: "Bounty", tier: "Decisive", model: "dormant",
    fires: ["on_buff_consume"],
    description: "When this Piece is Captured, by either side: pick 1 of 3 random Boxes and open it." },
];

if (typeof module !== "undefined" && module.exports) module.exports = { ITEMS, PIECE_BUFFS };
