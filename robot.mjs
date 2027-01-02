// Built from the app's code. Don't edit here.

import { fileURLToPath } from "node:url";
import { fork } from "node:child_process";
async function checkers(count, modelsDir2) {
  const waiting = /* @__PURE__ */ new Map();
  const known = /* @__PURE__ */ new Map();
  const line = [];
  const idle2 = [];
  const next = () => {
    while (idle2.length && line.length) idle2.pop().send(line.shift());
  };
  await Promise.all(
    Array.from(
      { length: count },
      () => new Promise((ready, fail) => {
        const p = fork(fileURLToPath(import.meta.url), ["--checker", modelsDir2], {
          env: { PATH: process.env.PATH, HOME: process.env.HOME, TF_CPP_MIN_LOG_LEVEL: "2", OMP_NUM_THREADS: "1", TF_NUM_INTRAOP_THREADS: "1", ...proxy() }
        });
        p.on("message", (m) => {
          if (m === "ready") ready();
          else {
            waiting.get(m.id)?.({ verdict: m.verdict, men: m.men });
            waiting.delete(m.id);
          }
          idle2.push(p);
          next();
        });
        p.on("error", () => process.exit(1));
        p.on("exit", (code) => {
          fail(new Error(`a checker stopped (${code})`));
          if (code) process.exit(1);
        });
      })
    )
  );
  return {
    allowed: async () => {
      throw new Error("robot checker works by video id");
    },
    byId: (id) => {
      let r = known.get(id);
      if (!r) {
        known.set(id, r = new Promise((done) => waiting.set(id, done)));
        line.push(id);
        next();
      }
      return r;
    }
  };
}
function proxy() {
  const out = {};
  for (const k of ["HTTPS_PROXY", "https_proxy", "NO_PROXY", "no_proxy", "NODE_EXTRA_CA_CERTS", "NODE_USE_ENV_PROXY", "NODE_OPTIONS"]) if (process.env[k]) out[k] = process.env[k];
  return out;
}

var MEN_WORDS = /\b(man|men|mens|boy|boys|male|males|he|hes|him|his|himself|husband|hubby|boyfriend|bf|fianc[eé]|dad|dads|daddy|father|fathers|papa|baba|grandpa|granddad|grandfather|brother|brothers|bro|bros|sons|my son|uncle|nephew|king|prince|groom|sir|mr|mister|gentleman|gentlemen|dude|dudes|lad|lads|beard|bearded|barber|couple|couples|wedding|kiss|kissing|crush|dating|prank|imam|sheikh|shaykh|mufti|ustadh|maulana|pastor|rapper|bodybuilder|footballer|joe rogan|andrew tate|mrbeast)\b/i;
var MEN_WORDS_OTHER = /\b(hombre|hombres|chico|chicos|niño|niños|marido|esposo|novio|homem|homens|menino|meninos|garoto|namorado|homme|hommes|garçon|garçons|mari|männer|junge|jungs|ehemann|uomo|uomini|ragazzo|ragazzi|marito|erkek|adam|koca|pria|cowok|suami|laki|lalaki)\b/i;
var MEN_SIGNS = /(男|他|彼氏|爸|哥|弟|叔|爷|旦那|パパ|남자|남편|오빠|아빠|소년|लड़का|पति|आदमी|भाई|पापा|رجل|رجال|زوجي|ابني|الشيخ|شيخ|мужчин|парень|мальчик|муж)/u;
var MEN_EMOJI = /[\u{1F468}\u{1F466}\u{1F474}\u{1F9D4}\u{1F934}\u{1F935}\u{1F385}\u{1F57A}\u{1F454}\u{2642}\u{1F46C}\u{1F46B}\u{1F46A}\u{1F48F}\u{1F491}]/u;
var INDECENT = /\b(bikini|bikinis|swimsuit|lingerie|twerk|twerking|sexy|onlyfans|thirst trap|nude|topless|braless|strip(per|tease)|try[- ]on haul)\b/i;
function mentionsMen(text) {
  return MEN_WORDS.test(text) || MEN_WORDS_OTHER.test(text) || MEN_SIGNS.test(text) || MEN_EMOJI.test(text) || INDECENT.test(text);
}
var HER_SEARCHES = {
  food: [
    "easy dinner recipe",
    "baking recipe",
    "healthy breakfast ideas",
    "cake decorating",
    "sourdough at home",
    "vegan recipe easy",
    "korean home cooking",
    "lunch box ideas",
    "dessert no bake",
    "what i eat in a day",
    "indian home cooking",
    "middle eastern recipe",
    "ramadan recipes",
    "high protein meals",
    "kitchen hacks"
  ],
  beauty: [
    "skincare routine",
    "dermatologist skincare tips",
    "makeup tutorial beginner",
    "natural makeup look",
    "hair care routine",
    "curly hair routine",
    "nail art",
    "sunscreen explained",
    "korean skincare",
    "eyeliner tutorial",
    "heatless curls",
    "hijab tutorial",
    "perfume review"
  ],
  fashion: ["modest fashion", "outfit ideas", "capsule wardrobe", "styling tips", "thrift flip", "abaya styling", "colour analysis", "how to style scarf", "wardrobe organization"],
  home: [
    "home organization",
    "cleaning motivation",
    "room makeover diy",
    "apartment decorating ideas",
    "pantry organization",
    "cleaning hacks",
    "small space ideas",
    "cozy home",
    "thrifted home decor",
    "laundry tips"
  ],
  crafts: [
    "crochet beginner",
    "sewing tutorial",
    "embroidery",
    "knitting tips",
    "polymer clay",
    "resin art",
    "journaling ideas",
    "candle making",
    "pottery wheel",
    "quilting",
    "diy gifts",
    "bookbinding"
  ],
  fitness: [
    "walking benefits explained",
    "strength training for women explained",
    "healthy habits for women",
    "posture tips explained",
    "modest workout hijab",
    "protein for women explained"
  ],
  health: [
    "hormone health explained",
    "nutritionist tips",
    "sleep tips doctor",
    "psychologist explains",
    "therapist advice",
    "pcos nutrition",
    "anxiety tips therapist",
    "gut health dietitian",
    "period health doctor",
    "adhd in women"
  ],
  family: [
    "parenting tips",
    "toddler activities",
    "montessori at home",
    "pregnancy tips midwife",
    "newborn care nurse",
    "lunch for kids",
    "teacher classroom ideas",
    "homeschool day"
  ],
  science: [
    "female scientist explains",
    "astronomer explains",
    "biology facts explained",
    "chemistry teacher",
    "nasa engineer woman",
    "ocean science",
    "psychology facts explained",
    "math teacher tips"
  ],
  languages: [
    "english teacher tips",
    "learn korean with teacher",
    "learn spanish teacher",
    "arabic teacher lesson",
    "learn french phrases",
    "british accent lesson",
    "learn japanese phrases"
  ],
  books: ["book recommendations", "booktok", "reading vlog", "bookshelf tour", "book review fantasy", "classic books worth reading", "kindle recommendations"],
  islam: [
    "muslim women reminder",
    "female islamic scholar",
    "hijab story",
    "quran reflection sister",
    "muslimah motivation",
    "dua reminder sister",
    "ramadan routine muslimah",
    "yasmin mogahed"
  ],
  ideas: [
    "productivity tips",
    "self improvement for women",
    "morning routine",
    "money tips for women",
    "career advice women",
    "small business owner",
    "confidence tips",
    "minimalism tips",
    "study with me tips",
    "interview tips career coach"
  ],
  tech: ["women in tech", "coding tips she codes", "iphone tips", "notion tutorial", "canva tutorial", "excel tips teacher", "ai tools explained"],
  animals: ["cat rescue", "dog training tips", "veterinarian tips", "kitten care", "horse riding tips", "bunny care", "wildlife rescue"],
  garden: ["gardening tips", "houseplant care", "vegetable garden harvest", "flower arranging", "propagation tips", "balcony garden"],
  art: ["watercolor tutorial", "sketchbook tour", "digital art process", "calligraphy", "painting process", "drawing tips", "gouache painting"],
  travel: ["solo female travel", "travel tips packing", "hidden gems travel guide", "van life solo", "budget travel tips", "japan travel tips"],
  comedy: ["female stand up comedy", "comedian mom jokes", "relatable skit girl", "funny sister skit", "comedy sketch women"],
  music: ["violin cover", "piano performance", "harp cover", "singer songwriter original", "vocal coach tips", "cello cover"],
  podcasts: ["podcast women", "female host podcast clip", "women entrepreneurs podcast", "mental health podcast clip", "friendship advice podcast"]
};
var HER_EASY = {
  food: ["pov cooking hands only", "cake decorating satisfying", "baking asmr", "cookie icing satisfying"],
  crafts: ["crochet pattern close up", "pottery satisfying", "resin satisfying", "embroidery close up", "paper craft tutorial"],
  home: ["organizing asmr", "restocking asmr", "cleaning asmr", "before and after room"],
  garden: ["garden timelapse", "flowers blooming timelapse", "plant propagation"],
  art: ["watercolor satisfying", "painting timelapse", "calligraphy satisfying"],
  animals: ["cute kittens", "baby animals", "funny cats", "cute bunnies"],
  beauty: ["nail art close up", "skincare texture"],
  science: ["science animation explained", "space animation"],
  books: ["book aesthetic", "cozy reading nook"]
};

var KEY = "my-shorts.who";
var built = true ? false : typeof process !== "undefined" && process.env?.HER === "1" ? true : void 0;
function read() {
  if (built !== void 0) return built ? "woman" : "man";
  if (typeof window === "undefined") return "man";
  try {
    const said = localStorage.getItem(KEY);
    if (said === "man" || said === "woman") return said;
    if (localStorage.getItem("my-shorts.library")) return "man";
  } catch {
  }
  const link = new URLSearchParams(location.search).get("for");
  const who = link === "women" ? "woman" : link === "men" ? "man" : null;
  if (who) keep(who);
  return who;
}
function keep(who) {
  try {
    localStorage.setItem(KEY, who);
    return true;
  } catch {
    return false;
  }
}
var WHO = read();
var HER = WHO === "woman";
var own = (name) => HER ? name.replace("my-shorts", "my-shorts-her") : name;
var APP = {
  name: "Shorts",
  ...HER ? { data: "data-her", check: "no-men", got: "A man got through", about: "no men or boys", words: "men", ok: "women are fine; a man or boy", long: true } : { data: "data", check: "no-women", got: "A woman got through", about: "no women or girls", words: "women", ok: "men are fine; a woman or girl", long: true }
};

var REMOVED_BY_EYE = [
  "-9Jo0mQML2U",
  "3VBTNZCEO1w",
  "3gzWn8RR40M",
  "3x0MQxcYqmE",
  "47OxPp-KOp0",
  "4Am2eJZfBO4",
  "62scYiSpSac",
  "7qqNwBymhjg",
  "9IBUovPS5gc",
  "BKdN0KQ8G-g",
  "Bb0Sep89Lwc",
  "Cnenyu1f4JY",
  "Cnodn9rnOZw",
  "DBbblyI9bRE",
  "DTYjQjzTeq4",
  "DiaX3zxBtoQ",
  "DjnuxfggJP0",
  "DvbdySvl538",
  "E9RMMjRW4g8",
  "E9sGKGG73jo",
  "EQHJqh6KAIo",
  "EwANETKiS-s",
  "FIKZpiXiI-g",
  "GEh5N-bNC1Q",
  "H0zal7fHxc8",
  "HfBUWCnl1mg",
  "Im7TTbwxpns",
  "Ji_5gn4BfZ4",
  "JqVtNEQJQaY",
  "K1T7slBqplY",
  "KWM3po0PlBU",
  "LPw5e0QHVcw",
  "Lm1QAX8c59Y",
  "MIe90P2JL40",
  "MONHAHknWxM",
  "MsUjFMT6_Ms",
  "NT83fv5iRs4",
  "NbqYhhFoSW8",
  "OC4CWIeKuOo",
  "OXZQI0QRGO8",
  "P07l-RWIh3E",
  "P9kF_m_VSFg",
  "QC31NajjILs",
  "R1e9eGjSWo4",
  "SWAcdO7rmEc",
  "SlcUgxxgqgQ",
  "T8Q26uwJcU4",
  "TN8fAfiXhK0",
  "TaCpGcUJcrA",
  "VURCaoNk4PE",
  "VUjC5uuX-BQ",
  "WDHzcGIwyQw",
  "X0PJ8Bijd_E",
  "X5ckJlWWGt4",
  "XQCyfxYHvz8",
  "XXYVAceY7gA",
  "YUXfkmJ2-6k",
  "ZbH_QHRwgHA",
  "ZioydmrEOyU",
  "ZyB1i6Y9_m4",
  "_DlodJ8SwiU",
  "_V05rB04jag",
  "_aj_cwDBmXw",
  "_kFzn7lPyfo",
  "aCXddJGJJGs",
  "amaU7miBicU",
  "b6DtLsir7sY",
  "bA-bn3DWtuU",
  "bABpRLy0LiU",
  "bSmxD_3yObs",
  "c4EgYs_gZpk",
  "c6C6ymMKAv8",
  "cEI-drPcF30",
  "dIJ9W1rEyJU",
  "fJkm2bTub6Y",
  "gEayDEz6Bb8",
  "iMnZYbYmIY0",
  "ipQTa1UGs6c",
  "jpJMOiHHn6I",
  "lsptNoOG96U",
  "mND4T0lzg_g",
  "mOCVuHfqeBo",
  "mhyKE7kOnjU",
  "o9g64yrUP5A",
  "pOXBtyPSTvM",
  "pzQUrG2VzxQ",
  "qPVk6bYuFQY",
  "qUALUK3hXu0",
  "qtHdKYkutIs",
  "r_hXKL2bjy8",
  "rmM-1_VniCo",
  "sByk6lnFaLc",
  "sdMtJerUWIs",
  "tqQ95Nr7Bjk",
  "tu5Td9n593g",
  "uBKZUTrK9ds",
  "uy201VudXig",
  "w12_Z1rR2Ik",
  "wHet3xCKYdI",
  "xD0xt87t-Jk",
  "xK9Eg3r2ge0",
  "xfNtW5HU2b4",
  "yS24TmgPTHY",
  "yanTeDtE_hU",
  "ysTupe0aNc0",
  "yv3Mwg40yyY",
  "yznemeO3fDA",
  "z-7IuTp_gGA",
  "z3WcnnQEUNE",
  "zA3GtT_rLh4",
  "zDzfmPhbE3U",
  "V7-ho4AQwqA",
  "ro-KIy8JjW8",
  "C-Nj7rfecPY",
  "BNAv2IbzBAQ",
  "A0uiQ5-aoUw",
  "7_LcdhejFvg",
  "KyLlUzXdWcg",
  "-ausF93dlDY",
  "LF6VWDbWrY4",
  "gBF04Rrmv_4",
  "Brg8R4JzxeY",
  "pmdC_cvhs7I",
  "JPYqeuc6qGE",
  "YNWpLit3-rg",
  "1uqrfTTlsug",
  "HScQMSLDDgs",
  "ODXsFuARJmQ",
  "d_NKsmC_h4M",
  "2Jb1jtTUWx0",
  "CTxKEC1g7S4",
  "HEnXN0O1AY0",
  "_ndfVBxpYFg",
  "bU32dKiBYWU",
  "jVNdz8c9i40",
  "lIkUXbuFmNE",
  "nkrQZIrOejE",
  "akSb0CPTrdU",
  "wNlu9DMp788",
  "4PxfB3X6mlc",
  "2xTg8MPf-C0",
  "vIzN3ecUspI",
  "ibf1mL81ZfU",
  "N-WE2PmH8g8",
  "FB6HoUHfwCo",
  "rCCgTk6zkjc",
  "HJw4EOOc0PE",
  "tlmptTC3k6g",
  "2-x3eXRnxZw",
  "ZiLUficO_0A",
  "LPbic1Q4DLo",
  "2bkzQy9xjmQ",
  "5-WceDvNcQo",
  "yMTiVUTlUw0",
  "oSzkKtJ5xBU",
  "INcjYnkSJRo",
  "jx6FsoNN0Jg",
  "3uiK8dsXTv0",
  "vlO_jhw9ZXA",
  "UwTEZIvRFTA",
  "4LYlMqBXTJI",
  "hgdwRFtREOg",
  "pi1X_5QzxuA",
  "k_S7ujCJzb8",
  "wjju7-liSNw",
  "1ecgRVdWEhk",
  "ehv8Ee1q57k",
  "b0KPJ1Vz39k",
  "NRpOnmolN_U",
  "q07R337MC60",
  "HzXWJ00A7vI",
  "zvXGaZpiMZM",
  "ezTwunMcDQg",
  "MlNaK7ba_Ng",
  "lxLT9etGM_o",
  "XUfH--zhMwk",
  "36ff6jwgbVk",
  "rC9G7hS3i0c",
  "eh8o63bkJNM",
  "VswARumei9w",
  "cFbrZFdjxRY",
  "S3VPCwgBjcI",
  "Sm-qgupZ7IQ",
  "pWthItJMlRE",
  "al0wRclH8ho",
  "KsY3X_SnYYU",
  "AU_q-yZBEkI",
  "kV7q38AJW0U",
  "i5VCEIHjO_o",
  "-fKBzwbn-7g",
  "Z32-YKCxSHk",
  "UOukFLEtV5U",
  "jHNLz1kU9uI",
  "b9UAWFhx0sg",
  "-kwF6M4juiU",
  "0mrGAND5R-c",
  "28zjY4o6U9A",
  "2knvAqJR3Qk",
  "3DSkcmAEjH4",
  "3mrb20ZOQyo",
  "65yErRw04vk",
  "6EU9OdhsIJo",
  "6liSUYzp_j4",
  "7Y6ohJJkzLc",
  "8pFe3ByFERQ",
  "ALFNnFtoxvs",
  "ANSJSRbOdk8",
  "Al1Ib8rS9-I",
  "CaiR7l6sTTI",
  "DLuVRzDnQrk",
  "Df-JY97DWMY",
  "DptPx8sY7Bg",
  "F8nCADFpZWU",
  "G0jzV4GWldU",
  "GBxC7oJaG1c",
  "GaS7891EKjA",
  "HAXdXoomWHY",
  "Hj8oocMGf9k",
  "Hx0GuZiwnXs",
  "IQSpWEA1BL4",
  "J_Tw9sq_QjQ",
  "JbwKBXmlIzQ",
  "KD8p5KgKeQU",
  "LSuwQ9sO5Ho",
  "NZh8P7mbGY8",
  "PlSlbU5MJHA",
  "PzUTVPt57bw",
  "QkRcZOCXnZM",
  "TAgxiZboMRU",
  "Tv67dbuC8Wg",
  "VxpfQAy9JNE",
  "WEuV6d26G3g",
  "WOqNDXslXV0",
  "WdOtxOmSFPA",
  "Y9lJhLYFS3Y",
  "YBIA3KHUdPs",
  "YF-vn_00yPc",
  "ZPjpFLGVCaU",
  "ZSl33drPqqY",
  "_iOimwXbqBY",
  "aTmVZRlUuMc",
  "aZkIoIrsVLc",
  "bQ8tsgbCKD0",
  "cilv7hHx4Fg",
  "cp3NWCTb1xo",
  "d4wBBN70PgA",
  "esZifvwlyxs",
  "fKJG-kNu44s",
  "fZSF7gYG8gk",
  "gNXgGgOyEUw",
  "hWOQUuJSaOQ",
  "im1TC_8ktT0",
  "jtVBWzECMyg",
  "kDbGf-LppYc",
  "kQ8dd926Zcg",
  "kS92_Gi1tVw",
  "kuE4-zyoUNY",
  "lB2-8vDgI5E",
  "m0_4ITnHRHI",
  "mqeDfQ9U4S0",
  "muTYVC9Cgck",
  "o0Eek-FccMY",
  "p6htB_f3x4A",
  "paMURA9I5Gg",
  "q3N8Z8Bo_dw",
  "qNQEn9L9ph8",
  "rfe8IPhEv90",
  "rt3lF7gVQaM",
  "sNKPMqpRCcA",
  "sSkc0GI-CK4",
  "sUIG9n1Rk_w",
  "tVM1AJDmYpU",
  "u-54ByiSJBM",
  "ucEyUTXbUw4",
  "ueSordsPhAo",
  "vQ3_xX8l1q4",
  "xD4pNo3VbSI",
  "yIG1i8p5Sds",
  "ygSR0TssmRQ",
  "8aFL57xEpHo",
  "QYxyY24IxmE",
  "QMLAh0YCSKI",
  "8jzKtnAED_U",
  "XAqEMgcBz88",
  "F9NR80sbdlw",
  "R1HOTGzOCrs",
  "-hieTFRR7DY",
  "mMCpM0ar5so"
];
var LONG_REMOVED = [
  "-hwvCDHgM0g",
  "-yNXZWtBTbg",
  "4tPbPS5dKaU",
  "9OZZ5jHTFwI",
  "E64XmVHUIP8",
  "SZdWALKKI8E",
  "UbKXduScOpk",
  "aqHUN8him5A",
  "bnRit6gDGmg",
  "dhrbIW_S9HU",
  "kPAvR_Vj21g",
  "pn3RpQuDWZs",
  "t2f5eJKRm6I",
  "yYn3OZXJ8fs",
  "ygPjdUaBbZQ",
  "xLftqtsiFBs",
  "tcRxa6E1MUw",
  "ECt0TAl41Zk",
  "76KzONEV5gA",
  "fxtnI407djY",
  "s6w0tSg-msk",
  "0ItWcNT2BWI",
  "0GUTJQCeKBE",
  "ZNBCHzGiAcU",
  "5jhqiapJN5E",
  "ftxc2uWLCbs"
];
var REMOVED = /* @__PURE__ */ new Set([...REMOVED_BY_EYE, ...LONG_REMOVED]);

var OUTLIER = {
  oneIn: 10,
  most: 200,
  atLeast: 30,
  views: 1e4,
  freshDays: 30,
  againDays: 14
};
var isOutlier = (s) => !!s.hit;
var stale = (t, now = Date.now()) => !t || now - Date.parse(t.at) > OUTLIER.againDays * 864e5;
function withHits(list2, tops = {}) {
  const hits = new Set(Object.values(tops).flatMap((t) => t.ids));
  const rest = /* @__PURE__ */ new Map();
  for (const s of list2) if (s.views && !tops[s.channelId]?.ids.length) rest.set(s.channelId, [...rest.get(s.channelId) ?? [], s]);
  for (const l of rest.values()) if (l.length >= 8) for (const s of l.sort((a, b) => b.views - a.views).slice(0, Math.floor(l.length / 4))) hits.add(s.id);
  return list2.map((s) => {
    const { hit: _old, x: _older, ...bare } = s;
    return hits.has(s.id) && (s.views ?? 0) >= OUTLIER.views ? { ...bare, hit: 1 } : bare;
  });
}
async function readTop(channelId, kind, key2, ask, now = Date.now()) {
  const [all, popular] = kind === "shorts" ? ["UUSH", "UUPS"] : ["UULF", "UULP"];
  const page = (prefix, maxResults, pageToken) => ask("playlistItems", { part: "contentDetails", playlistId: prefix + channelId.slice(2), maxResults: String(maxResults), ...pageToken ? { pageToken } : {} }, key2);
  const top = { at: new Date(now).toISOString(), ids: [], done: 0 };
  let units = 1;
  try {
    const total = (await page(all, 1)).pageInfo?.totalResults ?? 0;
    if (total < OUTLIER.atLeast) return { top, units };
    const want = Math.min(OUTLIER.most, Math.floor(total / OUTLIER.oneIn));
    let next;
    do {
      units++;
      const l = await page(popular, 50, next);
      top.ids.push(...(l.items ?? []).map((i) => i.contentDetails.videoId));
      next = l.nextPageToken;
    } while (next && top.ids.length < want);
    top.ids = [...new Set(top.ids)].slice(0, want);
  } catch (e) {
    if (e.reason !== "other") throw e;
    top.ids = [];
  }
  return { top, units };
}

var HIS = {
  islam: [
    "quran recitation",
    "quran recitation beautiful",
    "surah rahman",
    "surah yasin",
    "surah mulk",
    "surah kahf",
    "ayat al kursi",
    "quran translation english",
    "quran tafsir short",
    "imam recitation taraweeh",
    "makkah imam recitation",
    "madinah imam recitation",
    "mishary alafasy",
    "yasser al dosari",
    "maher al muaiqly",
    "abdul rahman al sudais",
    "adhan beautiful",
    "hadith of the day",
    "sahih bukhari hadith",
    "sunnah of the prophet",
    "sunnah daily habits",
    "seerah prophet muhammad",
    "stories of the prophets",
    "sahaba stories",
    "islamic reminder",
    "islamic lecture short",
    "friday khutbah",
    "dua morning evening",
    "dhikr",
    "mufti menk",
    "nouman ali khan",
    "omar suleiman",
    "belal assaad",
    "islamic history",
    "names of allah",
    "tahajjud motivation",
    "\u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u0643\u0631\u064A\u0645 \u062A\u0644\u0627\u0648\u0629",
    "\u062A\u0644\u0627\u0648\u0629 \u062E\u0627\u0634\u0639\u0629",
    "\u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u0646\u0628\u0648\u064A\u0629",
    "\u062D\u062F\u064A\u062B \u0634\u0631\u064A\u0641"
  ],
  podcasts: [
    "podcast clip",
    "podcast funny moment",
    "podcast story",
    "podcast debate",
    "podcast advice",
    "podcast highlights",
    "joe rogan clip",
    "theo von podcast",
    "shawn ryan show",
    "lex fridman clip",
    "andrew huberman tip",
    "flagrant podcast",
    "full send podcast",
    "impaulsive clip",
    "diary of a ceo clip",
    "modern wisdom clip",
    "jre funny",
    "bill burr podcast",
    "tim dillon clip",
    "andrew schulz clip",
    "chris williamson clip",
    "jocko willink advice",
    "podcast clips",
    "podcast shorts",
    "podcast motivation",
    "business podcast",
    "podcast life advice",
    "podcast men",
    "comedy podcast",
    "history podcast",
    "science podcast",
    "sports podcast",
    "football podcast",
    "fitness podcast",
    "muslim podcast",
    "the mad mamluks",
    "digital sisyphus podcast",
    "jocko podcast",
    "alex hormozi",
    "chris bumstead podcast",
    "neil degrasse tyson",
    "jordan peterson clip",
    "naval ravikant",
    "simon sinek",
    "steven bartlett",
    "patrick bet david",
    "jay shetty podcast",
    "mr beast podcast",
    "khabib interview",
    "podcast story time"
  ],
  interviews: ["street interview men", "street interview money", "asking millionaires", "what do you do for a living", "interview funny answer", "late night interview funny"],
  comedy: [
    "stand up comedy",
    "stand up crowd work",
    "comedian roast",
    "crowd work funny",
    "sketch comedy",
    "funny skit",
    "impressions comedian",
    "comedy short",
    "dad jokes",
    "office prank on boss",
    "hidden camera funny",
    "kill tony moment",
    "mark normand clip",
    "bert kreischer story",
    "tom segura clip"
  ],
  fights: ["arm wrestling", "hockey fight", "judo technique", "karate kata", "aikido demonstration", "taekwondo demonstration", "kendo match", "fight breakdown podcast"],
  "ball sports": ["nba player interview", "nba funny interview", "nfl highlights", "nfl mic d up", "cricket six", "golf trick shot", "baseball home run"],
  soccer: [
    "premier league moment",
    "football commentary",
    "football manager interview",
    "football player interview",
    "football press conference",
    "football quiz",
    "football facts",
    "football tactics explained",
    "football podcast clip",
    "football transfer news",
    "world cup story explained",
    "champions league story explained",
    "football legends interview",
    "ea fc gameplay",
    "football boots review",
    "football animation"
  ],
  fitness: [
    "david goggins motivation",
    "fat loss tips",
    "muscle building tips explained",
    "personal trainer tips talking",
    "gym tips beginner explained",
    "protein intake",
    "running tips explained",
    "mobility tips explained",
    "athlean x",
    "mike israetel",
    "health podcast clip",
    "doctor explains exercise",
    "walking benefits explained",
    "sleep tips explained",
    "strongman interview"
  ],
  "action sports": ["f1 onboard", "parkour", "skateboarding trick", "bmx trick", "snowboard trick", "climbing", "motocross jump", "archery trick shot"],
  challenges: ["mr beast challenge", "challenge 100 hours", "world record attempt", "stunt", "eating challenge"],
  talents: [
    "magic trick street",
    "card trick",
    "juggling",
    "speedcube",
    "beatbox",
    "freestyle rap",
    "rap battle",
    "drummer",
    "guitar solo",
    "piano street",
    "chess blitz",
    "chess hikaru"
  ],
  food: [
    "chef cooking",
    "bbq brisket",
    "street food vendor",
    "knife skills",
    "cooking for the boys",
    "recipe",
    "easy recipe",
    "quick dinner recipe",
    "high protein recipe",
    "recipe no talking",
    "one pan recipe",
    "air fryer recipe",
    "steak recipe",
    "pasta recipe",
    "biryani recipe",
    "mandi rice",
    "shawarma",
    "kebab",
    "burger recipe",
    "smash burger",
    "pizza making",
    "ramen",
    "sushi chef",
    "bread baking",
    "dessert recipe",
    "food vlog",
    "food review",
    "street food",
    "street food india",
    "street food pakistan",
    "street food turkey",
    "street food japan",
    "best restaurant review",
    "cheap vs expensive food",
    "cooking hacks chef",
    "max the meat guy",
    "nick digiovanni",
    "joshua weissman",
    "guga foods",
    "andy cooks",
    "mark wiens",
    "best ever food review show",
    "gordon ramsay",
    "salt bae",
    "turkish chef",
    "arab food recipe",
    "outdoor cooking",
    "camping cooking",
    "restaurant kitchen pov"
  ],
  "cars and machines": ["mechanic fixing", "car restoration", "supercar", "drift", "off road recovery", "truck driver", "pilot cockpit"],
  trades: ["welding", "woodworking", "construction worker", "blacksmith", "carpenter", "electrician tips", "plumber", "farmer"],
  outdoors: ["fisherman", "hunting", "survival skills", "camping", "bushcraft", "military training", "navy seal", "firefighter"],
  ideas: [
    "business advice",
    "entrepreneur story",
    "money advice",
    "investing tip",
    "sales tips",
    "negotiation",
    "history story",
    "science explained",
    "physics demonstration",
    "engineering explained",
    "space fact",
    "psychology fact",
    "life advice",
    "motivational speech",
    "stoic quote",
    "dad advice",
    "grandpa story",
    "old man wisdom",
    "brothers",
    "boys trip"
  ],
  science: [
    "science experiment",
    "science facts explained",
    "physics explained",
    "chemistry experiment",
    "space facts",
    "astronaut explains",
    "black hole explained",
    "engineering explained",
    "how things work",
    "biology explained",
    "brain facts",
    "neil degrasse tyson",
    "brian cox space",
    "michio kaku",
    "mark rober experiment",
    "scientist explains",
    "inventions that changed the world",
    "human body explained",
    "ocean science",
    "dinosaur facts"
  ],
  education: [
    "history explained",
    "geography facts",
    "maths trick",
    "economics explained",
    "psychology facts",
    "professor explains",
    "lecture clip",
    "documentary clip",
    "study tips",
    "general knowledge facts",
    "philosophy explained",
    "ancient history facts",
    "map explained",
    "teacher explains",
    "learn something new",
    "book summary",
    "critical thinking",
    "how to learn faster"
  ],
  languages: [
    "polyglot speaking",
    "polyglot surprises",
    "language learning tips",
    "learn a language fast",
    "linguistics facts",
    "word origin",
    "accents explained",
    "speaking different languages",
    "xiaomanyc",
    "language comparison",
    "how to be fluent",
    "comprehensible input"
  ],
  arabic: [
    "learn arabic",
    "arabic phrases",
    "arabic for beginners",
    "arabic conversation",
    "arabic vocabulary",
    "quranic arabic lesson",
    "arabic grammar lesson",
    "arabic dialects comparison",
    "levantine arabic",
    "egyptian arabic phrases",
    "speaking arabic street",
    "arabic podcast clip",
    "\u0628\u0648\u062F\u0643\u0627\u0633\u062A \u0639\u0631\u0628\u064A",
    "\u0645\u0642\u0627\u0628\u0644\u0629 \u0641\u064A \u0627\u0644\u0634\u0627\u0631\u0639",
    "\u0642\u0635\u0629 \u0642\u0635\u064A\u0631\u0629",
    "\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0639\u0627\u0645\u0629",
    "\u062A\u0639\u0644\u0645 \u0627\u0644\u0639\u0631\u0628\u064A\u0629",
    "\u0643\u0644\u0627\u0645 \u062C\u0645\u064A\u0644 \u0631\u062C\u0644",
    "\u0646\u0635\u064A\u062D\u0629 \u0645\u0647\u0645\u0629",
    "\u0648\u062B\u0627\u0626\u0642\u064A \u0642\u0635\u064A\u0631"
  ]
};
var HIS_EASY = {
  food: [
    "food stop motion",
    "lego cooking",
    "food animation",
    "food facts animated",
    "how food is made factory",
    "food factory machine",
    "cooking asmr close up",
    "steak sizzling",
    "cheese pull",
    "food tier list",
    "food history explained",
    "food science explained",
    "food by country map",
    "chocolate factory machine",
    "pizza oven close up",
    "noodles close up",
    "food review man",
    "food vlogger man eating",
    "trying street food solo man",
    "chef explains to camera"
  ],
  soccer: [
    "football tactics animation",
    "football tactics board",
    "soccer animation",
    "football countryballs",
    "football logo quiz",
    "football club badges",
    "football stadium tour",
    "football stats comparison",
    "football map",
    "ea fc gameplay goal",
    "efootball goal",
    "football boots review",
    "marble football race",
    "soccer ball physics",
    "lego football",
    "football facts animated",
    "football history explained",
    "football transfer news man talking",
    "football pundit talking",
    "football manager interview"
  ],
  fitness: [
    "fitness facts animated",
    "protein foods list",
    "calories comparison",
    "how muscles grow animation",
    "stretching animation",
    "supplements explained",
    "creatine explained man",
    "fitness coach talking to camera",
    "gym advice man talking",
    "science based lifting explained",
    "nutrition tips man talking",
    "gym equipment explained",
    "body fat explained animation"
  ],
  podcasts: [
    "animated podcast",
    "podcast animation",
    "animated story podcast",
    "podcast clip animated",
    "podcast solo man talking",
    "podcast man microphone close up",
    "motivational speech animation",
    "business podcast animation",
    "joe rogan animated",
    "jordan peterson animated",
    "history podcast animation",
    "science podcast animation",
    "storytime animation man",
    "stick figure story",
    "whiteboard animation advice"
  ],
  islam: [
    "quran recitation nature",
    "quran text recitation",
    "quran calligraphy",
    "mosque architecture",
    "islamic story animation",
    "prophet stories animated",
    "hadith text",
    "sunnah of the day text",
    "islamic reminder nature",
    "dua text recitation",
    "arabic calligraphy",
    "islamic history map"
  ],
  science: [
    "science animation",
    "3d animation how it works",
    "space animation",
    "physics simulation",
    "planet size comparison",
    "human body 3d animation",
    "engine animation",
    "chemistry reaction close up",
    "microscope",
    "rocket launch"
  ],
  education: [
    "history animation",
    "map animation history",
    "country comparison",
    "whiteboard explanation",
    "timeline of history",
    "flags of the world",
    "infographic animation",
    "math animation"
  ],
  languages: ["language comparison map", "word origin animation", "alphabet comparison", "language family tree", "etymology explained"],
  arabic: [
    "arabic words with pictures",
    "arabic alphabet",
    "arabic vocabulary animation",
    "arabic letters writing",
    "arabic cartoon lesson",
    "arabic sentence of the day",
    "\u062A\u0639\u0644\u0645 \u0627\u0644\u062D\u0631\u0648\u0641 \u0627\u0644\u0639\u0631\u0628\u064A\u0629",
    "\u0643\u0644\u0645\u0627\u062A \u0639\u0631\u0628\u064A\u0629",
    "\u0631\u0633\u0648\u0645 \u0645\u062A\u062D\u0631\u0643\u0629 \u062A\u0639\u0644\u064A\u0645\u064A\u0629",
    "\u0642\u0635\u0635 \u0627\u0644\u0623\u0646\u0628\u064A\u0627\u0621 \u0631\u0633\u0648\u0645 \u0645\u062A\u062D\u0631\u0643\u0629"
  ]
};
var ENTERTAINING = HER ? HER_SEARCHES : HIS;
var EASY_TO_CHECK = HER ? HER_EASY : HIS_EASY;
function addSearches(more) {
  for (const [kind, [any, easy]] of Object.entries(more)) {
    ENTERTAINING[kind] = [.../* @__PURE__ */ new Set([...ENTERTAINING[kind] ?? [], ...any])];
    EASY_TO_CHECK[kind] = [.../* @__PURE__ */ new Set([...EASY_TO_CHECK[kind] ?? [], ...easy])];
  }
}

