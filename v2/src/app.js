const $ = (id) => document.getElementById(id);
const L = {
  en: { guide: "Guide", back: "Back", sample: "Sample shop", faq: "FAQ", progress: "Your progress", legend: "CodeArts special feature",
    zoom: "Auto-zoom", keys: "to move between steps", next: "Next", nextCh: "Next chapter", done: "FAQ",
    step: "Step", of: "of", special: "CodeArts special feature", copy: "Copy", copied: "Copied", prompt: "Prompt",
    startT: "Start a timer", stopT: "Stop the timer", estimate: "This stage", total: "Total", whole: "Whole run", min: "min",
    detour: "Set up the console meanwhile",
    dkOfferH: "Spec-driven runs on its own now", dkOfferT: "Execute tasks takes 25–30 min and needs nothing from you. Set up the console meanwhile: chapters 8–14 take about as long. We'll let you know when Spec-driven should be done.",
    dkGo: "Set up the console", dkStay: "Stay here", dkRunH: "Spec-driven is running", dkStage: "Execute tasks", dkOf: "of about",
    dkBack: "Back to Spec-driven", dkReadyH: "Spec-driven should be done", dkReadyT: "It has been running for {m} min. Go back to review the changed files and try the order tracker.",
    dkReadyPlan: "You've set up the console. Go back to review what Spec-driven built.", dkView: "View the result", dkLater: "Not yet",
    dkWelcome: "Welcome back. Review the changed files, then accept them", dkStop: "Stop tracking", dkPlan: "While you wait", estNote: "Times come from our Luma Home runs with deepseek-v4.1-flash. Yours will vary.",
    running: "running", onScreen: "On screen", clickGo: "Click to go there", chapter: "Chapter", about: "about", screen: "Screen",
    sTitle: "Luma Home, the shop this guide builds", sLede: "The chapters build one real site: an Agent Team homepage, a spec-driven order tracker, product copy in the brand voice and a wishlist handed over with /goal. Open it to see where the steps lead.",
    f1: "In our run, one Agent Team brief produced 28 files, the order tracker passed 35 self-checks before handing over, and the wishlist passed all 20 of its checks.",
    sOpen: "Open the shop", sTrack: "Track an order", hTitle: "Frequently asked questions", termsQ: "What do the words in this guide mean?", newsQ: "What changed in CodeArts Agent recently?",
    hLede: "Common errors first, then short answers to the questions that come up along the way, and the words you will meet.",
    errs: "Common errors", qs: "Questions", terms: "Words you will meet", news: "Recent changes",
    foot: "Luma Home is a custom demo built for this guide on 10 Dec 2026 with deepseek-v4.1-flash." },
  zh: { guide: "指南", back: "返回", sample: "示例网店", faq: "常见问题", progress: "学习进度", legend: "CodeArts 特色功能",
    zoom: "自动放大", keys: "切换步骤", next: "下一步", nextCh: "下一章", done: "常见问题",
    step: "第", of: "/", special: "CodeArts 特色功能", copy: "复制", copied: "已复制", prompt: "提示词",
    startT: "开始计时", stopT: "停止计时", estimate: "本阶段", total: "合计", whole: "整个流程", min: "分钟",
    detour: "趁这段时间配置控制台",
    dkOfferH: "Spec-driven 现在会自动运行", dkOfferT: "「执行任务」需要 25–30 分钟，无需你操作。趁这段时间配置控制台：第 8–14 章用时大致相当。Spec-driven 预计完成时会提醒你。",
    dkGo: "去配置控制台", dkStay: "留在这里", dkRunH: "Spec-driven 运行中", dkStage: "执行任务", dkOf: "/ 约",
    dkBack: "返回 Spec-driven", dkReadyH: "Spec-driven 应该已完成", dkReadyT: "已运行 {m} 分钟。返回审阅改动文件，并试用订单追踪页。",
    dkReadyPlan: "控制台已配置完成。返回查看 Spec-driven 的成果。", dkView: "查看结果", dkLater: "稍后",
    dkWelcome: "欢迎回来。先审阅改动文件，再接受", dkStop: "停止计时", dkPlan: "等待期间", estNote: "时间来自 Luma Home 演示（deepseek-v4.1-flash），实际会有差异。",
    running: "运行中", onScreen: "位于画面", clickGo: "点击前往", chapter: "第", about: "约", screen: "画面",
    sTitle: "Luma Home：本指南搭建的网店", sLede: "各章节共同搭建一个真实网站：Agent Team 生成的首页、规格驱动的订单追踪页、符合品牌语气的商品文案，以及用 /goal 交付的收藏功能。打开看看这些步骤最终带来什么。",
    f1: "在我们的演示中，一次 Agent Team 需求生成了 28 个文件，订单追踪页交付前通过了 35 项自检，收藏功能通过了全部 20 项检查。",
    sOpen: "打开网店", sTrack: "追踪订单", hTitle: "常见问题", termsQ: "本指南中的术语是什么意思？", newsQ: "CodeArts Agent 最近有哪些更新？",
    hLede: "先看常见报错，再看学习过程中常见问题的简短回答，以及会遇到的术语。",
    errs: "常见报错", qs: "常见问题", terms: "常见术语", news: "近期更新",
    foot: "Luma Home 为本指南定制的演示，于 2026 年 12 月 10 日使用 deepseek-v4.1-flash 制作。" }
};
const STAR = '<svg class="star" viewBox="0 0 24 24"><use href="#i-star"/></svg>';
const ICON = (n) => `<svg class="ic"><use href="#i-${n}"/></svg>`;

