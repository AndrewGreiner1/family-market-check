# Family Market

A small static site for a family of everyday investors. **Learn** is a plain-English guide for someone opening a first brokerage account. **Briefings** is a feed of morning notes and evening recaps, newest first.

Nothing on the site is financial, tax, or legal advice. It is general information. You can lose money in the stock market.

The look follows the family emails: a dark header, white cards, and small uppercase section labels. Links use short names such as CNBC or Investor.gov. A raw web address is never shown as the link text.

## Run it on your computer

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the address Vite prints (usually `http://127.0.0.1:5173`). The app uses hash routes, so a briefing looks like `http://127.0.0.1:5173/#/briefings/2026-11-30-morning`.

On a phone-sized screen, use the browser’s device mode, or run `npm run dev -- --host` and open the Network address from a phone on the same Wi-Fi.

```bash
npm run check   # confirms the guide and briefing files
npm run build   # writes the site into dist/
npm run preview # serves dist/ at http://127.0.0.1:4173
```

Checklist ticks are saved in the browser with `localStorage`. They stay on that phone or computer and are not sent anywhere.

## What’s in the app

**Learn**

- How the stock market works
- How an individual stock works
- Taxes and investing in the U.S., with IRS links on any dollar figure
- IRAs and retirement accounts, including a teaching order that is not a personal plan
- Key terms, including P/E and market cap, with a search box
- First steps before you buy, with tick boxes
- Official sources: Investor.gov, FINRA, and the IRS
- The guide’s disclaimer

Guide text lives in `src/content/guide.js`. It follows the beginner’s guide and does not add statistics.

**Briefings**

- A feed labeled Morning or Evening, with the date, newest first. The top card is larger and shows that note’s full bottom line. Older notes stay in the smaller cards.
- On the same date, the evening recap is listed above the morning note
- A reader for each briefing
- A Sample label when the file says `"sample": true`
- “Not financial advice and not a recommendation to buy or sell.” on every stock idea

There is no account and no server. The site is HTML, CSS, and JavaScript produced by Vite.

## Add a briefing

Put one JSON file in **`content/briefings/`**. The app loads every `*.json` file in that folder at build time. You do not edit a list. A file whose name starts with `_` is ignored, so a draft can live there until you rename it.

### File name

```text
content/briefings/YYYY-MM-DD-morning.json
content/briefings/YYYY-MM-DD-evening.json
```

Examples: `2026-11-30-morning.json`, `2026-12-01-evening.json`.

The `date` and `session` inside the file must match the name. `session` is only `morning` or `evening`. The `title` can still say “Midday” or anything else you want readers to see. The Nov. 30, 2026 file is the morning edition; its headline stays “Midday Briefing” because that is what the original note says.

### Rules for the writing

- Do not invent prices, moves, or other market figures. If you do not have a number, leave it out.
- If a figure is only an illustration, say so in the sentence.
- Set `"sample": true` on a practice file. The feed and the reader then show **Sample**. The included Nov. 30, 2026 note is a sample and must stay marked that way.
- A real note uses `"sample": false` or leaves `sample` out.
- Every link in running text is written `[Short name](https://...)`. The name is what people see. Never paste a bare `https://` address into a sentence.
- Link names stay short (CNBC, BLS, View on X). They are not the address itself.
- Use `https://` links only.
- An **ideas** block has to include a disclaimer that says the ideas are not advice. The app also prints that line on each idea, so a ticker is never shown alone.

`npm run check` enforces the file name, the required fields, the advice disclaimer, and the link style. The GitHub Pages workflow runs that check before it publishes.

### Fields

| Field | Required | What it is |
| --- | --- | --- |
| `date` | yes | `YYYY-MM-DD`. Must match the file name. |
| `session` | yes | `morning` or `evening`. Must match the file name. |
| `title` | yes | Headline in the reader. |
| `kicker` | no | Line under the headline, such as the as-of time. |
| `sample` | no | `true` or `false`. `true` shows a Sample label. |
| `bottomLine` | yes | The opening summary. Also used as the feed excerpt. |
| `sections` | yes | Array of sections, in the order they should appear. May be empty. |
| `disclaimer` | yes | Must say the note is not advice. Printed at the bottom. |
| `footer` | no | Smaller line under the disclaimer. |

Each section is `{ "title": "Key numbers", "blocks": [ ... ] }`. `title` is optional. Blocks are drawn in order.

### Block types

`note` — smaller intro under a section title.

```json
{ "type": "note", "text": "Intraday snapshots from [Yahoo Finance](https://finance.yahoo.com/quote/%5EGSPC/)." }
```