var CATEGORIES = {
  "health": [
    "sleep tips",
    "posture fix",
    "back pain relief",
    "neck stretch",
    "gut health",
    "hydration",
    "vitamin d",
    "blood pressure",
    "heart health",
    "immune system",
    "first aid",
    "cpr",
    "burn treatment",
    "choking rescue",
    "dental care",
    "eye health",
    "hearing",
    "skin science",
    "fever",
    "allergies",
    "caffeine effects",
    "sugar effects",
    "fasting science",
    "cold shower",
    "breathing technique",
    "stress relief",
    "meditation",
    "brain health",
    "memory tips",
    "anatomy",
    "human body facts",
    "bones",
    "muscles explained",
    "nerves",
    "digestion",
    "kidney",
    "liver",
    "lungs",
    "doctor explains",
    "pharmacist tips",
    "nutrition facts",
    "protein",
    "fiber",
    "healthy snack",
    "longevity",
    "walking benefits",
    "stretching routine",
    "mobility drill",
    "knee pain",
    "foot health",
    "hand exercises"
  ],
  "fitness": [
    "push ups",
    "pull ups",
    "calisthenics",
    "deadlift form",
    "squat form",
    "bench press",
    "kettlebell",
    "home workout",
    "gym tips",
    "bodyweight training",
    "abs workout",
    "grip strength",
    "forearm workout",
    "jump rope",
    "running form",
    "sprint technique",
    "marathon tips",
    "cycling training",
    "rowing machine",
    "swimming technique",
    "boxing drills",
    "shadow boxing",
    "martial arts",
    "judo throw",
    "wrestling takedown",
    "bjj escape",
    "karate kata",
    "kung fu",
    "muay thai",
    "strongman",
    "powerlifting",
    "olympic lifting",
    "handstand",
    "planche",
    "front lever",
    "muscle up",
    "stretch flexibility",
    "warm up",
    "recovery tips",
    "bulking",
    "cutting diet",
    "protein shake",
    "gym fails",
    "gym motivation",
    "old man strong",
    "farmer carry",
    "sandbag training",
    "stair workout",
    "hiit",
    "parkour basics"
  ],
  "finance": [
    "budgeting",
    "saving money",
    "compound interest",
    "index funds",
    "stock market explained",
    "investing basics",
    "dividends",
    "real estate",
    "mortgage explained",
    "credit score",
    "debt payoff",
    "inflation explained",
    "recession",
    "interest rates",
    "cryptocurrency explained",
    "bitcoin",
    "gold price",
    "taxes explained",
    "retirement",
    "side hustle",
    "small business",
    "entrepreneur",
    "negotiation",
    "salary tips",
    "frugal living",
    "money mistakes",
    "financial freedom",
    "economics explained",
    "supply and demand",
    "bank explained",
    "insurance explained",
    "car buying tips",
    "house flipping",
    "passive income",
    "startup",
    "pricing strategy",
    "marketing tips",
    "sales technique",
    "warren buffett",
    "how money works",
    "currency history",
    "stock chart",
    "options trading",
    "personal finance",
    "emergency fund",
    "cheap meals",
    "thrift flip",
    "coupon",
    "price comparison",
    "wealth"
  ],
  "education": [
    "math trick",
    "mental math",
    "algebra",
    "geometry proof",
    "calculus explained",
    "statistics",
    "probability puzzle",
    "logic puzzle",
    "riddle",
    "brain teaser",
    "grammar tip",
    "vocabulary",
    "etymology",
    "word origin",
    "speed reading",
    "study tips",
    "memory palace",
    "note taking",
    "exam tips",
    "learn spanish",
    "learn japanese",
    "learn arabic",
    "learn german",
    "learn french",
    "learn chinese",
    "sign language",
    "morse code",
    "typing speed",
    "handwriting",
    "calligraphy",
    "public speaking",
    "debate",
    "critical thinking",
    "philosophy",
    "stoicism",
    "psychology facts",
    "sociology",
    "economics lesson",
    "world map",
    "geography facts",
    "flags",
    "capital cities",
    "countries quiz",
    "trivia",
    "did you know",
    "fun facts",
    "science facts",
    "history facts",
    "space facts",
    "animal facts"
  ],
  "science": [
    "physics experiment",
    "chemistry experiment",
    "chemical reaction",
    "liquid nitrogen",
    "dry ice",
    "magnet",
    "electricity",
    "tesla coil",
    "static electricity",
    "optics",
    "laser",
    "lens",
    "prism",
    "sound waves",
    "resonance",
    "cymatics",
    "non newtonian fluid",
    "surface tension",
    "density tower",
    "vacuum chamber",
    "high speed camera",
    "slow motion",
    "microscope",
    "bacteria",
    "cells",
    "dna",
    "evolution",
    "genetics",
    "neuroscience",
    "quantum physics",
    "relativity",
    "black hole",
    "gravity",
    "friction",
    "pressure",
    "buoyancy",
    "thermodynamics",
    "fire science",
    "crystal growing",
    "elements",
    "periodic table",
    "metal melting",
    "thermite",
    "rocket science",
    "aerodynamics",
    "wind tunnel",
    "fluid dynamics",
    "robotics",
    "engineering",
    "bridge design"
  ],
  "history": [
    "ancient rome",
    "ancient egypt",
    "pyramids",
    "ancient greece",
    "vikings",
    "samurai",
    "knights",
    "medieval castle",
    "medieval weapons",
    "ww1",
    "ww2",
    "cold war",
    "tanks",
    "battleships",
    "submarine history",
    "aircraft history",
    "empire",
    "mongol empire",
    "ottoman empire",
    "british empire",
    "roman legion",
    "spartans",
    "gladiator",
    "archaeology",
    "ancient artifacts",
    "lost city",
    "mummy",
    "ancient technology",
    "history of money",
    "history of food",
    "inventions",
    "inventors",
    "industrial revolution",
    "steam engine",
    "old photos",
    "old footage",
    "forgotten history",
    "historical myths",
    "kings",
    "emperors",
    "ancient china",
    "aztec",
    "maya",
    "inca",
    "persian empire",
    "byzantine",
    "crusades",
    "pirates",
    "cowboys",
    "wild west"
  ],
  "howto": [
    "how to tie a tie",
    "knot tying",
    "fix a leak",
    "unclog drain",
    "change a tire",
    "jump start car",
    "oil change",
    "sharpen knife",
    "iron shirt",
    "fold clothes",
    "pack a suitcase",
    "clean shoes",
    "remove stain",
    "paint a wall",
    "drywall repair",
    "tile installation",
    "install shelf",
    "hang picture",
    "fix door",
    "fix zipper",
    "sew button",
    "life hack",
    "kitchen hack",
    "cleaning hack",
    "organizing",
    "cable management",
    "bike repair",
    "fix bicycle chain",
    "phone repair",
    "laptop repair",
    "soldering",
    "wiring",
    "plumbing",
    "carpentry",
    "woodworking",
    "welding",
    "tool tips",
    "power tools",
    "hand tools",
    "knife skills",
    "camping hack",
    "fire starting",
    "build a shelter",
    "fishing knot",
    "garden tips",
    "grow tomatoes",
    "lawn care",
    "pruning",
    "composting",
    "beekeeping"
  ],
  "tech": [
    "smartphone",
    "iphone tips",
    "android tips",
    "computer build",
    "pc building",
    "gpu",
    "keyboard",
    "mechanical keyboard",
    "mouse",
    "monitor",
    "laptop",
    "gadget",
    "tech review",
    "unboxing",
    "smart home",
    "3d printing",
    "cnc machine",
    "laser cutter",
    "arduino",
    "raspberry pi",
    "electronics",
    "circuit",
    "drone",
    "robot",
    "ai explained",
    "coding",
    "python tips",
    "javascript",
    "linux",
    "programming",
    "cybersecurity",
    "hacking explained",
    "internet history",
    "data center",
    "chip manufacturing",
    "semiconductor",
    "battery technology",
    "electric car",
    "solar panel",
    "wind turbine",
    "nuclear power",
    "space technology",
    "satellite",
    "camera tech",
    "audio gear",
    "headphones",
    "speaker",
    "retro computer",
    "old tech",
    "vintage electronics"
  ],
  "comedy": [
    "funny",
    "comedy sketch",
    "stand up comedy",
    "prank fail",
    "fails compilation",
    "funny animals",
    "funny fails",
    "epic fail",
    "try not to laugh",
    "dad jokes",
    "puns",
    "funny moments",
    "bloopers",
    "awkward moments",
    "unexpected",
    "plot twist",
    "wholesome",
    "bruh moment",
    "funny cats",
    "funny dogs",
    "funny parrot",
    "funny goat",
    "instant regret",
    "comedy short",
    "impressions",
    "funny signs",
    "funny engineering",
    "construction fails",
    "car fails",
    "sports fails",
    "magic fail",
    "cooking fail",
    "diy fail",
    "gym fail",
    "parkour fail",
    "skateboard fail",
    "bike fail",
    "funny commentary",
    "funny news",
    "funny interview",
    "funny teacher",
    "funny grandpa",
    "funny dad",
    "funny sheep",
    "funny horse",
    "funny penguin",
    "funny monkey"
  ],
  "animals": [
    "cats",
    "kittens",
    "dogs",
    "puppies",
    "parrot",
    "owl",
    "eagle",
    "hawk",
    "crow",
    "penguin",
    "duck",
    "chicken",
    "goat",
    "sheep",
    "cow",
    "horse",
    "donkey",
    "pig",
    "rabbit",
    "hamster",
    "guinea pig",
    "ferret",
    "hedgehog",
    "fox",
    "wolf",
    "bear",
    "lion",
    "tiger",
    "leopard",
    "cheetah",
    "elephant",
    "giraffe",
    "zebra",
    "hippo",
    "rhino",
    "gorilla",
    "monkey",
    "sloth",
    "kangaroo",
    "koala",
    "otter",
    "seal",
    "dolphin",
    "whale",
    "shark",
    "octopus",
    "jellyfish",
    "crab",
    "lobster",
    "snake",
    "lizard",
    "gecko",
    "chameleon",
    "turtle",
    "tortoise",
    "crocodile",
    "alligator",
    "frog",
    "axolotl",
    "spider",
    "ant",
    "bee",
    "butterfly",
    "beetle",
    "praying mantis",
    "dragonfly",
    "snail",
    "fish tank",
    "aquarium",
    "koi pond",
    "betta fish",
    "goldfish",
    "bird feeder",
    "hummingbird",
    "peacock",
    "flamingo",
    "pelican",
    "swan",
    "camel",
    "llama",
    "alpaca",
    "bison",
    "moose",
    "deer",
    "raccoon",
    "squirrel",
    "chipmunk",
    "bat",
    "armadillo",
    "anteater",
    "capybara",
    "red panda",
    "panda",
    "meerkat",
    "lemur",
    "hyena",
    "wild dog",
    "wildlife rescue",
    "animal rescue"
  ],
  "food": [
    "street food",
    "cooking",
    "recipe",
    "bbq",
    "grilling",
    "smoking meat",
    "brisket",
    "steak",
    "burger",
    "pizza",
    "pasta",
    "ramen",
    "sushi",
    "tacos",
    "curry",
    "biryani",
    "kebab",
    "shawarma",
    "dumplings",
    "noodles",
    "fried chicken",
    "wings",
    "sandwich",
    "breakfast",
    "pancakes",
    "eggs",
    "omelette",
    "bread baking",
    "sourdough",
    "cake decorating",
    "chocolate",
    "ice cream",
    "candy making",
    "donuts",
    "coffee",
    "espresso",
    "latte art",
    "tea",
    "smoothie",
    "juice",
    "meal prep",
    "one pot meal",
    "campfire cooking",
    "cast iron",
    "wok",
    "food factory",
    "food hack",
    "fruit cutting",
    "vegetable carving",
    "cheese making",
    "butchery",
    "fish filleting",
    "seafood",
    "oysters",
    "crab legs",
    "lobster cooking",
    "spicy food",
    "hot sauce",
    "pickles",
    "fermentation",
    "jam making",
    "honey harvest",
    "maple syrup",
    "olive oil",
    "spices",
    "salt",
    "street vendor",
    "night market",
    "food truck",
    "chef skills",
    "japanese food",
    "korean food",
    "indian food",
    "turkish food",
    "mexican food",
    "italian food",
    "chinese food",
    "thai food",
    "vietnamese food",
    "arab food",
    "african food",
    "caribbean food",
    "french pastry",
    "german food",
    "british food",
    "american diner",
    "rice dish",
    "soup",
    "stew",
    "salad",
    "sauce",
    "dessert",
    "cookies",
    "pie",
    "bagels",
    "croissant",
    "waffles",
    "popcorn"
  ],
  "travel": [
    "travel",
    "japan travel",
    "tokyo",
    "kyoto",
    "seoul",
    "bangkok",
    "vietnam",
    "bali",
    "india travel",
    "dubai",
    "istanbul",
    "cairo",
    "morocco",
    "kenya safari",
    "south africa",
    "iceland",
    "norway fjords",
    "switzerland",
    "alps",
    "italy travel",
    "rome",
    "venice",
    "paris",
    "london",
    "scotland",
    "ireland",
    "new york",
    "chicago",
    "grand canyon",
    "yellowstone",
    "alaska",
    "canada rockies",
    "mexico travel",
    "peru",
    "machu picchu",
    "patagonia",
    "amazon rainforest",
    "brazil",
    "new zealand",
    "australia outback",
    "great barrier reef",
    "antarctica",
    "desert",
    "island",
    "mountain hiking",
    "road trip",
    "train journey",
    "camping trip",
    "backpacking",
    "hidden places"
  ],
  "satisfying": [
    "satisfying",
    "oddly satisfying",
    "hydraulic press",
    "kinetic sand",
    "slime",
    "soap cutting",
    "pressure washing",
    "carpet cleaning",
    "restoration",
    "rust removal",
    "car detailing",
    "paint mixing",
    "cake icing",
    "glass blowing",
    "pottery wheel",
    "wood turning",
    "lathe",
    "cnc",
    "laser engraving",
    "domino",
    "marble run",
    "rube goldberg",
    "chain reaction",
    "perfect fit",
    "precision",
    "machine",
    "factory process",
    "how its made",
    "assembly line",
    "recycling plant",
    "metal casting",
    "forging",
    "blacksmith",
    "knife making",
    "epoxy resin",
    "woodworking joints",
    "tile cutting",
    "concrete pouring",
    "brick laying",
    "road construction",
    "tree cutting",
    "log splitting",
    "lawn mowing",
    "snow plow",
    "ice resurfacing",
    "ice cutting",
    "sand art",
    "drawing",
    "painting"
  ],
  "niches": [
    "urban exploration",
    "abandoned places",
    "lock picking",
    "key duplication",
    "coin collecting",
    "stamp collecting",
    "rock collecting",
    "meteorite",
    "gemstones",
    "crystal",
    "fossil hunting",
    "metal detecting",
    "treasure hunting",
    "magnet fishing",
    "mudlarking",
    "bottle digging",
    "antique restoration",
    "clock repair",
    "watch repair",
    "watchmaking",
    "typewriter",
    "vinyl records",
    "cassette",
    "vhs",
    "arcade",
    "pinball",
    "retro games",
    "speedrun",
    "rubiks cube",
    "yo yo",
    "juggling",
    "card tricks",
    "magic trick",
    "origami",
    "paper airplane",
    "kite",
    "miniatures",
    "dioramas",
    "lego",
    "bonsai",
    "terrarium",
    "mushroom foraging",
    "bushcraft",
    "survival skills",
    "knife collecting",
    "flashlight",
    "edc",
    "axe throwing",
    "archery",
    "slingshot",
    "blowgun",
    "trebuchet",
    "catapult",
    "potato cannon",
    "rc car",
    "rc plane",
    "fpv drone",
    "weather balloon",
    "ham radio",
    "telescope",
    "astrophotography",
    "night sky",
    "aurora",
    "storm chasing",
    "tornado",
    "lightning",
    "volcano",
    "earthquake",
    "tsunami",
    "glacier",
    "cave diving",
    "caving",
    "free diving",
    "scuba",
    "spearfishing",
    "deep sea",
    "submarine",
    "ship",
    "cargo ship",
    "tugboat",
    "lighthouse",
    "bridge",
    "tunnel",
    "dam",
    "skyscraper",
    "elevator",
    "escalator",
    "crane",
    "excavator",
    "bulldozer",
    "tractor",
    "combine harvester",
    "farming",
    "sawmill",
    "mining",
    "oil rig",
    "power plant",
    "train"
  ],
  "vehicles": [
    "supercar",
    "sports car",
    "muscle car",
    "classic car",
    "car restoration",
    "engine rebuild",
    "v8 engine",
    "turbo",
    "drifting",
    "drag race",
    "rally",
    "f1",
    "nascar",
    "motogp",
    "motorcycle",
    "dirt bike",
    "motocross",
    "go kart",
    "monster truck",
    "truck",
    "semi truck",
    "bus",
    "tram",
    "subway",
    "bullet train",
    "steam locomotive",
    "freight train",
    "airplane",
    "fighter jet",
    "helicopter",
    "airport",
    "pilot",
    "cockpit",
    "landing",
    "takeoff",
    "airshow",
    "boat",
    "sailing",
    "speedboat",
    "jet ski",
    "hovercraft",
    "tank",
    "military vehicle",
    "bicycle",
    "electric scooter",
    "skateboard",
    "snowmobile",
    "amphibious vehicle",
    "camper van",
    "off road"
  ],
  "sports": [
    "football skills",
    "soccer goals",
    "basketball",
    "dunk",
    "three pointer",
    "baseball",
    "home run",
    "cricket",
    "tennis",
    "table tennis",
    "badminton",
    "volleyball",
    "golf",
    "golf swing",
    "hockey",
    "rugby",
    "american football",
    "boxing",
    "ufc",
    "wrestling",
    "sumo",
    "fencing",
    "shooting sport",
    "darts",
    "snooker",
    "billiards",
    "bowling",
    "chess",
    "climbing",
    "bouldering",
    "surfing",
    "skateboarding",
    "snowboarding",
    "skiing",
    "ice skating",
    "cycling",
    "bmx",
    "mountain biking",
    "rowing",
    "kayaking",
    "canoe",
    "swimming",
    "diving",
    "track and field",
    "javelin",
    "shot put",
    "high jump",
    "pole vault"
  ],
  "art": [
    "sketching",
    "pencil drawing",
    "charcoal",
    "ink drawing",
    "watercolor",
    "oil painting",
    "acrylic painting",
    "spray paint art",
    "graffiti",
    "mural",
    "sculpture",
    "clay sculpting",
    "wood carving",
    "stone carving",
    "ice sculpture",
    "sand sculpture",
    "pottery",
    "ceramics",
    "glass art",
    "stained glass",
    "mosaic",
    "metal art",
    "welding art",
    "leather craft",
    "wood burning",
    "engraving",
    "printmaking",
    "animation",
    "stop motion",
    "pixel art",
    "digital art",
    "3d modeling",
    "blender 3d",
    "architecture",
    "interior design",
    "furniture making",
    "lamp design",
    "optical illusion",
    "perspective drawing",
    "anamorphic art",
    "street art",
    "chalk art",
    "tattoo design",
    "lettering",
    "typography",
    "logo design",
    "comic drawing",
    "caricature",
    "portrait drawing"
  ],
  "music": [
    "guitar",
    "guitar solo",
    "bass guitar",
    "drums",
    "drum solo",
    "piano",
    "violin",
    "cello",
    "trumpet",
    "saxophone",
    "flute",
    "harmonica",
    "ukulele",
    "banjo",
    "accordion",
    "bagpipes",
    "didgeridoo",
    "handpan",
    "beatbox",
    "music production",
    "beat making",
    "synthesizer",
    "music theory",
    "instrument making",
    "luthier",
    "street musician",
    "orchestra",
    "choir",
    "a cappella",
    "marching band",
    "percussion",
    "tabla",
    "sitar",
    "oud",
    "kalimba",
    "xylophone",
    "theremin",
    "loop pedal",
    "vinyl dj",
    "scratching",
    "sound design",
    "foley",
    "audio engineering",
    "singing tips",
    "whistling",
    "music history",
    "rock",
    "jazz",
    "blues"
  ],
  "games": [
    "video games",
    "minecraft",
    "minecraft build",
    "gta",
    "fortnite",
    "roblox",
    "zelda",
    "mario",
    "pokemon",
    "chess puzzle",
    "board games",
    "card games",
    "puzzle games",
    "gaming setup",
    "retro gaming",
    "arcade games",
    "game development",
    "indie games",
    "game design",
    "esports",
    "gaming tips",
    "game glitches",
    "game physics",
    "vr gaming",
    "mobile games",
    "strategy games",
    "simulation games",
    "racing games",
    "flight simulator",
    "sandbox games",
    "survival games",
    "horror games",
    "open world",
    "game music",
    "game art",
    "level design",
    "gaming history",
    "console history",
    "game easter eggs",
    "tabletop",
    "dnd",
    "warhammer",
    "miniature painting",
    "lego games",
    "puzzle box",
    "escape room",
    "crossword",
    "sudoku"
  ],
  "nature": [
    "forest",
    "jungle",
    "rainforest",
    "mountains",
    "waterfall",
    "river",
    "lake",
    "ocean waves",
    "beach",
    "coral reef",
    "underwater",
    "tide pools",
    "cliffs",
    "canyon",
    "cave",
    "iceberg",
    "snow",
    "winter",
    "autumn leaves",
    "spring flowers",
    "sunset",
    "sunrise",
    "clouds",
    "rain",
    "thunderstorm",
    "fog",
    "rainbow",
    "timelapse",
    "plants",
    "trees",
    "giant trees",
    "carnivorous plants",
    "flowers blooming",
    "mushrooms",
    "moss",
    "seeds",
    "botany",
    "garden",
    "wildflowers",
    "bamboo",
    "cactus",
    "succulents",
    "wetlands",
    "savanna",
    "tundra",
    "geysers",
    "hot springs"
  ],
  "space": [
    "space",
    "planets",
    "mars",
    "jupiter",
    "saturn",
    "moon",
    "sun",
    "stars",
    "galaxy",
    "nebula",
    "supernova",
    "asteroid",
    "comet",
    "meteor shower",
    "solar eclipse",
    "lunar eclipse",
    "international space station",
    "astronaut",
    "rocket launch",
    "spacex",
    "nasa",
    "james webb telescope",
    "hubble",
    "universe size",
    "exoplanet",
    "alien life",
    "space history",
    "apollo",
    "space shuttle",
    "space suit",
    "zero gravity",
    "space food",
    "mars rover",
    "voyager",
    "satellites",
    "space junk",
    "cosmic",
    "time dilation",
    "big bang",
    "dark matter",
    "neutron star",
    "pulsar",
    "milky way",
    "constellation",
    "observatory",
    "planetarium",
    "space station"
  ],
  "odd": [
    "weird facts",
    "strange inventions",
    "weird food",
    "unusual jobs",
    "rare animals",
    "weird animals",
    "deep sea creatures",
    "strange places",
    "mysteries",
    "unsolved mysteries",
    "optical illusions",
    "mind blowing",
    "paradox",
    "thought experiment",
    "weird science",
    "bizarre",
    "unusual houses",
    "tiny house",
    "tree house",
    "underground house",
    "hobbit house",
    "floating house",
    "weird vehicles",
    "strange machines",
    "weird tools",
    "gadgets you didnt know",
    "weird laws",
    "odd records",
    "world records",
    "guinness record",
    "longest",
    "smallest",
    "biggest",
    "fastest",
    "heaviest",
    "oldest",
    "rarest",
    "most expensive",
    "cheapest",
    "weird sounds",
    "strange noises",
    "weird weather",
    "ball lightning",
    "sinkhole",
    "quicksand",
    "weird rocks",
    "moving rocks",
    "singing sand",
    "bioluminescence"
  ],
  "build": [
    "building a house",
    "log cabin",
    "timber frame",
    "off grid cabin",
    "bunker",
    "underground hut",
    "primitive technology",
    "primitive tools",
    "mud brick",
    "stone wall",
    "dry stone wall",
    "thatched roof",
    "bamboo house",
    "treehouse build",
    "shed build",
    "workbench",
    "tool storage",
    "garage workshop",
    "homemade tools",
    "homemade machine",
    "homemade generator",
    "water wheel",
    "windmill",
    "well digging",
    "irrigation",
    "greenhouse",
    "aquaponics",
    "hydroponics",
    "chicken coop",
    "fence building",
    "gate",
    "deck building",
    "pergola",
    "patio",
    "swimming pool build",
    "pond build",
    "bridge build",
    "boat build",
    "canoe build",
    "furniture build",
    "chair making",
    "table making",
    "bed frame",
    "cabinet",
    "kitchen renovation",
    "bathroom renovation",
    "roof repair",
    "house renovation",
    "tiny home build"
  ]
};
var WORDS = ["screen", "serve", "signed", "slow", "species", "speech", "traffic", "tree", "types", "wearing", "whom", "wonderful", "agreed", "animals", "appears", "begin", "benefits", "bottom", "cities", "demand", "engine", "everybody", "famous", "ideas", "investment", "keeping", "notes", "partner", "plays", "raised", "runs", "solution", "songs", "sources", "southern", "square", "stopped", "structure", "thomas", "traditional", "twice", "wind", "worry", "americans", "appeared", "becomes", "brand", "cent", "count", "covered", "critical", "digital", "forced", "fourth", "fresh", "mental", "mentioned", "missed", "mostly", "mouth", "owner", "photos", "previously", "realize", "remain", "scale", "score", "separate", "smart", "starts", "surface", "throw", "totally", "twitter", "views", "acting", "actions", "african", "arms", "benefit", "budget", "click", "estate", "failed", "faith", "feature", "fund", "generation", "hill", "jack", "larger", "louis", "metal", "profile", "pull", "push", "returned", "rose", "seat", "seemed", "sexual", "target", "village", "agent", "animal", "apply", "authority", "basis", "becoming", "chris", "draw", "dude", "employees", "enter", "follows", "foundation", "gain", "http", "individuals", "japanese", "leaders", "memory", "prime", "projects", "ring", "rise", "selling", "served", "silver", "soul", "spread", "supply", "waste", "weird", "adult", "apparently", "artist", "chairman", "edition", "grade", "happening", "healthy", "institute", "method", "mike", "monday", "nations", "obviously", "option", "prison", "provides", "remains", "senate", "smaller", "somebody", "stone", "strength", "users", "wild", "window", "winner", "arrived", "camp", "cast", "christ", "continues", "correct", "dangerous", "extremely", "firm", "greatest", "handle", "improve", "indeed", "leaves", "movies", "negative", "prevent", "removed", "richard", "spirit", "television", "till", "trouble", "videos", "advantage", "apart", "aware", "customers", "decide", "dinner", "dollars", "eastern", "fifth", "function", "gift", "helping", "herself", "impossible", "influence", "items", "marketing", "mary", "materials", "produce", "progress", "proud", "require", "shooting", "shut", "standards", "tells", "thinks", "wood", "background", "birth", "carried", "charles", "classes", "completed", "concept", "copy", "dear", "drugs", "efforts", "host", "housing", "israel", "journal", "labor", "leadership", "length", "lucky", "neither", "onto", "patient", "possibly", "prove", "rare", "setting", "skills", "software", "thousands", "tough", "units", "alive", "apple", "balance", "birthday", "bitch", "boss", "cards", "changing", "connection", "easier", "fellow", "florida", "knowing", "liked", "magic", "managed", "owned", "request", "stick", "turns", "vehicle", "volume", "wake", "believed", "billion", "busy", "buying", "concerned", "corner", "criminal", "cultural", "develop", "driver", "ends", "existing", "farm", "file", "frank", "guide", "images", "mexico", "operating", "paying", "presented", "raise", "roll", "slightly", "suggest", "surprise", "technical", "thoughts", "treat", "unique", "variety", "violence", "weapons", "yours", "youth", "appreciate", "bigger", "breaking", "discovered", "dont", "edge", "evil", "excited", "forever", "funds", "helps", "henry", "injury", "iron", "lovely", "magazine", "martin", "models", "offers", "ordered", "parliament", "prepared", "reference", "religion", "sites", "somewhere", "stated", "strategy", "teachers", "wine", "accounts", "angeles", "audience", "blog", "closer", "core", "democratic", "description", "dropped", "excellent", "exist", "figures", "forms", "guard", "honest", "issued", "joined", "jones", "lies", "likes", "medicine", "mention", "mountain", "nuclear", "orders", "port", "presence", "reaction", "reduce", "shoot", "sides", "solid", "spanish", "sport", "steps", "stress", "taste", "victory", "afternoon", "assistant", "britain", "citizens", "classic", "clothes", "decisions", "electric", "emergency", "entered", "entirely", "facts", "failure", "festival", "flat", "fuel", "harry", "hello", "houses", "initial", "introduced", "johnson", "kick", "links", "mail", "massive", "matters", "pair", "picked", "pieces", "plane", "plenty", "prince", "proper", "providing", "quarter", "regional", "scott", "session", "shape", "teaching", "toward", "transfer", "upper", "useful", "valley", "watched", "willing", "windows", "zone", "accident", "advanced", "alternative", "anywhere", "articles", "awards", "bringing", "capacity", "cheap", "climate", "communities", "discussion", "drinking", "duty", "fantastic", "feelings", "flying", "governor", "hundred", "industrial", "joint", "museum", "options", "path", "policies", "promise", "proposed", "purchase", "remove", "signs", "spending", "steel", "steve", "supporting", "terrible", "tired", "treated", "turning", "vice", "warm", "afraid", "arts", "beer", "border", "canadian", "command", "crew", "crowd", "dating", "dick", "enemy", "ensure", "filled", "fixed", "intended", "labour", "limit", "ocean", "powers", "profit", "proof", "republican", "soldiers", "suit", "wins", "appearance", "asian", "attorney", "banks", "behavior", "bodies", "brothers", "buildings", "chair", "creating", "debt", "domestic", "expensive", "grew", "historical", "homes", "honestly", "honor", "jump", "launch", "listed", "minimum", "native", "noted", "originally", "planned", "sets", "suddenly", "supreme", "survey", "tech", "update", "user", "writer", "yellow", "younger", "ancient", "attacks", "charges", "combined", "connected", "contains", "download", "email", "ending", "exercise", "express", "flow", "formed", "girlfriend", "hero", "illegal", "increasing", "joke", "loan", "methods", "officials", "performed", "planet", "restaurant", "selected", "shared", "shopping", "soft", "stuck", "sugar", "suggested", "supported", "surprised", "taught", "transport", "accepted", "adding", "affairs", "allows", "appeal", "applied", "appropriate", "artists", "boston", "confirmed", "device", "drama", "entry", "factor", "feed", "golden", "grant", "grown", "heads", "hoping", "keeps", "lawyer", "legs", "lying", "measures", "mistake", "muslim", "platform", "pool", "pulled", "regarding", "relations", "requires", "route", "saved", "schedule", "scientific", "shoes", "smoke", "squad", "teach", "testing", "tests", "values", "walked", "williams", "abuse", "angry", "businesses", "candidate", "comfortable", "concern", "developing", "discuss", "elections", "emotional", "everywhere", "facilities", "falling", "guns", "hole", "holiday", "interests", "internal", "italian", "italy", "jersey", "laugh", "letters", "liberal", "listening", "loves", "lunch", "milk", "pack", "payment", "perform", "recorded", "relatively", "sector", "sharing", "storm", "streets", "strike", "studio", "weak", "youtube", "actor", "advance", "apartment", "asia", "chain", "chapter", "committed", "confidence", "cook", "cute", "equal", "fake", "finance", "focused", "hits", "identity", "journey", "kitchen", "korea", "leads", "maintain", "measure", "numerous", "owners", "posts", "properties", "quiet", "revealed", "split", "task", "taxes", "taylor", "twenty", "urban", "acts", "affected", "aircraft", "approved", "argument", "arrested", "claimed", "conflict", "considering", "corporate", "determined", "documents", "escape", "extended", "factors", "faster", "fault", "fill", "films", "flowers", "friendly", "lights", "millions", "mixed", "phase", "properly", "pure", "reduced", "residents", "revenue", "secure", "smile", "strange", "talent", "temperature", "thousand", "tony", "troops", "votes", "authorities", "basically", "besides", "bird", "blame", "bowl", "causes", "collected", "context", "coverage", "determine", "display", "dying", "elected", "examples", "experienced", "falls", "false", "fired", "forgot", "funding", "identified", "incredible", "inspired", "launched", "meat", "ministry", "mode", "neck", "noticed", "novel", "obvious", "passing", "positions", "remaining", "scored", "shirt", "shots", "slowly", "stadium", "stores", "surgery", "trading", "tuesday", "vision", "whenever", "worried", "zero", "alex", "allowing", "begins", "champion", "charged", "cream", "crisis", "daniel", "delivered", "editor", "estimated", "giant", "iran", "jail", "kingdom", "literature", "mayor", "minor", "moments", "opposite", "orange", "ourselves", "pages", "remained", "selection", "serving", "signal", "stream", "struggle", "suicide", "talked", "theme", "thursday", "tiny", "typically", "usual", "vehicles", "virginia", "voted", "voting", "walls", "wave", "alcohol", "assembly", "bright", "brings", "capable", "carrying", "chosen", "combination", "customer", "cutting", "desire", "destroyed", "draft", "drunk", "essential", "fail", "familiar", "finds", "granted", "guilty", "humans", "hundreds", "improved", "jewish", "largely", "laughing", "markets", "medium", "ohio", "papers", "perfectly", "recommend", "referred", "relevant", "seek", "sending", "solo", "spoke", "stands", "talks", "ticket", "unable", "upset", "wing", "answers", "birds", "bomb", "creative", "cycle", "dealing", "directed", "educational", "extreme", "facility", "fields", "goods", "hang", "holds", "info", "mainly", "maximum", "newspaper", "offering", "republic", "reserve", "returns", "scared", "scottish", "shares", "switch", "territory", "threat", "tickets", "wales", "adults", "affect", "appointed", "armed", "aside", "assistance", "bell", "blow", "bond", "boyfriend", "careful", "concerns", "controlled", "corporation", "danger", "deals", "delivery", "deserve", "devices", "dollar", "dreams", "empty", "enjoyed", "explained", "faces", "folks", "fucked", "gender", "instance", "kinda", "matches", "mile", "motion", "moves", "nick", "pacific", "prize", "realized", "reasonable", "receiving", "register", "resolution", "rural", "ryan", "saving", "sees", "singing", "spain", "tools", "typical", "universe", "warning", "wars", "wednesday", "admit", "attitude", "branch", "conducted", "decades", "dedicated", "definition", "favor", "flag", "frame", "guest", "heaven", "jackson", "load", "plot", "possibility", "random", "recovery", "rent", "replace", "represent", "reviews", "scenes", "seeking", "senator", "sentence", "teeth", "tips", "trained", "understood", "academic", "academy", "accurate", "achieve", "adam", "afford", "andrew", "assume", "bottle", "bunch", "category", "chat", "cheese", "chemical", "clinton", "competitive", "detail", "diet", "favourite", "fruit", "harder", "index", "item", "lane", "mess", "navy", "normally", "occurred", "opposition", "parent", "permanent", "personally", "pleasure", "prefer", "programme", "scheme", "shift", "stood", "storage", "tend", "tight", "ultimately", "unlike", "weekly", "yard", "anybody", "assets", "button", "candidates", "combat", "consumer", "counter", "creation", "crown", "crying", "defined", "depending", "depression", "describe", "drivers", "employment", "exclusive", "excuse", "expert", "frequently", "grace", "hopefully", "identify", "importance", "kevin", "laid", "latter", "object", "partners", "pattern", "performing", "personnel", "perspective", "pregnant", "premier", "promote", "revolution", "rooms", "severe", "sleeping", "suppose", "tool", "tournament", "turkey", "victim", "victims", "agents", "amazon", "arrest", "attend", "brilliant", "carbon", "catholic", "chose", "circle", "concert", "crash", "declared", "deliver", "depth", "deputy", "dirty", "doctors", "earned", "electronic", "error", "existence", "experiences", "expression", "factory", "headed", "interior", "legislation", "maintenance", "manner", "mate", "matt", "nearby", "noise", "origin", "pakistan", "panel", "personality", "plate", "practices", "prepare", "relief", "replaced", "resistance", "retail", "rice", "roads", "roof", "shame", "ships", "somewhat", "staying", "stronger", "surely", "updated", "writers", "absolute", "advertising", "agencies", "bathroom", "bible", "cable", "calm", "checked", "client", "constant", "dates", "degrees", "democrats", "doors", "driven", "dumb", "exciting", "expansion", "heavily", "hide", "incident", "irish", "linked", "manage", "messages", "michigan", "multi", "politicians", "print", "quit", "refused", "reporting", "sight", "sing", "soviet", "weapon", "widely", "worldwide", "ages", "anniversary", "attractive", "bike", "broad", "burn", "cake", "causing", "closely", "constantly", "contest", "deaths", "depends", "drawn", "fees", "francisco", "haha", "hardly", "height", "hidden", "hong", "invited", "letting", "loud", "manchester", "marine", "motor", "officially", "peak", "portion", "pounds", "puts", "reform", "regions", "represented", "respond", "sample", "seats", "secondary", "solar", "somehow", "stayed", "suffering", "sydney", "tries", "ultimate", "unknown", "wilson", "wondering", "attached", "attacked", "balls", "battery", "bills", "blind", "breath", "brief", "carolina", "chest", "conduct", "debut", "decade", "destroy", "differences", "edward", "engaged", "experts", "expressed", "external", "fantasy", "grab", "hollywood", "immediate", "joseph", "license", "paint", "pink", "principal", "recognize", "recognized", "registered", "regularly", "rising", "seasons", "shipping", "singer", "smoking", "steam", "suffered", "survive", "tall", "thats", "theatre", "therapy", "witness", "adopted", "campus", "chances", "childhood", "clinical", "clubs", "comedy", "commander", "comparison", "covers", "defeat", "defence", "democracy", "detailed", "entitled", "exact", "exposed", "injured", "jordan", "kinds", "lets", "loans", "lock", "musical", "nose", "objects", "opposed", "organized", "plastic", "protected", "purposes", "quote", "recording", "semi", "statements", "suspect", "swear", "techniques", "trend", "valuable", "wise", "yards", "aged", "approval", "aspects", "attempts", "bread", "burning", "champions", "contain", "convention", "dancing", "document", "employee", "engineer", "equivalent", "facing", "fairly", "fingers", "ford", "founded", "functions", "gang", "graduate", "greek", "hanging", "inner", "islands", "lift", "marked", "memories", "miller", "monthly", "operate", "outstanding", "permission", "porn", "racing", "recommended", "regulations", "reply", "republicans", "roman", "scientists", "shoulder", "shower", "solutions", "sons", "stations", "stephen", "tower", "tradition", "visited", "visual", "wheel", "zealand", "achieved", "admitted", "appointment", "authors", "barely", "bush", "celebrate", "challenges", "coal", "colour", "criticism", "davis", "effectively", "eric", "extensive", "faced", "filed", "formation", "fought", "gained", "gallery", "highway", "historic", "hunt", "improvement", "inch", "initially", "junior", "jury", "kong", "korean", "marks", "monster", "obtained", "olympic", "pride", "promised", "repeat", "returning", "riding", "rough", "santa", "settlement", "smell", "sought", "studied", "suggests", "surrounding", "tone", "topic", "toronto", "universal", "vast", "visitors", "wanting", "auto", "consistent", "continuing", "earn", "exists", "finger", "grey", "heading", "howard", "ignore", "involving", "latin", "lewis", "meal", "meanwhile", "meetings", "naturally", "necessarily", "offices", "pants", "partnership", "payments", "percentage", "pocket", "practical", "primarily", "proved", "rape", "regardless", "relative", "represents", "rescue", "resulting", "rush", "sarah", "sessions", "sharp", "simon", "soccer", "stable", "structures", "supplies", "symptoms", "temporary", "tested", "trick", "attended", "audio", "bone", "brian", "bullshit", "chamber", "chart", "clothing", "complicated", "confused", "defend", "divided", "elizabeth", "everyday", "extent", "fishing", "format", "gotten", "harm", "healthcare", "household", "immigration", "impressive", "jews", "joining", "killer", "lesson", "limits", "loving", "managers", "membership", "miami", "mirror", "mount", "nights", "occur", "parking", "proposal", "province", "purchased", "recognition", "reputation", "rolling", "shortly", "situations", "strongly", "tears", "technique", "thin", "tied", "accused", "adventure", "argue", "assessment", "atmosphere", "awful", "bedroom", "belief", "bound", "breaks", "carefully", "choices", "closing", "cloud", "colorado", "colors", "contrast", "courses", "courts", "donald", "drew", "element", "elsewhere", "establish", "extension", "files", "founder", "gear", "georgia", "hills", "hitting", "increases", "jason", "locations", "loose", "machines", "moral", "offensive", "package", "pointed", "poverty", "processes", "processing", "qualified", "railway", "reaching", "ridiculous", "sensitive", "server", "shock", "silence", "soldier", "superior", "supporters", "thick", "threw", "tons", "transition", "violent", "voters", "wash", "acid", "alan", "alongside", "angel", "anxiety", "babies", "bars", "bonus", "castle", "charity", "clients", "compare", "contained", "covering", "curious", "directors", "discovery", "discussed", "duke", "egypt", "encourage", "enforcement", "featuring", "finals", "flash", "formal", "formula", "fort", "governments", "gray", "gross", "horses", "hungry", "informed", "innocent", "jeff", "losses", "luke", "math", "minds", "mistakes", "mystery", "networks", "olympics", "palace", "passes", "penalty", "phones", "photography", "producing", "protest", "publication", "rating", "refer", "scheduled", "select", "silent", "spoken", "suffer", "temple", "tracks", "trail", "uncle", "unusual", "waters", "woods", "arrival", "asks", "assault", "awareness", "badly", "bath", "captured", "chase", "components", "concrete", "dave", "deeply", "explanation", "exposure", "featured", "fiction", "guarantee", "happiness", "harris", "hearts", "horrible", "ideal", "illinois", "injuries", "islamic", "jimmy", "kelly", "legend", "lieutenant", "mini", "mood", "muscle", "muslims", "passion", "picking", "pleased", "procedure", "producer", "pushing", "rank", "replacement", "retired", "roles", "sand", "savings", "settled", "shadow", "singles", "tape", "thread", "victoria", "visiting", "wage", "andy", "avenue", "bags", "beating", "believes", "blocks", "boring", "charlie", "checking", "clock", "commitment", "confident", "containing", "copies", "crimes", "custom", "denied", "desk", "drinks", "episodes", "farmers", "grounds", "helpful", "horror", "iphone", "iraq", "label", "liverpool", "locked", "naked", "opens", "output", "persons", "pitch", "plain", "pushed", "raising", "rear", "reveal", "romantic", "scores", "sisters", "speaks", "stages", "strategic", "welfare", "winners", "wire", "worker", "afterwards", "alright", "android", "anger", "assist", "attempted", "behalf", "belt", "capture", "centers", "ceremony", "comic", "cops", "cuts", "dallas", "designer", "diamond", "dressed", "economics", "efficient", "electrical", "employed", "enjoying", "entering", "essentially", "expecting", "explains", "flower", "ghost", "guests", "handed", "houston", "https", "hunting", "industries", "islam", "jane", "judges", "languages", "maps", "morgan", "moscow", "nervous", "newly", "ordinary", "participate", "prayer", "principles", "racist", "rarely", "references", "sexy", "skill", "soil", "solve", "stomach", "struck", "studying", "suck", "supports", "trash", "ugly", "vegas", "virus", "walker", "whoever", "amounts", "anthony", "arthur", "aspect", "banned", "boost", "bureau", "colonel", "comfort", "controls", "cousin", "crack", "deck", "demands", "dies", "dragon", "dramatic", "dust", "dutch", "engineers", "foods", "hired", "illness", "inspiration", "institution", "knife", "lately", "lowest", "memorial", "mexican", "minority", "opinions", "patterns", "presents", "priority", "promotion", "rail", "readers", "remote", "repair", "root", "saint", "steal", "stolen", "telephone", "titles", "trans", "whereas", "abandoned", "acquired", "actors", "alexander", "alliance", "annoying", "buddy", "buried", "butter", "cares", "columbia", "conclusion", "confirm", "contracts", "convinced", "crap", "dean", "decent", "decline", "delay", "describes", "downtown", "elite", "enemies", "forgotten", "forth", "gods", "hire", "hopes", "insane", "installed", "israeli", "layer", "managing", "marry", "nowhere", "nurse", "obtain", "organic", "ownership", "poetry", "pray", "printed", "recall", "sake", "sheet", "signing", "smooth", "spiritual", "stops", "string", "sudden", "sweden", "syria", "throwing", "thrown", "vacation", "abroad", "arab", "assigned", "associate", "assumed", "atlantic", "bench", "bother", "broadcast", "cambridge", "citizen", "cleaning", "compete", "consists", "consumers", "contributed", "critics", "damaged", "disaster", "discover", "disney", "entrance", "equally", "fallen", "figured", "fitness", "francis", "friendship", "gary", "handling", "idiot", "intense", "keys", "lawyers", "lifetime", "liquid", "medal", "mortgage", "narrative", "narrow", "observed", "physics", "posting", "potentially", "reduction", "reflect", "refuse", "researchers", "resource", "roger", "ross", "sciences", "seattle", "serves", "shell", "silly", "subsequent", "towns", "translation", "visible", "adds", "allen", "amendment", "angle", "arizona", "arrive", "belong", "berlin", "bishop", "channels", "clark", "commonly", "connect", "defensive", "designs", "efficiency", "enterprise", "experiment", "females", "findings", "firms", "forum", "gifts", "grass", "hence", "incredibly", "journalist", "kicked", "lessons", "lists", "maintained", "mill", "occasion", "oxford", "pace", "passenger", "pope", "possession", "races", "rapid", "regulation", "resident", "rocks", "shaped", "sixth", "spin", "styles", "subjects", "sucks", "suitable", "thirty", "valid", "vital", "whilst", "agriculture", "alleged", "anna", "atlanta", "bands", "christians", "collect", "commerce", "creek", "currency", "emotions", "exhibition", "fraud", "funeral", "genuine", "gordon", "honey", "honour", "hook", "hunter", "immigrants", "improving", "introduce", "kansas", "lands", "legacy", "matthew", "merely", "patrick", "phil", "prisoners", "publishing", "ratio", "regret", "rejected", "remind", "resort", "resulted", "reverse", "routine", "scary", "seed", "settle", "spell", "summary", "survival", "sword", "tongue", "ward", "waves", "wayne", "achievement", "anderson", "argued", "asleep", "austin", "automatic", "begun", "behaviour", "cents", "coat", "consent", "daddy", "destruction", "diego", "diseases", "divorce", "drove", "ears", "engage", "fate", "frequency", "gaming", "gene", "glory", "heritage", "initiative", "interviews", "jean", "landscape", "logic", "meets", "melbourne", "microsoft", "objective", "privacy", "procedures", "profits", "reducing", "regard", "residence", "roughly", "salary", "scoring", "script", "searching", "sections", "strip", "surrounded", "threatened", "transferred", "tube", "walter", "wisconsin", "writes", "ambassador", "apps", "awarded", "banking", "breast", "cant", "carter", "chelsea", "chemistry", "concluded", "consumption", "corruption", "cotton", "crossed", "detroit", "discount", "dozen", "engines", "epic", "exception", "exit", "expand", "fancy", "gorgeous", "grateful", "heroes", "holes", "impression", "inches", "indicate", "input", "johnny", "josh", "knock", "leather", "lips", "luxury", "lyrics", "masters", "movements", "operated", "ought", "outcome", "painted", "poll", "preferred", "pulling", "ranked", "referring", "removal", "reporter", "risks", "screaming", "sept", "sequence", "singapore", "stretch", "tear", "terrorist", "theater", "ties", "twelve", "versions", "virgin", "voices", "wishes", "absence", "asshole", "athletes", "bears", "boxes", "bruce", "bull", "cameras", "contribute", "couples", "delicious", "deny", "deserves", "ease", "extend", "fame", "flood", "generated", "genetic", "glasses", "impressed", "indicated", "instant", "investors", "involves", "kate", "kills", "liberty", "maria", "ministers", "monitoring", "occurs", "passengers", "photographs", "principle", "producers", "progressive", "punishment", "rapidly", "reader", "restaurants", "reveals", "roots", "samples", "shops", "swing", "tail", "texts", "twin", "upcoming", "veterans", "alert", "arena", "arguments", "billy", "boom", "boots", "brave", "claiming", "column", "commit", "composition", "computers", "crossing", "defending", "density", "difficulty", "dropping", "drops", "elementary", "ethnic", "expenses", "fleet", "foster", "fuckin", "fundamental", "genius", "greatly", "guidance", "hospitals", "infection", "instagram", "intention", "iowa", "jokes", "knee", "mechanical", "nigeria", "parks", "periods", "precious", "pregnancy", "premium", "preparing", "pretend", "priest", "prominent", "proven", "radical", "remembered", "requested", "residential", "reward", "rings", "robin", "russell", "shake", "shore", "spots", "stats", "struggling", "substantial", "teen", "trap", "uniform", "wildlife", "wooden", "aggressive", "anne", "answered", "apparent", "bang", "blast", "brands", "centuries", "communist", "complaint", "component", "connections", "courage", "cure", "desperate", "diversity", "duties", "encouraged", "faculty", "feedback", "fighter", "frozen", "guards", "hiding", "humanity", "innovation", "instruments", "invest", "jacket", "justin", "legislative", "listing", "manual", "mothers", "murdered", "nursing", "occupied", "ongoing", "operator", "painful", "pound", "preparation", "punch", "purple", "railroad", "releases", "rick", "romance", "submitted", "sufficient", "survived", "suspended", "tissue", "trailer", "trends", "trials", "ukraine", "underground", "versus", "virtual", "walks", "wounded", "amongst", "arranged", "arsenal", "attending", "attracted", "biological", "bite", "blocked", "boards", "burned", "categories", "checks", "chip", "concerning", "dare", "database", "define", "disorder", "distributed", "districts", "documentary", "domain", "dynamic", "edited", "engagement", "explore", "favour", "fewer", "footage", "giants", "grave", "hamilton", "indiana", "investigate", "jonathan", "laboratory", "lawrence", "lincoln", "literary", "mask", "midnight", "minnesota", "oscar", "packed", "praise", "psychology", "relation", "rocket", "ruin", "saudi", "sean", "secrets", "slave", "stability", "steady", "stones", "symbol", "terminal", "toilet", "treaty", "triple", "unlikely", "updates", "viewed", "affair", "agenda", "calendar", "cape", "collective", "cooperation", "craft", "darkness", "deeper", "devil", "edit", "enable", "equity", "estimates", "failing", "finishing", "fortune", "gates", "goodbye", "graham", "hardware", "hillary", "hurts", "invite", "involvement", "kentucky", "madrid", "nuts", "oregon", "partly", "petition", "phrase", "physically", "protecting", "racial", "rated", "regime", "rivers", "rounds", "ruled", "separated", "shield", "similarly", "slide", "stem", "summit", "talented", "throat", "touched", "visits", "warriors", "wisdom", "accounting", "alien", "attacking", "awkward", "beast", "beef", "candy", "carrier", "celebration", "celebrity", "certificate", "cited", "clay", "coaching", "colleagues", "constructed", "dated", "default", "delhi", "derived", "dialogue", "disabled", "distinct", "drag", "educated", "eligible", "estimate", "execution", "existed", "fifty", "followers", "fool", "framework", "franchise", "funded", "furniture", "generations", "guaranteed", "integrated", "intelligent", "interaction", "journalists", "lifestyle", "lighting", "lisa", "loop", "mall", "overseas", "philippines", "polish", "recover", "regarded", "relax", "reliable", "rely", "remarkable", "responses", "ruling", "sacrifice", "sole", "stopping", "strategies", "succeed", "tables", "tale", "targets", "timing", "volunteers", "witnesses", "wore", "worship", "worthy", "acted", "alarm", "bass", "bloody", "breathing", "butt", "counts", "creates", "crucial", "daughters", "dependent", "discussions", "drives", "dual", "edinburgh", "equipped", "expanded", "feeding", "filter", "globe", "grades", "greece", "gulf", "highlights", "hoped", "intent", "involve", "judgment", "kennedy", "knight", "larry", "lmao", "logo", "malaysia", "mature", "moore", "nazi", "netherlands", "odds", "peaceful", "philip", "prevention", "printing", "promoting", "publicly", "pump", "repeated", "replied", "requests", "revenge", "satisfied", "signals", "slip", "spaces", "spare", "specialist", "stocks", "stranger", "submit", "surprising", "thompson", "threats", "tourism", "turkish", "volunteer", "acceptable", "allies", "attempting", "auction", "bonds", "challenging", "chaos", "churches", "cleveland", "composed", "copper", "corp", "corps", "counting", "credits", "dawn", "dispute", "earnings", "editing", "executed", "firing", "fits", "frequent", "gardens", "gathered", "hilarious", "ignored", "investments", "isis", "margin", "maryland", "mechanism", "moderate", "murray", "oklahoma", "opera", "overcome", "parallel", "passage", "quest", "radiation", "shocked", "sized", "stroke", "stunning", "topics", "trains", "traveling", "treating", "tune", "utility", "vessel", "weed", "wherever", "acquisition", "addressed", "alabama", "alice", "angels", "anime", "announce", "autumn", "backed", "barry", "bold", "borders", "breathe", "cameron", "choosing", "classical", "classified", "clip", "coaches", "coins", "concepts", "conspiracy", "controversy", "convince", "cooper", "disappeared", "encounter", "equality", "exam", "examination", "fails", "federation", "fiscal", "guardian", "homeless", "instrument", "jerry", "lover", "mainstream", "menu", "missouri", "mounted", "mutual", "nope", "occasions", "offense", "oral", "panic", "pays", "peoples", "pursue", "realise", "refugees", "removing", "requirement", "responded", "ruined", "scope", "segment", "spectrum", "stays", "terror", "venture", "virtually", "waited", "warren", "worn", "accompanied", "adams", "aids", "aimed", "alpha", "approaches", "arguing", "arrangement", "beliefs", "boats", "boundaries", "brick", "brooklyn", "colleges", "danny", "designated", "emperor", "employers", "enormous", "errors", "focusing", "forgive", "gains", "garage", "gathering", "guidelines", "handled", "hosted", "indians", "indonesia", "inquiry", "inspector", "jumped", "khan", "loaded", "lonely", "maintaining", "measured", "mercy", "newspapers", "outer", "oxygen", "pipe", "pissed", "poem", "powder", "powered", "promises", "quotes", "racism", "ratings", "reads", "recovered", "refers", "rude", "screw", "seventh", "shelter", "signature", "sooner", "stewart", "strikes", "suggesting", "suits", "toys", "tracking", "tribute", "trigger", "vary", "venue", "wages", "wells", "wheels", "abortion", "accuracy", "albert", "applying", "artificial", "belongs", "beneath", "bullet", "burns", "carl", "celebrated", "conversion", "copyright", "counties", "democrat", "deposit", "destination", "dirt", "diverse", "divine", "emails", "exclusively", "export", "formerly", "functional", "gather", "grandfather", "habit", "harvard", "indicates", "isolated", "jealous", "knocked", "landed", "laughed", "laura", "lazy", "mama", "marshall", "mitchell", "modified", "municipal", "naval", "neighbors", "nelson", "neutral", "noble", "picks", "poland", "popularity", "pussy", "reactions", "relate", "sacred", "securities", "shoe", "speakers", "springs", "steven", "suggestions", "supplied", "susan", "suspension", "terrorism", "terry", "toxic", "treasury", "unions", "upgrade", "warrant", "wider", "wound", "aaron", "actively", "afghanistan", "applies", "asset", "assuming", "backing", "baker", "barcelona", "blessed", "brazilian", "brush", "burden", "campbell", "carries", "casual", "certified", "charter", "chef", "civilian", "coalition", "cock", "complain", "complaints", "denver", "describing", "differently", "directions", "discipline", "discussing", "disgusting", "dominant", "earning", "emma", "essay", "expense", "explaining", "furthermore", "graphic", "greg", "healing", "hiring", "hosts", "implemented", "instantly", "invasion", "jacob", "jumping", "legendary", "maker", "margaret", "opponents", "outdoor", "palm", "parker", "photograph", "pole", "quarters", "queensland", "rangers", "ranks", "reception", "regulatory", "reviewed", "rolls", "rubber", "secured", "serial", "settings", "shed", "sponsored", "stealing", "strict", "substance", "suggestion", "syndrome", "tasks", "trips", "ultra", "usage", "utah", "worlds", "affordable", "amateur", "appeals", "argentina", "baltimore", "batman", "bearing", "beats", "biology", "bobby", "briefly", "canal", "cancelled", "charlotte", "cheaper", "christopher", "climb", "competing", "completion", "cruise", "custody", "delete", "departure", "developers", "eagles", "employer", "evans", "explosion", "fluid", "folk", "generate", "handsome", "holidays", "hotels", "imagination", "integration", "integrity", "leaf", "legitimate", "loads", "magical", "mills", "motivation", "nasty", "oliver", "pension", "permit", "perry", "plates", "pleasant", "portrait", "productive", "reminds", "reserves", "safely", "shirts", "shorter", "slight", "socialist", "streaming", "targeted", "tension", "thailand", "theories", "touching", "twist", "unity", "useless", "viewers", "winds", "woke", "abilities", "advocate", "aims", "backup", "beaten", "bitter", "blown", "branches", "campaigns", "chips", "clever", "clinic", "closest", "collections", "continuous", "converted", "correctly", "creator", "creatures", "criteria", "declined", "detective", "disability", "dish", "douglas", "egyptian", "evaluation", "excess", "fence", "fifa", "fighters", "flights", "forcing", "forming", "franklin", "fred", "gradually", "habits", "hawaii", "highlight", "holder", "hood", "hung", "identical", "imperial", "jose", "legally", "lied", "listened", "males", "meters", "nail", "nonsense", "ontario", "operational", "orleans", "owns", "phoenix", "playoffs", "poet", "quoted", "relating", "repeatedly", "robinson", "rolled", "scientist", "sink", "skip", "slavery", "snap", "sorts", "souls", "stole", "swedish", "swim", "swiss", "tennessee", "transaction", "veteran", "vulnerable", "wealthy", "attract", "barbara", "beta", "blowing", "bored", "bronze", "caring", "catching", "cheating", "chronic", "cleared", "communicate", "convicted", "cultures", "dealt", "delayed", "demonstrate", "departments", "depend", "developer", "diagnosis", "dismissed", "dose", "eighth", "experiments", "flesh", "flip", "forty", "generous", "germans", "hated", "implement", "influenced", "jerusalem", "kidding", "loyal", "marijuana", "mentally", "missions", "occupation", "opponent", "paintings", "patch", "patience", "pointing", "pollution", "precisely", "prisoner", "privilege", "proposals", "protests", "punk", "radar", "regards", "relatives", "resist", "solely", "stepped", "striking", "terrorists", "tourist", "transit", "trucks", "trusted", "vessels", "villa", "volumes", "websites", "wireless", "wondered", "wrap", "wright", "adopt", "airlines", "albums", "anytime", "beings", "beside", "blade", "boot", "bottles", "bucks", "bulk", "camps", "cargo", "census", "coastal", "coin", "colored", "commentary", "confusion", "corn", "cried", "customs", "dealer", "deemed", "destiny", "distant", "emerging", "emotion", "emphasis", "ethics", "excitement", "exploration", "fights", "filling", "filming", "glasgow", "graphics", "helen", "humor", "insight", "invested", "jennifer", "louisiana", "marie", "meals", "mississippi", "nerve", "netflix", "nightmare", "operators", "overnight", "partially", "platforms", "populations", "poster", "practically", "preserve", "produces", "qualify", "raid", "ranging", "ranking", "receives", "respective", "restricted", "routes", "samuel", "sandy", "scenario", "situated", "slaves", "sony", "spotted", "spreading", "stanley", "sustainable", "sustained", "taxi", "themes", "threatening", "tobacco", "trace", "trapped", "turner", "wasted", "weakness", "widespread", "xbox", "accepting", "accessible", "acknowledge", "advised", "advisory", "assignment", "balanced", "bare", "basement", "bases", "battles", "bias", "birmingham", "bits", "cancel", "carpet", "ceiling", "cherry", "chill", "clue", "codes", "cole", "collapse", "collecting", "compound", "conscious", "consecutive", "contents", "costume", "craig", "deleted", "devoted", "didnt", "displayed", "dominated", "earl", "endless", "escaped", "examine", "floating", "garbage", "gospel", "grain", "grid", "grows", "heating", "knees", "lions", "metro", "mines", "mixture", "nominated", "patent", "perception", "physician", "portland", "proceed", "proceedings", "pupils", "reserved", "restore", "rifle", "rival", "runner", "sadly", "shoulders", "sits", "sizes", "slept", "soap", "spray", "stored", "stressed", "structural", "suite", "tropical", "ukrainian", "unnecessary", "verse", "victor", "vintage", "warned", "watson", "acres", "adapted", "adoption", "anonymous", "antonio", "approaching", "artistic", "attendance", "aviation", "barrel", "beds", "beloved", "bless", "celebrating", "charging", "chemicals", "chuck", "cinema", "colonial", "comics", "compliance", "contrary", "controlling", "couch", "crush", "decrease", "defeated", "diabetes", "dressing", "expanding", "fears", "fires", "genre", "gentle", "grammar", "illustrated", "invented", "jake", "jamie", "jessica", "keith", "kent", "layers", "lease", "licensed", "loyalty", "madison", "magnetic", "metres", "monsters", "mysterious", "notion", "partial", "piss", "placing", "propaganda", "reflection", "reminded", "resolve", "scandal", "shine", "substitute", "tactics", "testimony", "thai", "treasure", "trophy", "tweet", "tyler", "underlying", "unfair", "villages", "acceptance", "accidents", "affects", "annually", "apologize", "appreciated", "approached", "arriving", "aunt", "benjamin", "blake", "bubble", "buyers", "casino", "charts", "connecting", "counsel", "creature", "deadly", "decides", "desired", "embrace", "emerged", "exhibit", "flew", "gentleman", "halloween", "hammer", "hitler", "hosting", "icon", "imposed", "indigenous", "infinite", "inter", "introducing", "iranian", "kicking", "laying", "legislature", "liability", "maine", "makers", "manhattan", "marathon", "marvel", "michelle", "moreover", "neil", "ours", "parade", "paradise", "perceived", "pics", "planes", "politician", "preliminary", "premiere", "presidency", "reaches", "react", "realistic", "remarks", "retain", "roberts", "rocky", "russians", "saints", "scratch", "shade", "sheets", "sheriff", "sometime", "spirits", "sporting", "strictly", "sunshine", "teens", "thou", "tier", "tommy", "travelling", "vancouver", "vocal", "warrior", "worries", "yield", "admission", "adventures", "appearing", "bacon", "barrier", "belgium", "believing", "blacks", "bombs", "burst", "caps", "casting", "cattle", "classroom", "collins", "colours", "compromise", "convenient", "costa", "criminals", "crop", "elderly", "eliminate", "farmer", "finest", "grants", "harbor", "harvey", "hates", "incidents", "inform", "jeremy", "lesbian", "lovers", "mathematics", "medication", "minded", "morris", "norway", "podcast", "portfolio", "promoted", "protocol", "quietly", "rachel", "replacing", "scholarship", "screening", "sends", "smiling", "southeast", "stake", "stating", "strain", "suspected", "swift", "tackle", "tigers", "timeline", "torture", "traded", "translated", "tricks", "twins", "urgent", "vegetables", "vertical", "violation", "wallet", "welsh", "workshop", "wrapped", "aboard", "abstract", "accent", "addiction", "associates", "awake", "beam", "beans", "binding", "blank", "buffalo", "commons", "contacts", "conviction", "corrupt", "curve", "depressed", "deserved", "dining", "disorders", "duration", "eddie", "emily", "encouraging", "farms", "fifteen", "flows", "genes", "graduated", "grandmother", "harsh", "heights", "horn", "hurry", "immune", "inflation", "ingredients", "inspection", "install", "instruction", "intensity", "inventory", "invitation", "judicial", "justify", "kyle", "lakes", "lean", "lecture", "libraries", "logical", "mason", "meaningful", "migration", "missile", "motivated", "muscles", "nancy", "norman", "northwest", "nurses", "organ", "patrol", "pearl", "peer", "pepper", "pile", "plug", "provision", "releasing", "requiring", "revised", "scream", "stairs", "staring", "statistical", "sticks", "strangers", "succeeded", "sweat", "switched", "syrian", "tattoo", "teenage", "thunder", "tours", "tragedy", "trauma", "vincent", "accordance", "acquire", "activist", "activists", "addresses", "alike", "applicable", "arrow", "bend", "boundary", "breach", "cabin", "cage", "chancellor", "cheers", "circles", "closet", "combine", "companion", "comparing", "consultant", "controller", "courtesy", "cuba", "damages", "demanding", "disc", "dishes", "dozens", "eaten", "embassy", "engaging", "fascinating", "financing", "fitted", "flexible", "gaining", "gentlemen", "goodness", "guilt", "haven", "homework", "households", "iconic", "infected", "keen", "kenya", "lesser", "liberals", "mandatory", "mechanics", "mere", "miracle", "murphy", "nathan", "observation", "operates", "permitted", "phenomenon", "pittsburgh", "playoff", "precise", "profession", "prospect", "protective", "providers", "publisher", "putin", "reportedly", "retreat", "rookie", "seeks", "sentences", "separation", "sexually", "skilled", "sterling", "stuart", "surgeon", "theft", "understands", "valve", "visa", "washing", "adjacent", "agreements", "arabia", "athletic", "authorized", "banner", "beijing", "blew", "blocking", "brad", "caribbean", "charm", "chasing", "colony", "complaining", "cruel", "curriculum", "deadline", "delta", "demanded", "dive", "divide", "easter", "electoral", "eleven", "entity", "excessive", "exercises", "feminist", "governing", "heal", "interface", "jewelry", "journalism", "juan", "julia", "linear", "occasional", "oriented", "pete", "pilots", "prayers", "predicted", "pressed", "preventing", "prof", "provisions", "pursuit", "reflected", "reminder", "restored", "resume", "richmond", "ridge", "samsung", "scholars", "sealed", "sounded", "streams", "strongest", "tends", "tribe", "unfortunate", "variable", "victorian", "worrying", "zones", "adjusted", "alternate", "arrives", "artwork", "ashley", "athlete", "attraction", "babe", "bankruptcy", "canon", "cared", "catherine", "chains", "closure", "cognitive", "competitors", "connecticut", "convert", "cooked", "cups", "deciding", "defender", "dental", "diplomatic", "divisions", "drum", "editorial", "enabled", "eternal", "freeze", "generic", "grandma", "grip", "handful", "happily", "harmony", "humble", "hurting", "hybrid", "intentions", "investing", "lasting", "locally", "loses", "mild", "minimal", "mixing", "molecular", "nearest", "neighbor", "noon", "nowadays", "openly", "overview", "pairs", "palestinian", "parish", "pathetic", "poems", "potato", "potter", "preference", "promising", "proportion", "purchases", "rage", "reflects", "respected", "selfish", "sergeant", "silk", "stamp", "throne", "urge", "voter", "warner", "wasting", "witch", "advantages", "ally", "archives", "array", "assisted", "backs", "belly", "booth", "breakdown", "bridges", "brutal", "calculated", "centres", "chapters", "citizenship", "civilians", "cliff", "conflicts", "consensus", "declaration", "dennis", "derby", "distinction", "donations", "dragons", "draws", "examined", "facial", "faithful", "fatal", "fitting", "genuinely", "hardest", "holland", "honored", "hunger", "hurricane", "import", "innovative", "ipad", "laughter", "lemon", "lifted", "loading", "lung", "matching", "mighty", "monetary", "novels", "nutrition", "outcomes", "outta", "pine", "polls", "poorly", "portugal", "pose", "pour", "proteins", "provider", "publish", "purely", "ralph", "rental", "resolved", "rewards", "sang", "seemingly", "senators", "severely", "shocking", "southwest", "studios", "survivors", "tales", "technically", "titled", "traditions", "unlimited", "washed", "watches", "advise", "anxious", "appearances", "bombing", "cafe", "carlos", "challenged", "cigarettes", "colin", "consisting", "cult", "dairy", "dakota", "darling", "delighted", "delivering", "destroying", "diary", "disagree", "disappear", "drill", "earliest", "edges", "entries", "euro", "evolved", "exports", "fixing", "flies", "forecast", "governance", "heated", "importantly", "indicating", "indoor", "influential", "intend", "invisible", "jeans", "jets", "julie", "karen", "lasted", "lawsuit", "leak", "lighter", "lucas", "marcus", "mentions", "meter", "mice", "musicians", "olive", "passionate", "potatoes", "prevented", "receiver", "riot", "rogers", "roster", "safer", "sells", "sentenced", "servant", "setup", "skull", "slot", "smash", "statue", "surrender", "suspicious", "teenager", "tender", "thoroughly", "todd", "treatments", "tweeted", "vacuum", "variations", "wont", "advances", "agrees", "allegations", "anticipated", "approve", "architect", "basin", "beneficial", "bleeding", "breed", "breeding", "broadway", "bros", "butler", "careers", "cartoon", "celebrities", "chick", "coke", "comparable", "console", "contractor", "diameter", "dublin", "dump", "dynamics", "enhanced", "essays", "exhausted", "fabric", "fabulous", "fairy", "fathers", "focuses", "fold", "freak", "frustrated", "gambling", "gently", "glorious", "grief", "harrison", "hughes", "inevitable", "labels", "lacking", "laughs", "layout", "lined", "lodge", "lords", "merchant", "merit", "micro", "myth", "nintendo", "objectives", "obsessed", "organised", "pale", "particles", "pastor", "penalties", "permanently", "pets", "pockets", "poison", "predict", "presenting", "presidents", "pressing", "prints", "provincial", "raped", "realised", "rebel", "repairs", "rotation", "separately", "shaking", "shaw", "societies", "solved", "starring", "struggles", "subtle", "tastes", "throws", "toll", "tooth", "torn", "tragic", "trainer", "transformed", "underneath", "variation", "viewing", "viral", "warehouse", "wears", "widow", "wives", "adjust", "affecting", "allied", "altogether", "animated", "answering", "assess", "assumption", "assured", "austria", "avoided", "avoiding", "basket", "beard", "blanket", "brains", "bucket", "capability", "charming", "chiefs", "commented", "computing", "concentrate", "conducting", "consequence", "continent", "cookie", "cruz", "curse", "displays", "drain", "emissions", "ethical", "excellence", "flame", "forests", "freely", "fruits", "grabbed", "graduation", "hint", "horizon", "hostile", "imagined", "inhabitants", "intel", "kicks", "legends", "lucy", "magazines", "matrix", "measuring", "miserable", "momentum", "montreal", "nationwide", "nest", "newcastle", "nicely", "ninth", "nomination", "notable", "obligation", "optical", "outlook", "penny", "petty", "ports", "preserved", "programmes", "prospects", "publishers", "quantity", "quantum", "rebels", "recognised", "reed", "reign", "responding", "retained", "rises", "saves", "scan", "scare", "sectors", "shorts", "span", "specialized", "spencer", "submission", "sunny", "supporter", "testament", "tops", "tremendous", "valued", "wounds", "addressing", "adorable", "allegedly", "ambulance", "ashamed", "assure", "bailey", "ballot", "batteries", "blessing", "cemetery", "chambers", "cheat", "cheer", "chile", "cigarette", "compact", "completing", "consulting", "cooling", "corners", "deficit", "demo", "demon", "detected", "detection", "doll", "donated", "elaborate", "elder", "encountered", "expertise", "exploring", "filmed", "fried", "grocery", "guided", "guinea", "halfway", "happier", "heels", "holmes", "hull", "indication", "insisted", "instances", "intensive", "interactive", "intimate", "laundry", "lifting", "linda", "martial", "nigerian", "northeast", "observe", "packing", "panels", "password", "politically", "presumably", "pretending", "priorities", "pronounced", "prosecution", "proves", "pulse", "purchasing", "qualities", "queens", "rational", "realm", "reforms", "revenues", "rides", "ripped", "rope", "shadows", "shout", "sierra", "specified", "spectacular", "stan", "streak", "switching", "temporarily", "tolerance", "tourists", "traveled", "treats", "unhappy", "whites", "accomplish", "adequate", "alter", "apology", "arkansas", "attributed", "belonging", "booked", "bout", "brass", "buzz", "clarke", "comeback", "crops", "declare", "designers", "detect", "diagnosed", "diesel", "dimensions", "disturbing", "doesnt", "dresses", "dylan", "eliminated", "ellen", "embarrassed", "exceptional", "filing", "fled", "foul", "frankly", "freezing", "graph", "hack", "hannah", "hatred", "ignorant", "influences", "interact", "judging", "lamp", "limitations", "majesty", "measurement", "median", "medieval", "milan", "mobility", "montana", "murders", "orientation", "oven", "owen", "passport", "penis", "pills", "proceeds", "raises", "ranges", "rats", "retire", "rhythm", "ruth", "savage", "servers", "shook", "shooter", "siblings", "slim", "someday", "spam", "speeds", "stack", "stance", "static", "supportive", "surgical", "symbols", "tablet", "tent", "thesis", "tide", "travels", "wallace", "warfare", "warming", "weekends", "withdraw", "withdrawal", "youngest", "aging", "airline", "anyways", "argues", "audit", "authentic", "backwards", "blonde", "blows", "bolt", "brooks", "bugs", "bust", "clearing", "clips", "collar", "columbus", "comply", "cope", "counted", "crashed", "creepy", "denmark", "divorced", "donate", "drawings", "dried", "ebay", "echo", "editors", "edwards", "emotionally", "enhance", "extending", "finale", "flavor", "floors", "freaking", "gloves", "harper", "hart", "ignorance", "ignoring", "immigrant", "induced", "inspiring", "invention", "jesse", "joins", "joking", "lgbt", "likewise", "lineup", "logan", "magnificent", "meantime", "nevada", "newest", "nonetheless", "opposing", "origins", "orlando", "physicians", "pipeline", "placement", "planted", "pricing", "puerto", "questioning", "recreation", "renewed", "resigned", "shallow", "shanghai", "shitty", "singh", "sins", "sketch", "smells", "soda", "spite", "sponsor", "strengthen", "strings", "taiwan", "thee", "thermal", "trades", "transform", "witnessed", "workplace", "yelling", "yorkshire", "achieving", "aliens", "amsterdam", "analyst", "arabic", "arctic", "assists", "bennett", "bristol", "burnt", "buyer", "calories", "cannabis", "cease", "chapel", "cloth", "conferences", "considers", "container", "crushed", "deployed", "differ", "dimensional", "eager", "elect", "elevated", "essence", "executives", "flames", "fork", "harold", "harvest", "headline", "hudson", "hype", "identifying", "impacts", "insist", "junk", "kenny", "ladder", "lloyd", "lobby", "marc", "mechanisms", "mineral", "modest", "motors", "navigation", "nicholas", "orbit", "paragraph", "passive", "peninsula", "phillips", "pill", "pork", "portuguese", "profitable", "provinces", "ranch", "rays", "reasonably", "reject", "remainder", "schemes", "screens", "seized", "semester", "sentiment", "servants", "shipped", "socks", "suited", "supplement", "surviving", "thereby", "threshold", "tires", "tribal", "tribes", "trunk", "uncertainty", "vampire", "varied", "verdict", "abandon", "accommodate", "accordingly", "aesthetic", "algorithm", "altered", "anchor", "angela", "arch", "audiences", "axis", "badge", "bernard", "bounce", "bullets", "buses", "cannon", "carol", "carriers", "chairs", "cleaned", "complexity", "confusing", "continental", "convenience", "diamonds", "diana", "dictionary", "dignity", "dimension", "doug", "duncan", "enthusiasm", "equation", "extract", "favorites", "ferry", "fisher", "flexibility", "flowing", "fridge", "functioning", "fusion", "gauge", "graduates", "heck", "helmet", "holders", "ideology", "idiots", "inclusion", "initiatives", "innings", "insects", "instructor", "isolation", "justified", "keeper", "lamb", "liar", "machinery", "mansion", "mega", "mercury", "namely", "needing", "ordering", "palmer", "paths", "peers", "pending", "platinum", "possess", "praised", "premises", "probability", "questioned", "refuses", "resignation", "rider", "ritual", "ruins", "shelf", "slam", "stakes", "starter", "sticking", "subscribe", "superman", "surfaces", "territories", "tire", "towers", "transfers", "utterly", "voltage", "warn", "width", "workout", "activated", "adaptation", "advisor", "aluminum", "apartments", "attitudes", "attorneys", "bail", "barriers", "belonged", "bradley", "brandon", "broader", "buck", "caroline", "congrats", "contractors", "creativity", "dealers", "delicate", "derek", "desires", "disk", "enters", "evaluate", "formally", "frames", "goddess", "hampshire", "harassment", "hats", "hugh", "insert", "joan", "lebanon", "leeds", "legit", "leonard", "liquor", "loser", "malcolm", "massage", "matched", "messed", "milwaukee", "musician", "nato", "nephew", "notably", "packages", "pakistani", "priests", "privately", "prizes", "pulls", "qualifying", "reasoning", "relaxed", "reporters", "roses", "rumors", "sail", "salmon", "secretly", "seller", "sheer", "shifts", "simpson", "specially", "stark", "struggled", "sympathy", "teenagers", "theoretical", "thumb", "timber", "transparent", "travis", "tweets", "upside", "urged", "visitor", "vitamin", "void", "voluntary", "wheat", "whip", "wipe", "wolves", "wrist", "abused", "acute", "admiral", "amanda", "arnold", "arrange", "banana", "behave", "betting", "blair", "borrow", "camping", "capitol", "celtic", "chan", "chin", "civic", "clerk", "conclusions", "contacted", "cottage", "coup", "criticized", "crude", "dash", "decreased", "defended", "demons", "deposits", "disclosure", "disposal", "distinctive", "documented", "donation", "dragged", "encounters", "ensuring", "enterprises", "escort", "exams", "firmly", "flour", "geneva", "hindu", "holdings", "indie", "indirect", "inspire", "interim", "interviewed", "java", "jefferson", "jerk", "karl", "kindly", "kindness", "leaked", "locals", "lottery", "louise", "magnitude", "minus", "noting", "nude", "organs", "outlet", "outlets", "parameters", "pause", "pledge", "portal", "protesters", "proving", "publicity", "punished", "puppy", "recruitment", "screwed", "shades", "shakespeare", "silicon", "slice", "spelling", "spurs", "subscribers", "surveys", "survivor", "telegraph", "tits", "vaccine", "vinyl", "westminster", "wished", "wonders", "accurately", "adelaide", "affiliate", "alfred", "asylum", "barn", "bent", "bernie", "brussels", "cathedral", "centered", "clause", "cluster", "complained", "compounds", "consistency", "cracked", "cylinder", "dancer", "deaf", "debts", "denial", "digging", "dock", "evident", "expectation", "expedition", "expressing", "extends", "facilitate", "failures", "feat", "fossil", "founding", "freight", "generating", "goddamn", "guides", "honesty", "infant", "initiated", "injection", "insult", "interstate", "julian", "launching", "liking", "luis", "mates", "neat", "negotiate", "nicole", "obligations", "offset", "outbreak", "palestine", "perfection", "pigs", "posters", "practicing", "praying", "probe", "prohibited", "projected", "propose", "quarterly", "recipes", "recruiting", "refusing", "reid", "remix", "resistant", "reynolds", "riders", "robots", "rockets", "roller", "shapes", "skinny", "slipped", "sneak", "solving", "sore", "spark", "speculation", "steep", "stevens", "straw", "successor", "targeting", "triggered", "troubles", "uncertain", "upload", "vector", "violations", "weigh", "whatsoever", "wicked", "abraham", "absent", "acoustic", "adapt", "ancestors", "archive", "atomic", "bean", "bryan", "bump", "buttons", "cart", "circus", "claire", "cocaine", "cohen", "colleague", "compelling", "compiled", "construct", "cord", "crowded", "cyber", "dale", "debates", "defendant", "delays", "dense", "desperately", "doctrine", "expose", "financially", "freshman", "furious", "gameplay", "geography", "habitat", "harbour", "hazard", "hydrogen", "implies", "intact", "intake", "irrelevant", "kitty", "lauren", "lawn", "manufacture", "martha", "medals", "mercedes", "mistaken", "moses", "nashville", "nebraska", "needle", "olds", "organize", "ottawa", "oval", "pity", "pond", "porter", "portions", "prey", "prophet", "raymond", "recalled", "reduces", "referendum", "refugee", "regulated", "rounded", "ruby", "rushed", "sanders", "satisfy", "scales", "seasonal", "segments", "sensible", "sequel", "shifted", "shifting", "shining", "slower", "spinning", "stanford", "stepping", "teammates", "touches", "township", "travelled", "twisted", "vienna", "wade", "writings", "admire", "amber", "ankle", "armor", "autism", "bachelor", "berry", "billions", "brady", "brisbane", "bulls", "bullying", "capitalism", "caution", "clan", "clash", "columns", "compatible", "concerts", "condemned", "convincing", "coupled", "curiosity", "delight", "determining", "entities", "exceptions", "explosive", "flooding", "fortunate", "fortunately", "foundations", "frontier", "frustrating", "frustration", "geographic", "glenn", "grande", "grasp", "handy", "hardcore", "harmful", "headache", "hers", "hispanic", "incentive", "inclusive", "infections", "jackie", "joel", "kissing", "lanes", "licence", "madness", "mandate", "manga", "memorable", "merger", "minorities", "occurring", "performs", "poker", "portable", "priced", "quebec", "randomly", "rankings", "realizing", "resign", "revealing", "rico", "robbery", "runners", "sally", "scattered", "scout", "searched", "sexuality", "shouting", "slap", "succession", "suspicion", "sweep", "tactical", "talents", "therapist", "thereafter", "thorough", "tuition", "tumor", "variables", "varying", "wholesale", "affiliated", "apples", "artillery", "assembled", "bangladesh", "barack", "beaches", "bees", "boarding", "bothered", "canvas", "casey", "cheek", "chen", "cincinnati", "circular", "circulation", "clearance", "closes", "coincidence", "comedian", "commands", "conscience", "cooler", "countless", "dame", "deceased", "dedication", "defining", "detention", "disputes", "drake", "employ", "enforce", "explicit", "explicitly", "eyed", "florence", "forbidden", "fraction", "infantry", "integral", "investor", "janet", "judged", "katie", "kidnapped", "lectures", "lightly", "linking", "maintains", "marble", "maritime", "melt", "modes", "monica", "mumbai", "nominee", "oath", "offence", "packaging", "patriots", "pillow", "pirate", "polar", "prediction", "preview", "processed", "pursuing", "puzzle", "rapper", "rebecca", "renowned", "revelation", "sara", "scholar", "sharks", "shoots", "skirt", "socially", "spike", "sprint", "stir", "stuffed", "suburbs", "superb", "supposedly", "tendency", "theirs", "toast", "toes", "touchdown", "traits", "trek", "tricky", "triumph", "uber", "underwear", "unto", "viable", "waist", "welcomed", "wreck", "absurd", "accessories", "adrian", "advocates", "ambitious", "amid", "annoyed", "appealing", "assumptions", "ballet", "bargain", "binary", "blend", "blogs", "brake", "builds", "businessman", "collision", "colombia", "compassion", "consumed", "corrected", "correction", "cough", "cousins", "critic", "czech", "defenders", "denying", "depot", "distress", "doubts", "drank", "dudes", "eats", "elegant", "ellis", "exchanges", "excuses", "execute", "factories", "feast", "finland", "frederick", "frost", "goin", "herald", "hike", "hollow", "homeland", "imported", "iraqi", "itunes", "kane", "kissed", "lame", "licensing", "lily", "limiting", "locker", "mainland", "marking", "messenger", "metals", "missiles", "munich", "norwegian", "pencil", "pierre", "pipes", "plasma", "plea", "punish", "purse", "quarterback", "reagan", "relieved", "replies", "reservation", "rhetoric", "rivals", "rushing", "salvation", "sanctions", "secular", "sensitivity", "shane", "sigh", "sixteen", "sovereign", "spends", "spouse", "stat", "supervisor", "synthetic", "teaches", "tense", "terrifying", "toyota", "tracked", "traders", "troy", "varieties", "vegan", "waking", "walmart", "wang", "wilderness", "admits", "adviser", "aggregate", "anal", "annie", "announces", "applicants", "automobile", "barnes", "breasts", "cement", "citing", "colonies", "composite", "consist", "councils", "curtis", "decorated", "delegates", "dreaming", "dull", "enables", "fare", "fashioned", "feared", "float", "generator", "grind", "grinding", "grove", "guessing", "hobby", "hunters", "idol", "illusion", "incorrect", "junction", "lance", "leap", "locate", "locks", "lynch", "manages", "masses", "medicare", "modeling", "motive", "nazis", "networking", "newer", "newton", "oppose", "optimal", "overtime", "packs", "permits", "playstation", "pops", "postal", "predictions", "prep", "profound", "prosecutor", "rebellion", "recipient", "refund", "remembering", "rescued", "risky", "robust", "scam", "sided", "simulation", "sober", "spice", "squeeze", "storms", "supervision", "suspects", "swap", "swept", "terrain", "terrified", "themed", "threaten", "thrilled", "towel", "trio", "tubes", "unconscious", "varies", "vegetable", "verified", "vibe", "virtue", "wifi", "wishing", "workforce", "zombie", "acre", "airports", "alot", "amen", "andrews", "arise", "ashes", "automotive", "battlefield", "begging", "berkeley", "bloom", "bore", "bundle", "buys", "casualties", "catches", "chad", "clown", "committees", "conjunction", "costly", "cows", "cries", "cuban", "cycles", "darker", "davies", "descent", "desktop", "dial", "directory", "discharge", "discusses", "dodge", "downs", "drilling", "elimination", "enjoys", "espn", "ginger", "governors", "guild", "halt", "henderson", "imaging", "implied", "impress", "inability", "incoming", "isaac", "leicester", "liam", "litigation", "mentor", "merchandise", "minerals", "miners", "monk", "noah", "norm", "obtaining", "occupy", "offended", "orthodox", "overhead", "painter", "perth", "pierce", "pistol", "printer", "prone", "raiders", "readily", "reflecting", "regiment", "remembers", "reunion", "revival", "sanctuary", "satan", "seas", "securing", "sensors", "shells", "siege", "sixty", "sleeve", "sonic", "soundtrack", "speeches", "spine", "steering", "substances", "sullivan", "sustain", "tenure", "texture", "thankful", "translate", "treasurer", "triangle", "unclear", "upgraded", "venezuela", "vladimir", "wizard", "yankees", "absorbed", "admin", "affection", "altitude", "athens", "attributes", "baked", "baking", "beautifully", "betty", "biblical", "cardiff", "collapsed", "coloured", "competent", "countryside", "cracking", "debris", "delegation", "demographic", "donor", "easiest", "educate", "enabling", "enrolled", "enrollment", "essex", "exceed", "excluding", "expressions", "fierce", "forgetting", "gabriel", "garlic", "gaza", "gratitude", "hail", "heroin", "honda", "hooked", "impose", "indicator", "inequality", "interpreted", "jamaica", "joey", "joshua", "journals", "leisure", "lend", "lengths", "leon", "lounge", "luckily", "manuscript", "marco", "marines", "mint", "molecules", "montgomery", "nova", "oakland", "outline", "polite", "productions", "professors", "quicker", "randy", "receipt", "recognise", "reliability", "researcher", "retailers", "reviewing", "romans", "runway", "senses", "sensor", "seth", "sharon", "showcase", "smoked", "subsidiary", "tampa", "tenth", "theology", "topped", "trails", "uploaded", "velocity", "venues", "wikipedia", "winston", "aerial", "albeit", "alcoholic", "amazed", "ambition", "ammunition", "anthem", "architects", "automated", "bake", "batch", "borrowed", "carson", "catalog", "catalogue", "charitable", "christine", "clicking", "collector", "compliment", "consisted", "continually", "coordinator", "damaging", "danish", "deployment", "drafted", "enjoyable", "exotic", "exterior", "feminine", "firearms", "fountain", "fury", "genocide", "glance", "glow", "headlines", "hebrew", "hometown", "hungary", "idaho", "immunity", "inherited", "killers", "labeled", "lebron", "liberation", "likelihood", "lone", "massacre", "meme", "mitch", "nationalist", "nationals", "necessity", "nickname", "nixon", "observer", "offshore", "optional", "papa", "parked", "paste", "pioneer", "plaza", "prescribed", "pressures", "prosperity", "reds", "refuge", "religions", "renewable", "richardson", "ricky", "rode", "ronald", "sack", "settlements", "sheffield", "shortage", "skies", "smarter", "smiles", "sophie", "sphere", "sponsors", "stamps", "stare", "suburban", "sung", "suppliers", "tablets", "terribly", "territorial", "thirds", "thriller", "toss", "transgender", "troubled", "verbal", "violated", "vocals", "wool", "yang", "accountable", "advocacy", "aftermath", "aggression", "analyzed", "angles", "arguably", "armies", "armstrong", "assessed", "attractions", "balloon", "beers", "bells", "blamed", "blunt", "boobs", "bosses", "brakes", "brigade", "bulgaria", "burial", "canceled", "cardinal", "champ", "champagne", "cheated", "chorus", "chrome", "clarity", "classics", "cleaner", "combining", "conclude", "cracks", "dancers", "delaware", "directing", "discretion", "ditch", "dome", "dope", "drought", "ducks", "dumped", "elevation", "esteem", "explored", "finances", "finishes", "framed", "fucks", "gesture", "ghana", "gibson", "gilbert", "gosh", "griffin", "historian", "horizontal", "hospitality", "hostage", "hottest", "inevitably", "jeffrey", "kenneth", "lakers", "lasts", "leagues", "leslie", "listings", "literacy", "marriages", "migrants", "mins", "misleading", "moisture", "monument", "mortality", "notices", "obsession", "particle", "peanut", "penn", "persistent", "petroleum", "progression", "quinn", "rack", "rebuild", "recordings", "rejection", "relaxing", "reservoir", "respects", "riley", "scrap", "sebastian", "sensation", "shaft", "shepherd", "shuttle", "slope", "snack", "sounding", "specialists", "spotlight", "stabbed", "stern", "stiff", "striker", "sudan", "sued", "sums", "sworn", "terrific", "theres", "titans", "tomatoes", "tory", "trafficking", "trinity", "unemployed", "unite", "unlock", "vault", "vince", "wagon", "walt", "withdrawn", "accessed", "adverse", "aiming", "allah", "alumni", "awhile", "bastard", "behaviors", "bikes", "biography", "broker", "browser", "bury", "cellular", "cocktail", "consuming", "contracted", "costumes", "counseling", "crews", "cubs", "dangers", "designing", "destructive", "develops", "dislike", "doubled", "doubles", "economies", "embedded", "emerge", "excluded", "expects", "farewell", "feeds", "fist", "fond", "foolish", "garcia", "gifted", "hacking", "hawks", "heir", "highlighted", "holocaust", "homer", "hopkins", "indonesian", "isnt", "jenny", "lacks", "landlord", "landmark", "lanka", "launches", "leaning", "liable", "memphis", "midst", "misery"];