const store = {
  get(k, d) { try { const v = localStorage.getItem("caguide." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("caguide." + k, JSON.stringify(v)); } catch (e) {} }
};

const root = document.documentElement;
const hostTheme = root.getAttribute("data-theme");
const st = {
  lang: store.get("lang", (navigator.language || "").startsWith("zh") ? "zh" : "en"),
  theme: store.get("theme", "system"),
  ch: 0, step: 0, done: new Set(store.get("done", [])),
  zoom: store.get("zoom", true), timer: (store.get("timer", null) || {}).min ? store.get("timer", null) : null, offer: null,
  shot: -1, cam: { z: 1, tx: 0, ty: 0 }, s: 1, hover: null
};
const T = (o) => (o ? o[st.lang] || o.en : "");
const t = (k) => L[st.lang][k];
const zh = () => st.lang === "zh";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtMin = (w) => w[0] + "–" + w[1] + " " + t("min");
const verb = (s) => VERB[s.v][zh() ? 1 : 0];

const view = $("view"), cam = $("cam"), img = $("shot"), hl = $("hl"), marks = $("marks"), box = $("box"), tip = $("tip");

/* ---------- theme ---------- */
function applyTheme() {
  if (st.theme === "system") { if (hostTheme) root.setAttribute("data-theme", hostTheme); else root.removeAttribute("data-theme"); }
  else root.setAttribute("data-theme", st.theme);
  document.querySelectorAll("#theme button").forEach((b) => b.classList.toggle("on", b.dataset.t === st.theme));
  labelTheme();
}
function labelTheme() {
  const eff = root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  $("themeOne").setAttribute("aria-label", eff === "dark" ? "Switch to light theme" : "Switch to dark theme");
  $("themeLbl").textContent = zh() ? (eff === "dark" ? "深色" : "浅色") : (eff === "dark" ? "Dark" : "Light");
}

/* ---------- geometry ---------- */
const chap = () => CH[st.ch];
const shotKey = (i) => chap().shots[i];
const nat = (i) => IMGS[shotKey(i)];

function fit() {
  const n = nat(st.shot), aw = box.clientWidth;
  if (innerWidth <= 900) {
    const ah = Math.min(Math.round(innerHeight * 0.46), Math.round(aw * 1.1));
    const s = Math.max(aw / n.w, Math.min(ah / n.h, aw * 2.2 / n.w));
    st.s = s; st.vw = aw; st.vh = Math.min(ah, Math.round(n.h * s));
  } else {
    const s = Math.min(aw / n.w, box.clientHeight / n.h);
    st.s = s; st.vw = Math.round(n.w * s); st.vh = Math.round(n.h * s);
  }
  view.style.width = st.vw + "px"; view.style.height = st.vh + "px";
  root.style.setProperty("--stick", innerWidth <= 900 ? (document.querySelector(".stage").offsetHeight + 64) + "px" : "0px");
  cam.style.width = Math.round(n.w * st.s) + "px"; cam.style.height = Math.round(n.h * st.s) + "px";
}
function camFor(b) {
  const n = nat(st.shot), s = st.s, vw = st.vw, vh = st.vh, cw = n.w * s, ch = n.h * s;
  let z = 1;
  if (st.zoom && b && cw <= vw + 1) {
    z = Math.min(vw * 0.45 / (b[2] * s), vh * 0.45 / (b[3] * s), 1.6, Math.max(1, 1.1 / s));
    if (z < 1.15) z = 1;
  }
  if (!b) b = [0, 0, n.w, n.h];
  const cx = (b[0] + b[2] / 2) * s, cy = (b[1] + b[3] / 2) * s;
  return { z, tx: Math.min(0, Math.max(vw - cw * z, vw / 2 - cx * z)), ty: Math.min(0, Math.max(vh - ch * z, vh / 2 - cy * z)) };
}
function P(x, y) { const c = st.cam, s = st.s; return [x * s * c.z + c.tx, y * s * c.z + c.ty]; }

function place(b, arrive) {
  st.cam = camFor(b);
  const c = st.cam;
  cam.style.transform = `translate(${c.tx}px,${c.ty}px) scale(${c.z})`;
  if (b) {
    const [x, y] = P(b[0], b[1]), w = b[2] * st.s * c.z, h = b[3] * st.s * c.z, pad = 3;
    Object.assign(hl.style, { left: x - pad + "px", top: y - pad + "px", width: w + pad * 2 + "px", height: h + pad * 2 + "px", opacity: 1 });
  } else hl.style.opacity = 0;
  if (arrive) { hl.classList.remove("arrive"); void hl.offsetWidth; hl.classList.add("arrive"); }
  const vw = view.clientWidth, vh = view.clientHeight;
  marks.querySelectorAll(".mk").forEach((m) => {
    const ss = chap().steps[+m.dataset.i];
    if (!ss || ss.s !== st.shot) return;
    let [x, y] = P(ss.b[0], ss.b[1]); x -= 12; y -= 12;
    const out = x < -4 || y < -4 || x > vw + 4 || y > vh + 4;
    x = Math.min(vw - 14, Math.max(14, x)); y = Math.min(vh - 14, Math.max(14, y));
    m.style.transform = `translate(${x}px,${y}px)`;
    m.classList.toggle("dim", out);
  });
}
function instant(fn) { view.classList.remove("anim"); fn(); void view.offsetWidth; requestAnimationFrame(() => view.classList.add("anim")); }

/* ---------- stage ---------- */
let swapTimer, booted = false;
function showStep(arrive) {
  const c = chap(), s = c.steps[st.step];
  if (s.s !== st.shot) {
    const first = !booted;
    st.shot = s.s;
    clearTimeout(swapTimer);
    view.classList.add("swap");
    swapTimer = setTimeout(() => {
      const src = IMGS[shotKey(st.shot)].src;
      const apply = () => instant(() => { fit(); drawMarks(); place(c.steps[st.step].b, true); view.classList.remove("swap"); });
      if (img.getAttribute("src") === src) apply();
      else { img.onload = apply; img.src = src; if (img.complete) { img.onload = null; apply(); } }
    }, first ? 0 : 200);
    drawDots();
  } else { syncMarks(); place(s.b, arrive); }
  $("cap").innerHTML = `<span>${esc(surf(shotKey(s.s)))}</span>`;
  drawDots();
}
function drawMarks() {
  marks.innerHTML = chap().steps.map((s, i) => s.s === st.shot ? `<button class="mk" data-i="${i}" aria-label="${t("step")} ${i + 1}">${i + 1}</button>` : "").join("");
  syncMarks();
}
function syncMarks() { marks.querySelectorAll(".mk").forEach((m) => m.classList.toggle("on", +m.dataset.i === (st.hover != null ? st.hover : st.step))); }
function drawDots() {
  const c = chap();
  const k = st.shot < 0 ? 0 : st.shot;
  $("dots").innerHTML = c.shots.length > 1 ? `<button data-s="${k - 1}" aria-label="Previous screen" ${k === 0 ? "disabled" : ""}>${ICON("left")}</button><span>${zh() ? `${t("screen")} ${k + 1} / ${c.shots.length}` : `${t("screen")} ${k + 1} of ${c.shots.length}`}</span><button data-s="${k + 1}" aria-label="Next screen" ${k === c.shots.length - 1 ? "disabled" : ""}>${ICON("right")}</button>` : "";
}

/* ---------- panel ---------- */
function waitHTML(s, i, c) {
  let stg = "";
  if (c.stages && s.cur) {
    const mx = Math.max(...c.stages.map((x) => x[3]));
    const lo = c.stages.reduce((a, x) => a + x[2], 0), hi = c.stages.reduce((a, x) => a + x[3], 0);
    stg = `<div class="stg">${c.stages.map((x, k) => `<div class="${s.cur.includes(k) ? "cur" : ""}"><span>${esc(zh() ? x[1] : x[0])}</span><i style="width:${(x[3] / mx) * 100}%"></i><span>${x[2]}–${x[3]}</span></div>`).join("")}
      <div class="tot"><span>${t("whole")}</span><span></span><span>≈${Math.round((lo + hi) / 2)} ${t("min")}</span></div></div>`;
  }
  const running = st.timer && st.timer.ch === c.id && st.timer.step === i;
  return `<div class="wait"><div class="est"><span>${t("estimate")}</span><b>${fmtMin(s.w)}</b></div>${stg}
    <div class="wbtns">${s.detour ? `<button class="btn pri" data-detour="${i}">${t("detour")}${ICON("right")}</button>` : ""}
    <button class="btn" data-timer="${i}">${ICON("clock")}<span>${running ? t("stopT") : t("startT")}</span></button></div>
    <p class="wnote">${t("estNote")}</p></div>`;
}
function stepHTML(s, i, c) {
  let more = "";
  if (T(s.d)) more += `<p class="det">${esc(T(s.d))}</p>`;
  if (s.p) more += `<div class="cp"><div class="bar"><span>${t("prompt")}</span><button data-copy="${i}">${ICON("copy")}<span>${t("copy")}</span></button></div><pre>${esc(s.p)}</pre></div>`;
  if (s.w) more += waitHTML(s, i, c);
  return `<li class="st ${i === st.step ? "on" : ""} ${i < st.step ? "done" : ""}" data-i="${i}">
    <button class="row" data-go="${i}"><span class="num">${i + 1}</span><span class="tx"><span class="vb">${verb(s)}</span>${T(s.t)}</span></button>
    <div class="more"><div>${more}</div></div></li>`;
}
function renderPanel() {
  const c = chap(), part = PARTS.find((p) => p.id === c.part);
  const mins = c.mins ? c.mins.replace("≈", "").replace(/\s*min/, "").trim() : "";
  $("meta").innerHTML = `<span>${esc(T(part))}</span><span class="mono">${zh() ? `第 ${st.ch + 1} 章，共 ${CH.length} 章` : `${t("chapter")} ${st.ch + 1} of ${CH.length}`}</span>` +
    (mins ? `<span class="time">${ICON("clock")}<span class="mono">${zh() ? `约 ${mins} 分钟` : `${t("about")} ${mins} min`}</span></span>` : "");
  $("title").textContent = T(c.t);
  $("sum").textContent = T(c.sum);
  let ex = "";
  if (c.star) ex += `<div class="special">${STAR}<span>${t("special")}</span></div>`;
  if (c.note) ex += `<div class="note">${esc(T(c.note))}</div>`;
  if (c.sample) ex += `<a class="slink" href="${esc(SAMPLE + c.sample[0])}" target="_blank" rel="noopener">${esc(zh() ? c.sample[2] : c.sample[1])}${ICON("ext")}</a>`;
  $("extra").innerHTML = ex;
  const groups = {}; (c.groups || []).forEach((g) => (groups[g[0]] = zh() ? g[2] : g[1]));
  $("steps").innerHTML = c.steps.map((s, i) => (groups[i] != null ? `<li class="grp">${esc(groups[i])}</li>` : "") + stepHTML(s, i, c)).join("");
  $("tocLbl").innerHTML = (c.star ? STAR + " " : "") + esc(T(c.t));
  renderRail();
  updateFoot();
}
function partBlocks() {
  return PARTS.map((p) => `<div><div class="rpart">${esc(T(p))}</div>` + CH.map((c, k) => c.part !== p.id ? "" :
    `<button class="rch ${k === st.ch ? "on" : ""}" data-ch="${k}"><span class="n">${String(k + 1).padStart(2, "0")}</span><span class="t">${esc(T(c.t))}</span>${c.star ? STAR : ""}${st.done.has(c.id) ? `<svg class="ok"><use href="#i-check"/></svg>` : ""}</button>`).join("") + "</div>").join("");
}
function renderRail() {
  $("rail").innerHTML = partBlocks();
  const on = $("rail").querySelector(".rch.on");
  if (on) on.scrollIntoView({ block: "nearest" });
}
function updateFoot() {
  const c = chap(), last = st.step === c.steps.length - 1;
  $("cnt").textContent = zh() ? `${st.step + 1} / ${c.steps.length}` : `${t("step")} ${st.step + 1} ${t("of")} ${c.steps.length}`;
  $("prev").disabled = st.ch === 0 && st.step === 0;
  $("nextLbl").textContent = planEnd() ? t("dkBack") : !last ? t("next") : st.ch < CH.length - 1 ? t("nextCh") : t("done");
  const n = st.done.size;
  $("pTxt").textContent = `${n}/${CH.length}`;
  $("pBar").style.transform = `scaleX(${n / CH.length})`;
}
function setStep(i, opts) {
  const c = chap();
  i = Math.max(0, Math.min(c.steps.length - 1, i));
  st.step = i;
  if (i === c.steps.length - 1 && !st.done.has(c.id)) { st.done.add(c.id); store.set("done", [...st.done]); renderRail(); }
  document.querySelectorAll(".st").forEach((el) => { const k = +el.dataset.i; el.classList.toggle("on", k === i); el.classList.toggle("done", k < i); });
  const on = document.querySelector(".st.on");
  if (on && !(opts && opts.noScroll)) {
    if (innerWidth <= 900) setTimeout(() => {
      const r = on.getBoundingClientRect(), top = parseFloat(getComputedStyle(root).getPropertyValue("--stick")) || 0;
      if (r.top < top) scrollBy({ top: r.top - top, behavior: "smooth" });
      else if (r.bottom > innerHeight - 88) scrollBy({ top: Math.min(r.top - top, r.bottom - innerHeight + 88), behavior: "smooth" });
    }, 360);
    else on.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  updateFoot();
  showStep(true);
  store.set("pos", [c.id, i]);
  const sx = c.steps[i];
  if (sx.detour && !st.timer && !seen.has(c.id + ":" + i)) { clearTimeout(setStep.ot); setStep.ot = setTimeout(() => { if (chap().id === c.id && st.step === i && !st.timer) { st.offer = { ch: c.id, step: i }; tick(true); } }, 700); }
  else if (st.offer && (st.offer.ch !== c.id || st.offer.step !== i)) st.offer = null;
  tick();
}
function setChapter(k, step) {
  st.ch = Math.max(0, Math.min(CH.length - 1, k));
  st.shot = -1; st.step = 0; st.hover = null;
  marks.innerHTML = "";
  renderPanel();
  try { history.replaceState(null, "", "#" + chap().id); } catch (e) {}
  $("steps").scrollTop = 0;
  setStep(step || 0, { noScroll: !step });
}

/* ---------- tooltip & preview ---------- */
function showTip(i, anchor, side) {
  const s = chap().steps[i];
  let h = `<div class="h"><span class="mono">${i + 1}</span><span>${verb(s)} ${T(s.t)}</span></div>`;
  if (T(s.d)) h += `<div class="d">${esc(T(s.d))}</div>`;
  if (s.s !== st.shot) h += `<div class="w">${t("onScreen")} ${s.s + 1}. ${t("clickGo")}</div>`;
  tip.innerHTML = h;
  tip.classList.add("on");
  const r = anchor.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
  let x, y;
  if (side === "left" && r.left - tw - 16 > 8) { x = r.left - tw - 12; y = r.top + r.height / 2 - th / 2; }
  else { x = r.left + r.width / 2 - tw / 2; y = r.bottom + 10; if (y + th > innerHeight - 8) y = r.top - th - 10; }
  tip.style.left = Math.max(8, Math.min(innerWidth - tw - 8, x)) + "px";
  tip.style.top = Math.max(64, Math.min(innerHeight - th - 8, y)) + "px";
}
const hideTip = () => tip.classList.remove("on");
let hoverT, leaveT;
function preview(i) {
  clearTimeout(leaveT); clearTimeout(hoverT);
  hoverT = setTimeout(() => {
    const s = chap().steps[i];
    if (s.s !== st.shot) return;
    st.hover = i; syncMarks(); place(s.b, false);
  }, 70);
}
function unpreview() {
  clearTimeout(hoverT); hideTip();
  leaveT = setTimeout(() => {
    if (st.hover == null) return;
    st.hover = null; syncMarks(); place(chap().steps[st.step].b, false);
  }, 140);
}

/* ---------- contents popover ---------- */
function toggleToc(open) {
  const o = open == null ? $("toc").hidden : open;
  if (o) $("toc").innerHTML = partBlocks() + `<div class="legend">${STAR}<span>${t("legend")}</span></div>`;
  $("toc").hidden = !o; $("scrim").hidden = !o;
  $("tocBtn").setAttribute("aria-expanded", o);
}

/* ---------- background run: timer, offer, dock ---------- */
const seen = new Set(store.get("offers", []));
function planOf(s) {
  if (!s.detour) return null;
  const i = CH.findIndex((c) => c.id === s.detour), j = CH.findIndex((c) => c.id === (s.detourEnd || s.detour));
  return CH.slice(i, j + 1).map((c) => c.id);
}
function startTimer(ch, step) {
  const c = CH[ch], s = c.steps[step];
  st.timer = { ch: c.id, step, start: Date.now(), min: s.w[0], max: s.w[1], plan: planOf(s), told: false, snooze: 0 };
  st.offer = null; store.set("timer", st.timer); tick(true);
}
function stopTimer() { st.timer = null; store.set("timer", null); tick(true); }
function startDetour(ch, step) {
  seen.add(CH[ch].id + ":" + step); store.set("offers", [...seen]);
  startTimer(ch, step);
  const p = st.timer.plan;
  setChapter(CH.findIndex((c) => c.id === p[0]));
  scrollTo(0, 0);
}
function goBack() {
  const k = CH.findIndex((c) => c.id === st.timer.ch), step = Math.min(st.timer.step + 1, CH[k].steps.length - 1);
  stopTimer();
  setChapter(k, step);
  scrollTo(0, 0);
  toast(t("dkWelcome"));
}
const mmss = (sec) => String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
const baseTitle = document.title;
let dockKey = "";
function dockState() {
  if (st.offer && st.offer.ch === chap().id) return "offer";
  if (!st.timer) return "";
  const src = CH.find((x) => x.id === st.timer.ch);
  if (!src) return "";
  if (chap().id === st.timer.ch && st.step <= st.timer.step) return "";
  const sec = (Date.now() - st.timer.start) / 1000;
  const planDone = st.timer.plan && st.timer.plan.every((id) => st.done.has(id));
  if ((sec >= st.timer.min * 60 || planDone) && Date.now() > (st.timer.snooze || 0)) return planDone ? "ready-plan" : "ready";
  return "run";
}
function tick(force) {
  const el = $("dock"), state = dockState();
  $("timer").hidden = true;
  const sec = st.timer ? Math.floor((Date.now() - st.timer.start) / 1000) : 0;
  const ready = state.startsWith("ready");
  document.title = ready ? "● " + baseTitle : baseTitle;
  if (ready && st.timer && !st.timer.told) { st.timer.told = true; store.set("timer", st.timer); toast(t("dkReadyH")); }
  const key = state + "|" + st.lang + "|" + st.ch + "|" + [...st.done].join();
  if (force || key !== dockKey) { dockKey = key; renderDock(state, sec); }
  else if (state === "run") {
    const c = el.querySelector(".dk-clock"); if (c) c.textContent = mmss(sec);
    const b = el.querySelector(".dk-bar i"); if (b) b.style.transform = `scaleX(${Math.min(1, sec / (st.timer.max * 60))})`;
  }
}
function renderDock(state, sec) {
  const el = $("dock");
  el.hidden = !state;
  el.className = "dock " + (state ? "dock-" + state.split("-")[0] : "");
  if (!state) { el.innerHTML = ""; return; }
  if (state === "offer") {
    el.innerHTML = `<div class="dk-h"><span class="dk-dot"></span><b>${t("dkOfferH")}</b></div><p class="dk-t">${t("dkOfferT")}</p>
      <div class="dk-btns"><button class="btn pri" data-dk="go">${t("dkGo")}${ICON("right")}</button><button class="btn" data-dk="stay">${t("dkStay")}</button></div>`;
    return;
  }
  const tm = st.timer;
  if (state === "run") {
    const plan = (tm.plan || []).map((id) => { const k = CH.findIndex((c) => c.id === id), c = CH[k];
      return `<button class="dk-ch ${k === st.ch ? "on" : ""} ${st.done.has(id) ? "ok" : ""}" data-ch="${k}"><span class="n">${String(k + 1).padStart(2, "0")}</span><span class="t">${esc(T(c.t))}</span>${st.done.has(id) ? `<svg class="ic"><use href="#i-check"/></svg>` : ""}</button>`; }).join("");
    el.innerHTML = `<div class="dk-h"><span class="dk-dot live"></span><b>${t("dkRunH")}</b><span class="dk-clock">${mmss(sec)}</span></div>
      <div class="dk-bar"><i style="transform:scaleX(${Math.min(1, sec / (tm.max * 60))})"></i></div>
      <p class="dk-sub">${t("dkStage")} ${t("dkOf")} ${tm.min}–${tm.max} ${t("min")}</p>
      ${plan ? `<details class="dk-plan"><summary>${t("dkPlan")}: ${tm.plan.filter((id) => st.done.has(id)).length} / ${tm.plan.length}${ICON("down")}</summary>${plan}</details>` : ""}
      <div class="dk-btns"><button class="btn" data-dk="back">${ICON("left")}${t("dkBack")}</button><button class="dk-x" data-dk="stop" aria-label="${t("dkStop")}">${ICON("x")}</button></div>`;
    return;
  }
  el.innerHTML = `<div class="dk-h"><span class="dk-dot done">${ICON("check")}</span><b>${t("dkReadyH")}</b><span class="dk-clock">${mmss(sec)}</span></div>
    <p class="dk-t">${state === "ready-plan" ? t("dkReadyPlan") : t("dkReadyT").replace("{m}", Math.floor(sec / 60))}</p>
    <div class="dk-btns"><button class="btn pri" data-dk="back">${t("dkView")}${ICON("right")}</button><button class="btn" data-dk="later">${t("dkLater")}</button></div>`;
}
$("dock").addEventListener("click", (e) => {
  const ch = e.target.closest("[data-ch]");
  if (ch) { setChapter(+ch.dataset.ch); return; }
  const b = e.target.closest("[data-dk]"); if (!b) return;
  const a = b.dataset.dk;
  if (a === "go") startDetour(CH.findIndex((c) => c.id === st.offer.ch), st.offer.step);
  else if (a === "stay") { seen.add(st.offer.ch + ":" + st.offer.step); store.set("offers", [...seen]); st.offer = null; tick(true); }
  else if (a === "back") goBack();
  else if (a === "stop") stopTimer();
  else if (a === "later") { st.timer.snooze = Date.now() + 5 * 60 * 1000; store.set("timer", st.timer); tick(true); }
});
setInterval(tick, 1000);

/* ---------- static sections ---------- */
function renderStatic() {
  root.lang = zh() ? "zh-CN" : "en";
  document.querySelectorAll("[data-i]").forEach((el) => { const v = t(el.dataset.i); if (v != null) el.textContent = v; });
  document.querySelectorAll(".lang:not(.theme) button").forEach((b) => b.classList.toggle("on", b.dataset.l === st.lang));
  const z = zh() ? 1 : 0;
  const items = {
    errors: ERRORS.map((e) => [e.t[z], `<code>${esc(e.code)}</code><p>${esc(e.a[z])}</p>`]),
    ref: [[t("termsQ"), `<dl class="terms">${TERMS.map((x) => `<div><dt>${esc(x[0])}</dt><dd>${esc(x[1 + z])}</dd></div>`).join("")}</dl>`],
          [t("newsQ"), `<ul class="news">${NEWS.map((x) => `<li><time>${esc(x[0])}</time><span>${esc(x[1 + z])}</span></li>`).join("")}</ul>`]]
  };
  FAQ.forEach((f) => (items[f[0]] = items[f[0]] || []).push([f[1 + z], `<p>${esc(f[3 + z])}</p>`]));
  $("fnav").innerHTML = FAQ_GROUPS.map((g) => `<a href="#faq-${g[0]}">${esc(g[1 + z])}<span>${items[g[0]].length}</span></a>`).join("");
  $("faqList").innerHTML = FAQ_GROUPS.map((g) => `<div class="fsec" id="faq-${g[0]}"><h3>${esc(g[1 + z])}</h3>` +
    items[g[0]].map((q) => `<details><summary>${esc(q[0])}${ICON("down")}</summary>${q[1]}</details>`).join("") + `</div>`).join("");
  $("foot1").textContent = t("foot");
  $("zoomBtn").setAttribute("aria-pressed", st.zoom);
  $("sampleA").href = SAMPLE; $("sampleB").href = SAMPLE + "track-order.html";
  if (!$("phoneImg").getAttribute("src")) $("phoneImg").src = IMGS["sample-home"].src;
}
function toast(msg) { const el = $("toast"); el.textContent = msg; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 1400); }

/* ---------- events ---------- */
function selectPre(btn) { const r = document.createRange(); r.selectNodeContents(btn.closest(".cp").querySelector("pre")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
$("steps").addEventListener("click", (e) => {
  const cp = e.target.closest("[data-copy]");
  if (cp) {
    const txt = chap().steps[+cp.dataset.copy].p, lab = cp.querySelector("span");
    const ok = () => { lab.textContent = t("copied"); toast(t("copied")); setTimeout(() => (lab.textContent = t("copy")), 1400); };
    try { navigator.clipboard.writeText(txt).then(ok, () => selectPre(cp)); } catch (err) { selectPre(cp); }
    return;
  }
  const tm = e.target.closest("[data-timer]");
  if (tm) { const i = +tm.dataset.timer; (st.timer && st.timer.ch === chap().id && st.timer.step === i) ? stopTimer() : startTimer(st.ch, i); renderPanel(); setStep(st.step, { noScroll: true }); return; }
  const dt = e.target.closest("[data-detour]");
  if (dt) { startDetour(st.ch, +dt.dataset.detour); return; }
  const g = e.target.closest("[data-go]");
  if (g) { hideTip(); st.hover = null; setStep(+g.dataset.go); }
});
$("steps").addEventListener("pointerover", (e) => {
  const n = e.target.closest(".row");
  if (!n || e.pointerType === "touch") return;
  const i = +n.dataset.go;
  if (i === st.step) return;
  showTip(i, n.querySelector(".num"), "left");
  preview(i);
});
$("steps").addEventListener("pointerout", (e) => { const n = e.target.closest(".row"); if (n && !n.contains(e.relatedTarget)) unpreview(); });
marks.addEventListener("pointerover", (e) => { const m = e.target.closest(".mk"); if (!m) return; const i = +m.dataset.i; showTip(i, m, "below"); if (i !== st.step) preview(i); });
marks.addEventListener("pointerout", (e) => { if (e.target.closest(".mk")) unpreview(); });
marks.addEventListener("click", (e) => { const m = e.target.closest(".mk"); if (m) { hideTip(); st.hover = null; setStep(+m.dataset.i); } });
$("dots").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (b && !b.disabled) setStep(chap().steps.findIndex((s) => s.s === +b.dataset.s)); });
const pickCh = (e) => { const b = e.target.closest("[data-ch]"); if (b) { toggleToc(false); setChapter(+b.dataset.ch); } };
$("rail").addEventListener("click", pickCh);
$("toc").addEventListener("click", pickCh);

function planEnd() { const p = st.timer && st.timer.plan; return p && chap().id === p[p.length - 1] && st.step === chap().steps.length - 1; }
function next() { const c = chap(); if (planEnd()) { goBack(); return; } if (st.step < c.steps.length - 1) setStep(st.step + 1); else if (st.ch < CH.length - 1) setChapter(st.ch + 1); else $("faq").scrollIntoView({ behavior: "smooth" }); }
function prev() { if (st.step > 0) setStep(st.step - 1); else if (st.ch > 0) { setChapter(st.ch - 1); setStep(chap().steps.length - 1); } }
$("next").onclick = next; $("prev").onclick = prev;
document.addEventListener("keydown", (e) => {
  if (e.target.closest("input,textarea,[contenteditable],summary") || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "ArrowRight") { e.preventDefault(); next(); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
  else if (e.key === "Escape") toggleToc(false);
});
$("tocBtn").onclick = () => toggleToc();
$("scrim").onclick = () => toggleToc(false);
document.querySelectorAll(".lang:not(.theme) button").forEach((b) => (b.onclick = () => {
  st.lang = b.dataset.l; store.set("lang", st.lang); applyTheme(); renderStatic(); renderPanel(); setStep(st.step, { noScroll: true }); tick();
  if (!$("toc").hidden) toggleToc(true);
}));
document.querySelectorAll("#theme button").forEach((b) => (b.onclick = () => { st.theme = b.dataset.t; store.set("theme", st.theme); applyTheme(); }));
$("themeOne").onclick = () => {
  const cur = root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  st.theme = cur === "dark" ? "light" : "dark"; store.set("theme", st.theme); applyTheme();
};
$("zoomBtn").onclick = () => { st.zoom = !st.zoom; store.set("zoom", st.zoom); $("zoomBtn").setAttribute("aria-pressed", st.zoom); place(chap().steps[st.step].b, false); };

$("brand").onclick = (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); };

const ro = new ResizeObserver(() => { if (st.shot < 0) return; instant(() => { fit(); place(chap().steps[st.hover != null ? st.hover : st.step].b, false); }); });
ro.observe(box);
addEventListener("hashchange", () => { const k = CH.findIndex((c) => "#" + c.id === location.hash); if (k >= 0 && k !== st.ch) { setChapter(k); scrollTo(0, 0); } });

/* keep the reader's choice if the host page rewrites data-theme */
new MutationObserver(() => {
  if (st.theme !== "system" && root.getAttribute("data-theme") !== st.theme) root.setAttribute("data-theme", st.theme);
  else if (st.theme === "system") labelTheme();
}).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => applyTheme());

/* ---------- boot ---------- */
applyTheme();
renderStatic();
(function boot() {
  let k = CH.findIndex((c) => "#" + c.id === location.hash), step = 0;
  const anchor = /^#(sample|faq)$/.test(location.hash) ? location.hash : null;
  if (k < 0) { const pos = store.get("pos", null); if (pos) { k = CH.findIndex((c) => c.id === pos[0]); step = pos[1] || 0; } }
  if (k < 0) k = 0;
  setChapter(k, Math.min(step, CH[k].steps.length - 1));
  if (anchor) { try { history.replaceState(null, "", anchor); } catch (e) {} $(anchor.slice(1)).scrollIntoView(); }
  tick();
  booted = true;
})();
