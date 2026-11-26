[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/0xrifai/makefun-news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/0xrifai/makefun-news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

# One Day in Print — Thursday 26 November 2026

Entry for the [make.fun bounty news-image-20261126](https://make.fun/bounty/news-image-20261126):
sum up Thursday 26 November 2026's world news in a single image.

`main.ts` (Node 22+, standard library only, offline, deterministic) copies the
front page in `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` (default
`/output`). The page is a broadsheet drawn as HTML/CSS and screenshotted once
with headless Chromium; the checked-in PNG is the entry, and `render.html`
in this repo is the source that produced it, so the picture can be inspected
and rebuilt.

## The page

One dense newspaper front page, built to stay legible at 300 px across: a
masthead naming **Thursday 26 November 2026** twice, six lead stories with
illustrated panels, a markets strip, and 34 more stories in two columns —
**40 stories across 10 regions** (North America, South America, Europe, the
Middle East, Africa, East Asia, South Asia, South-East Asia, the Pacific, and
space/science). Every story below happened, or was first reported, on
Thursday 26 November 2026.

### The six leads

1. **US proposes tariffs on 14 trading partners** — Washington's Section 301
   plan names China, the EU, Japan, India and ten more; India faces 25%,
   Japan 15%. Brussels rejects the premise, Brazil calls it unacceptable.
2. **Cairo fuel tanker fire kills at least 31** — a tanker overturns and
   bursts into flames on the capital's ring road; 21 more hurt.
3. **Houthis strike Saudi ports and the Ras Tanura refinery** — missiles and
   drones over Riyadh; a wealth-fund tower hit, 11 injured; oil up over 2%.
4. **Macy's 100th Thanksgiving parade postponed** — a storm moves the
   centenary parade off Thanksgiving for the first time ever, to Saturday.
5. **Ukraine hits Russian airbase; Kyiv hit by missiles** — five jets damaged
   at Savasleyka; Russia strikes a Kyiv shopping centre with ballistic
   missiles.
6. **Kim orders wider tactical nuclear deployment** — North Korea's leader
   inspects nuclear plants and warns that denying its nuclear status means war.

### The rest of the day (34 stories)

7. AI sell-off pushes the Nasdaq near bear market · 8. US tells citizens to
leave Iran as war fears grow · 9. First Pakistani astronaut reaches China's
Tiangong station · 10. Israeli judges urge dropping Netanyahu's bribery case ·
11. Israeli strikes in Gaza kill a Hamas security chief · 12. Jensen Huang
returns as Nvidia chief · 13. FCC clears SpaceX to launch up to a million
satellites · 14. China investigates Shanghai party chief Chen Jining ·
15. Leaked data put Russian war dead near 490,000 · 16. King tides flood
California's coast · 17. Spain votes Sunday with the right favoured ·
18. EU leaders meet on a €2 trillion budget · 19. Bank of Korea lifts its
rate to 3.25% · 20. UK energy bills to rise 26% in January · 21. Huawei
found guilty of stealing US trade secrets · 22. Sudan drone strikes kill at
least 15 in Blue Nile · 23. Hong Kong marks a year since the fire that
killed 168 · 24. Hera images show the crater on asteroid Dimorphos ·
25. Indonesia gold-mine flood kills at least 13 on Java · 26. Australia and
the Solomon Islands sign a security treaty · 27. Colombia frees 76
supermarket hostages in Cartagena · 28. UK sends convicted refugees to
Eswatini · 29. Bangladesh garment workers protest the minimum wage; 140
factories shut · 30. US-backed group strikes a deal for Lukoil's overseas
assets · 31. Asian shares rebound — Taiwan up about 3% · 32. Nearly 2,000
migrants reach the Canary Islands in a day · 33. UN warns aid cuts may raise
HIV infections · 34. Gukesh v Sindarov, Game 3: the chess title match level
at 1–1 · 35. India marks 18 years since the 26/11 Mumbai attacks ·
36. Puerto Rico's top court cancels the Luma power contract · 37. Poland to
create a no-fly zone near the Ukraine border · 38. Nigeria seizes a $227m
meth lab and arrests five Mexicans · 39. Liverpool beat Club Brugge 3–0 in
the Champions League · 40. Jennifer Barreto of Puerto Rico wins Miss
Universe 2026.

Markets strip: S&P 500 −0.25% · Nasdaq near bear market · Brent $91.19 ·
Nikkei +1.55% · Taiwan +3% · Kospi leads Asia's rebound · gold steadies.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `entry.png` to `out/entry.png` — a 1024×1024 PNG under 1 MiB.
No network, no clock, no randomness: every run writes the same bytes.

## Sources

Stories were checked against same-day reporting (BBC, The Guardian, Al
Jazeera, CNBC, Reuters via aggregators, and the 26 November 2026 day pages)
before the page was drawn. Figures are as reported that day: 31 dead in
Cairo, 14 tariff partners, five jets at Savasleyka, 1,990 Canary arrivals,
76 hostages freed, 166 dead in the 2008 Mumbai attacks.
