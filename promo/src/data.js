export const C = {
  bg: "#f3f4f7",
  sf: "#ffffff",
  line: "#e1e4ea",
  ink: "#1d2330",
  mute: "#646e80",
  flow: "#5b78f0",
  flowsoft: "#c9d3fb",
  loss: "#cf4a60",
  risk: "#b97c22",
  fixed: "#4a6fc4",
  good: "#2d8d6b",
  codebg: "#fbfbfd",
  kw: "#5b4fc4",
  str: "#2d8059",
};

export const TINT = {
  loss: ["#fbeef0", "#edb8c1"],
  risk: ["#faf3e7", "#e6cb9e"],
  good: ["#e8f4ef", "#b5dcca"],
  fixed: ["#ecf1fb", "#bccbeb"],
};

export const HOOK = "Where does your data leak?";
export const PROMPT = "/flow-lens  where do we lose data in this pipeline?";
export const FILES = ["ingest/web_orders.sql", "ingest/app_orders.py", "warehouse/build_orders.sql", "api/orders_api.py"];
export const QUESTIONS = [
  ["Which branch runs in production?", ["main", "develop", "release/*"], 0],
  ["Which loss hurts the business most?", ["Revenue numbers", "Store coverage", "Latency"], 0],
  ["Any numbers to compare against?", ["Last week's dashboard", "None yet", "Finance export"], 0],
];

export const MAP = {
  lanes: ["Web", "App"],
  stages: ["Sources", "Ingest", "Warehouse", "Serving"],
  cards: {
    wsrc: { lane: 0, col: 0, t: "Web sources", s: "checkout + partner marketplace", tal: {}, link: "2 steps inside" },
    wing: { lane: 0, col: 1, t: "web_orders.sql", s: "joins stores, keeps yesterday", tal: { loss: 1, risk: 1 }, link: "Open the code" },
    asrc: { lane: 1, col: 0, t: "App events", s: "order events from the mobile app", tal: {}, link: "Open" },
    aing: { lane: 1, col: 1, t: "app_orders.py", s: "parses events into rows", tal: { loss: 1, risk: 1 }, link: "Open the code" },
    wh: { span: true, col: 2, t: "build_orders.sql", s: "union, dedup, convert to USD", tal: { risk: 1, good: 1 }, link: "2 steps inside" },
    api: { span: true, col: 3, t: "Revenue API", s: "average order value per store", tal: { risk: 2 }, link: "Open the code" },
  },
};

export const CODE = [
  [11, "SELECT"],
  [12, "  l.order_id,"],
  [13, "  l.store_id,"],
  [14, "  l.channel,"],
  [15, "  l.amount * fx.rate_to_usd AS amount_usd,"],
  [16, "  DATE(l.created_at) AS order_date"],
  [17, "FROM latest AS l"],
  [18, "INNER JOIN ref.fx_daily AS fx"],
  [19, "  ON fx.currency = l.currency"],
  [20, " AND fx.day = DATE(l.created_at);"],
];

export const LEDGER = {
  loss: [
    ["App order amounts lose their cents", "int() truncates the total, so 19.99 is stored as 19"],
    ["Orders from stores missing in dim.stores disappear", "the INNER JOIN drops them, and nothing counts them"],
  ],
  risk: [
    ["Orders that arrive late are never picked up", "only orders created since yesterday are read"],
    ["Bad events are skipped silently", "any event missing a field is dropped with continue"],
    ["Orders with no FX rate that day vanish", "the FX join is INNER"],
    ["The API averages daily averages", "busy and quiet days count the same"],
  ],
  good: [["Dedup keeps the latest version of each order", "edits replace earlier rows instead of doubling them"]],
};

export const FEATURES = [
  ["Zoom down to the exact line", "From the whole landscape to the query behind each step", "flow"],
  ["Leaks drip where data is lost", "Red is a confirmed loss. Amber is a risk nobody has sized yet", "loss"],
  ["Every finding comes with a fix", "The problem, its number, who it affects and what to change", "good"],
  ["Checks before it ships", "Broken links, bad line ranges and secrets stop the build", "risk"],
];
