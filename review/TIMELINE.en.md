# Reading timeline and professional signature

[Português](TIMELINE.md) · [English](TIMELINE.en.md)

[Watch the scroll recording · 20 s](timeline.webm) · [Tests](timeline.json) · [Capture manifest](timeline-capture.json) · [Baseline daf82d1](https://github.com/alexandreninja/agentic-marketing-data-hub/tree/daf82d17255ad27a932167ee85e8f878e801a412)

This candidate awaits visual approval. The recording follows all eight chapters, returns to the third and reaches the end of the page. Both versions use the same chapter and viewport sizes. Click the images to enlarge them.

## Chapter 5

| Viewport | Before · daf82d1 | Candidate |
| --- | --- | --- |
| 1440 × 900 | ![Chapter 5 · 1440 × 900 · before](screenshots/before/timeline-desktop.png) | ![Chapter 5 · 1440 × 900 · now](screenshots/timeline-desktop.png) |
| 820 × 1100 | ![Chapter 5 · 820 × 1100 · before](screenshots/before/timeline-tablet.png) | ![Chapter 5 · 820 × 1100 · now](screenshots/timeline-tablet.png) |
| 390 × 844 | ![Chapter 5 · 390 × 844 · before](screenshots/before/timeline-mobile.png) | ![Chapter 5 · 390 × 844 · now](screenshots/timeline-mobile.png) |
| 320 × 720 | ![Chapter 5 · 320 × 720 · before](screenshots/before/timeline-narrow.png) | ![Chapter 5 · 320 × 720 · now](screenshots/timeline-narrow.png) |

Progress tracks page position from 0 to 100%. Each marker sits at the scroll fraction that places the section 12 px below the header. The three acts cover chapters 1–3, 4–6 and 7–8. Scrolling back reverses the highlights. Use Tab, Left, Right, Home or End to focus a chapter and Enter to open it. Escape dismisses the tooltip.

### How the estimate works

We use 200 words per minute in each language. The count includes headings and paragraphs in the eight chapters. Each sequence of letters or digits counts once, keeping internal hyphens and apostrophes within the word. Navigation, figures, optional notes and tools are excluded.

| Language | Total words | Total time | Left at the start of chapter 5 |
| --- | ---: | ---: | ---: |
| PT | 909 | 5 min | 412 words · 3 min |
| EN | 886 | 5 min | 394 words · 2 min |

After layout changes the portal measures the bottom of each word. As the page scrolls it counts words still below the reading line under the header. Minutes round up, with “< 1 min” for 1–199 words and zero after the text. Time can reach zero before page progress reaches 100%. The estimate stays still while the page is idle and makes no claim about actual reading.

## Footer

| Viewport | Before · daf82d1 | Candidate |
| --- | --- | --- |
| 1440 × 900 | ![Footer · 1440 × 900 · before](screenshots/before/signature-desktop.png) | ![Footer · 1440 × 900 · now](screenshots/signature-desktop.png) |
| 820 × 1100 | ![Footer · 820 × 1100 · before](screenshots/before/signature-tablet.png) | ![Footer · 820 × 1100 · now](screenshots/signature-tablet.png) |
| 390 × 844 | ![Footer · 390 × 844 · before](screenshots/before/signature-mobile.png) | ![Footer · 390 × 844 · now](screenshots/signature-mobile.png) |
| 320 × 720 | ![Footer · 320 × 720 · before](screenshots/before/signature-narrow.png) | ![Footer · 320 × 720 · now](screenshots/signature-narrow.png) |

The available width of the signature determines whether the four phrases share one line, form two pairs or stack in four lines. Separators appear only between phrases on the same line. The original portrait retains the SHA-256 recorded in the tests.

## Local verification

Playwright tested 39 widths per language from 320 to 1440 px in Chrome with emulated touch and orientation changes. Of the 25 files listed in the manifest, 23 retained their hashes. Only `index.html` and `index.en.html` changed. Evidence stays outside the distribution.

To repeat the comparison, extract the [baseline artifact](https://github.com/alexandreninja/agentic-marketing-data-hub/actions/runs/51102967300/artifacts/17565332714) into `../baseline` and use Playwright Chromium and FFmpeg.

```sh
npm ci
npm run build
npm test
node tests/timeline.mjs
node tests/timeline-evidence.mjs ../baseline ../capture
```
