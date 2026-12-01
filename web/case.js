/* Case engine. Every room is one case with the same four steps:
   1. the brief and the learning goal, 2. clues you choose to examine, 3. a claim you choose, 4. a method note.
   You decide which clues to look at, in what order, and which claim to make. The game shows what your evidence supports
   and what it does not, and it never locks you out of changing your mind. */
(function () {
  const tx = (api, o) => (typeof o === "function" ? o(api) : (o && typeof o === "object" && ("zh" in o || "en" in o)) ? o[api.lang()] : o);

  function names(def, api, ids) {
    return ids.map(id => tx(api, def.clues.find(c => c.id === id).title)).join("、");
  }

  function render(root, api, def, st, redraw) {
    const t = o => tx(api, o);
    const claim = st.claim ? def.claims.find(c => c.id === st.claim) : null;
    const examined = st.examined;
    const need = def.minClues || 2;

    const clueHTML = def.clues.map(c => {
      const open = examined.has(c.id);
      return `<div class="clue ${open ? "open" : ""}">
        <button class="clue-head" data-clue="${c.id}" ${open ? "disabled" : ""}>
          <span class="badge">${open ? "✓" : "?"}</span><span>${t(c.title)}</span>
        </button>
        ${open ? `<div class="clue-body">${c.visual ? c.visual(api) : ""}<p>${t(c.body)}</p></div>` : ""}
      </div>`;
    }).join("");

    const claimHTML = def.claims.map(c => `<button class="btn claim ${st.claim === c.id ? "on" : ""}" data-claim="${c.id}">${t(c.text)}</button>`).join("");

    let report = "";
    if (claim) {
      const sup = claim.supports.filter(id => examined.has(id));
      const con = claim.against.filter(id => examined.has(id));
      const unseen = def.clues.length - examined.size;
      const enough = examined.size >= need;
      report = `<div class="report">
        <p class="rlabel">${t({ zh: "你的证据", en: "Your evidence" })}</p>
        <p>${t({ zh: `你检查了 ${examined.size} 条线索。`, en: `You examined ${examined.size} clue(s).` })}</p>
        <p><b>${t({ zh: "支持：", en: "Supports: " })}</b>${sup.length ? names(def, api, sup) : t({ zh: "目前没有", en: "none so far" })}</p>
        <p><b>${t({ zh: "反对：", en: "Against: " })}</b>${con.length ? names(def, api, con) : t({ zh: "目前没有", en: "none so far" })}</p>
        <p class="verdict">${t(claim.verdict)}</p>
        ${unseen > 0 ? `<p class="muted">${t({ zh: `还有 ${unseen} 条线索没看。它们会不会改变你的结论？`, en: `${unseen} clue(s) unexamined. Could they change your mind?` })}</p>` : ""}
        ${enough ? "" : `<p class="muted">${t({ zh: `至少检查 ${need} 条线索，结论才算有依据。`, en: `Examine at least ${need} clues before a claim counts as evidence-based.` })}</p>`}
      </div>`;
    }

    root.innerHTML = `
      ${def.head ? def.head(api) : ""}
      <div class="goal">
        <p class="gtitle">${t({ zh: "案件", en: "The case" })}</p>
        <p>${t(def.brief)}</p>
        <p class="gtitle">${t({ zh: "今天你会学到", en: "What you will learn" })}</p>
        <p>${t(def.goal)}</p>
        <p class="why">${t(def.why)}</p>
      </div>
      <div class="step">
        <p class="stepno">${t({ zh: "第 1 步 · 检查线索", en: "Step 1 · Examine clues" })}</p>
        <p class="muted">${t({ zh: "想看哪条就点哪条，顺序随你。", en: "Open whichever clue you like, in any order." })}</p>
        <div class="clues">${clueHTML}</div>
      </div>
      <div class="step">
        <p class="stepno">${t({ zh: "第 2 步 · 做出判断", en: "Step 2 · Make a claim" })}</p>
        <p class="muted">${t({ zh: "你可以选任何一个，之后随时改。", en: "Pick any claim. You can change it later." })}</p>
        <div class="claims">${claimHTML}</div>
        ${report}
      </div>
      <div class="step">
        <p class="stepno">${t({ zh: "第 3 步 · 方法笔记", en: "Step 3 · Method note" })}</p>
        <p>${t(def.summary)}</p>
      </div>
      <div class="feedback" id="fb"></div>`;

    // Live controls inside clues (for example a slider) update their own output without a full redraw.
    root.oninput = e => {
      const el = e.target;
      if (el && el.dataset && el.dataset.live && def.onLive) def.onLive(el.dataset.live, +el.value, root, api);
    };
    root.onclick = e => {
      const cl = e.target.closest("[data-clue]");
      if (cl && !cl.disabled) {
        examined.add(cl.dataset.clue);
        return redraw();
      }
      const cm = e.target.closest("[data-claim]");
      if (cm) {
        st.claim = cm.dataset.claim;
        const c = def.claims.find(x => x.id === st.claim);
        if (examined.size >= need && !st.rewarded) {
          st.rewarded = true;
          api.done(def.key, "case"); api.star(2);
        }
        return redraw();
      }
      const sp = e.target.closest("[data-speak]");
      if (sp) {
        if (window.speechSynthesis) {
          speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(sp.dataset.speak);
          u.lang = "en-GB";
          speechSynthesis.speak(u);
        }
        return;
      }
      const pk = e.target.closest("[data-pick]");
      if (pk && def.pick) { def.pick(pk.dataset.pick); return redraw(); }
    };
  }

  window.CASE = { render, tx };
})();