var WOMEN_WORDS = /\b(woman|women|womens|girl|girls|gal|gals|lady|ladies|she|shes|her|hers|herself|wife|wifey|girlfriend|gf|mom|moms|mum|mother|mommy|momma|mama|sister|sis|daughter|queen|princess|bride|bridal|makeup|bikini|swimsuit|lingerie|model|models|modeling|dance|dancer|dancing|twerk|actress|female|females|aunt|auntie|grandma|granny|grandmother|miss|mrs|ms|beauty|nails|manicure|hairstyle|outfit|dress|dresses|fashion|yoga|kiss|kissing|couple|couples|crush|dating|wedding|pregnant|pregnancy|baby girl|ballerina|cheerleader|waifu|cosplay|vlog|vlogger|influencer|reaction|prank|tiktok)\b/i;
var WOMEN_EMOJI = /[\u{1F469}\u{1F467}\u{1F475}\u{1F478}\u{1F470}\u{1F930}\u{1F931}\u{1F483}\u{1F485}\u{1F484}\u{1F457}\u{1F459}\u{1F460}\u{1F461}\u{1F462}\u{1F45B}\u{1F45C}\u{2640}\u{1F46F}\u{1F46D}\u{1F46B}\u{1F48F}\u{1F491}]/u;
var DRAWN_NAMES = /\b(pomni|ragatha|kissy missy|mommy long legs|inside out ?2|hatsune|miku|harley quinn|catwoman|black widow|scarlet witch|supergirl|she-?hulk|spider-?gwen|lara croft|bayonetta|d\.va|elsa|moana|rapunzel|cinderella|snow white|tinkerbell|barbie|sailor moon|nezuko|mikasa|makima|hermione|m3gan|marge simpson|lisa simpson|dora the explorer)\b/i;
var WOMEN_WORDS_OTHER = /\b(vtuber|vtubers|mujer|mujeres|chica|chicas|niña|niñas|señora|novia|esposa|mulher|mulheres|menina|meninas|garota|garotas|femme|femmes|fille|filles|frau|frauen|mädchen|freundin|donna|donne|ragazza|ragazze|kadın|kız|wanita|cewek|perempuan|babae|dalaga)\b/i;
var WOMEN_SIGNS = /(女|她|妹|姐|娘|嫁|妻|少女|ガール|ギャル|ずんだもん|여자|소녀|언니|누나|아내|여친|लड़की|महिला|औरत|बहन|فتاة|امرأة|بنت|نساء|девушк|женщин|девочк)/u;
var LEFT_OUT = /south\s?park/i;
var ALCOHOL = /\b(alcohol(ic|ics|ism)?|beers?|wines?|winery|whisk(e)?ys?|vodka|rum|tequila|mezcal|bourbon|champagne|prosecco|cognac|liquors?|liqueurs?|booze|brewery|bartenders?|moonshine|mojitos?|sangria|drunk(s|en|ards?)?|hangovers?|hungover|sober|boozy|tipsy|(?<!cotton )gin|martinis?|negronis?|margaritas?|daiquiris?|pi[nñ]a coladas?|vermouth|absinthe|aperol|brandy|soju|makgeolli|toddy|kykeon|hard ciders?|irish coffee|merlot|cabernet|chardonnay|pinot noir|budweiser|heineken|hennessy|winemak(er|ers|ing)|vineyards?|sommeliers?|mixolog(y|ist|ists)|distiller(y|ies)|cervezas?|cervejas?|vinos?|(?<!(shrimp|prawn|fruit) )cocktails?)\b/i;
var DRAWN_GIRLS = /* @__PURE__ */ new Set(["UCInT34AJQaNyQ1V1PTEpv7w", "UCLqCmbd6bgcLaBVz3aA-68A", "UCLU5i4WFiFGj3Q7GRAxSxLA", "UCvmmTtQCfB0aphHYItxR0gQ"]);
var LEFT_OUT_CHANNELS = /* @__PURE__ */ new Set(["UCxE5vf1sXfaah0p20RO2jjw", "UCUseCJIxUbK_WIn0sUvBZVg"]);
var NOT_DRESSED = /\b(shirtless|topless|bare[- ]chest(ed)?|bikinis?|swimsuits?|swim trunks|speedos?|sports bras?|crop tops?|mini ?skirts?|booty shorts|physique (update|posing)|posing (routine|practice)|mr\.? olympia|sumo)\b/i;
var NOT_DRESSED_CHANNELS = /* @__PURE__ */ new Set([
  "UCk2xGMnRZPBGZk55qJaOE9w",
  "UCsqjHFMB_JYTaEnf_vmTNqg",
  "UC6wB_e6YQncYgpv_QrMGHCQ",
  "UCKf0UqBiCQI4Ol0To9V0pKQ",
  "UC634L9eG-YsskyzWxnp9BJA",
  "UCifFt7J9dBObUtYNrrZZW4g",
  "UCT4h7JebxFzSplk6zn0tAdA",
  "UCMp-0bU-PA7BNNR-zIvEydA",
  "UCykSWsfEKRES6RDotQF6ChQ",
  "UCoFUI8OrYvZJcqfjo_bbl8Q",
  "UCIh_TPYPqjJuS_-nOfAIlfg",
  "UC4514FwdRy5gI6CdC9GPb0w",
  "UC68TLK0mAEzUyHx5x5k-S1Q",
  "UCERm5yFZ1SptUEU4wZ2vJvw",
  "UCB2wtYpfbCpYDc5TeTwuqFA",
  "UCAHBN7Xhn9OOOO79FBZzElg",
  "UC1CVzH-XVr3E-kTT6D8hhfg",
  "UCFKE7WVJfvaHW5q283SxchA",
  "UCIJwWYOfsCfz6PjxbONYXSg",
  "UCiP6wD_tYlYLYh3agzbByWQ",
  "UCA9k6Z3B9ywXmwKh-zpBwfw",
  "UCFYsO0t3zj0eJ_NcOlowTSA",
  "UCH-81uaxCwAAaSgxRtxMkxg",
  "UCB7wvgp4HUBe5TD10jIgxDg",
  "UCpQ34afVgk8cRQBjSJ1xuJQ",
  "UC-0CzRZeML8zw4pFTVDq65Q",
  "UCX32D3gKXENrhOXdZjWWtMA",
  "UCpis3RcTw6t47XO0R_KY4WQ",
  "UCuM9fe_QPFMTJT3uQmoNMFg",
  "UCOpsZxrmeDARilha1uq4slA",
  "UCARXOI1UlItgIevoI5jZViQ"
]);
var leftOut = (s) => !!s.id && REMOVED.has(s.id) || LEFT_OUT.test(`${s.title}
${s.channelTitle}`) || ALCOHOL.test(`${s.title}
${s.channelTitle}`) || NOT_DRESSED.test(`${s.title}
${s.channelTitle}`) || !!s.channelId && (DRAWN_GIRLS.has(s.channelId) || NOT_DRESSED_CHANNELS.has(s.channelId) || LEFT_OUT_CHANNELS.has(s.channelId));
function mentionsWomen(text) {
  return WOMEN_WORDS.test(text) || DRAWN_NAMES.test(text) || WOMEN_WORDS_OTHER.test(text) || WOMEN_SIGNS.test(text) || WOMEN_EMOJI.test(text);
}
var wrongWords = HER ? mentionsMen : mentionsWomen;
var MAX_SECONDS = 180;
var MAX_REJECTED = 8e3;
var MAX_HELD = 0;
var MAX_APPROVED = 3e3;
function setLimits(l) {
  MAX_APPROVED = l.approved ?? MAX_APPROVED;
  MAX_REJECTED = l.rejected ?? MAX_REJECTED;
  MAX_HELD = l.held ?? MAX_HELD;
  DAILY_SEARCHES = l.searches ?? DAILY_SEARCHES;
  SAFE_UNITS = l.units ?? SAFE_UNITS;
}
var API = "https://www.googleapis.com/youtube/v3";
var THUMBS = "https://i.ytimg.com/vi";
var DAILY_SEARCHES = 85;
var SAFE_UNITS = 1400;
function randomShare(lib2) {
  const n = lib2.watchedCount ?? 0;
  return Math.max(0.12, 0.25 - 0.13 * n / 300);
}
var STORE = own("my-shorts.library");
var empty = () => ({
  v: 1,
  approved: [],
  rejected: [],
  blockedChannels: [],
  channels: {},
  seen: [],
  history: [],
  liked: [],
  disliked: [],
  saved: [],
  following: [],
  taste: {},
  yields: {},
  recent: [],
  quota: { day: "", units: 0, searches: 0 },
  likes: {},
  settings: { captions: false, speed: 1, sound: false }
});
function quotaDay(now = /* @__PURE__ */ new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}
var today = (lib2, now = /* @__PURE__ */ new Date()) => lib2.quota.day === quotaDay(now) ? lib2.quota : { day: quotaDay(now), units: 0, searches: 0 };
function unitsLeft(lib2, now = /* @__PURE__ */ new Date()) {
  return Math.max(0, SAFE_UNITS - today(lib2, now).units);
}
function searchesLeft(lib2, now = /* @__PURE__ */ new Date()) {
  return Math.max(0, DAILY_SEARCHES - (today(lib2, now).searches ?? 0));
}
function spend(lib2, units, now = /* @__PURE__ */ new Date(), searches = 0) {
  const q = today(lib2, now);
  return { ...lib2, quota: { day: q.day, units: q.units + units, searches: (q.searches ?? 0) + searches } };
}
function exhaust(lib2, now = /* @__PURE__ */ new Date()) {
  return { ...lib2, quota: { day: quotaDay(now), units: SAFE_UNITS, searches: DAILY_SEARCHES } };
}
function canFind(lib2, now = /* @__PURE__ */ new Date()) {
  return unitsLeft(lib2, now) >= 2 && (searchesLeft(lib2, now) > 0 || Object.values(lib2.channels).some((c) => c.ok >= 2 && c.ok >= c.no));
}
var words = (t) => new Set(
  t.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2)
);
function overlap(a, b) {
  const x = words(a);
  const y = words(b);
  if (!x.size || !y.size) return 0;
  let n = 0;
  for (const w of x) if (y.has(w)) n++;
  return n / Math.min(x.size, y.size);
}
function mix(list2, after, recent = after ? [after] : []) {
  const pool = [...list2];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const out = [];
  const shown = [...recent];
  const rules = [
    (s, w) => !w.slice(-4).some((r) => r.channelId === s.channelId) && !w.slice(-2).some((r) => !!s.cat && r.cat === s.cat) && !w.slice(-3).some((r) => overlap(r.title, s.title) > 0.6),
    (s, w) => !w.slice(-4).some((r) => r.channelId === s.channelId) && !w.slice(-1).some((r) => !!s.cat && r.cat === s.cat),
    (s, w) => !w.slice(-2).some((r) => r.channelId === s.channelId),
    (s, w) => w[w.length - 1]?.channelId !== s.channelId
  ];
  while (pool.length) {
    let k = -1;
    for (const ok of rules) {
      k = pool.findIndex((s) => ok(s, shown));
      if (k >= 0) break;
    }
    if (k < 0) k = 0;
    const [next] = pool.splice(k, 1);
    out.push(next);
    shown.push(next);
  }
  return out;
}
var MONTH = 28 * 24 * 36e5;
function prune(lib2, now = Date.now()) {
  const keep2 = /* @__PURE__ */ new Set([...lib2.liked, ...lib2.saved, ...lib2.history.slice(-300)]);
  const seen = new Set(lib2.seen);
  const approved = [];
  const dropped = [];
  for (const s of lib2.approved) {
    if (now - Date.parse(s.at) < MONTH) approved.push(s);
    else if (keep2.has(s.id)) approved.push({ id: s.id, channelId: s.channelId, channelTitle: s.channelTitle, title: s.title, at: s.at, cat: s.cat, secs: s.secs });
    else if (!seen.has(s.id)) dropped.push(s.id);
  }
  if (!dropped.length && approved.length === lib2.approved.length && approved.every((s, i) => s === lib2.approved[i])) return lib2;
  return { ...lib2, approved, rejected: [...lib2.rejected, ...dropped].slice(-MAX_REJECTED) };
}
var FADE_PER_DAY = 0.95;
function faded(t, now = Date.now()) {
  if (!t) return { done: 0, skip: 0 };
  const days = t.at ? Math.max(0, (now - Date.parse(t.at)) / 864e5) : 0;
  const f = Math.pow(FADE_PER_DAY, days);
  return { done: t.done * f, skip: t.skip * f, at: t.at };
}
function tasteFor(lib2, cat) {
  const t = faded(lib2.taste[cat]);
  return (1 + t.done) / (2 + t.done + t.skip);
}
function beta(a, b, rand = Math.random) {
  const gamma = (k) => {
    if (k < 1) return gamma(k + 1) * Math.pow(rand(), 1 / k);
    const d = k - 1 / 3;
    const c = 1 / Math.sqrt(9 * d);
    for (; ; ) {
      let x2;
      let v;
      do {
        x2 = Math.sqrt(-2 * Math.log(rand() || 1e-12)) * Math.cos(2 * Math.PI * rand());
        v = 1 + c * x2;
      } while (v <= 0);
      v = v * v * v;
      const u = rand();
      if (u < 1 - 0.0331 * x2 ** 4 || Math.log(u) < 0.5 * x2 * x2 + d * (1 - v + Math.log(v))) return d * v;
    }
  };
  const x = gamma(a);
  return x / (x + gamma(b));
}
function yieldFor(lib2, cat) {
  const y = lib2.yields[cat] ?? { ok: 0, no: 0 };
  const rate = (y.ok + 1) / (y.ok + y.no + 12);
  return Math.min(2, Math.max(0.2, rate / 0.08));
}
function weighted(list2, weight) {
  const w = list2.map(weight);
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < list2.length; i++) if ((r -= w[i]) <= 0) return list2[i];
  return list2[list2.length - 1];
}
function shortage(lib2, cat) {
  const have2 = lib2.approved.reduce((n, s) => n + (s.cat === cat ? 1 : 0), 0);
  const y = lib2.yields[cat];
  const tries = y ? y.ok + y.no : 0;
  const hopeless2 = y && tries >= 30 && y.ok / tries < 0.015 ? 0.15 : 1;
  return (lib2.likes?.[cat] ? 2 : 1) * hopeless2 / (1 + have2 / 40);
}
function pickFun(lib2, balance = false) {
  const kinds2 = Object.keys(ENTERTAINING);
  const weights = kinds2.map((k) => 0.25 + tasteFor(lib2, k) * yieldFor(lib2, k) + (lib2.likes?.[k] ?? 0) / 2);
  let r = Math.random() * weights.reduce((a, b) => a + b, 0);
  let cat = kinds2[0];
  for (let i = 0; i < kinds2.length; i++)
    if ((r -= weights[i]) <= 0) {
      cat = kinds2[i];
      break;
    }
  if (balance) cat = weighted(kinds2, (k) => shortage(lib2, k));
  const terms = balance && EASY_TO_CHECK[cat] && Math.random() < 0.6 ? EASY_TO_CHECK[cat] : ENTERTAINING[cat];
  const fresh = terms.filter((t) => !lib2.recent.includes(t));
  return { q: pickOne(fresh.length ? fresh : terms), cat, random: false };
}
var CAT_NAMES = Object.keys(CATEGORIES);
var pickOne = (list2) => list2[Math.floor(Math.random() * list2.length)];
function pickSearch(lib2, avoid = [], rand = Math.random) {
  const recent = new Set(lib2.recent);
  const fresh = (list2) => {
    const ok = list2.filter((t) => !recent.has(t));
    return ok.length ? ok : list2;
  };
  const pick = (list2) => list2[Math.floor(rand() * list2.length)];
  if (rand() < randomShare(lib2)) {
    if (rand() < 0.5) return { q: pick(fresh(WORDS)), cat: "random", random: true };
    const cats2 = CAT_NAMES.filter((c) => !avoid.includes(c));
    const cat = pick(cats2.length ? cats2 : CAT_NAMES);
    return { q: pick(fresh(CATEGORIES[cat])), cat, random: true };
  }
  const cats = [...CAT_NAMES, "random"].filter((c) => !avoid.includes(c));
  let best = cats[0];
  let bestScore = -1;
  for (const c of cats) {
    const t = faded(lib2.taste[c]);
    const score = beta(1 + t.done, 1 + t.skip, rand) * yieldFor(lib2, c);
    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  }
  const q = best === "random" ? pick(fresh(WORDS)) : pick(fresh(CATEGORIES[best]));
  return { q, cat: best, random: false };
}
var YouTubeError = class extends Error {
  constructor(message, reason) {
    super(message);
    this.reason = reason;
  }
};
async function yt(path5, params, key2, waits = [1e3, 5e3]) {
  const q = new URLSearchParams(params);
  if (key2) q.set("key", key2);
  let res = await fetch(`${API}/${path5}?${q}`);
  for (const ms of waits) {
    if (res.status < 500) break;
    await new Promise((r) => setTimeout(r, ms));
    res = await fetch(`${API}/${path5}?${q}`);
  }
  if (res.ok) return res.json();
  const body = await res.json().catch(() => ({}));
  const reason = body?.error?.errors?.[0]?.reason ?? body?.error?.status ?? "";
  if (res.status === 404 || reason === "playlistNotFound" || reason === "videoNotFound" || reason === "commentsDisabled") throw new YouTubeError("not found", "other");
  if (/quota|rateLimit|dailyLimit/i.test(reason)) throw new YouTubeError("YouTube\u2019s free daily limit is used up. More Shorts tomorrow.", "quota");
  if (/keyInvalid|API_KEY|forbidden|accessNotConfigured|PERMISSION_DENIED|INVALID_ARGUMENT/i.test(reason) || res.status === 400)
    throw new YouTubeError("The YouTube key isn\u2019t working. Check it\u2019s copied in full and the YouTube Data API is turned on.", "key");
  throw new YouTubeError(`YouTube didn\u2019t answer (${res.status}). Try again in a bit.`, "other");
}
function seconds(iso) {
  const m = /P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso);
  if (!m) return Infinity;
  const [, d, h, mi, s] = m.map((x) => Number(x || 0));
  return d * 86400 + h * 3600 + mi * 60 + s;
}
function readChannelLink(text) {
  const t = text.trim();
  if (/^UC[\w-]{22}$/.test(t)) return { id: t };
  if (/^@[^\s/?#]{2,}$/.test(t)) return { handle: t };
  const m = /(?:^|\s)(?:https?:\/\/)?(?:(?:www|m|music)\.)?(youtube\.com|youtu\.be)\/([^\s]+)/i.exec(t);
  if (!m) return null;
  let url;
  let path5;
  try {
    url = new URL(`https://${m[1]}/${m[2]}`);
    path5 = url.pathname.split("/").filter(Boolean).map(decodeURIComponent);
  } catch {
    return null;
  }
  const video = m[1].toLowerCase() === "youtu.be" ? path5[0] : path5[0] === "watch" ? url.searchParams.get("v") : ["shorts", "live", "embed"].includes(path5[0]) ? path5[1] : null;
  if (video) return /^[\w-]{11}$/.test(video) ? { video } : null;
  if (path5[0] === "channel") return /^UC[\w-]{22}$/.test(path5[1] ?? "") ? { id: path5[1] } : null;
  if (path5[0]?.startsWith("@") && path5[0].length > 2) return { handle: path5[0] };
  if (path5[0] === "c" && path5[1]) return { handle: `@${path5[1]}` };
  if (path5[0] === "user" && path5[1]) return { user: path5[1] };
  return null;
}
async function findChannel(link, key2) {
  if ("video" in link) {
    const v = (await yt("videos", { part: "snippet", id: link.video }, key2)).items?.[0]?.snippet;
    return v ? { id: v.channelId, title: v.channelTitle } : null;
  }
  const by = "id" in link ? { id: link.id } : "handle" in link ? { forHandle: link.handle } : { forUsername: link.user };
  const c = (await yt("channels", { part: "snippet", ...by }, key2)).items?.[0];
  return c ? { id: c.id, title: c.snippet.title } : null;
}
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("picture failed"));
    img.src = url;
  });
}
var STILLS = [
  ["oardefault", "hqdefault"],
  ["oar1", "hq1"],
  ["oar2", "hq2"],
  ["oar3", "hq3"]
];
var WIDE_STILLS = ["maxresdefault", "maxres1", "maxres2", "maxres3"].map((n) => [n, n]);
var LONG = { min: MAX_SECONDS + 1, max: 75 * 60 };
async function loadStill(url) {
  const img = await loadImage(url);
  if ((img.naturalWidth || img.width) <= 160) throw new Error("missing still");
  return img;
}
async function checkPictures(id, checker2, info, stills = STILLS) {
  const noteMen = () => info && (info.men = Math.max(info.men, checker2.lastMen ?? 0));
  let maybe = false;
  checker2.prefetch?.(stills.map(([big]) => `${THUMBS}/${id}/${big}.jpg`));
  for (const [big, small] of stills) {
    if (checker2.verdictUrl) {
      let v2 = null;
      for (const name of [big, small]) {
        try {
          v2 = await checker2.verdictUrl(`${THUMBS}/${id}/${name}.jpg`);
          break;
        } catch {
        }
      }
      if (v2 !== "ok" && v2 !== "maybe") return v2 ?? "unsure";
      maybe ||= v2 === "maybe";
      noteMen();
      continue;
    }
    let img;
    try {
      img = await loadStill(`${THUMBS}/${id}/${big}.jpg`);
    } catch {
      try {
        img = await loadStill(`${THUMBS}/${id}/${small}.jpg`);
      } catch {
        return "unsure";
      }
    }
    const v = checker2.verdict ? await checker2.verdict(img) : await checker2.allowed(img) ? "ok" : "unsure";
    if (v !== "ok") return v;
    noteMen();
  }
  return maybe ? "maybe" : "ok";
}
var GIVE_UP_AFTER = 15;
var PER_CHANNEL = 6;
var ENOUGH_UNREAD = 400;
async function findMore(start, key2, checker2, opts) {
  let lib2 = start;
  const now = opts.now ?? (() => /* @__PURE__ */ new Date());
  const known = /* @__PURE__ */ new Set([...lib2.approved.map((s) => s.id), ...lib2.rejected, ...lib2.seen]);
  let approvedNow = 0;
  let checked2 = 0;
  let searches = 0;
  const maxSearches = opts.maxSearches ?? 3;
  const failedCats = [];
  const perChannel = /* @__PURE__ */ new Map();
  const waiting = /* @__PURE__ */ new Map();
  for (const x of lib2.held ?? []) if (!x.men) waiting.set(x.channelId, (waiting.get(x.channelId) ?? 0) + 1);
  const tired2 = opts.tired ?? /* @__PURE__ */ new Set();
  const showsMen = new Set(lib2.approved.filter((x) => x.men).map((x) => x.channelId));
  for (const x of lib2.approved) perChannel.set(x.channelId, (perChannel.get(x.channelId) ?? 0) + 1);
  const outliersOf = /* @__PURE__ */ new Map();
  if (opts.outliers) {
    const channels = { ...lib2.channels };
    for (const [id, n] of perChannel) if ((channels[id]?.ok ?? 0) < n) channels[id] = { ...channels[id] ?? { no: 0 }, ok: n };
    lib2 = { ...lib2, channels };
    const hits = new Set(Object.values(lib2.tops ?? {}).flatMap((t) => t.ids));
    for (const x of lib2.approved) if (hits.has(x.id)) outliersOf.set(x.channelId, (outliersOf.get(x.channelId) ?? 0) + 1);
  }
  const full = (id, top = false) => {
    if (!opts.balance) return false;
    if (opts.lookedAt && !opts.first?.has(id) && !opts.lookedAt(id) && (waiting.get(id) ?? 0) >= 5 && !showsMen.has(id)) return true;
    return ((top ? outliersOf : perChannel).get(id) ?? 0) >= Math.max(40, lib2.approved.length * 0.03);
  };
  const topOf = async (channelId) => {
    if (stale(lib2.tops?.[channelId], now().getTime())) {
      const r = await readTop(channelId, "shorts", key2, yt, now().getTime());
      lib2 = spend({ ...lib2, tops: { ...lib2.tops, [channelId]: r.top } }, r.units, now());
    }
    return lib2.tops[channelId];
  };
  const checkedTo = (channelId, done) => lib2 = { ...lib2, tops: { ...lib2.tops, [channelId]: { ...lib2.tops[channelId], done } } };
  const topBatch = async (channelId) => {
    const cat = lib2.channels[channelId]?.cat ?? "random";
    const t = await topOf(channelId);
    for (let at = t.done; at < t.ids.length; at += 50) {
      const ids = t.ids.slice(at, at + 50).filter((id) => !known.has(id));
      if (ids.length) return { ids, cat, trusted: channelId, top: at + 50 };
    }
    checkedTo(channelId, t.ids.length);
    return { ids: [], cat, trusted: channelId, top: t.ids.length };
  };
  const people2 = () => {
    const shown = /* @__PURE__ */ new Map();
    for (const s of lib2.approved) {
      const n = shown.get(s.channelId) ?? [0, 0];
      shown.set(s.channelId, [n[0] + (s.men ? 1 : 0), n[1] + 1]);
    }
    const short = !!opts.people && lib2.approved.filter((s) => s.men).length < opts.people * lib2.approved.length;
    const share = (id) => {
      const [men, all] = shown.get(id) ?? [0, 0];
      return (men + 1) / (all + 1);
    };
    return {
      weight: (id) => {
        if (!short) return 1;
        const [men, all] = shown.get(id) ?? [0, 0];
        return men ? 1 + 2 * share(id) : all ? 0.05 : 0.5;
      },
      short,
      often: (id) => short && (shown.get(id)?.[0] ?? 0) > 0 && share(id) >= 0.5
    };
  };
  const channelBatch = async (channelId, take) => {
    const c = lib2.channels[channelId] ?? { ok: 0, no: 0 };
    lib2 = { ...lib2, channels: { ...lib2.channels, [channelId]: { ...c, fetchedAt: now().toISOString() } } };
    const left = opts.unread?.get(channelId)?.filter((id) => !known.has(id)) ?? [];
    if (left.length) {
      opts.unread.set(channelId, left.slice(take));
      return { ids: left.slice(0, take), cat: c.cat ?? "random", trusted: channelId };
    }
    const playlist = (prefix2) => yt(
      "playlistItems",
      { part: "contentDetails", playlistId: prefix2 + channelId.slice(2), maxResults: "50" },
      key2
    );
    if (opts.outliers) await topOf(channelId);
    lib2 = spend(lib2, 1, now());
    let prefix = "UUSH";
    let res = await playlist(prefix).catch((e) => {
      if (e instanceof YouTubeError && e.reason === "other") {
        lib2 = spend(lib2, 1, now());
        prefix = "UU";
        return playlist("UU");
      }
      throw e;
    });
    const onlyNew = !!opts.outliers && (lib2.tops?.[channelId]?.ids.length ?? 0) > 0 && !opts.first?.has(channelId);
    const fresh = now().getTime() - OUTLIER.freshDays * 24 * 36e5;
    const all = res.items.filter((i) => !onlyNew || !(Date.parse(i.contentDetails.videoPublishedAt ?? "") < fresh)).map((i) => i.contentDetails.videoId);
    const faces = people2();
    const often = faces.often(channelId);
    const pages = onlyNew ? 1 : Math.min(20, (opts.channelPages ?? 1) * (often || c.more && !faces.short ? 3 : 1) * (c.more && often && c.ok + c.no > 400 ? 2 : 1));
    const finished = !!opts.unread && !!c.fetchedAt && !c.more;
    const unseen = () => all.filter((id) => !known.has(id)).length;
    for (let page = 1; page < pages && res.nextPageToken && unitsLeft(lib2, now()) >= 2; page++) {
      if (finished && res.items.every((i) => known.has(i.contentDetails.videoId))) break;
      if (opts.unread && unseen() >= ENOUGH_UNREAD) break;
      lib2 = spend(lib2, 1, now());
      res = await yt(
        "playlistItems",
        { part: "contentDetails", playlistId: prefix + channelId.slice(2), maxResults: "50", pageToken: res.nextPageToken },
        key2
      );
      all.push(...res.items.map((i) => i.contentDetails.videoId));
    }
    const ids = all.filter((id) => !known.has(id));
    if (opts.channelPages)
      lib2 = {
        ...lib2,
        channels: {
          ...lib2.channels,
          [channelId]: { ...lib2.channels[channelId], more: ids.length > take || !!res.nextPageToken && !onlyNew && !finished && (!opts.unread || ids.length > 0) || void 0 }
        }
      };
    if (opts.first?.has(channelId) && ids.length > take) lib2 = { ...lib2, channels: { ...lib2.channels, [channelId]: { ...lib2.channels[channelId], fetchedAt: void 0 } } };
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    opts.unread?.set(channelId, ids.slice(take));
    return { ids: ids.slice(0, take), cat: c.cat ?? "random", trusted: channelId };
  };
  const passesEnough = (c) => c.ok >= c.no || !!opts.balance && !!lib2.likes?.[c.cat ?? ""] && c.ok * 6 >= c.no;
  const nextBatch = async () => {
    if (opts.channelId) {
      if (searches++ > 0 || unitsLeft(lib2, now()) < 3) return null;
      return channelBatch(opts.channelId, 20);
    }
    const threeDays = now().getTime() - 3 * 24 * 36e5;
    const oneDay = now().getTime() - 24 * 36e5;
    const faces = people2();
    const weekly = (c) => !!opts.lookedAt && c.ok >= 5 && !!c.fetchedAt && Date.parse(c.fetchedAt) < now().getTime() - 7 * 24 * 36e5;
    const shows = (id, c) => !!opts.unread && faces.often(id) && c.ok >= 3 && c.ok * 40 >= c.no;
    const due = Object.entries(lib2.channels).filter(
      ([id, c]) => (weekly(c) || lib2.following.includes(id) || c.ok >= (opts.trustAfter ?? 2) && (passesEnough(c) || shows(id, c)) && (c.skip ?? 0) <= (c.done ?? 0) + 2 || opts.starters?.has(id)) && !lib2.blockedChannels.includes(id) && !full(id) && (!c.fetchedAt || Date.parse(c.fetchedAt) < (faces.often(id) || opts.first?.has(id) ? oneDay : threeDays))
    );
    const asked = due.find(([id]) => opts.first?.has(id));
    if (asked && unitsLeft(lib2, now()) >= 6) return channelBatch(asked[0], Math.min(50, opts.perChannel ?? 50));
    const canSearch = searches < maxSearches && searchesLeft(lib2, now()) > 0 && unitsLeft(lib2, now()) >= 2;
    if (opts.outliers && unitsLeft(lib2, now()) >= 6 && Math.random() < 0.8) {
      const tops = Object.entries(lib2.channels).filter(
        ([id, c]) => !tired2.has(`top ${id}`) && (stale(lib2.tops?.[id], now().getTime()) || lib2.tops[id].done < lib2.tops[id].ids.length) && (c.ok >= (opts.trustAfter ?? 2) && (passesEnough(c) || shows(id, c) || c.ok >= 5) || opts.starters?.has(id)) && !lib2.blockedChannels.includes(id) && !full(id, true)
      );
      if (tops.length) {
        const needs = /* @__PURE__ */ new Map();
        const need = (cat) => needs.get(cat) ?? (needs.set(cat, shortage(lib2, cat)), needs.get(cat));
        const [id] = weighted(tops, ([id2, c]) => (opts.balance ? need(c.cat ?? "random") : 1) * faces.weight(id2));
        return topBatch(id);
      }
    }
    const trusted = due.length || canSearch || !opts.channelPages ? due : Object.entries(lib2.channels).filter(
      ([id, c]) => c.more && !tired2.has(id) && c.ok >= 1 && (passesEnough(c) || shows(id, c) || c.ok >= 5) && !lib2.blockedChannels.includes(id) && !full(id)
    );
    const useTrusted = trusted.length > 0 && (!canSearch || Math.random() < (faces.short ? 0.7 : opts.trustedShare ?? 0.35));
    if (useTrusted && unitsLeft(lib2, now()) >= 2) {
      const needs = /* @__PURE__ */ new Map();
      const need = (cat) => {
        if (!needs.has(cat)) needs.set(cat, shortage(lib2, cat));
        return needs.get(cat);
      };
      const followed = trusted.filter(([id]) => lib2.following.includes(id));
      const from = followed.length && Math.random() < 0.5 ? followed : trusted;
      const [channelId] = opts.balance ? weighted(from, ([id, c]) => need(c.cat ?? "random") * faces.weight(id)) : pickOne(from);
      return channelBatch(channelId, opts.perChannel ?? PER_CHANNEL);
    }
    if (!canSearch) return null;
    searches++;
    const fun = opts.popular && Math.random() < 0.7;
    const pick = fun ? pickFun(lib2, opts.balance) : pickSearch(lib2, failedCats);
    lib2 = { ...lib2, recent: [...lib2.recent, pick.q].slice(-300) };
    lib2 = spend(lib2, 0, now(), 1);
    const params = {
      part: "id",
      type: "video",
      videoDuration: "short",
      videoEmbeddable: "true",
      safeSearch: "strict",
      maxResults: "50",
      q: `${pick.q} #shorts`,
      order: opts.popular ? pickOne(["viewCount", "viewCount", "viewCount", "relevance"]) : pickOne(["relevance", "relevance", "viewCount", "date", "rating"]),
      relevanceLanguage: pick.cat === "arabic" ? "ar" : "en"
    };
    if (opts.popular && Math.random() < 0.7) {
      const back = Math.floor(Math.random() * 6);
      const end = new Date(now().getTime() - back * 182 * 864e5);
      params.publishedAfter = new Date(end.getTime() - 182 * 864e5).toISOString().replace(/\.\d+Z$/, "Z");
      params.publishedBefore = end.toISOString().replace(/\.\d+Z$/, "Z");
    } else if (Math.random() < 0.5) {
      const year = 2021 + Math.floor(Math.random() * (now().getFullYear() - 2020));
      params.publishedAfter = `${year}-01-01T00:00:00Z`;
      params.publishedBefore = `${year + 1}-01-01T00:00:00Z`;
    }
    const res = await yt("search", params, key2);
    return { ids: res.items.map((i) => i.id.videoId).filter((id) => id && !known.has(id)), cat: pick.cat };
  };
  while (approvedNow < opts.want && !opts.signal?.aborted) {
    let batch;
    try {
      batch = await nextBatch();
    } catch (e) {
      if (e instanceof YouTubeError && e.reason === "quota") {
        lib2 = exhaust(lib2, now());
        break;
      }
      throw e;
    }
    if (!batch) break;
    if (!batch.ids.length) {
      if (batch.trusted) tired2.add(batch.top ? `top ${batch.trusted}` : batch.trusted);
      continue;
    }
    if (unitsLeft(lib2, now()) < 1) break;
    lib2 = spend(lib2, 1, now());
    const info = await yt("videos", { part: "snippet,contentDetails,status,statistics", id: batch.ids.slice(0, 50).join(",") }, key2);
    let failsInARow = 0;
    let passedHere = 0;
    let whole = true;
    const patience = opts.unread && batch.trusted && people2().often(batch.trusted) ? 35 : 15;
    const queue = mix(info.items.map((x) => ({ id: x.id, channelId: x.snippet.channelId, channelTitle: "", title: "", at: "" }))).map(
      (q) => info.items.find((x) => x.id === q.id)
    );
    const quick = (v) => {
      const s = v.snippet;
      const secs = seconds(v.contentDetails.duration);
      const ch = lib2.channels[s.channelId] ?? { ok: 0, no: 0 };
      if (lib2.blockedChannels.includes(s.channelId) || leftOut({ ...s, id: v.id }) || !v.status.embeddable || v.status.privacyStatus !== "public" || s.liveBroadcastContent === "live" || secs > MAX_SECONDS || secs < 3)
        return "no";
      if (opts.popular && !opts.channelId && !batch.trusted) {
        const views = Number(v.statistics?.viewCount ?? 0);
        const likes = v.statistics?.likeCount != null ? Number(v.statistics.likeCount) : null;
        if (views < 1e5 || (likes != null ? likes / Math.max(1, views) < 0.01 : views < 1e6)) return "no";
      }
      if (ch.no >= 12 && ch.ok === 0 && !opts.channelId && !opts.starters?.has(s.channelId)) return "later";
      if (wrongWords(`${s.title}
${s.description}
${(s.tags ?? []).join(" ")}
${s.channelTitle}`)) return "words";
      if (batch.top && Number(v.statistics?.viewCount ?? 0) < OUTLIER.views) return "later";
      return null;
    };
    for (const [at, v] of queue.entries()) {
      if (opts.signal?.aborted || approvedNow >= opts.want) {
        whole = false;
        const c = batch.trusted;
        if (c && opts.first?.has(c)) lib2 = { ...lib2, channels: { ...lib2.channels, [c]: { ...lib2.channels[c], fetchedAt: void 0 } } };
        break;
      }
      if (!batch.trusted && failsInARow >= (lib2.likes?.[batch.cat] ? 50 : GIVE_UP_AFTER) && passedHere === 0) {
        failedCats.push(batch.cat);
        break;
      }
      if (opts.people && batch.trusted && !opts.first?.has(batch.trusted) && failsInARow >= patience && passedHere === 0) {
        tired2.add(batch.top ? `top ${batch.trusted}` : batch.trusted);
        whole = false;
        break;
      }
      const s = v.snippet;
      known.add(v.id);
      const ch = lib2.channels[s.channelId] ?? { ok: 0, no: 0 };
      const y = lib2.yields[batch.cat] ?? { ok: 0, no: 0 };
      const skip = (counts) => {
        failsInARow++;
        lib2 = {
          ...lib2,
          rejected: [...lib2.rejected, v.id].slice(-MAX_REJECTED),
          channels: counts ? { ...lib2.channels, [s.channelId]: { ...ch, no: ch.no + 1, title: s.channelTitle, cat: ch.cat ?? batch.cat } } : lib2.channels,
          yields: counts ? { ...lib2.yields, [batch.cat]: { ...y, no: y.no + 1 } } : lib2.yields
        };
      };
      checked2++;
      const secs = seconds(v.contentDetails.duration);
      if (full(s.channelId, !!batch.top)) {
        whole = false;
        continue;
      }
      const no = quick(v);
      if (no === "later") continue;
      if (no) {
        skip(no === "words");
        continue;
      }
      const info2 = { men: 0 };
      let seen;
      if (checker2.byId) {
        const mine = checker2.byId(v.id);
        const next = queue.slice(at + 1).find((n) => !full(n.snippet.channelId, !!batch.top) && !quick(n));
        if (next) void checker2.byId(next.id);
        const r = await mine;
        seen = r.verdict;
        info2.men = r.men;
      } else seen = await checkPictures(v.id, checker2, info2);
      const wait = seen === "maybe" && !!info2.men && !!opts.lookedAt && MAX_HELD > 0;
      if (seen !== "ok" && !wait) {
        skip(true);
        opts.onProgress?.({ checked: checked2, approved: approvedNow });
        continue;
      }
      failsInARow = 0;
      passedHere++;
      const st = v.statistics ?? {};
      const short = {
        id: v.id,
        channelId: s.channelId,
        channelTitle: s.channelTitle,
        title: s.title,
        description: s.description.slice(0, 1500),
        at: now().toISOString(),
        cat: ch.cat ?? batch.cat,
        secs,
        views: st.viewCount ? Number(st.viewCount) : void 0,
        likes: st.likeCount ? Number(st.likeCount) : void 0,
        comments: st.commentCount ? Number(st.commentCount) : void 0,
        published: s.publishedAt,
        men: info2.men
      };
      if (wait || lib2.byEye?.includes(s.channelId) || opts.lookedAt && (HER || !info2.men) && !opts.lookedAt(s.channelId)) {
        lib2 = { ...lib2, rejected: [...lib2.rejected, v.id].slice(-MAX_REJECTED), held: MAX_HELD ? [...lib2.held ?? [], short].slice(-MAX_HELD) : void 0 };
        if (info2.men) perChannel.set(s.channelId, (perChannel.get(s.channelId) ?? 0) + 1);
        else waiting.set(s.channelId, (waiting.get(s.channelId) ?? 0) + 1);
        continue;
      }
      lib2 = {
        ...lib2,
        approved: [...lib2.approved, short].slice(-MAX_APPROVED),
        channels: { ...lib2.channels, [s.channelId]: { ...ch, ok: ch.ok + 1, title: s.channelTitle, cat: ch.cat ?? batch.cat } },
        yields: { ...lib2.yields, [batch.cat]: { ...y, ok: y.ok + 1 } }
      };
      approvedNow++;
      if (batch.top) outliersOf.set(s.channelId, (outliersOf.get(s.channelId) ?? 0) + 1);
      if (info2.men) showsMen.add(s.channelId);
      perChannel.set(s.channelId, (perChannel.get(s.channelId) ?? 0) + 1);
      opts.onProgress?.({ checked: checked2, approved: approvedNow });
      opts.onApproved?.(lib2, short);
    }
    if (batch.top && batch.trusted && whole) checkedTo(batch.trusted, batch.top);
  }
  return lib2;
}

