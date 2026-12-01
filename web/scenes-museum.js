/* Room 2: Museum. Case: when was this painting made? Works come from data/works.json (real Harvard Art Museums records,
   imported with fetch_harvard.py), with images in images/. Until that file exists, the room says so instead of showing drawings. */
(function () {
  window.SCENES = window.SCENES || {};
  const ART = window.ART;
  const tx = (api, o) => window.CASE.tx(api, o);
  const ST = { examined: new Set(), claim: null, rewarded: false };
  let WORKS = null;        // null = not loaded yet, [] = not imported
  let CURRENT = null;      // selected work id
  let loading = false;

  const BUCKETS = [
    { id: "b12", lo: 0, hi: 1299, label: { zh: "1300 年以前", en: "Before 1300" }, era: "early" },
    { id: "b13", lo: 1300, hi: 1399, label: { zh: "1300 年代", en: "1300s" }, era: "early" },
    { id: "b14", lo: 1400, hi: 1499, label: { zh: "1400 年代", en: "1400s" }, era: "early" },
    { id: "b15", lo: 1500, hi: 1599, label: { zh: "1500 年代", en: "1500s" }, era: "late" },
    { id: "b16", lo: 1600, hi: 9999, label: { zh: "1600 年以后", en: "After 1600" }, era: "late" }
  ];

  // Crude materials clue: tempera and panel point early, oil and canvas point late.
  function pointOf(w) {
    const s = (w.technique || "").toLowerCase();
    if (/tempera|panel|gold|fresco|egg/.test(s)) return "early";
    if (/canvas|oil/.test(s)) return "late";
    return "none";
  }

  function buildDef(w) {
    const point = pointOf(w);
    const year = w.datebegin;
    const clues = [
      {
        id: "m1", title: { zh: "记录中的材料与技法", en: "Medium and technique on record" },
        body: {
          zh: `记录写着：${w.technique || "无记录"}。蛋彩和木板多见于 1500 年以前，油画布多见于 1500 年以后。`,
          en: `The record says: ${w.technique || "no record"}. Tempera on panel is common before 1500; oil on canvas is common after it.`
        }
      },
      {
        id: "m2", title: { zh: "国别与文化", en: "Culture and place" },
        body: {
          zh: `记录：${w.culture || "无记录"}。国别能缩小范围，但同一地区不同时期的风格也会变。`,
          en: `Record: ${w.culture || "no record"}. Place narrows things down, but styles changed over time within the same region.`
        }
      },
      {
        id: "m3", title: { zh: "尺寸与画框", en: "Size and frame" },
        body: {
          zh: `尺寸：${w.dimensions || "无记录"}。画框常常是后来加的，不能直接当作画作年代的证据。`,
          en: `Dimensions: ${w.dimensions || "no record"}. Frames were often added later, so they are not direct evidence of when the picture was painted.`
        }
      },
      {
        id: "m4", title: { zh: "看图：背景与透视", en: "Look: background and perspective" },
        visual: () => `<div class="frame"><img src="${w.image}" alt="${w.title}"></div>`,
        body: {
          zh: "金色背景多见于 1300 年代前后；有透视、有明暗过渡的室内或风景，多见于更晚的时期。这一条需要你亲自看图判断，不会自动给出答案。",
          en: "Gold backgrounds are common around the 1300s; interiors or landscapes with perspective and soft shading tend to be later. This one needs your own eye on the image."
        }
      },
      {
        id: "m5", title: { zh: "颜料：群青", en: "Pigment: ultramarine" },
        body: {
          zh: "群青是从青金石里提取的蓝色，非常昂贵，所以常出现在重要的画作里。它说明作品的地位，但不能精确断代。",
          en: "Ultramarine, made from lapis lazuli, was very expensive, so it appears in important works. It tells you about status, not an exact date."
        }
      }
    ];
    const earlyIds = point === "early" ? ["m1"] : [];
    const lateIds = point === "late" ? ["m1"] : [];
    const claims = BUCKETS.map(b => {
      const match = year >= b.lo && year <= b.hi;
      const supports = b.era === "early" ? earlyIds : lateIds;
      const against = b.era === "early" ? lateIds : earlyIds;
      return {
        id: b.id, text: b.label, supports, against,
        verdict: {
          zh: `记录的年代是 ${year}。${match ? "你的结论对上了。" : "年代不在这个范围里。"}`,
          en: `The record gives ${year}. ${match ? "Your claim matches." : "The date falls outside this range."}`
        }
      };
    });
    return {
      key: "mus-" + w.id,
      minClues: 2,
      brief: {
        zh: "馆里有一幅画的年代标签丢了。根据线索，你觉得它大约是哪个时期的？",
        en: "A painting in the museum has lost its date label. From the clues, which period do you think it comes from?"
      },
      goal: {
        zh: "用材料、国别和视觉线索推断画作的年代，并分辨哪条证据可靠，哪条会误导。",
        en: "Use materials, place and visual clues to date a painting, and tell which evidence is reliable and which misleads."
      },
      why: {
        zh: "美术史学者就是这样给没有标签的画断代的。画框、来源和颜料各有用处，也各有陷阱。",
        en: "This is how art historians date unlabelled paintings. Frames, provenance and pigments each help, and each can mislead."
      },
      head: api => `<div class="roomhead"><div class="mascot">${ART.ghost()}</div><h2>${tx(api, { zh: "博物馆", en: "Museum" })}</h2></div>
        <div class="row"><button class="btn" data-pick="__back">${tx(api, { zh: "← 换一幅画", en: "← Choose another painting" })}</button></div>`,
      clues,
      claims,
      pick: id => { if (id === "__back") { CURRENT = null; ST.examined = new Set(); ST.claim = null; ST.rewarded = false; } },
      summary: {
        zh: "方法：先用材料、风格等线索缩小范围，再和记录年代比较。最后问自己：哪条线索最可靠？哪条线索最容易误导你？",
        en: "Method: use materials and style to narrow the range, then compare with the recorded date. Finally ask: which clue was most reliable, and which was most misleading?"
      }
    };
  }

  function loadWorks(draw) {
    if (WORKS !== null || loading) return;
    loading = true;
    fetch("data/works.json").then(r => r.json()).then(d => { WORKS = Array.isArray(d) ? d : []; loading = false; draw(); })
      .catch(() => { WORKS = []; loading = false; draw(); });
  }

  function draw(root, api) {
    const t = o => tx(api, o);
    if (WORKS === null) {
      loadWorks(() => draw(root, api));
      root.innerHTML = `<div class="roomhead"><div class="mascot">${ART.ghost()}</div><h2>${t({ zh: "博物馆", en: "Museum" })}</h2></div><p class="lead">${t({ zh: "正在打开展柜……", en: "Opening the cases…" })}</p>`;
      return;
    }
    if (WORKS.length === 0) {
      root.innerHTML = `<div class="roomhead"><div class="mascot">${ART.ghost()}</div><h2>${t({ zh: "博物馆", en: "Museum" })}</h2></div>
        <div class="goal"><p class="gtitle">${t({ zh: "还没有导入作品", en: "No works imported yet" })}</p>
        <p>${t({ zh: "这个房间需要真实的 Harvard 作品。请在你的电脑上运行 fetch_harvard.py，它会生成 data/works.json 和 images/ 文件夹。运行后刷新本页即可。", en: "This room needs real Harvard works. On your computer, run fetch_harvard.py. It creates data/works.json and an images/ folder. Refresh this page afterwards." })}</p></div>`;
      return;
    }
    if (CURRENT === null) {
      root.innerHTML = `<div class="roomhead"><div class="mascot">${ART.ghost()}</div><h2>${t({ zh: "博物馆", en: "Museum" })}</h2></div>
        <div class="goal"><p class="gtitle">${t({ zh: "案件", en: "The case" })}</p><p>${t({ zh: "选一幅没有年代标签的画。你要做的是：检查线索，判断年代。", en: "Choose a painting with its date hidden. Your job: examine clues and judge its date." })}</p></div>
        <div class="works">${WORKS.map(w => `<button class="btn shelf" data-work="${w.id}"><img src="${w.image}" alt=""><span>${w.title}</span></button>`).join("")}</div>`;
      root.onclick = e => {
        const b = e.target.closest("[data-work]");
        if (b) { CURRENT = b.dataset.work; ST.examined = new Set(); ST.claim = null; ST.rewarded = false; draw(root, api); }
      };
      return;
    }
    const w = WORKS.find(x => x.id === CURRENT);
    const def = buildDef(w);
    window.CASE.render(root, api, def, ST, () => draw(root, api));
  }

  window.SCENES.museum = {
    name: { zh: "博物馆", en: "Museum" },
    blurb: { zh: "从材料和画面线索判断画的年代，再检查自己的证据", en: "Date paintings from materials and visual clues, then check your own evidence" },
    theme: "mus",
    render: draw
  };
})();
