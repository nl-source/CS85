# 时间的证据 · Evidence of Time

CS85 Fall 2026 final project prototype. A bilingual (中文 / English) browser game in three rooms:

- **抄写室 Scriptorium**: Middle English spelling, alliteration and word origins as evidence.
- **博物馆 Museum**: dating real paintings from materials, place and visual clues. Works come from the Harvard Art Museums API.
- **天文台 Observatory**: deciding what makes a star blink (planet, binary, starspot, noise) from the shape, period and depth of a light curve.

Every room is one case: a brief and learning goal, clues you choose to examine, a claim you choose, and a method note. The game shows what your evidence supports and what it does not.

## Run it locally

```bash
cd web
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly from the file system will not load the museum data (browsers block `fetch` on `file://`), so use a local server.

## Museum data (Harvard Art Museums)

The museum room reads `web/data/works.json` and `web/images/`. Create them with the fetch script on your own computer. Do not commit your key.

```bash
export HARVARD_API_KEY=your_key_here   # from your Harvard Art Museums API account
python3 tools/fetch_harvard.py          # run from the repository root
```

The script writes `web/data/works.json` and `web/images/*.jpg`. Check each work's copyright line before you publish the images. Harvard's terms of use for images apply, so credit the museum on any public version.

## Deploy

The site is static. Any static host works, for example GitHub Pages (serve the `web/` folder) or Vercel (set the output directory to `web`).

## Notes

- Observatory light curves are simulated. Real TESS data (MAST) can replace them later.
- Middle English quotations are from the public-domain opening lines of Chaucer and *Sir Gawain and the Green Knight*.
- Art history works are real Harvard records once the fetch script has run; no drawings stand in for them.