`prose` — a normal paragraph.

```json
{ "type": "prose", "text": "One paragraph of the note." }
```

`sources` — a smaller source line.

```json
{ "type": "sources", "text": "Sources: [BLS](https://www.bls.gov/) · [CNBC](https://www.cnbc.com/)" }
```

`label` — a small uppercase label inside a section, such as “Indexes”.

```json
{ "type": "label", "text": "Indexes" }
```

`heading` — a bold subheading.

```json
{ "type": "heading", "text": "How prices are set" }
```

`stats` — the key-number tiles. `tone` colors the change line: `up` green, `down` red, `neutral` dark, `muted` gray. Put the plus or minus in `change` so the move is not carried by color alone.

```json
{
  "type": "stats",
  "items": [
    {
      "label": "S&P 500",
      "value": "PRICE",
      "change": "CHANGE",
      "tone": "up",
      "note": "Time and source, with a [named link](https://example.com/source) if you have one"
    }
  ]
}
```

`rows` — a date or a term, then a paragraph. Used for calendars.

```json
{
  "type": "rows",
  "items": [{ "label": "Fri 12/4", "text": "What happens that day." }]
}
```

`pair` — two side-by-side explanations on a wide screen, stacked on a phone.

```json
{
  "type": "pair",
  "items": [
    { "title": "Market order", "text": "What it does." },
    { "title": "Limit order", "text": "What it does." }
  ]
}
```

`stories` — headline plus paragraph, not boxed.

```json
{
  "type": "stories",
  "items": [
    { "title": "Headline", "text": "The paragraph. [CNBC](https://example.com/story)" }
  ]
}
```

`cards` — boxed notes, such as a firm outlook or a post. `meta` is the gray text after the title. `links` are extra lines under the paragraph, each with a short label.

```json
{
  "type": "cards",
  "items": [
    {
      "title": "Analyst name",
      "meta": "@handle",
      "text": "What they said, paraphrased.",
      "links": [{ "label": "View on X", "href": "https://x.com/example/status/1" }]
    }
  ]
}
```

`ideas` — a stock or fund to research. `ticker` is optional. `disclaimer` is required.

```json
{
  "type": "ideas",
  "disclaimer": "These are ideas to research, not personal financial advice, and not recommendations to buy or sell any stock.",
  "items": [
    {
      "ticker": "TICKER",
      "title": "Company name — why it is on the list",
      "text": "What happened, and where you read it. [Source name](https://example.com/story)"
    }
  ]
}
```

The `PRICE`, `CHANGE`, `TICKER`, and `example.com` snippets above are a blank pattern for the file format. They are not a briefing and they are not market data. Do not copy them into `content/briefings/` as if they were a real note.

### Smallest real file

This is enough for the feed and the reader. Replace the summary with what you actually have. Leave `sections` empty until you add blocks.

```json
{
  "date": "2026-12-01",
  "session": "evening",
  "title": "Evening recap",
  "kicker": "After the close · All times U.S. Eastern",
  "sample": false,
  "bottomLine": "Write the summary here, using only figures you checked.",
  "sections": [],
  "disclaimer": "This briefing is for general information only. It is not personal financial, investment, tax, or legal advice, and it is not a recommendation to buy, sell, or hold any security.",
  "footer": "All times U.S. Eastern."
}
```

Save that object as `content/briefings/2026-12-01-evening.json` only when the summary is real. Then commit it. After it lands on `main`, the Pages workflow below republishes the site.

## Publish with GitHub Pages

The workflow is `.github/workflows/pages.yml`. It installs dependencies, runs `npm run check`, builds the site, and deploys the `dist/` folder. It runs on every push to `main`, and you can run it by hand from the Actions tab.

Turn it on once:

1. Merge this project to the `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**. Do not choose “Deploy from a branch”.
4. Open the **Actions** tab. The “Deploy GitHub Pages” workflow should run. You can also choose that workflow and press **Run workflow**.
5. When the deploy job finishes, the site address is on the workflow run and under **Settings → Pages**.

For this repository the address is:

```text
https://andrewgreiner1.github.io/family-market-check/
```

The app uses a relative asset path and hash routes (`/#/learn`, `/#/briefings`), so it works from that project address without extra server rules.

The published site is public. Checklist ticks still stay in each visitor’s browser.

To publish a new briefing, commit its JSON file to `main` (a pull request is fine). You do not edit the workflow or add the file to an index. When the action goes green, the new note is at the top of the feed.