async function probe(names, modelsDir2, minutes2, each, key2) {
  const stopAt2 = Date.now() + minutes2 * 6e4;
  const checker2 = await checkers(2, modelsDir2);
  const lists = await Promise.all(
    names.map(async (name) => {
      try {
        let id = name;
        if (!/^UC[\w-]{22}$/.test(name)) {
          const c = await yt("channels", { part: "id", forHandle: name }, key2);
          if (!c.items?.length) return { name, id: "", title: "no such channel", videos: [], words: 0 };
          id = c.items[0].id;
        }
        const l = await yt(
          "playlistItems",
          { part: "contentDetails", playlistId: "UUSH" + id.slice(2), maxResults: "50" },
          key2
        );
        const v = await yt("videos", { part: "snippet,contentDetails,status", id: l.items.map((i) => i.contentDetails.videoId).join(",") }, key2);
        const fits2 = v.items.filter((x) => x.status.embeddable && seconds(x.contentDetails.duration) <= MAX_SECONDS);
        const clean = fits2.filter((x) => !wrongWords(`${x.snippet.title}
${x.snippet.description}
${(x.snippet.tags ?? []).join(" ")}
${x.snippet.channelTitle}`));
        return { name, id, title: v.items[0]?.snippet.channelTitle ?? "", videos: clean.sort(() => Math.random() - 0.5), words: fits2.length - clean.length };
      } catch (e) {
        return { name, id: "", title: e.message.slice(0, 60), videos: [], words: 0 };
      }
    })
  );
  const tally = lists.map((l) => ({ ...l, ok: [], men: 0, unsure: 0, female: 0 }));
  for (let n = 0; n < each; n++) {
    await Promise.all(
      tally.map(async (t) => {
        const v = t.videos[n];
        if (!v || Date.now() > stopAt2) return;
        const r = await checker2.byId(v.id);
        if (r.verdict === "ok") {
          t.ok.push(`${v.id} ${v.snippet.title.slice(0, 50)}`);
          if (r.men) t.men++;
        } else if (r.verdict === "female") t.female++;
        else t.unsure++;
      })
    );
    if (Date.now() > stopAt2) {
      console.log("Out of time after", n + 1, "each");
      break;
    }
  }
  tally.sort((a, b) => b.men - a.men || b.ok.length - a.ok.length);
  for (const t of tally)
    console.log(
      "PROBE",
      JSON.stringify({ name: t.name, id: t.id, title: t.title, ok: t.ok.length, men: t.men, unsure: t.unsure, female: t.female, words: t.words, had: t.videos.length })
    );
  for (const t of tally) for (const o of t.ok) console.log("PASS", t.title, "|", o);
}

