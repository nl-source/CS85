/* Hall, language switch, stars and a small scene host. Scenes register on window.SCENES; art comes from art.js. */
const SCENES = window.SCENES || {};
const ART = window.ART;
const state = { lang: "zh", scene: null, stars: 0, done: {} };
try { const saved = JSON.parse(localStorage.getItem("evidence") || "{}"); state.stars = saved.stars || 0; state.done = saved.done || {}; } catch (e) {}
const save = () => { try { localStorage.setItem("evidence", JSON.stringify({ stars: state.stars, done: state.done })); } catch (e) {} };
const $ = id => document.getElementById(id);

const api = {
  lang: () => state.lang,
  tx: o => o[state.lang],
  star(n) { state.stars += n; save(); renderTop(); },
  done(scene, key) { state.done[scene + ":" + key] = true; save(); },
  isDone: (scene, key) => !!state.done[scene + ":" + key],
  back: () => showHub(),
};

const HALL = {
  zh: { title: "时间的证据", sub: "三个房间，三种看见过去的方法。选一扇门进去。", how: "每个房间是一个案件：看线索，做判断，再检查证据。没有唯一答案，但结论必须和证据对得上。", enter: "进去", back: "← 回大厅" },
  en: { title: "The Evidence of Time", sub: "Three rooms, three ways to see the past. Pick a door.", how: "Each room is one case: examine clues, make a claim, then check it against the evidence. There is no single answer, but a claim must match its evidence.", enter: "Enter", back: "← Back to hall" }
};

// Layered dusk hills for the hall banner.
const SCAPE = `<svg viewBox="0 0 800 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="display:block;width:100%;height:100%">
  <defs>
    <linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd08a"/><stop offset="1" stop-color="#ff9fb0"/></linearGradient>
    <radialGradient id="hsun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6cc"/><stop offset=".6" stop-color="#ffd27a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9fb0"/><stop offset="1" stop-color="#e06a9a"/></linearGradient>
    <linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c7cf0"/><stop offset="1" stop-color="#5b3fb0"/></linearGradient>
  </defs>
  <rect width="800" height="220" fill="url(#hs)"/>
  <circle cx="600" cy="90" r="120" fill="url(#hsun)"/>
  <circle cx="600" cy="90" r="36" fill="#fff6cc"/>
  <path d="M0 150 Q120 96 260 140 T520 124 T800 112 V220 H0Z" fill="url(#h1)" opacity=".85"/>
  <path d="M0 184 Q170 124 340 178 T660 164 T800 152 V220 H0Z" fill="url(#h2)"/>
  <path d="M0 206 Q200 178 400 206 T800 196 V220 H0Z" fill="#2a1a5e"/>
</svg>`;

function renderTop() {
  document.documentElement.lang = state.lang === "zh" ? "zh-Hans" : "en";
  const el = $("stars"); if (el) el.textContent = "★ " + state.stars;
  const lb = $("lang"); if (lb) lb.textContent = state.lang === "zh" ? "English" : "中文";
}

// Progress badge on each door: how many cases in that room are closed (state.done keys look like "scr:case").
function doneBadge(id) {
  const prefix = { scriptorium: "scr:", observatory: "obs:", museum: "mus-" }[id];
  const n = Object.keys(state.done).filter(k => prefix && k.startsWith(prefix)).length;
  return n ? ` <span class="pill">✓ ${n}</span>` : "";
}

function showHub() {
  state.scene = null;
  const L = HALL[state.lang];
  $("app").innerHTML = `
    <header class="topbar">
      <div class="brand"><h1>${L.title}</h1><p>${L.sub}</p></div>
      <div class="right"><span class="pill" id="stars"></span><button class="btn" id="lang"></button></div>
    </header>
    <div style="height:180px;border-radius:34px;overflow:hidden;box-shadow:0 26px 50px -22px rgba(42,22,64,.6);border:3px solid rgba(255,255,255,.5)">${SCAPE}</div>
    <div class="doors">${Object.entries(SCENES).map(([id, s]) => `
      <article class="card door" data-scene="${id}">
        <div class="door-art">${ART.roomView(id)}</div>
        <h3>${s.name[state.lang]}${doneBadge(id)}</h3>
        <p>${s.blurb[state.lang]}</p>
        <button class="btn hot">${L.enter}</button>
      </article>`).join("")}
    </div>
    <p class="hint" style="color:#fff3e4;text-shadow:0 2px 10px rgba(42,22,64,.4)">${L.how}</p>`;
  renderTop();
}

function showScene(id) {
  state.scene = id;
  const s = SCENES[id];
  $("app").innerHTML = `
    <header class="topbar">
      <button class="btn" data-back>${HALL[state.lang].back}</button>
      <div class="right"><span class="pill" id="stars"></span><button class="btn" id="lang"></button></div>
    </header>
    <section id="scene" class="room room-${s.theme}"></section>`;
  s.render($("scene"), api);
  renderTop();
}

$("app").addEventListener("click", e => {
  if (e.target.closest("#lang")) {
    state.lang = state.lang === "zh" ? "en" : "zh";
    if (state.scene) showScene(state.scene); else showHub();
    return;
  }
  if (e.target.closest("[data-back]")) { showHub(); return; }
  const door = e.target.closest("[data-scene]");
  if (door) showScene(door.dataset.scene);
});

showHub();
