# Priyanka, vol. 1

My portfolio, drawn as a black-and-white manga with one red spot colour.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static production build
```

## Where things live

| What | File |
| --- | --- |
| All copy, including the jokes (bubble lines, tickers, panel asides) | `src/content.ts` |
| Page structure | `src/app/page.tsx` |
| Styles and colour tokens | `src/app/globals.css` |
| Illustrations | `src/assets/art/*.webp`, placed in `src/app/page.tsx` via `src/components/Art.tsx` |
| Hanko "PG" logo | `src/components/Hanko.tsx` and `src/app/icon.svg` (favicon) |
| Speech bubble that cycles lines | `src/components/SpeechBubble.tsx` |
| Joke tickers | `src/components/Ticker.tsx` |
| "Center the div" toy | `src/components/CenterTheDiv.tsx` |
| Résumé download | `public/Priyanka_Ghansela_Resume.pdf` |

## Illustrations

The panels are AI-generated manga illustrations made from a photo. They were cropped
out of the original grids, converted to pure greyscale, contrast-normalised, sharpened
and upscaled 1.5x.

| File | Used in |
| --- | --- |
| `cover.webp` | Cover |
| `chin.webp` | Chapter 1, with the thought bubble |
| `laugh.webp` | Finale |

To swap one, replace the file with the same name (portrait orientation, at least
1200px wide for sharp results on retina screens). Next.js serves resized WebP/AVIF
versions automatically.