import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
async function list(names, out, pages, key2, long = !!process.env.LONG) {
  const all = [];
  const ids = {};
  const n = (x) => x ? Number(x) : void 0;
  for (const name of names) {
    try {
      let id = name;
      if (!/^UC[\w-]{22}$/.test(name)) id = (await yt("channels", { part: "id", forHandle: name }, key2)).items?.[0]?.id ?? "";
      if (!id) {
        console.log("LIST", name, "no such channel");
        continue;
      }
      ids[name] = id;
      let token;
      let had = 0;
      let kept = 0;
      for (let p = 0; p < pages; p++) {
        const l = await yt(
          "playlistItems",
          { part: "contentDetails", playlistId: (long ? "UULF" : "UUSH") + id.slice(2), maxResults: "50", ...token ? { pageToken: token } : {} },
          key2
        );
        const v = await yt("videos", { part: "snippet,contentDetails,status,statistics", id: l.items.map((i) => i.contentDetails.videoId).join(",") }, key2);
        for (const x of v.items) {
          const s = x.snippet;
          const secs = seconds(x.contentDetails.duration);
          had++;
          if (!x.status.embeddable || x.status.privacyStatus !== "public" || s.liveBroadcastContent === "live" || secs > (long ? LONG.max : MAX_SECONDS) || secs < (long ? LONG.min : 3) || leftOut(s))
            continue;
          if (wrongWords(`${s.title}
${s.description}
${(s.tags ?? []).join(" ")}
${s.channelTitle}`)) continue;
          kept++;
          const st = x.statistics ?? {};
          all.push({
            id: x.id,
            channelId: s.channelId,
            channelTitle: s.channelTitle,
            title: s.title,
            at: (/* @__PURE__ */ new Date()).toISOString(),
            secs,
            views: n(st.viewCount),
            likes: n(st.likeCount),
            comments: n(st.commentCount),
            published: s.publishedAt
          });
        }
        token = l.nextPageToken;
        if (!token) break;
      }
      console.log("LIST", name, id, had, kept);
    } catch (e) {
      console.log("LIST", name, e.message.slice(0, 60));
    }
  }
  writeFileSync(out, JSON.stringify({ ids, shorts: all }));
  console.log("Listed", all.length);
}
async function checkList(from, to, models, minutes2, count, each) {
  const { shorts } = JSON.parse(readFileSync(from, "utf8"));
  const done = new Set(
    existsSync(to) ? readFileSync(to, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l).id) : []
  );
  const stopAt2 = Date.now() + minutes2 * 6e4;
  const checker2 = await checkers(count, models);
  const good = (v) => v === "ok" || v === "maybe";
  const all = !!process.env.ALL;
  const by = /* @__PURE__ */ new Map();
  for (const s of shorts) by.set(s.channelId, [...by.get(s.channelId) ?? [], s]);
  const tally = /* @__PURE__ */ new Map();
  for (const l of existsSync(to) ? readFileSync(to, "utf8").trim().split("\n").filter(Boolean) : []) {
    const r = JSON.parse(l);
    const t = tally.get(r.ch) ?? { ok: 0, men: 0, n: 0 };
    tally.set(r.ch, { ok: t.ok + Number(r.v === "ok"), men: t.men + Number(r.men > 0 && good(r.v)), n: t.n + 1 });
  }
  const queue = [];
  for (let i = 0; i < each; i++) for (const l of by.values()) if (l[i]) queue.push(l[i]);
  let at = 0;
  await Promise.all(
    Array.from({ length: count + 2 }, async () => {
      while (at < queue.length && Date.now() < stopAt2) {
        const s = queue[at++];
        const t = tally.get(s.channelId) ?? { ok: 0, men: 0, n: 0 };
        if (done.has(s.id) || !all && (t.n >= 20 && t.men === 0 || t.n >= 60 && t.men / t.n < 0.03)) continue;
        const r = await checker2.byId(process.env.LONG ? `wide:${s.id}` : s.id);
        const u = tally.get(s.channelId) ?? { ok: 0, men: 0, n: 0 };
        tally.set(s.channelId, { ok: u.ok + Number(r.verdict === "ok"), men: u.men + Number(good(r.verdict) && r.men > 0), n: u.n + 1 });
        appendFileSync(to, JSON.stringify({ id: s.id, ch: s.channelId, v: r.verdict, men: r.men }) + "\n");
      }
    })
  );
  const sum = [...tally.values()].reduce((a, t) => [a[0] + t.n, a[1] + t.ok, a[2] + t.men], [0, 0, 0]);
  console.log(`checked ${sum[0]}, passed ${sum[1]}, with men (maybes too) ${sum[2]}, ${at >= queue.length ? "finished" : "more to do"}`);
}

