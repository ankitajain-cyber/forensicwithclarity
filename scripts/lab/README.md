# The promissory note on the document bench

`sheet.mjs` paints the two pictures in `public/lab/` that the document bench reads. It is not part of the site build. Run it only to change the note.

```
node scripts/lab/sheet.mjs <font folder>
```

The folder holds `la-belle-aurore.woff2` and `nothing-you-could-do.woff2` (SIL Open Font License, from the `@fontsource` packages). The fonts themselves are not published.

- `ink.webp`: red is the first ink, green the second ink, blue the printed form.
- `relief.webp`: red is the height of the paper, green the trace of the erased figure, blue the watermark.

The places that the bench checks are listed in `src/instruments/sheet.ts`. Change them together.

`pad.mjs` paints the day book page and `packets.mjs` the sealed packets of the case "The locked shop" into `public/case/`. Both take the same font folder.
