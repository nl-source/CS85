/* Room 1: Scriptorium. Case: can this 600-year-old passage be read? Goal: use spelling, word origin and alliteration as evidence. */
(function () {
  window.SCENES = window.SCENES || {};
  const ART = window.ART;
  const tx = (api, o) => window.CASE.tx(api, o);
  const ST = { examined: new Set(), claim: null, rewarded: false };

  const DEF = {
    key: "scr",
    minClues: 2,
    brief: {
      zh: "这是一份 600 多年前的手稿，拼写和今天不同。馆长想知道：这段话读得懂吗？",
      en: "This is a manuscript over 600 years old, spelled differently from today. The curator asks: can this passage be read?"
    },
    goal: {
      zh: "用拼写、词源和头韵做证据，推断古英语的读音和词义。",
      en: "Use spelling, word origins and alliteration as evidence to work out how Middle English sounded and what its words meant."
    },
    why: {
      zh: "拼写常像化石，保留着旧读音。研究古代语言的人，就是这样重建它们的。",
      en: "Spelling often works like a fossil, keeping an older sound. Scholars of old languages rebuild their sounds this way."
    },
    head: api => `<div class="roomhead"><div class="mascot">${ART.monk()}</div><h2>${tx(api, { zh: "抄写室", en: "Scriptorium" })}</h2></div>`,
    clues: [
      {
        id: "k1", title: { zh: "词 knyght 里的 k", en: "The k in knyght" },
        visual: api => `<div class="bigword">knyght</div><div class="row"><button class="btn mint" data-speak="knight">${tx(api, { zh: "🔊 听现代读法", en: "🔊 Hear the modern word" })}</button></div>`,
        body: { zh: "今天 knight 的 k 不读，但在中古英语里，这个 k 是读出来的。拼写保留了旧读音的痕迹。", en: "Today the k in knight is silent, but in Middle English it was spoken. The spelling keeps a trace of the old sound." }
      },
      {
        id: "k2", title: { zh: "诗行的头韵", en: "Alliteration in the line" },
        visual: () => `<div class="line" style="font-size:20px"><span class="sel">Sithen</span> the <span class="sel">sege</span> and the assaut watz <span class="sel">sesed</span> at Troye</div>`,
        body: { zh: "粉色标出的词，开头都是 s。中古英语诗用头韵把词串成节奏，所以这些 s 不是随便拼的。", en: "The highlighted words all begin with s. Middle English poets used alliteration to build rhythm, so these s sounds are not random." }
      },
      {
        id: "k3", title: { zh: "soote 和 sweet", en: "soote and sweet" },
        visual: () => `<div class="line" style="font-size:20px">Whan that Aprill with his shoures <b>soote</b></div>`,
        body: { zh: "soote 和现代英语的 sweet 同源，拼写变了，词义仍然接近。", en: "soote and the modern word sweet share an origin. The spelling changed, but the meaning stayed close." }
      },
      {
        id: "k4", title: { zh: "拼写不统一", en: "Spelling is not uniform" },
        body: { zh: "同一个词在不同抄本里可能拼法不同。抄写员没有统一的拼写标准，所以拼写不能是唯一的证据。", en: "The same word could be spelled differently in different copies. Scribes had no single standard, so spelling alone cannot be the only evidence." }
      },
      {
        id: "k5", title: { zh: "今天的读者能懂多少", en: "How much today's reader can follow" },
        body: { zh: "开头几行，今天的读者能认出一部分词，但有些要靠词源和上下文才能懂。", en: "In the opening lines, today's readers can recognise some words, but others need their origin or context." }
      }
    ],
    claims: [
      {
        id: "A", text: { zh: "拼写保留了旧读音和词源的线索，可以用来读懂古英语", en: "Spelling keeps clues to old sounds and origins, so Old English can be read" },
        supports: ["k1", "k2", "k3"], against: [],
        verdict: { zh: "这是证据最充分的结论：k1 说明旧读音，k3 说明词源，k2 说明诗人用的是有规律的声音。", en: "This is the best supported claim: k1 shows an old sound, k3 shows a shared origin, k2 shows regular sound patterns." }
      },
      {
        id: "B", text: { zh: "拼写完全随意，没有任何线索", en: "Spelling is random and gives no clues" },
        supports: ["k4"], against: ["k1", "k2", "k3"],
        verdict: { zh: "k4 说明拼写不统一，但这不等于没有线索。k1 到 k3 显示拼写和读音、词源是有联系的。", en: "k4 shows spelling varied, but that does not mean there are no clues. k1 to k3 show spelling is linked to sound and origin." }
      },
      {
        id: "C", text: { zh: "这段英语和今天完全不同，根本读不懂", en: "This English is totally different and cannot be read at all" },
        supports: [], against: ["k3", "k5"],
        verdict: { zh: "k5 说明今天的读者能懂一部分，k3 说明很多词还能认出来。", en: "k5 says today's readers can follow part of it, and k3 shows many words are still recognisable." }
      },
      {
        id: "D", text: { zh: "今天的拼写和 600 多年前一模一样", en: "Today's spelling is exactly the same as 600 years ago" },
        supports: [], against: ["k1", "k3", "k4"],
        verdict: { zh: "k1 和 k3 显示拼写和读音都变了。", en: "k1 and k3 show that both spelling and sound have changed." }
      }
    ],
    summary: {
      zh: "方法：先找拼写、词源和韵律的线索，再和现代形式比较，最后用多条线索检验结论。一条线索很少足以证明一个结论。",
      en: "Method: look for clues in spelling, origin and rhythm, compare them with modern forms, then test your claim against several clues. One clue rarely proves a claim."
    }
  };

  function draw(root, api) {
    window.CASE.render(root, api, DEF, ST, () => draw(root, api));
  }

  window.SCENES.scriptorium = {
    name: { zh: "抄写室", en: "Scriptorium" },
    blurb: { zh: "读 600 多年前的英文，用拼写和头韵找证据", en: "Read 600-year-old English and use spelling and alliteration as evidence" },
    theme: "scr",
    render: draw
  };
})();