var STARTERS = {
  food: [
    { id: "UCQBG3PzyQKY8ieMG2gDAyOQ", title: "Peaceful Cuisine" },
    { id: "UCRIZtPl9nb9RiXc9btSTQNw", title: "Food Wishes" },
    { id: "UCVVAnxQ2YMC_qlc7QfPA2YQ", title: "AlmazanKitchen" },
    { id: "UC5CVHySclG0LJWhnjD_wbtg", title: "tomosteen" },
    { id: "UCo0Ek8Te0osbhI0WnhF3QzA", title: "omozoc" },
    { id: "UC--MxpGXJ3LVD8KvlNzRlcA", title: "HowToBBQRight" },
    { id: "UCgOUssZhZYcCUEVl9_iy7Rg", title: "Rey | kingcooks" },
    { id: "UCcgVlAzh4YoHHp22Uj8udCQ", title: "JP chop" },
    { id: "UCMbiN_9V01_LJrmsyHCO3zA", title: "\u305F\u3082\u30B0\u30EB\u30E1" },
    { id: "UCJIdacp_G-lLdYYrKXWCH6w", title: "\u307E\u308A\u3068\u304B\u305A\u306E\u3054\u307B\u3046\u3073\u30B9\u30A4\u30FC\u30C4" },
    { id: "UC3KsZXfAIl9LNdu3dZoJhsg", title: "Veg Tadka Rasoi" }
  ],
  science: [
    { id: "UCxqAWLTk1CmBvZFPzeZMd9A", title: "Domain of Science" },
    { id: "UC9lztld5qPi-6WZ9_QIVR6g", title: "Parth G" },
    { id: "UCpMcsdZf2KkAnfmxiq2MfMQ", title: "Arvin Ash" },
    { id: "UC-2YHgc363EdcusLIBbgxzg", title: "Joe Scott" },
    { id: "UC85VW73bQLEjs_taFKP7TwQ", title: "Nucleus Medical Media" },
    { id: "UCUK0HBIBWgM2c4vsPhkYY4w", title: "The Slow Mo Guys" },
    { id: "UCbsfyGlrjrKQC0gbzK0-EiA", title: "Jared Owen" },
    { id: "UCUHW94eEFW7hkUMVaZz4eDg", title: "minutephysics" },
    { id: "UCFhXFikryT4aFcLkLw2LBLA", title: "NileRed" },
    { id: "UC1VLQPn9cYSqx8plbk9RxxQ", title: "The Action Lab" },
    { id: "UCHnyfMqiRRG1u-2MsSQLbXA", title: "Veritasium" },
    { id: "UC4QZ_LsYcvcq7qOsOhpAX4A", title: "ColdFusion" }
  ],
  education: [
    { id: "UC7cs8q-gJRlGwj4A8OmCmXg", title: "Alex The Analyst" },
    { id: "UCO66zvpQorlNfs_7hFCfmaw", title: "Teacher\u2019s Tech" },
    { id: "UC8uU_wruBMHeeRma49dtZKA", title: "Chandoo" },
    { id: "UCZgt6AzoyjslHTC9dz0UoTw", title: "ByteByteGo" },
    { id: "UCYO_jab_esuFRV4b17AJtAw", title: "3Blue1Brown" },
    { id: "UCP5tjEmvPItGyLhmjdwP7Ww", title: "RealLifeLore" },
    { id: "UCsooa4yRKGN_zEE8iknghZA", title: "TED-Ed" },
    { id: "UCoxcjq-8xIDTYp3uz647V5A", title: "Numberphile" },
    { id: "UCRlICXvO4XR4HMeEB9JjDlA", title: "Thoughty2" },
    { id: "UC22BdTgxefuvUivrjesETjg", title: "History Matters" },
    { id: "UCmGSJVG3mCRXVOP4yZrU1Dw", title: "Johnny Harris" }
  ],
  arabic: [
    { id: "UCo4LVFMcpDe59FxCIncmnjQ", title: "Arabic Unlocked" },
    { id: "UCEcQu_9GNDiGU_vqjVZXj3Q", title: "Arabic 101" },
    { id: "UC-gVwq23-F3I4QJF7PQAmzg", title: "\u0627\u0644\u062F\u062D\u064A\u062D" },
    { id: "UC0LSnqrwqtMwl2YwfUpO66g", title: "Al Jazeera Documentary" }
  ],
  "how it works": [
    { id: "UCAK3X_yAuxrQo_6q_mzPK8w", title: "Practical Engineering Australia" },
    { id: "UCdp4_l1vPmpN-gDbUwhaRUQ", title: "Branch Education" },
    { id: "UC2bkHVIDjXS7sgrgjFtzOXQ", title: "engineerguy" },
    { id: "UCa35qyNpnlZ_u8n9qoAZbMQ", title: "HowStuffWorks" },
    { id: "UCR1IuLEqb6UEA_zQ81kwXfg", title: "Real Engineering" },
    { id: "UCAirrfJJ4UW_zveCwN6rX7Q", title: "Lugan3d Animations" },
    { id: "UCnZeeKO8qVdtkrA4-uKhtTw", title: "Animagraffs" },
    { id: "UCli_RJkGWfZvw4IlDLHNCQg", title: "thang010146" },
    { id: "UClZbmi9JzfnB2CEb0fG8iew", title: "Primal Space" },
    { id: "UCqZQJ4600a9wIfMPbYc60OQ", title: "Sabin Civil Engineering" },
    { id: "UCQwFuQLnLocj5F7ZcmcuWYQ", title: "MetaBallStudios" },
    { id: "UClYDoTmBdnafBCHhnUCqvtw", title: "Epic Spaceman" },
    { id: "UClsFdM0HzTdF1JYoraQ0aUw", title: "Brick Experiment Channel" },
    { id: "UC513PdAP2-jWkJunTh5kXRw", title: "CrunchLabs" }
  ],
  space: [
    { id: "UCIBaDdAbGlFDeS33shmlD0A", title: "European Space Agency, ESA" },
    { id: "UCLA_DiR1FfKNvjuUpBHmylQ", title: "NASA" },
    { id: "UCryGec9PdUCLjpJW2mgCuLw", title: "NASA Jet Propulsion Laboratory" },
    { id: "UC-9b7aDP6ZN0coj9-xFnrtw", title: "Astrum" },
    { id: "UCxzC4EngIsMrPmbm6Nxvb-A", title: "Scott Manley" },
    { id: "UCNYaxPiba3oxmeL_3jKxnYA", title: "Insane Curiosity" }
  ],
  aviation: [
    { id: "UCPOMdL9KIwcFMG9Bxppk4Mw", title: "FlightChops" },
    { id: "UCwpHKudUkP5tNgmMdexB3ow", title: "Mentour Pilot" },
    { id: "UCKskn9-xxLWkTYl8Ta1c0ng", title: "4viator" },
    { id: "UCr8T9rFNMB3tLAW2TSFZc2A", title: "Just Planes" },
    { id: "UCkfZz95mfqPnzquatVpDTsQ", title: "Airbus" },
    { id: "UCA6aJAT9rH8vRwWGiGr2iqQ", title: "Cargospotter" },
    { id: "UC9IEkprr46ScglWU79HF5qQ", title: "Boeing" }
  ],
  f1: [
    { id: "UCmbfmFGEAwnv9IkZO3ZPzPg", title: "Formula Addict" },
    { id: "UCPEcqkRG-kf2Vk6Rn_2WZSQ", title: "iRacing" },
    { id: "UCU5PZpCWQgak5w4ztWo9u6w", title: "EA SPORTS F1" },
    { id: "UCtbLA0YM6EpwUQhFUyPQU9Q", title: "Driver61" }
  ],
  "cars and machines": [
    { id: "UCUhFaUpnq31m6TNX2VKVSVA", title: "carwow" },
    { id: "UCNBbCOuAN1NZAuj0vPe_MkA", title: "Car Throttle" },
    { id: "UC7qMMY6UJHpNakTDMz6vVXQ", title: "Rainman Ray\u2019s Repairs" },
    { id: "UCjN5K3IYZgz-vCWhI_DD01A", title: "3Dbotmaker" }
  ],
  "3d art": [
    { id: "UC64Z_7asrekIkc5h2v5tnHw", title: "Greyscalegorilla" },
    { id: "UCWWybvw9jnpOdJq_6wTHryA", title: "CG Boost" },
    { id: "UCGSJevmBuDyxjLLOBNaYMGA", title: "Polygon Runway" },
    { id: "UC1MmrnDaPnNa55twYBiH4NA", title: "Polyfjord" },
    { id: "UCy1f4m64dwCwk8CBZ_vHfPg", title: "CGMatter" },
    { id: "UCOWrbryuVEPUMSSgayuLURg", title: "SouthernShotty" },
    { id: "UCXfGjwohMgPm4Ng2e1FXySw", title: "Josh - Blender Bros" },
    { id: "UCG8AxMVa6eutIGxrdnDxWpQ", title: "CG Geek" },
    { id: "UCOKHwx1VCdgnxwbjyb9Iu1g", title: "Blender Guru" },
    { id: "UCMosQZ8k4dPITlPZ0Q6kpog", title: "Kaizen" }
  ],
  games: [
    { id: "UC5kS0l76kC0xOzMPtOmSFGw", title: "Chess.com" },
    { id: "UCHTnEwQKNwm49CQeCVZogMw", title: "Boundary Break" },
    { id: "UCtUbO6rBht0daVIOGML3c8w", title: "Summoning Salt" },
    { id: "UCl7ZXbZUCWI2Hz--OrO4bsA", title: "Nintendo Life" },
    { id: "UCwNblZsEqwS9ywyFwQxR8NA", title: "Sillz" }
  ],
  film: [
    { id: "UCGxjDWAN1KwrkXYVi8CXtjQ", title: "Think Media" },
    { id: "UCUyvQV2JsICeLZP4c_h40kA", title: "Thomas Flight" },
    { id: "UCjnYk44Aj9E634TPucpIXnQ", title: "Industrial Light & Magic" }
  ],
  ai: [
    { id: "UClnFtyUEaxQOCd1s5NKYGFA", title: "Curious Refuge" },
    { id: "UCcIXc5mJsHVYTZR1maL5l9w", title: "DeepLearningAI" },
    { id: "UCvKRFNawVcuz4b9ihUTApCg", title: "David Shapiro" },
    { id: "UCnzxPyNnn8jk4bHFk3JUBhA", title: "Jono Catliff" },
    { id: "UCgscS8mBsQZ5sFRkJIFWD7Q", title: "Jay E | RoboNuggets" },
    { id: "UChpleBmo18P08aKCIgti38g", title: "Matt Wolfe" },
    { id: "UCMwVTLZIRRUyyVrkjDpn4pA", title: "Cole Medin" },
    { id: "UCwSozl89jl2zUDzQ4jGJD3g", title: "Skill Leap AI" },
    { id: "UCNU_lfiiWBdtULKOw6X0Dig", title: "Krish Naik" },
    { id: "UC_RovKmk0OCbuZjA8f08opw", title: "Futurepedia" },
    { id: "UCHhYXsLBEVVnbvsq57n1MTQ", title: "The AI Advantage" },
    { id: "UCqcbQf6yw5KzRoDDcZ_wBSw", title: "Wes Roth" },
    { id: "UCrDwWp7EBBv4NwvScIpBDOA", title: "Anthropic" },
    { id: "UCHuiy8bXnmK5nisYHUd1J5g", title: "NVIDIA" },
    { id: "UCUX5AP1M0mBbgUi_WklPbOQ", title: "Nick Automates" },
    { id: "UCbfYPyITQ-7l4upoX8nvctg", title: "Two Minute Papers" }
  ],
  tech: [
    { id: "UCvWWf-LYjaujE50iYai8WgQ", title: "Paul's Hardware" },
    { id: "UC2WHjPDvbE6O328n17ZGcfg", title: "ForrestKnight" },
    { id: "UCVeW9qkBjo3zosnqUbG7CFw", title: "John Hammond" },
    { id: "UCFbNIlppjAuEX4znoulh0Cw", title: "Web Dev Simplified" },
    { id: "UCaFGDBmGK_jw66u3av2Ysjw", title: "MacRumors" },
    { id: "UCgdTVe88YVSrOZ9qKumhULQ", title: "Hardware Haven" },
    { id: "UC6biysICWOJ-C3P4Tyeggzg", title: "Low Level" },
    { id: "UCR-DXc1voovS8nhAvccRZhg", title: "Jeff Geerling" },
    { id: "UCHkYOD-3fZbuGhwsADBd9ZQ", title: "Lawrence Systems" },
    { id: "UCZNhwA1B5YqiY1nLzmM0ZRg", title: "Christian Lempa" },
    { id: "UC29ju8bIPH5as8OGnQzwJyA", title: "Traversy Media" },
    { id: "UC2avWDLN1EI3r1RZ_dlSxCw", title: "Integza" },
    { id: "UCUbDcUPed50Y_7KmfCXKohA", title: "James Bruton" },
    { id: "UCzqmTtRqjBgQ_cybekKVGHA", title: "Keybored" },
    { id: "UCmlsu3V3SzIm2Jmo0S0qiMg", title: "TechRax" },
    { id: "UChnN9MPURwKV2PbEoT2vhTQ", title: "randomfrankp" },
    { id: "UC8ttuHlcfA7Y-Pg2NmQ8Fdg", title: "ifixit" },
    { id: "UCXlDgfWY2JbsYEam2m68Hyw", title: "Hipyo Tech" },
    { id: "UChIZGfcnjHI0DG4nweWEduw", title: "TechSource" },
    { id: "UCkWQ0gDrqOCarmUKmppD7GQ", title: "JayzTwoCents" },
    { id: "UC7vVhkEfw4nOGp8TyDk7RcQ", title: "Boston Dynamics" },
    { id: "UCsBjURrPoezykLs9EqgamOA", title: "Fireship" },
    { id: "UCWajIDtV3VstSHRBwJiGR2Q", title: "Andy Jiang" }
  ],
  business: [
    { id: "UCdlNK1xcy-Sn8liq7feNxWw", title: "Grant Cardone" },
    { id: "UCnYMOamNKLGVlJgRUbamveA", title: "Tom Bilyeu" },
    { id: "UCIjuLiLHdFxYtFmWlbTGQRQ", title: "Peter Schiff" },
    { id: "UCZLFu8bHbwtnIgWLg5UtINw", title: "vidIQ" },
    { id: "UCkCGANrihzExmu9QiqZpPlQ", title: "How Money Works" },
    { id: "UChC_apOWk6MSl03byUiVZRQ", title: "Thomas Mulligan" },
    { id: "UChvJ9jyCuMk7D8byesQ_XKQ", title: "Globaldata" },
    { id: "UCgNg3vwj3xt7QOrcIDaHdFg", title: "PolyMatter" },
    { id: "UCuACr427uH-_WUNn4MEiQxw", title: "Nick Bradley" }
  ],
  "true stories": [
    { id: "UCLfMmOriSyPbd5JhHpnj4Ng", title: "TimeGhost History" },
    { id: "UCMmaBzfCCwZ2KqaBJjkj0fw", title: "Kings and Generals" },
    { id: "UCddVZwTYz8dZrrwcf8JgMmA", title: "Mildly Elsewhere" }
  ],
  islam: [
    { id: "UCt0xki3-sX3GbKdn2SnETiQ", title: "Faris Al Hammadi" },
    { id: "UCF5EboPxUSzbWt4OqMr3JYQ", title: "Abu Bakr Zoud" },
    { id: "UC4KC9OS3dZZcoNhY__KFSog", title: "Suhaib Webb" },
    { id: "UCx420FfPBbEboBvnYjIemzw", title: "EFDawah" },
    { id: "UCHDFNoOk8WOXtHo8DIc8efQ", title: "Mohammed Hijab" },
    { id: "UC6ApDIST7zf1jyo9V2GXyag", title: "Cambridge Muslim College" },
    { id: "UCWsdcrre0WbCWML_PnuzoAg", title: "assimalhakeem" },
    { id: "UC_SLXSHcCwK2RSZTXVL26SA", title: "Blogging Theology" },
    { id: "UCwp9aseM3lLZwWJNrJD4T1w", title: "iLovUAllah\u2122" },
    { id: "UC7csDE4oOMVci_rSTpYxEhA", title: "Towards Eternity" },
    { id: "UCmTqZ28TaM7V_g7uJVuBAMw", title: "AMAU" },
    { id: "UCEOEGI67vgRhtyxAImuvIAA", title: "Makkah Live" }
  ],
  comedy: [
    { id: "UCh9IfI45mmk59eDvSWtuuhQ", title: "Ryan George" },
    { id: "UCbKWv2x9t6u8yZoB3KcPtnw", title: "Alan Becker" },
    { id: "UCR4s1DE9J4DHzZYXMltSMAg", title: "HowToBasic" }
  ],
  soccer: [
    { id: "UCFY0YHhxiIQWYYsLgeUBcbg", title: "Football Made Simple" },
    { id: "UCOdR79CQSet6tQrKVbfIaQg", title: "Football Meta" },
    { id: "UCXzrxvm0Jqq1OpSZQhT6lEQ", title: "Statman Dave" }
  ],
  fitness: [
    { id: "UCU-Jctu4JTEGFtVnsuqdd5Q", title: "Dr. Suneel Dhand" },
    { id: "UCtxo0nTZjzlKJq5-vJq6s6g", title: "The Dr. Gundry Podcast" },
    { id: "UCddn8dUxYdgJz3Qr5mjADtA", title: "NutritionFacts.org" },
    { id: "UCkq9D1zjzszGX8Q-kI_hFCA", title: "Dr Alex George" },
    { id: "UCMcGFPjX2aQy31KYdEvT2-Q", title: "Barbell Medicine" },
    { id: "UCjnHUDK6r4N56E6TfXEl2UQ", title: "Minus The Gym" }
  ],
  kindness: [
    { id: "UC2GYlKSMFgAPqVZoFyw5Itg", title: "Wildlife Aid" },
    { id: "UCYXGHivsMPVU-h-M_wd9m3Q", title: "The Ocean Cleanup" }
  ],
  languages: [
    { id: "UCiVm8XcbwS8-pcDEa5lFXIA", title: "English Speaking Success" },
    { id: "UCNhX3WQEkraW3VHPyup8jkQ", title: "Langfocus" }
  ]
};

