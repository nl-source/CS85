/* Room 3: Observatory. Case: what makes this star blink? Goal: use shape, period and depth to rule causes in or out.
   Light curves are simulated. Real TESS curves can replace makeCurve later. */
(function () {
  window.SCENES = window.SCENES || {};
  const ART = window.ART;
  const tx = (api, o) => window.CASE.tx(api, o);
  const ST = { examined: new Set(), claim: null, rewarded: false };
  const CENTERS = [1.25, 3.75, 6.25, 8.75];

  function flux(t, depth) {
    let f = 1 + Math.sin(t * 2.3) * 0.0004;
    for (const c of CENTERS) if (Math.abs(t - c) < 0.13) f -= depth;
    return f;
  }
  const X = t => 10 + t / 10 * 620;
  const Y = f => 20 + (1.005 - f) / 0.05 * 190;

  function plot(depth) {
    const pts = [];
    for (let i = 0; i <= 400; i++) { const t = i * 0.025; pts.push(`${X(t).toFixed(1)},${Y(flux(t, depth)).toFixed(1)}`); }
    let grid = "";
    for (let t = 0; t <= 10; t += 2) {
      grid += `<line x1="${X(t)}" x2="${X(t)}" y1="20" y2="210" stroke="#4a43a8" stroke-opacity=".6"/>`;
      grid += `<text x="${X(t)}" y="236" fill="#d9d2ff" font-size="13" text-anchor="middle">${t}</text>`;
    }
    return `<div class="plot"><svg viewBox="0 0 640 250" role="img" aria-label="light curve">
      <defs><linearGradient id="obsLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#fff1c2"/></linearGradient></defs>
      ${grid}<polyline points="${pts.join(" ")}" fill="none" stroke="url(#obsLine)" stroke-width="2.6" stroke-linejoin="round"/>
      <text x="630" y="248" fill="#d9d2ff" font-size="13" text-anchor="end">days</text></svg></div>`;
  }

  // What a given planet-to-star radius ratio does to the dip.
  function o3Out(r, api) {
    const t = o => tx(api, o);
    const d = r * r;
    return `<p class="readout">${t({ zh: "半径比", en: "ratio" })} ${r.toFixed(2)} · ${t({ zh: "凹陷", en: "dip" })} ${(d * 100).toFixed(2)}%</p>
      ${plot(d)}
      <p class="muted">${t({ zh: "试着把滑块拖到凹陷正好是 1%，看看半径比是多少。", en: "Drag the slider until the dip is exactly 1%. What is the radius ratio?" })}</p>`;
  }

  const DEF = {
    key: "obs",
    onLive: (id, v, root, api) => {
      const out = root.querySelector(`[data-out="${id}"]`);
      if (out && id === "o3") out.innerHTML = o3Out(v / 100, api);
    },
    minClues: 2,
    brief: {
      zh: "这颗星每隔一会儿就会暗一下。是什么造成的？你来判断，再用证据检验。",
      en: "This star dims every so often. What is causing it? You decide, then test your claim with evidence."
    },
    goal: {
      zh: "用光变曲线的形状、周期和深度，排除不可能的原因，并估算行星的大小。",
      en: "Use the shape, period and depth of a light curve to rule causes out, and estimate a planet's size."
    },
    why: {
      zh: "行星太远，天文学家几乎看不到它们。只能从星光的变化里推断它们的存在和大小。",
      en: "Planets are too far away to see directly. Astronomers infer them from changes in starlight."
    },
    head: api => `<div class="roomhead"><div class="mascot">${ART.pulse()}</div><h2>${tx(api, { zh: "天文台", en: "Observatory" })}</h2></div>`,
    clues: [
      {
        id: "o1", title: { zh: "凹陷的形状", en: "The shape of each dip" },
        visual: () => plot(0.01),
        body: { zh: "底部平、边缘陡，更像行星挡光。V 形更像两颗星互相遮挡，缓慢起伏更像星斑。", en: "Flat bottoms with steep edges look like a planet crossing. A V shape suggests two stars eclipsing. A slow swell suggests starspots." }
      },
      {
        id: "o2", title: { zh: "凹陷的间隔", en: "The gap between dips" },
        body: { zh: "凹陷每 2.5 天出现一次，非常规律。星斑的变化是缓慢起伏的，不会这样整齐地重复。", en: "The dips come every 2.5 days, very regularly. Starspots change slowly and do not repeat this neatly." }
      },
      {
        id: "o3", title: { zh: "凹陷的深度", en: "How deep each dip is" },
        visual: api => `<div class="live">
          <label class="muted" for="o3r">${tx(api, { zh: "调一调行星的半径比", en: "Tune the planet's radius ratio" })}</label>
          <input id="o3r" class="slider" type="range" min="2" max="20" step="1" value="10" data-live="o3">
          <div data-out="o3">${o3Out(0.10, api)}</div></div>`,
        body: { zh: "凹陷约 1%。对太阳类恒星，1% 大约对应行星半径是恒星的十分之一，接近木星的大小。两颗星互相遮挡时，常见的深度要大得多。", en: "Each dip is about 1%. For a Sun-like star, 1% corresponds to a planet with a radius about a tenth of the star's, roughly Jupiter's size. Eclipsing stars often dim by much more." }
      },
      {
        id: "o4", title: { zh: "曲线里的噪声", en: "Noise in the curve" },
        body: { zh: "曲线上有少量随机的小波动，但它们没有固定的间隔，解释不了有规律的凹陷。", en: "The curve has small random wobbles, but they have no fixed spacing and cannot explain regular dips." }
      }
    ],
    claims: [
      {
        id: "P", text: { zh: "一颗行星从星星前面经过", en: "A planet passes in front of the star" },
        supports: ["o1", "o2", "o3"], against: [],
        verdict: { zh: "证据最充分：平底（o1）、规律的间隔（o2）、约 1% 的深度（o3）都指向行星。", en: "Best supported: a flat bottom (o1), regular spacing (o2) and about 1% depth (o3) all point to a planet." }
      },
      {
        id: "B", text: { zh: "两颗星互相遮挡", en: "Two stars eclipse each other" },
        supports: ["o2"], against: ["o1", "o3"],
        verdict: { zh: "规律的间隔支持它，但平底和只有约 1% 的深度都不太像双星食。", en: "The regular spacing fits, but the flat bottom and only about 1% depth do not look much like an eclipse." }
      },
      {
        id: "S", text: { zh: "星斑随自转进出视野", en: "Starspots rotating in and out of view" },
        supports: [], against: ["o1", "o2"],
        verdict: { zh: "星斑造成的是缓慢起伏，不会有整齐的短促凹陷。o1 和 o2 反对它。", en: "Starspots cause slow swells, not neat short dips. o1 and o2 argue against it." }
      },
      {
        id: "N", text: { zh: "仪器噪声造成的", en: "Instrument noise" },
        supports: [], against: ["o2", "o4"],
        verdict: { zh: "噪声没有固定的间隔，o2 和 o4 都反对它。", en: "Noise has no fixed spacing. o2 and o4 both argue against it." }
      }
    ],
    summary: {
      zh: "方法：对每一个可能的原因，都问三个问题：它能解释形状吗？能解释间隔吗？能解释深度吗？三个都能，才值得相信。",
      en: "Method: for each possible cause, ask three questions: does it explain the shape, the spacing and the depth? Trust a cause only if it fits all three."
    }
  };

  function draw(root, api) {
    window.CASE.render(root, api, DEF, ST, () => draw(root, api));
  }

  window.SCENES.observatory = {
    name: { zh: "天文台", en: "Observatory" },
    blurb: { zh: "看星星的眨眼，判断是什么造成的，并估算行星大小", en: "Study a star's blinks, decide what causes them, and estimate a planet's size" },
    theme: "obs",
    render: draw
  };
})();
