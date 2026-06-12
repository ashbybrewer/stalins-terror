# Stalin's Terror

*Wing I · Empires & Crowns · The War Room Atlas · 1929–1953*

**[▶ Open the live visualization](https://ashbybrewer.github.io/stalins-terror/)**

The purge years in oxblood and gold — NKVD archival arrest and execution figures, wave by wave.

## What you're looking at

A Soviet-constructivist instrument tracking the machinery of the Terror: arrests, executions, and Gulag population from the NKVD's own archival series, wave by wave — collectivization, the Kirov pretext, the Yezhovshchina, the postwar tightening, the Doctors' Plot. The aesthetic is the propaganda poster's; the numbers are the archive's.

## How to explore

Drag the year slider to move through the waves. Panels break down arrests and executions by period; event flags mark the pretexts and purges.

## Sourced vs. modeled

Every figure on the board is labeled for what it is. Archival and census-derived numbers carry **SOURCED**; constructed indices, interpolations, and forecasts carry **MODELED**. The line is never blurred.

## Build

The entire piece is one self-contained `index.html` — React 18 and all data inlined, only fonts load from a CDN. No servers, no API keys, no install. Open it anywhere, it runs forever.

The original JSX source lives in `src/`. To rebuild from source, use the esbuild pipeline in [war-room-atlas](https://github.com/ashbybrewer/war-room-atlas):

```
node build/build.mjs src/<file>.jsx
```

## Authorship

Designed and directed by **William Brewer** (Nashville, Tennessee). Built in collaboration with AI (Anthropic's Claude). The research direction, historical judgment, error-catching, and product decisions are the human contribution — the framing says so honestly, because that honesty is the point.

Part of [**The War Room Atlas**](https://github.com/ashbybrewer/war-room-atlas) — interactive instruments for reading power.

Licensed MIT — free to use, adapt, and teach with.