var HIS_LONG = {
  UCG8AxMVa6eutIGxrdnDxWpQ: { title: "CG Geek", cat: "3d art" },
  UC64Z_7asrekIkc5h2v5tnHw: { title: "Greyscalegorilla", cat: "3d art" },
  UCfzlCWGWYyIQ0aLC5w48gBQ: { title: "sentdex", cat: "ai" },
  UCwSozl89jl2zUDzQ4jGJD3g: { title: "Skill Leap AI", cat: "ai" },
  UCEcQu_9GNDiGU_vqjVZXj3Q: { title: "Arabic 101", cat: "arabic" },
  UCfCNU6LWB66VR48V58d2KOg: { title: "Green Dot Aviation", cat: "aviation" },
  UCwpHKudUkP5tNgmMdexB3ow: { title: "Mentour Pilot", cat: "aviation" },
  "UCKS-DNHu6BYk9fxH-jCdV_g": { title: "Mini Air Crash Investigation", cat: "aviation" },
  UCuedf_fJVrOppky5gl3U6QQ: { title: "VASAviation", cat: "aviation" },
  UClsFdM0HzTdF1JYoraQ0aUw: { title: "Brick Experiment Channel", cat: "cars and machines" },
  UC2gRQKQgI3CsrcnMuHPyYsQ: { title: "HumbleMechanic", cat: "cars and machines" },
  UCrf6f8hn5oy4alB2WXJCIqA: { title: "ScannerDanner", cat: "cars and machines" },
  UCEKt2bUDBoRUw3wpPpDOUaA: { title: "The Car Care Nut", cat: "cars and machines" },
  UC_SvYP0k05UKiJ_2ndB02IA: { title: "blackpenredpen", cat: "education" },
  UCK8XIGR5kRidIw2fWqwyHRA: { title: "Reducible", cat: "education" },
  UCEWpbFLzoYGPfuWUMFPSaoA: { title: "The Organic Chemistry Tutor", cat: "education" },
  "UCpCSAcbqs-sjEVfk_hMfY9w": { title: "Zach Star", cat: "education" },
  UCh3tzzP6n5b1EWcMUpiEhXg: { title: "KYLE.ENGINEERS", cat: "f1" },
  "UCMcGFPjX2aQy31KYdEvT2-Q": { title: "Barbell Medicine", cat: "fitness" },
  UCn5fhcGRrCvrmFibPbT6q1A: { title: "Brian Lagerstrom", cat: "food" },
  UCRIZtPl9nb9RiXc9btSTQNw: { title: "Food Wishes", cat: "food" },
  UCR2_8uHyWcTSV6iIw6BN4rg: { title: "Lance Hedrick", cat: "food" },
  UCsaGKqPZnGp_7N80hcHySGQ: { title: "Tasting History with Max Miller", cat: "food" },
  UCcl83sSKVJpPLylAvXYTM7Q: { title: "The Bread Code", cat: "food" },
  UC6hOVYvNn79Sl1Fc1vx2mYA: { title: "John Bartholomew", cat: "games" },
  "UCdp4_l1vPmpN-gDbUwhaRUQ": { title: "Branch Education", cat: "how it works" },
  "UC3bosUr3WlKYm4sBaLs-Adw": { title: "CuriousMarc", cat: "how it works" },
  UCSksodwjNeOQ3Oywr1G4Nag: { title: "Engineezy", cat: "how it works" },
  "UCbsfyGlrjrKQC0gbzK0-EiA": { title: "Jared Owen", cat: "how it works" },
  "UCG-KntY7aVnIGXYEBQvmBAQ": { title: "Thomas Frank", cat: "ideas" },
  UCmTqZ28TaM7V_g7uJVuBAMw: { title: "AMAU", cat: "islam" },
  UCWsdcrre0WbCWML_PnuzoAg: { title: "assimalhakeem", cat: "islam" },
  UClp09hPzrG7cIlbFAFo_00A: { title: "Karim AbuZaid", cat: "islam" },
  UCHDFNoOk8WOXtHo8DIc8efQ: { title: "Mohammed Hijab", cat: "islam" },
  UCvv7gvo7ZtNd0FTUGNdKs1w: { title: "Omar Hisham Al Arabi", cat: "islam" },
  UCWtv88r5YDUY5yHCBUib0IA: { title: "QuranReflect", cat: "islam" },
  UC4KC9OS3dZZcoNhY__KFSog: { title: "Suhaib Webb", cat: "islam" },
  "UCnFVLgJVA-dxmPkuKuJsiCA": { title: "Tarteel AI", cat: "islam" },
  UC0XNssyypOLiq4vVgXm9NtQ: { title: "Life in Jars?", cat: "nature" },
  UCivA7_KLKWo43tFcCkFvydw: { title: "Applied Science", cat: "science" },
  UCvFApMFo_AafXbHRyEJefjA: { title: "Extractions&Ire", cat: "science" },
  UCFhXFikryT4aFcLkLw2LBLA: { title: "NileRed", cat: "science" },
  "UC9lztld5qPi-6WZ9_QIVR6g": { title: "Parth G", cat: "science" },
  UCIZ5ZOeiXYbmKTl_85ghNPw: { title: "Physics Explained", cat: "science" },
  "UCuR-ZdVJtF3muYhYUQ-he-Q": { title: "Coaches' Voice", cat: "soccer" },
  UCO_gBdHekc74feh0bWqKJ1Q: { title: "Nebula Photos", cat: "space" },
  UCWvq4kcdNI1r1jZKFw9TiUA: { title: "ScienceClic English", cat: "space" },
  UCosnWgi3eorc1klEQ8pIgJQ: { title: "Afrotechmods", cat: "tech" },
  UCu7_D0o48KbfhpEohoP7YSQ: { title: "Andreas Spiess", cat: "tech" },
  UCVhQ2NnY5Rskt6UjCUkJ_DA: { title: "ArjanCodes", cat: "tech" },
  UCg6gPGh8HU2U01vaFCAsvmQ: { title: "Chris Titus Tech", cat: "tech" },
  UCCezIgC97PvUuR4_gbFUs5g: { title: "Corey Schafer", cat: "tech" },
  UCNzszbnvQeFzObW0ghk0Ckw: { title: "Dave's Garage", cat: "tech" },
  UCzml9bXoEM0itbcE96CB03w: { title: "DroneBot Workshop", cat: "tech" },
  "UC-yuWVUplUJZvieEligKBkA": { title: "javidx9", cat: "tech" },
  "UCR-DXc1voovS8nhAvccRZhg": { title: "Jeff Geerling", cat: "tech" },
  "UCHkYOD-3fZbuGhwsADBd9ZQ": { title: "Lawrence Systems", cat: "tech" },
  "UC6biysICWOJ-C3P4Tyeggzg": { title: "Low Level", cat: "tech" },
  UCaiL2GDNpLYH6Wokkk1VNcg: { title: "mCoding", cat: "tech" },
  "UC_mYaQAE6-71rjSN6CeCA-g": { title: "NeetCode", cat: "tech" },
  UC4JX40jDee_tINbkjycV4Sg: { title: "Tech With Tim", cat: "tech" },
  "UCQ-W1KE9EYfdxhL6S4twUNw": { title: "The Cherno", cat: "tech" },
  UCUyeluBRhGPCW4rPe_UvBZQ: { title: "The PrimeTime", cat: "tech" },
  UCFbNIlppjAuEX4znoulh0Cw: { title: "Web Dev Simplified", cat: "tech" },
  "UCworsKCR-Sx6R6-BnIjS2MA": { title: "Clickspring", cat: "trades" },
  UC7FkqjV8SU5I8FCHXQSQe9Q: { title: "ISHITANI FURNITURE", cat: "trades" },
  "UCXBNF-A7QlYT3tT-B9N4ElA": { title: "Jonathan Katz-Moses", cat: "trades" },
  UCckETVOT59aYw80B36aP9vw: { title: "MatthiasWandel", cat: "trades" },
  UCD80T1s2Za4K682CQDGwEKQ: { title: "Wristwatch Revival", cat: "trades" },
  UC4mftUX7apmV1vsVXZh7RTw: { title: "Drachinifel", cat: "true stories" },
  "UCK09g6gYGMvU-0x1VCF1hgA": { title: "Military History Visualized", cat: "true stories" },
  UCX7katl3DVmch4D7LSvqbVQ: { title: "Montemayor", cat: "true stories" }
};
var HER_LONG = {
  UCz71kJLcrKwBVh_adAatZqA: { title: "Beautybyjosiek", cat: "beauty" },
  UCtC8m_F7jX2fGOQ3_nomg4g: { title: "Emily Noel", cat: "beauty", says: "nude|kiss" },
  UC0j4LSwYeD63QCQXO_UdlDA: { title: "Hooked by Robin", cat: "crafts" },
  UCGyRmKb_SCqVcSqzYhiD2lw: { title: "Made to Sew", cat: "crafts" },
  UC2QSX1z7lvF3bWXv6sK0UXw: { title: "Professor Pincushion", cat: "crafts" },
  UCRGXV1QlxZ8aucmE45tRx8w: { title: "NancyPi", cat: "education" },
  "UCEVvfZJn01tjP-DXiSStThQ": { title: "Cakes by MK", cat: "food", says: "wedding" },
  "UCifka0jPnc_CPKHHI3-iLFw": { title: "Leigh Anne Wilkes", cat: "food", says: "husband" },
  UCaRak5TaHSILxHvwxWcLzkw: { title: "Sugar Spun Run", cat: "food" },
  UCFjd060Z3nTHv0UyO8M43mQ: { title: "Joy of Baking", cat: "food" },
  UCYidQwKhM3WTDKpT8pwfJzw: { title: "Downshiftology", cat: "food" },
  UCHXR2PMLlJoYMALAnVNp7jQ: { title: "Feelgoodfoodie", cat: "food" },
  UC8gFadPgK2r1ndqLI04Xvvw: { title: "Maangchi", cat: "food" },
  UCXSCbnLpg23d7WU5bIOAsBg: { title: "Sally's Baking Recipes", cat: "food" },
  UCrXrGdqxJZ0QVjnL1hVci8A: { title: "Swasthi's Recipes", cat: "food" },
  UCuLQ97B7KhgxP7aqynTyB_w: { title: "ShowMeTheCurry.com", cat: "food" },
  UCEYTvzdLrD1bx1NTOO4nwpA: { title: "makoccino", cat: "crafts" },
  UCXJYTIbOnPhWHdqJX5oK_Hw: { title: "Dana K White", cat: "home" },
  "UCnVc-IW8Q98qFmQcXla5FdQ": { title: "Learn Italian with Lucrezia", cat: "languages" },
  UCLol1Zr34U_Cof3cmjLhzdw: { title: "Haute Hijab", cat: "modest fashion" },
  "UCzapwS5Y5Tknpb-u1xKJLkQ": { title: "Karen Rice Art", cat: "art" },
  UCO2ddab0DHeQIt07F_1X28g: { title: "Diane Antone Studio", cat: "art", says: "mr maeyama an email he" },
  "UCYAB7hh1ohA8-iX54EpMdeA": { title: "Moriah Elizabeth", cat: "art" },
  UCRjGbWm25MaUd3VLuJpPtYg: { title: "Betsy Begonia", cat: "garden" },
  UC9yudInUYzMh9H4gJs4DrHg: { title: "Butterfly Spanish", cat: "languages" },
  UCz4tgANd4yy8Oe0iXCdSWfA: { title: "English with Lucy", cat: "languages" },
  UCZwegPHTG4gvnR0WLzaq5OQ: { title: "Learn German with Anja", cat: "languages" },
  UCx1Zr8zUKUHUtHEVq09b5vg: { title: "Jannah Institute by Dr Sh Haifaa Younis", cat: "islam" },
  UC_ldgDzMaFzAEHEnIjSlWoA: { title: "Clutterbug", cat: "home" },
  UCyAB2uAJo6nMKjUWVWF8FAQ: { title: "AtHomeWithNikki", cat: "home" },
  UCFghPtzFcmyDiID1ASMA4Dg: { title: "Lisa Eldridge", cat: "beauty" },
  "UCU9rHRAeSzi--j1jkXQ47RA": { title: "HotandFlashy", cat: "beauty", says: "nude" },
  UCi7ZB7TRZ92Fy0Iol1s5K2g: { title: "Sewing Therapy", cat: "crafts" },
  UCAaLvz5xOyGDQ5Kun16D7zw: { title: "Jennifer Maker", cat: "crafts" },
  UC9VpEj8jMMps0841IniCJog: { title: "Wool Needles Hands", cat: "crafts" },
  UCGjzo70gPpPNWrrCsH3fNWQ: { title: "Miss Mustard Seed", cat: "crafts" },
  UCkuJY1dJ6SCWxPcAVvdVpPg: { title: "MADE Everyday", cat: "crafts" }
};
var LONG_CHANNELS = HER ? HER_LONG : HIS_LONG;

var HER_STARTERS = {
  ideas: [
    { id: "UC0sA4gvlWFHfdwaPlBDqnGg", title: "muchelleb" },
    { id: "UCZC45sBWNdkqSQ9Bwtt5lfA", title: "Anna Akana" },
    { id: "UCuoxrRDDgk3UUnxR4tlkJYQ", title: "Marie Forleo" },
    { id: "UC0vqIEk7I9og6uY36XJUvvA", title: "Ashley Kiely Living" },
    { id: "UC4cmBAit8i_NJZE8qK8sfpA", title: "English with Ronnie \xB7 EnglishLessons4U with engVid" },
    { id: "UC7VJc5MqrIl-lWCeRMJfisQ", title: "Alice In Wonderland " },
    { id: "UC9DZa3a2lgAioruztFah6Ww", title: "Nastya Svib" },
    { id: "UCAQg09FkoobmLquNNoO4ulg", title: "linguamarina" },
    { id: "UCAoMPWcQKA_9Af5YhWdrZgw", title: "MyLifeAsEva" },
    { id: "UCC6SnQ0aQBg2OHRVrvAW5Zw", title: "Mama Nurse Tina" },
    { id: "UCMTcsanYhBtOb096XegDZQA", title: "AccurateEnglish" },
    { id: "UCfG2VhlQgy5bHGmkpeKcjVA", title: "Spanish After Hours" },
    { id: "UCaYF1G_L5J7sqJzEeBVUDzw", title: "Rowena Tsai" }
  ],
  beauty: [
    { id: "UC8v4vz_n2rys6Yxpj8LuOBA", title: "KathleenLights" },
    { id: "UC1-szPBG7Oh4icM1FcQakQg", title: "Fleur DeForce" },
    { id: "UC21yq4sq8uxTcfgIxxyE9VQ", title: "Carli Bybel" },
    { id: "UC6jgzx2g3nlbaYkd8EMweKA", title: "Jaclyn Hill" },
    { id: "UCK-4JyAcQYBasFAe367on7w", title: "RachhLoves" },
    { id: "UCgWfS_47YPVbKx5EK4FLm4A", title: "Jenn Im" },
    { id: "UCjEPwaev8_zrpafISAPhruA", title: "Nicola Chapman" },
    { id: "UCo5zIpjl2OQkYatd8R0bDaw", title: "DulceCandy " },
    { id: "UCtC8m_F7jX2fGOQ3_nomg4g", title: "Emily Noel" },
    { id: "UCuYx81nzzz4OFQrhbKDzTng", title: "Michelle Phan" },
    { id: "UCvFyPrPVotqsTlqxUmAOYRw", title: "Est\xE9e Lalonde" },
    { id: "UCz71kJLcrKwBVh_adAatZqA", title: "Beautybyjosiek" },
    { id: "UCzJIliq68IHSn-Kwgjeg2AQ", title: "Jackie Aina" }
  ],
  languages: [
    { id: "UC9Pbt3q-ihROg1lmmmQdU2w", title: "Go Natural English - Real Life English with Gabby" },
    { id: "UCEKXieT70wByfvZwP1CxdPQ", title: "English with Jennifer" },
    { id: "UCPINCItSdAc7SBXxi6AcWpw", title: "LearnArabicwithMaha" },
    { id: "UCvn_XCl_mgQmt3sD753zdJA", title: "Rachel's English" },
    { id: "UCz4tgANd4yy8Oe0iXCdSWfA", title: "English with Lucy" },
    { id: "UCHk14TRSD33vAyx5xKzpcnw", title: "Learn French with FrenchPod101.com" },
    { id: "UCnVc-IW8Q98qFmQcXla5FdQ", title: "Learn Italian with Lucrezia" },
    { id: "UCsYMk_FCTGBxmwKFiCynFwg", title: "Deutsch f\xFCr Euch" },
    { id: "UCsgBUobNGksxIKTagZayKEw", title: "Learn Korean with KoreanClass101.com" }
  ],
  home: [
    { id: "UCGozdt7Wbd15k7dWhvlmLUw", title: "Clean My Space" },
    { id: "UCJA8OyDxRY-wm0ya2gtHOsw", title: "Do It On A Dime" },
    { id: "UCifka0jPnc_CPKHHI3-iLFw", title: "Leigh Anne Wilkes" },
    { id: "UCrG1zQvinoXCe5EZhl6dlKw", title: "Thrift Diving (Serena Appiah)" }
  ],
  health: [
    { id: "UCKLz-9xkpPNjK26PqbjHn7Q", title: "Abbey Sharp" },
    { id: "UCzBYOHyEEzlkRdDOSobbpvw", title: "Kati Morton" }
  ],
  islam: [{ id: "UC_KQKeg7kNrlvrIXPnpwgEA", title: "Dina Tokio" }],
  garden: [{ id: "UC_kg1A_YPAa66hZWq7VPg7Q", title: "Garden Answer" }],
  tech: [
    { id: "UCey_c7U86mJGz1VJWH5CYPA", title: "iJustine" },
    { id: "UCw-APg2HrgO8LkJ-gBpx6ww", title: "Katie Linendoll" }
  ],
  fashion: [
    { id: "UC2QS1dw4h3Eu89rwSr7nMng", title: "AprilAthena7" },
    { id: "UC84JcMcM9lObwWn6SNRo4cg", title: "Ruba Zai" },
    { id: "UCLol1Zr34U_Cof3cmjLhzdw", title: "Haute Hijab" },
    { id: "UCSU5dNvsiyAzRoTZZOgwDsw", title: "The Real Yaz (Yasemin K.)" }
  ],
  crafts: [
    { id: "UC2QSX1z7lvF3bWXv6sK0UXw", title: "Professor Pincushion" },
    { id: "UCGbxOeCBuGSsKvt4g9lEv3A", title: "Sea Lemon" },
    { id: "UCWnhR7raxVFDHmDXqCIzuAw", title: "Missouri Star" },
    { id: "UChrbwYMM4UKLvDDIPvS1-CQ", title: "BlueprintDIY" },
    { id: "UCPnSaAAVVo0q1tfWY5S3j7g", title: "withwendy" },
    { id: "UC545XVmRhNmi3UBJ7RYid9g", title: "Fat Quarter Shop" }
  ],
  science: [
    { id: "UC7DdEm33SyaTDtWYGO2CwdA", title: "Physics Girl" },
    { id: "UC9l5vIx87dym98rWTIh6Bdw", title: "ThePenguinProf" },
    { id: "UCX6b17PVsYBQ0ip5gyeme-Q", title: "CrashCourse" }
  ],
  food: [
    { id: "UCB9IPcQ_x8dO66s1Y9FZUDg", title: "Bigger Bolder Baking with Gemma Stafford" },
    { id: "UCb75CvYbm5BXpbEkGqFKABw", title: "Manjula's Kitchen" }
  ],
  books: [{ id: "UCGeNhLPJHs8kJ9VfM35Okqg", title: "Hailey in Bookland" }],
  family: [
    { id: "UCMfXv2enRXepxG92VoxfrEg", title: "WhatsUpMoms" },
    { id: "UCaICuB_dNMBliDawMmoYaaQ", title: "Janet Lansbury" }
  ],
  music: [{ id: "UCNLYWcjPSuSrKDOmySRPWWg", title: "Tori Kelly" }],
  animals: [{ id: "UCXSCm3S2XZHLBz8kH0N5Heg", title: "Vet Ranch" }],
  comedy: [{ id: "UCfm4y4rHF5HGrSr-qbvOwOg", title: "Lilly Singh" }]
};
var HER_START = Object.fromEntries(Object.entries(HER_STARTERS).map(([cat, list2]) => [cat, [...list2]]));
var have = new Set(Object.values(HER_STARTERS).flatMap((list2) => list2.map((c) => c.id)));
for (const [id, { title, cat }] of Object.entries(HER_LONG)) if (!have.has(id)) (HER_START[cat] ??= []).push({ id, title });

var TASTE = {
  pullShare: 0.35,
  valueShare: 0.65,
  pullHalfLife: 120,
  valueHalfLife: 365,
  pullK: 5,
  valueK: 3,
  lengths: [15, 30, 60],
  compareWith: 200,
  completionWeight: 20,
  fastSwipeSecs: 3,
  fastSwipe: { channel: 0.5, kind: 0.25 },
  sessionSwipeLimit: 0.2,
  rewatch: 0.5,
  value: {
    like: [1.5, 1.5],
    save: [2, 2],
    share: [2, 2],
    good: [4, 4],
    yes: [4, 4],
    no: [-4, -4],
    nope: [-4, -2]
  },
  follow: 3,
  askChance: 1 / 15,
  askPerSession: 3,
  page: 20,
  slots: [14, 4, 2],
  surprise: 0.3,
  namedChannelLift: 0.1,
  perKind: 4,
  atMost: { arabic: 2 },
  speakArabic: ["UCwttCEi9Fq1DgTd5Anil6rQ", "UCNKSVW2l2A-6ogoCrpP8XCQ", "UCJUCcJUeh0Cz2xyKwkw5Q1w"],
  hollowPerPage: 1,
  hollowPull: 0.3,
  jitter: 0.15,
  people: 0.6,
  outliers: 0.75,
  mine: 0.5,
  mineGap: 2,
  newChannelLift: 0.1,
  channelGap: 9,
  kindGap: 2,
  pages: 6,
  picker: {
    precision: { bias: 0.25, kind: 2, number: 10, channel: 2 },
    refitEvery: 15,
    lastViews: 3e3,
    provesAfter: 300,
    margin: 2e-3,
    minAnswers: 10,
    explore: { until: 200, early: 1, later: 0.5 },
    slots: [
      { until: 100, slots: [0, 16, 4] },
      { until: 500, slots: [12, 6, 2] },
      { until: Infinity, slots: [14, 4, 2] }
    ],
    channelGap: 9,
    kindGap: 1
  },
  keepViews: 6e3,
  keepIdsDays: 28
};
if (typeof window !== "undefined") Object.assign(TASTE, window.__taste);

async function refresh(lib2, key2, howMany, ask = yt, now = /* @__PURE__ */ new Date()) {
  const oldest = [...lib2.approved].filter((s) => now.getTime() - Date.parse(s.at) > 20 * 36e5).sort((a, b) => a.at.localeCompare(b.at)).slice(0, howMany);
  const fresh = /* @__PURE__ */ new Map();
  let units = 0;
  for (let i = 0; i < oldest.length; i += 50) {
    const batch = oldest.slice(i, i + 50);
    let items;
    units++;
    try {
      items = (await ask("videos", { part: "snippet,status,statistics", id: batch.map((s) => s.id).join(",") }, key2)).items ?? [];
    } catch {
      break;
    }
    if (batch.length >= 10 && items.length < batch.length / 2) continue;
    const by = new Map(items.map((v) => [v.id, v]));
    for (const s of batch) {
      const v = by.get(s.id);
      const words2 = v && `${v.snippet.title}
${v.snippet.description}
${(v.snippet.tags ?? []).join(" ")}
${v.snippet.channelTitle}`;
      if (!v || !v.status.embeddable || v.status.privacyStatus !== "public" || wrongWords(words2)) {
        fresh.set(s.id, null);
        continue;
      }
      const n = (x) => x ? Number(x) : void 0;
      const st = v.statistics ?? {};
      fresh.set(s.id, {
        ...s,
        title: v.snippet.title,
        channelTitle: v.snippet.channelTitle,
        description: v.snippet.description.slice(0, 1500),
        views: n(st.viewCount),
        likes: n(st.likeCount),
        comments: n(st.commentCount),
        at: now.toISOString()
      });
    }
  }
  const gone = [...fresh].filter(([, s]) => !s).map(([id]) => id);
  return {
    lib: { ...lib2, approved: lib2.approved.flatMap((s) => fresh.has(s.id) ? fresh.get(s.id) ?? [] : s), rejected: [...lib2.rejected, ...gone] },
    asked: fresh.size,
    dropped: gone.length,
    units
  };
}

import { existsSync as existsSync2, readFileSync as readFileSync2, writeFileSync as writeFileSync2 } from "node:fs";
import path from "node:path";
var DAY = 864e5;
var CHANNELS_A_RUN = 100;
var PLENTY = 100;
var PLENTY_BY_EYE = 40;
var WAITING = 300;
var PICTURES_AGAIN = 7 * DAY;
var DETAILS_AGAIN = 5 * DAY;
function fits(v, channels = LONG_CHANNELS) {
  const s = v.snippet;
  const says = channels[s.channelId]?.says;
  const description = says ? s.description.replace(new RegExp(`\\b(?:${says})\\b`, "gi"), "") : s.description;
  const secs = seconds(v.contentDetails.duration);
  return s.channelId in channels && v.status.embeddable && v.status.privacyStatus === "public" && s.liveBroadcastContent !== "live" && s.liveBroadcastContent !== "upcoming" && secs >= LONG.min && secs <= LONG.max && !leftOut({ ...s, id: v.id }) && !wrongWords(`${s.title}
${description}
${(s.tags ?? []).join(" ")}
${s.channelTitle}`);
}
function whyNot(v) {
  const s = v.snippet;
  const secs = seconds(v.contentDetails.duration);
  if (secs < LONG.min || secs > LONG.max) return "length";
  if (wrongWords(s.title)) return "title";
  const tag = (s.tags ?? []).find(wrongWords);
  if (tag) return `tag "${tag}"`;
  if (!v.status.embeddable || v.status.privacyStatus !== "public") return "can't be shown in another app";
  const line = s.description.split("\n").find(wrongWords);
  return line ? `description "${line.split(/[\s"“”()]+/).find(wrongWords) ?? "several words"}"` : "other";
}
var SAID = { "UCEVvfZJn01tjP-DXiSStThQ": "wedding", "UCifka0jPnc_CPKHHI3-iLFw": "husband" };
var onlyWords = (v, channels, before2) => fits(v, channels) && !fits(v, { [v.snippet.channelId]: { ...channels[v.snippet.channelId], says: before2 || void 0 } });
var coverMark = async (id) => {
  try {
    const res = await fetch(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, { method: "HEAD", signal: AbortSignal.timeout(2e4) });
    return res.ok ? res.headers.get("etag") : null;
  } catch {
    return null;
  }
};
async function findLong(dir, key2, checker2, stopAt2, ask = yt, now = Date.now(), byEye = HER ? coverMark : null) {
  const listPath = path.join(dir, "long.json");
  const statePath2 = path.join(dir, "long-state.json");
  const read2 = (f, none) => existsSync2(f) ? { ...none, ...JSON.parse(readFileSync2(f, "utf8")) } : none;
  const state = read2(statePath2, { no: [], channels: {}, seen: {} });
  for (const c of Object.values(state.channels)) delete c.top;
  state.tops = Object.fromEntries(Object.entries(state.tops ?? {}).filter(([, t]) => now - Date.parse(t.at) < 29 * DAY));
  const no = /* @__PURE__ */ new Set([...state.no, ...LONG_REMOVED]);
  const have2 = new Map(read2(listPath, { videos: [] }).videos.map((v) => [v.id, v]));
  for (const v of have2.values()) if (no.has(v.id) || !(v.channelId in LONG_CHANNELS)) have2.delete(v.id);
  const held = new Map((byEye ? state.held ?? [] : []).filter((v) => !no.has(v.id) && !have2.has(v.id) && v.channelId in LONG_CHANNELS).map((v) => [v.id, v]));
  const eye = byEye ? state.eye ?? {} : {};
  const was = have2.size;
  let units = 0;
  const get = async (ids) => {
    units++;
    return (await ask("videos", { part: "snippet,contentDetails,status,statistics", id: ids.join(",") }, key2)).items ?? [];
  };
  const entry = (v, men) => ({
    id: v.id,
    channelId: v.snippet.channelId,
    channelTitle: v.snippet.channelTitle,
    title: v.snippet.title,
    at: new Date(now).toISOString(),
    cat: LONG_CHANNELS[v.snippet.channelId].cat,
    secs: seconds(v.contentDetails.duration),
    views: v.statistics?.viewCount ? Number(v.statistics.viewCount) : void 0,
    published: v.snippet.publishedAt,
    men
  });
  const save2 = () => {
    const videos = withHits([...have2.values()], state.tops);
    writeFileSync2(listPath, JSON.stringify({ v: 1, updated: (/* @__PURE__ */ new Date()).toISOString(), videos }));
    const seen = Object.fromEntries(Object.entries(state.seen).filter(([id]) => have2.has(id)));
    writeFileSync2(
      statePath2,
      JSON.stringify({
        no: [...no].slice(-6e4),
        channels: state.channels,
        tops: state.tops,
        seen,
        ...byEye ? { held: [...held.values()], eye: Object.fromEntries(Object.entries(eye).filter(([id]) => have2.has(id))) } : {}
      })
    );
  };
  const look = async (id) => {
    const r = await checker2.byId(`wide:${id}`);
    return { ok: r.verdict === "ok", wait: !!byEye && r.verdict !== "female", men: r.men };
  };
  const old2 = [...have2.values(), ...held.values()].filter((v) => now - Date.parse(v.at) > DETAILS_AGAIN).slice(0, 300);
  for (let i = 0; i < old2.length; i += 50) {
    const batch = old2.slice(i, i + 50);
    const items = new Map((await get(batch.map((v) => v.id))).map((v) => [v.id, v]));
    if (batch.length >= 10 && items.size < batch.length / 2) continue;
    for (const v of batch) {
      const x = items.get(v.id);
      if (x && fits(x)) (held.has(v.id) ? held : have2).set(v.id, entry(x, v.men ?? 0));
      else {
        have2.delete(v.id);
        held.delete(v.id);
        if (x) no.add(v.id);
      }
    }
  }
  const again2 = [...have2.keys()].filter((id) => now - Date.parse(state.seen[id] ?? "2000") > PICTURES_AGAIN).slice(0, 120);
  const results = await Promise.all(
    again2.map(async (id) => {
      if (!eye[id]) return [id, await look(id)];
      const mark = await byEye(id);
      return [id, mark === null ? null : { ok: mark === eye[id], wait: true, men: 1 }];
    })
  );
  const failed = results.filter(([, r]) => r && !r.ok).length;
  if (failed <= Math.max(3, again2.length * 0.2))
    for (const [id, r] of results) {
      if (!r) continue;
      if (r.ok) state.seen[id] = new Date(now).toISOString();
      else {
        if (r.wait) held.set(id, have2.get(id));
        else no.add(id);
        have2.delete(id);
      }
    }
  save2();
  const order = Object.keys(LONG_CHANNELS).sort((a, b) => (state.channels[a]?.at ?? "").localeCompare(state.channels[b]?.at ?? ""));
  for (const ch of order.slice(0, CHANNELS_A_RUN)) {
    if (Date.now() > stopAt2) break;
    try {
      const c = state.channels[ch];
      if (stale(state.tops[ch], now)) {
        const r = await readTop(ch, "long", key2, ask, now);
        units += r.units;
        state.tops[ch] = r.top;
      }
      const top = state.tops[ch];
      const says = LONG_CHANNELS[ch].says ?? "";
      const before2 = c?.says ?? SAID[ch] ?? "";
      if (c && byEye && before2 !== says) {
        c.redo ??= before2;
        c.says = says;
        top.done = 0;
      }
      const ours = [...have2.values(), ...held.values()].filter((v) => v.channelId === ch);
      const waiting = ours.filter((v) => held.has(v.id)).length;
      const room = !byEye || waiting < PLENTY_BY_EYE && held.size < WAITING;
      const isNew = (id) => !have2.has(id) && !held.has(id) && !no.has(id);
      const pages = [{}];
      if (top.ids.length) {
        if (room && top.done < top.ids.length) pages.unshift({ top: top.ids.slice(top.done, top.done + 50) });
      } else if (c?.page && room && ours.length < (byEye ? PLENTY_BY_EYE : PLENTY)) pages.push({ page: c.page });
      for (const { page, top: hits } of pages) {
        let ids = hits?.filter((id) => isNew(id) || c?.redo !== void 0 && no.has(id) && !have2.has(id) && !held.has(id) && !LONG_REMOVED.includes(id)) ?? [];
        if (!hits) {
          units++;
          const l = await ask(
            "playlistItems",
            { part: "contentDetails", playlistId: "UULF" + ch.slice(2), maxResults: "50", ...page ? { pageToken: page } : {} },
            key2
          );
          if (!c || page) state.channels[ch] = { ...c, at: "", page: l.nextPageToken, ...c ? {} : { says: LONG_CHANNELS[ch].says } };
          if (!c && !page && !top.ids.length && l.nextPageToken && !byEye) pages.push({ page: l.nextPageToken });
          const fresh = now - OUTLIER.freshDays * DAY;
          ids = (l.items ?? []).filter((i) => !top.ids.length || !(Date.parse(i.contentDetails.videoPublishedAt ?? "") < fresh)).map((i) => i.contentDetails.videoId).filter(isNew);
        }
        const read3 = (ids.length ? await get(ids) : []).filter((v) => !no.has(v.id) || onlyWords(v, LONG_CHANNELS, c?.redo ?? ""));
        const found = hits ? read3.filter((v) => Number(v.statistics?.viewCount ?? 0) >= OUTLIER.views) : read3;
        if (hits && (top.done += 50) >= top.ids.length) delete c?.redo;
        if (!found.length) continue;
        const out = {};
        await Promise.all(
          found.map(async (v) => {
            if (v.snippet.liveBroadcastContent === "live" || v.snippet.liveBroadcastContent === "upcoming") return;
            const r = fits(v) ? await look(v.id) : null;
            if (r?.wait) return void (no.delete(v.id), held.set(v.id, entry(v, r.men)));
            if (!r?.ok) {
              const why = r ? "pictures" : whyNot(v);
              out[why] = (out[why] ?? 0) + 1;
              return void no.add(v.id);
            }
            have2.set(v.id, entry(v, r.men));
            state.seen[v.id] = new Date(now).toISOString();
          })
        );
        const lost = Object.values(out).reduce((a, n) => a + n, 0);
        if (lost >= 10 && lost > found.length * 0.9)
          console.log(
            `${LONG_CHANNELS[ch].title}: ${lost} of ${found.length} left out. ${Object.entries(out).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([w, n]) => `${w} ${n}`).join(", ")}`
          );
      }
      state.channels[ch] = { ...state.channels[ch], at: new Date(now).toISOString() };
      save2();
    } catch (e) {
      if (e.reason === "quota") break;
      state.channels[ch] = { ...state.channels[ch], at: new Date(now).toISOString() };
    }
  }
  save2();
  const ready = withHits([...have2.values()], state.tops);
  console.log(`Long videos: outliers ${ready.filter(isOutlier).length} of ${ready.length}.`);
  console.log(`Long videos: ${have2.size} (was ${was}), ${units} lookups.${byEye ? ` Waiting for a look: ${held.size}.` : ""}`);
  return units;
}

var ROBOT_LIKES = Object.fromEntries(
  (true ? "" : "").split(",").map((k) => k.trim()).filter(Boolean).map((k) => [k, 4])
);
var SEARCHES = {
  "how it works": [
    [
      "how it works",
      "why does this exist",
      "engineering explained",
      "how things are made",
      "optical illusion explained",
      "megaproject engineering",
      "clever engineering design",
      "genius inventions"
    ],
    [
      "how it works 3d animation",
      "what if animation",
      "what happens if animation",
      "3d animated facts",
      "size comparison 3d",
      "how machines work animation",
      "mechanism animation",
      "cross section animation",
      "cutaway animation"
    ]
  ],
  tech: [
    [
      "tech news funny",
      "pc build fail",
      "gadgets you need",
      "future gadgets",
      "smart glasses demo",
      "macbook hidden features",
      "phone durability test",
      "water cooled gaming pc",
      "robot demo",
      "programming humor"
    ],
    ["gadget close up", "pc build timelapse", "keyboard asmr", "japanese inventions", "chip animation", "old computer", "tech comparison animation"]
  ],
  ai: [
    ["ai news", "ai agent demo", "open source ai tools", "claude code tips", "run ai locally", "ai tools explained"],
    ["neural network animation", "ai screen recording tutorial", "ai explained animation", "ai robot demo"]
  ],
  business: [
    [
      "weird business story",
      "business mistakes",
      "clever advert",
      "how this brand started",
      "founder story",
      "how creators go viral",
      "sales tips man",
      "business breakdown",
      "marketing psychology"
    ],
    ["business story animation", "money visualized", "company history animation", "logo evolution", "brand comparison data", "economics animation"]
  ],
  aviation: [
    ["aviation facts", "jet engine explained", "helicopter engineering explained", "fastest plane ever", "pilot explains", "cockpit facts"],
    ["plane landing", "plane takeoff", "aircraft animation", "fighter jet flyby", "aircraft carrier animation", "cockpit view landing", "flight simulator", "cargo plane"]
  ],
  f1: [
    ["f1 explained", "f1 facts", "f1 pit stop", "f1 engineering explained", "f1 funny moments", "f1 team radio"],
    ["f1 onboard lap", "f1 car animation", "f1 track animation", "f1 game lap", "f1 car evolution", "f1 aerodynamics animation"]
  ],
  space: [
    ["space facts", "astronaut life in space", "telescope view of saturn", "rocket launch", "black hole explained"],
    ["planets comparison", "space animation", "universe size animation", "telescope footage", "mars rover footage", "galaxy zoom out"]
  ],
  games: [
    ["gaming facts", "nintendo facts", "speedrun explained", "chess trick", "game theory explained", "gaming news"],
    ["retro game secrets", "mario secrets", "zelda secrets", "minecraft facts", "speedrun world record", "chess puzzle", "chess animation", "game glitches", "indie game devlog"]
  ],
  film: [
    ["movie bloopers", "behind the scenes film", "movie facts", "cinematography explained", "scene breakdown", "tv series recap"],
    ["behind the scenes vfx", "vfx breakdown", "miniature film set", "cinematic lighting setup", "camera rig", "stop motion behind the scenes", "movie prop making"]
  ],
  "3d art": [
    ["blender tutorial", "3d artist", "how animation is made"],
    ["blender animation", "blender timelapse", "3d modeling timelapse", "blender simulation", "unreal engine animation", "3d render satisfying", "geometry nodes"]
  ],
  "true stories": [
    ["famous scams", "hacker story", "history story", "architecture explained", "true story explained", "geography facts"],
    ["strange true story animated", "history animation", "map animation", "abandoned places", "ancient ruins", "skyscraper comparison", "heist animation"]
  ],
  comedy: [
    ["funny internet moments", "funny moments men", "try not to laugh", "fails compilation"],
    ["funny animation", "funny animals", "animated comedy skit", "meme animation", "lego funny"]
  ],
  kindness: [
    ["act of kindness man", "helping strangers man", "restoring faith in humanity"],
    ["animal rescue", "kindness animation", "saving animals"]
  ],
  islam: [
    ["islamic reminder", "sunnah explained", "stories of the sahabah", "tajweed rule explained", "islamic question answered"],
    ["quran recitation mosque", "islamic history animation", "kaaba live view", "masjid al haram", "quran word by word"]
  ],
  fitness: [
    ["diet review", "fitness myths debunked", "healthy habits explained", "supplement review man"],
    ["nutrition comparison", "calorie comparison food", "nutrient dense foods"]
  ],
  arabic: [["arabic word of the day"], ["arabic word animation"]]
};

var PER_FILE = 800;
var filesFor = (n) => 2 ** Math.max(0, Math.ceil(Math.log2(n / PER_FILE || 1)));
function fileOf(id, files) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return ((h ^ h >>> 15) >>> 0) % files;
}
var fileName = (kind, files, i) => `${kind}-${files}-${i}.json`;
function split(shorts, updated = (/* @__PURE__ */ new Date()).toISOString(), looked2) {
  const files = /* @__PURE__ */ new Map();
  const groups = { people: shorts.filter((s) => s.men), others: shorts.filter((s) => !s.men) };
  const counts = { people: filesFor(groups.people.length), others: filesFor(groups.others.length) };
  for (const kind of ["people", "others"]) {
    for (let i = 0; i < counts[kind]; i++) files.set(fileName(kind, counts[kind], i), []);
    for (const s of groups[kind]) files.get(fileName(kind, counts[kind], fileOf(s.id, counts[kind]))).push(s);
  }
  const top = { people: 0, others: 0 };
  for (const kind of ["people", "others"]) {
    const best = groups[kind].filter(isOutlier);
    top[kind] = best.length && filesFor(best.length);
    for (let i = 0; i < top[kind]; i++) files.set(`top-${fileName(kind, top[kind], i)}`, []);
    for (const s of best) files.get(`top-${fileName(kind, top[kind], fileOf(s.id, top[kind]))}`).push(s);
  }
  return {
    index: {
      v: 2,
      updated,
      ...counts,
      top,
      total: shorts.length,
      unsure: looked2 && [...new Set(groups.others.map((s) => s.channelId))].filter((c) => !looked2.has(c))
    },
    files
  };
}
var channelFile = (files, id) => `channels-${files}-${fileOf(id, files)}.json`;
function splitByChannel(shorts, channels, held = []) {
  const n = filesFor(shorts.length * 6);
  const files = /* @__PURE__ */ new Map();
  for (let i = 0; i < n; i++) files.set(`channels-${n}-${i}.json`, { tally: {}, shorts: [] });
  const count = (list2) => {
    const m = /* @__PURE__ */ new Map();
    for (const s of list2) m.set(s.channelId, (m.get(s.channelId) ?? 0) + 1);
    return m;
  };
  const passed = count(shorts);
  const waiting = count(held);
  for (const id of /* @__PURE__ */ new Set([...Object.keys(channels), ...passed.keys(), ...waiting.keys()])) {
    const c = channels[id] ?? { ok: 0, no: 0 };
    const p = passed.get(id) ?? 0;
    const w = waiting.get(id) ?? 0;
    const all = c.no + Math.max(c.ok, p) + w;
    if (all) files.get(channelFile(n, id)).tally[id] = [all, p, w];
  }
  for (const s of shorts) files.get(channelFile(n, s.channelId)).shorts.push(s);
  return { channels: n, files };
}
var ROBOT_LIST = `https://raw.githubusercontent.com/waikhomedward-blip/shorts-robot/${APP.data}/list/`;

import path4 from "node:path";
import { readFileSync as readFileSync4, writeFileSync as writeFileSync3, existsSync as existsSync3, mkdirSync, readdirSync, unlinkSync } from "node:fs";

import * as tf from "@tensorflow/tfjs-node";
import * as cocoSsd from "@tensorflow-models/coco-ssd";
import * as faceapi from "@vladmandic/face-api";
import path2 from "node:path";

async function getStill(url, waits = [500, 3e3], ask = fetch) {
  for (let i = 0; ; i++) {
    let busy = true;
    try {
      const res = await ask(url, { signal: AbortSignal.timeout(2e4) });
      if (res.ok) return new Uint8Array(await res.arrayBuffer());
      busy = res.status >= 500 || res.status === 429;
    } catch {
    }
    if (!busy || i >= waits.length) throw new Error("missing");
    await new Promise((r) => setTimeout(r, waits[i]));
  }
}

var CLEARLY_FEMALE = 0.15;
var RULES = { person: 0.3, face: 0.3, sureMale: 0.9, minAge: 16, minFace: 28, minPerson: 60 };
function tiles(w, h) {
  const long = Math.max(w, h);
  const short = Math.min(w, h);
  if (long <= short * 1.15) return [{ x: 0, y: 0, w, h }];
  const n = Math.ceil((long - short) / (short * 0.6)) + 1;
  const step = (long - short) / (n - 1);
  return Array.from({ length: n }, (_, i) => h >= w ? { x: 0, y: Math.round(i * step), w, h: w } : { x: Math.round(i * step), y: 0, w: h, h });
}
var inside = (p, b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
var sureOf = (gender, probability, her = HER) => gender === "male" !== her ? probability : 1 - probability;
function judge(persons, faces, rules = RULES) {
  const visible = faces.filter((f) => Math.min(f.box.w, f.box.h) >= rules.minFace);
  const ok = (f) => f.male >= rules.sureMale && f.age >= rules.minAge;
  if (visible.some((f) => !ok(f))) return false;
  for (const p of persons) {
    if (p.h < rules.minPerson) continue;
    if (!visible.some((f) => inside({ x: f.box.x + f.box.w / 2, y: f.box.y + f.box.h / 2 }, p))) return false;
  }
  return true;
}
var cutAtTop = (p, at) => at.y > 0 && p.y <= at.h * 0.04;
var hopeless = (s, rules = RULES) => !judge(
  s.persons.filter((p) => !cutAtTop(p, s.at)),
  s.faces,
  rules
);
var SAME_BODY = 0.7;
function judgeStill(seen, rules = RULES) {
  if (seen.some((s) => hopeless(s, rules))) return false;
  const big = (f) => Math.min(f.box.w, f.box.h) >= rules.minFace;
  const hasFace = (p, faces) => faces.some((f) => big(f) && inside({ x: f.box.x + f.box.w / 2, y: f.box.y + f.box.h / 2 }, p));
  return seen.every((s) => {
    const taken = /* @__PURE__ */ new Set();
    return s.persons.every((p) => {
      if (p.h < rules.minPerson || hasFace(p, s.faces)) return true;
      const top = s.at.y + p.y;
      const left = s.at.x + p.x;
      for (const up of seen) {
        if (up.at.y >= s.at.y) continue;
        const shared = Math.min(top + p.h, up.at.y + up.at.h) - top;
        if (shared <= 20) continue;
        for (const q of up.persons) {
          if (taken.has(q) || !hasFace(q, up.faces)) continue;
          const across = Math.min(left + p.w, up.at.x + q.x + q.w) - Math.max(left, up.at.x + q.x);
          const down = Math.min(top + p.h, up.at.y + q.y + q.h) - Math.max(top, up.at.y + q.y);
          if (across < p.w * SAME_BODY || down < shared * SAME_BODY) continue;
          taken.add(q);
          return true;
        }
      }
      return false;
    });
  });
}
var CLEARLY_THERE = { face: 0.5, size: 60, body: 0.5 };
function countMen(persons, faces, rules = RULES) {
  return faces.filter(
    (f) => (f.box.score ?? 0) >= CLEARLY_THERE.face && Math.min(f.box.w, f.box.h) >= CLEARLY_THERE.size && f.male >= rules.sureMale && f.age >= rules.minAge && persons.some((p) => (p.score ?? 0) >= CLEARLY_THERE.body && inside({ x: f.box.x + f.box.w / 2, y: f.box.y + f.box.h / 2 }, p))
  ).length;
}

var WORK_W = 540;
var HER_RULES = { ...RULES, sureMale: 0.5 };
async function secondOpinion(modelsDir2) {
  const model = await tf.loadGraphModel("file://" + path2.join(modelsDir2, "second", "faceres.json"));
  return (tile, faces) => {
    const [h, w] = tile.shape;
    for (const f of faces) {
      if (f.male < HER_RULES.sureMale) continue;
      for (const size of [1.15, 1.45]) {
        const man = tf.tidy(() => {
          const r = Math.max(f.box.w, f.box.h) * size / 2;
          const [cx, cy] = [f.box.x + f.box.w / 2, f.box.y + f.box.h / 2];
          const crop = tf.image.cropAndResize(tile.expandDims(0).toFloat(), [[(cy - r) / h, (cx - r) / w, (cy + r) / h, (cx + r) / w]], [0], [224, 224]);
          return model.execute(crop, "gender_pred/Sigmoid:0").dataSync()[0];
        });
        f.male = Math.min(f.male, Number.isFinite(man) ? 1 - man : 0);
      }
    }
  };
}
function prepare(img) {
  return tf.tidy(() => {
    const [ih, iw] = img.shape;
    const ratio = iw / ih;
    let pic = img;
    if (ratio > 1.2 && ratio < 1.5) {
      const sw = Math.round(ih * 9 / 16);
      pic = tf.slice(img, [0, Math.round((iw - sw) / 2), 0], [ih, sw, 3]);
    }
    const [h, w] = pic.shape;
    const scale = WORK_W / Math.min(w, h);
    return tf.image.resizeBilinear(pic, [Math.round(h * scale), Math.round(w * scale)]).clipByValue(0, 255).toInt();
  });
}
async function loadNodeChecker(modelsDir2, rules = HER ? HER_RULES : RULES) {
  const second = HER ? await secondOpinion(modelsDir2) : null;
  const people2 = await cocoSsd.load({ base: "lite_mobilenet_v2", modelUrl: "file://" + path2.join(modelsDir2, "people-h", "model.json") });
  await faceapi.nets.ssdMobilenetv1.loadFromDisk(path2.join(modelsDir2, "face"));
  await faceapi.nets.ageGenderNet.loadFromDisk(path2.join(modelsDir2, "face"));
  const faceOpts = new faceapi.SsdMobilenetv1Options({ minConfidence: rules.face, maxResults: 30 });
  const look = async (pic) => {
    const [h, w] = pic.shape;
    const seen = [];
    for (const t of tiles(w, h)) {
      const tile = tf.slice(pic, [t.y, t.x, 0], [t.h, t.w, 3]);
      try {
        const persons = (await people2.detect(tile, 30, rules.person)).filter((d) => d.class === "person").map((d) => ({ x: d.bbox[0], y: d.bbox[1], w: d.bbox[2], h: d.bbox[3], score: d.score }));
        const found = await faceapi.detectAllFaces(tile, faceOpts).withAgeAndGender();
        const faces = found.map((f) => ({
          box: { x: f.detection.box.x, y: f.detection.box.y, w: f.detection.box.width, h: f.detection.box.height, score: f.detection.score },
          male: sureOf(f.gender, f.genderProbability),
          age: f.age
        }));
        second?.(tile, faces);
        const one = { at: t, persons, faces };
        seen.push(one);
        if (hopeless(one, rules)) break;
      } finally {
        tile.dispose();
      }
    }
    return seen;
  };
  const early = /* @__PURE__ */ new Map();
  const verdictUrl = async (url) => {
    const bytes = await (early.get(url) ?? getStill(url));
    const img = tf.node.decodeImage(bytes, 3);
    try {
      if (img.shape[1] <= 160) throw new Error("missing");
      const pic = prepare(img);
      try {
        const seen = await look(pic);
        checker2.lastMen = Math.max(0, ...seen.map((t) => countMen(t.persons, t.faces, rules)));
        if (seen.some((t) => t.faces.some((f) => f.male <= CLEARLY_FEMALE && Math.min(f.box.w, f.box.h) >= rules.minFace))) return "female";
        if (seen.every((s) => judge(s.persons, s.faces, rules))) return "ok";
        return judgeStill(seen, rules) ? "maybe" : "unsure";
      } finally {
        pic.dispose();
      }
    } finally {
      img.dispose();
    }
  };
  const checker2 = {
    allowed: async () => {
      throw new Error("robot checker reads stills by address");
    },
    verdictUrl,
    prefetch: (urls) => {
      early.clear();
      for (const u of urls) {
        const p = getStill(u);
        p.catch(() => {
        });
        early.set(u, p);
      }
    }
  };
  return checker2;
}

import * as tf2 from "@tensorflow/tfjs-node";
import * as ort from "onnxruntime-node";
import path3 from "node:path";
import { readFileSync as readFileSync3 } from "node:fs";

var NOT_DRESSED2 = 0.3;
var SIZE = 224;
var GREY = [122, 116, 104];
function cut(p, x, y, w, h) {
  const px = new Uint8Array(w * h * 3);
  for (let r = 0; r < h; r++)
    for (let c = 0; c < w; c++) {
      const [sx, sy, to] = [x + c, y + r, (r * w + c) * 3];
      const inside2 = sx >= 0 && sy >= 0 && sx < p.w && sy < p.h;
      for (let k = 0; k < 3; k++) px[to + k] = inside2 ? p.px[(sy * p.w + sx) * 3 + k] : GREY[k];
    }
  return { w, h, px };
}
function resize(p, size = SIZE) {
  const f = (t) => {
    const x = Math.abs(t);
    return x < 1 ? (1.5 * x - 2.5) * x * x + 1 : x < 2 ? ((-0.5 * x + 2.5) * x - 4) * x + 2 : 0;
  };
  const along = (from, len, lines, at) => {
    const scale = len / size;
    const wide = Math.max(1, scale);
    const out = new Uint8Array(size * lines * 3);
    for (let i = 0; i < size; i++) {
      const mid = (i + 0.5) * scale;
      const lo = Math.max(0, Math.round(mid - 2 * wide));
      const hi = Math.min(len, Math.round(mid + 2 * wide));
      const ws = Array.from({ length: hi - lo }, (_, n) => f((lo + n + 0.5 - mid) / wide));
      const sum = ws.reduce((a, b) => a + b, 0);
      for (let l = 0; l < lines; l++)
        for (let k = 0; k < 3; k++) {
          let v = 0;
          for (let n = 0; n < ws.length; n++) v += ws[n] * from[at(lo + n, l) * 3 + k];
          out[(l * size + i) * 3 + k] = Math.max(0, Math.min(255, Math.round(v / sum)));
        }
    }
    return out;
  };
  const across = along(p.px, p.w, p.h, (i, l) => l * p.w + i);
  const down = along(across, p.h, size, (i, l) => i * size + l);
  const px = new Uint8Array(size * size * 3);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) for (let k = 0; k < 3; k++) px[(y * size + x) * 3 + k] = down[(x * size + y) * 3 + k];
  return { w: size, h: size, px };
}
function looks(p, long) {
  if (long) {
    const h = Math.round(p.w * 9 / 16);
    const top = Math.floor((p.h - h) / 2);
    const strip2 = cut(p, 0, top, p.w, h);
    return [cut(strip2, 0, -Math.floor((p.w - h) / 2), p.w, p.w), cut(strip2, Math.floor((p.w - h) / 2), 0, h, h)];
  }
  const w = Math.floor(p.h * 9 / 16);
  const strip = cut(p, Math.floor((p.w - w) / 2), 0, w, p.h);
  return [cut(strip, -Math.floor((p.h - w) / 2), 0, p.h, p.h), cut(strip, 0, 0, w, w), cut(strip, 0, p.h - w, w, w)];
}
function unsureOfClothes(e, { w, b, words: words2, ok }) {
  const plain = e.map((v) => {
    const s = words2.map((t) => 100 * t.reduce((a, x2, i) => a + x2 * v[i], 0));
    const max = Math.max(...s);
    const p = s.map((x2) => Math.exp(x2 - max));
    const all = p.reduce((a, x2) => a + x2, 0);
    return 1 - p.slice(ok).reduce((a, x2) => a + x2, 0) / all;
  });
  const near = plain.slice(1);
  const worst = Math.max(...near);
  const x = [...e[0], ...e[1 + near.indexOf(worst)], plain[0] * 0.6, worst * 0.6, Math.max(...plain) * 0.6];
  return 1 / (1 + Math.exp(-(b + x.reduce((a, v, i) => a + v * w[i], 0))));
}

var MEAN = [0.48145466, 0.4578275, 0.40821073];
var STD = [0.26862954, 0.26130258, 0.27577711];
var NAMES = ["hqdefault", "hq1", "hq2", "hq3"];
async function loadClothes(modelsDir2, her = HER) {
  const dir = path3.join(modelsDir2, "clothes");
  const weights = JSON.parse(readFileSync3(path3.join(dir, her ? "her.json" : "him.json"), "utf8"));
  const model = await ort.InferenceSession.create(path3.join(dir, "vit-b32.onnx"), { intraOpNumThreads: 1, interOpNumThreads: 1 });
  return async (id, long = false) => {
    let most = -1;
    const stills = NAMES.map((n) => getStill(`https://i.ytimg.com/vi/${id}/${n}.jpg`).catch(() => null));
    for (const s of stills) {
      const bytes = await s;
      if (!bytes) continue;
      const img = tf2.node.decodeImage(bytes, 3);
      const pic = { w: img.shape[1], h: img.shape[0], px: Uint8Array.from(img.dataSync()) };
      img.dispose();
      if (pic.w <= 160) continue;
      const parts = looks(pic, long).map((p) => resize(p));
      const x = new Float32Array(parts.length * 3 * SIZE * SIZE);
      parts.forEach((p, n) => {
        for (let k = 0; k < 3; k++) for (let i = 0; i < SIZE * SIZE; i++) x[(n * 3 + k) * SIZE * SIZE + i] = (p.px[i * 3 + k] / 255 - MEAN[k]) / STD[k];
      });
      const out = (await model.run({ x: new ort.Tensor("float32", x, [parts.length, 3, SIZE, SIZE]) })).e.data;
      const len = out.length / parts.length;
      most = Math.max(
        most,
        unsureOfClothes(
          parts.map((_, n) => out.slice(n * len, (n + 1) * len)),
          weights
        )
      );
    }
    if (most < 0) throw new Error("no stills");
    return most;
  };
}

if (process.argv[2] === "--checker") {
  const checker2 = await loadNodeChecker(process.argv[3]);
  const clothes = await loadClothes(process.argv[3]);
  process.on("message", async (id) => {
    const info = { men: 0 };
    const wide = id.startsWith("wide:");
    let verdict = await checkPictures(wide ? id.slice(5) : id, checker2, info, wide ? WIDE_STILLS : void 0).catch(() => "unsure");
    if (verdict === "ok" || verdict === "maybe" || HER && wide && verdict === "unsure")
      verdict = await clothes(wide ? id.slice(5) : id, wide).then(
        (p) => p >= NOT_DRESSED2 ? "female" : verdict,
        () => "unsure"
      );
    process.send({ id, verdict, men: info.men }, void 0, void 0, () => {
    });
  });
  process.on("disconnect", () => process.exit(0));
  process.send("ready");
  await new Promise(() => {
  });
}
if (process.argv[2] === "--probe") {
  await probe(JSON.parse(readFileSync4(process.argv[3], "utf8")), process.argv[4], Number(process.argv[5]), Number(process.argv[6]), process.env.YT_KEY.trim());
  process.exit(0);
}
if (process.argv[2] === "--list") {
  await list(JSON.parse(readFileSync4(process.argv[3], "utf8")), process.argv[4], Number(process.argv[5]), process.env.YT_KEY.trim());
  process.exit(0);
}
if (process.argv[2] === "--check") {
  const [, , , from, to, models, mins, n, each] = process.argv;
  await checkList(from, to, models, Number(mins), Number(n), Number(each));
  process.exit(0);
}
var [statePath, libraryPath, modelsDir, minutesArg] = process.argv.slice(2);
var key = process.env.YT_KEY?.trim();
if (!key) {
  console.log("No YouTube key (YT_KEY) set: nothing to do.");
  process.exit(0);
}
var minutes = Number(minutesArg ?? 40);
var stopAt = Date.now() + minutes * 6e4;
var STARTERS2 = HER ? HER_START : STARTERS;
var KEEP = 6e4;
var DAY2 = HER ? { searches: 24, units: 2200 } : { searches: 60, units: 6800 };
setLimits({ approved: KEEP, rejected: 5e5, held: 4e3, ...DAY2 });
var lib = existsSync3(statePath) ? { ...empty(), ...JSON.parse(readFileSync4(statePath, "utf8")) } : empty();
setLimits({ searches: Math.min(DAY2.searches, (lib.quota.searches ?? 0) + Number(process.env.SEARCHES ?? (HER ? 6 : 14))) });
for (const id of lib.blockedChannels) if (lib.channels[id]) lib.channels[id] = { ...lib.channels[id], no: 0, fetchedAt: void 0 };
var REMOVED2 = /* @__PURE__ */ new Set([...REMOVED_BY_EYE, ...lib.approved.filter(leftOut).map((s) => s.id)]);
lib = { ...lib, approved: lib.approved.filter((s) => !REMOVED2.has(s.id)), held: lib.held?.filter((s) => !leftOut(s)), rejected: [.../* @__PURE__ */ new Set([...lib.rejected, ...REMOVED2])] };
var again = await refresh(lib, key, Math.max(300, Math.ceil(lib.approved.length / 40)));
lib = spend(again.lib, again.units);
console.log(`Asked again about ${again.asked}: ${again.dropped} gone or no longer fit.`);
lib = prune({ ...lib, held: lib.held?.filter((s) => Date.now() - Date.parse(s.at) < 28 * 864e5), blockedChannels: [], liked: [], saved: [], history: [], likes: ROBOT_LIKES });
var looked = lib.looked && new Set(lib.looked);
if (!HER) addSearches(SEARCHES);
var starters = /* @__PURE__ */ new Set();
for (const [cat, list2] of Object.entries(STARTERS2))
  for (const { id, title } of list2) {
    if (lib.blockedChannels.includes(id)) continue;
    starters.add(id);
    lib.channels[id] = { ...lib.channels[id] ?? { ok: 0, no: 0 }, title, cat };
  }
var first = /* @__PURE__ */ new Set();
for (const line of (!HER && process.env.MY_CHANNELS || "").split(/[\n,]+/)) {
  const link = readChannelLink(line);
  if (!link) continue;
  try {
    const known = "id" in link && lib.channels[link.id] ? { id: link.id, title: lib.channels[link.id].title ?? "" } : null;
    if (!known) lib = spend(lib, 1);
    const c = known ?? await findChannel(link, key);
    if (!c) continue;
    first.add(c.id);
    starters.add(c.id);
    lib.channels[c.id] = { ...lib.channels[c.id] ?? { ok: 0, no: 0 }, title: c.title };
  } catch {
  }
}
var save = () => {
  const bare = (list2 = []) => list2.map((s) => ({ ...s, description: "" }));
  writeFileSync3(statePath, JSON.stringify({ ...lib, likes: {}, approved: bare(lib.approved), held: bare(lib.held) }));
  const shorts = withHits(lib.approved, lib.tops).map(({ id, channelId, channelTitle, title, at, cat, secs, views, likes, comments, published, men, hit }) => ({
    id,
    channelId,
    channelTitle,
    title,
    at,
    cat,
    secs,
    views,
    likes,
    comments,
    published,
    men,
    hit
  }));
  const dir = path4.join(path4.dirname(libraryPath), "list");
  const { index, files } = split(shorts, void 0, looked);
  mkdirSync(dir, { recursive: true });
  for (const [name, part] of files) writeFileSync3(path4.join(dir, name), JSON.stringify({ shorts: part }));
  const own2 = splitByChannel(shorts, lib.channels, lib.held);
  for (const [name, part] of own2.files) writeFileSync3(path4.join(dir, name), JSON.stringify(part));
  writeFileSync3(path4.join(dir, "index.json"), JSON.stringify({ ...index, channels: own2.channels }));
  for (const old2 of readdirSync(dir)) if (old2 !== "index.json" && !files.has(old2) && !own2.files.has(old2)) unlinkSync(path4.join(dir, old2));
  writeFileSync3(libraryPath, JSON.stringify({ v: 1, updated: index.updated, shorts: shorts.slice(-3e3) }));
};
var checker = await checkers(Number(process.env.CHECKERS ?? 2), modelsDir);
var old = lib;
if (old.peopleLabel !== 2) {
  const again2 = lib.approved.filter((s) => s.men);
  const results = new Map(await Promise.all(again2.map(async (s) => [s.id, await checker.byId(s.id)])));
  lib = {
    ...lib,
    approved: lib.approved.filter((s) => (results.get(s.id)?.verdict ?? "ok") === "ok").map((s) => results.has(s.id) ? { ...s, men: results.get(s.id).men } : s),
    peopleLabel: 2
  };
  console.log(`Looked again for people: ${lib.approved.filter((s) => s.men).length} of ${again2.length} really have them.`);
}
if (process.env.LONG !== "no")
  try {
    lib = spend(lib, await findLong(path4.dirname(libraryPath), key, checker, Math.min(stopAt, Date.now() + minutes * 6e4 * 0.3)));
  } catch (e) {
    console.log("Long videos: stopped,", e.message);
  }
{
  delete lib.norms;
  for (const c of Object.values(lib.channels)) delete c.top;
  lib.tops = Object.fromEntries(Object.entries(lib.tops ?? {}).filter(([, t]) => Date.now() - Date.parse(t.at) < 29 * 864e5));
  const count = /* @__PURE__ */ new Map();
  for (const s of lib.approved) count.set(s.channelId, (count.get(s.channelId) ?? 0) + 1);
  const due = [...count].filter(([id]) => stale(lib.tops?.[id])).sort((a, b) => b[1] - a[1]);
  let done = 0;
  for (const [id] of due.slice(0, HER ? 60 : 200)) {
    if (unitsLeft(lib) < 100) break;
    try {
      const r = await readTop(id, "shorts", key, yt);
      lib = spend({ ...lib, tops: { ...lib.tops, [id]: r.top } }, r.units);
      done++;
    } catch (e) {
      lib = spend(lib, 1);
      if (e.reason === "quota") break;
    }
  }
  const known = Object.values(lib.tops);
  console.log(`Read the most watched of ${done} channels, ${due.length - done} to go. So far ${known.filter((t) => t.ids.length).length} of ${known.length} have such a list.`);
}
var before = lib.approved.length;
var started = Date.now();
var checked = 0;
var idle = 0;
var tired = /* @__PURE__ */ new Set();
var unread = /* @__PURE__ */ new Map();
while (Date.now() < stopAt && canFind(lib)) {
  const was = `${lib.approved.length} ${lib.quota.units} ${lib.quota.searches}`;
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), Math.max(0, stopAt - Date.now()));
  try {
    lib = await findMore(lib, key, checker, {
      want: 50,
      signal: ctl.signal,
      popular: true,
      perChannel: 50,
      channelPages: 4,
      outliers: true,
      trustedShare: 0.4,
      balance: true,
      people: TASTE.people,
      lookedAt: looked && ((id) => looked.has(id)),
      starters,
      first,
      tired,
      unread,
      trustAfter: 1,
      maxSearches: 4,
      onProgress: (p) => checked = Math.max(checked, p.checked)
    });
  } catch (e) {
    console.log("Stopped:", e.message);
    break;
  } finally {
    clearTimeout(timer);
  }
  save();
  idle = was === `${lib.approved.length} ${lib.quota.units} ${lib.quota.searches}` ? idle + 1 : 0;
  if (idle >= 5) break;
  console.log(`${lib.approved.length - before} new so far, ${lib.approved.length} ready in total (${Math.round((Date.now() - started) / 6e4)} min)`);
}
save();
var kinds = {};
for (const s of lib.approved) kinds[s.cat ?? "random"] = (kinds[s.cat ?? "random"] ?? 0) + 1;
console.log("In the list:", JSON.stringify(kinds));
var people = lib.approved.filter((s) => s.men);
console.log(`With people: ${people.length} of ${lib.approved.length}, from ${new Set(people.map((s) => s.channelId)).size} channels`);
var scored = withHits(lib.approved, lib.tops);
console.log(`Outliers: ${scored.filter(isOutlier).length} of ${scored.length}, with people: ${scored.filter((s) => s.men && isOutlier(s)).length}`);
console.log("Passed/failed:", JSON.stringify(Object.fromEntries(Object.entries(lib.yields).map(([k, y]) => [k, `${y.ok}/${y.no}`]))));
console.log(
  `Done: ${lib.approved.length - before} new Shorts, ${lib.approved.length} ready. Allowance used today: ${lib.quota.searches ?? 0} searches, ${lib.quota.units} lookups.`
);
process.exit(0);
