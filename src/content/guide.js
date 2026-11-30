export const startHere =
  'This short guide covers how the stock market works, what it means to own a share, and the terms you will see when you open a brokerage account — including P/E and market cap. It is for general information only. It is not advice, and it is not a recommendation to buy or sell anything, or to open any particular type of account.';

export const disclaimer =
  'This guide is for general information only. It is not personal financial, investment, tax, or legal advice, and it is not a recommendation to buy, sell, or hold any security, or to open any particular type of account. Account rules, tax treatment, and market practices can change. If you are making investment or tax decisions, consider speaking with a qualified adviser. Past performance does not predict future results. You can lose money in the stock market, including all of what you invest.';

export const footer = 'Family Market News · A beginner’s guide · All times U.S. Eastern.';

export const glossaryNote =
  'A short glossary of words you will see on a brokerage screen and in market briefings. Examples below are hypothetical, for illustration only.';

export const resourcesIntro =
  'For official, plain-English background, see the SEC’s [Investor.gov](https://www.investor.gov/introduction-investing), [FINRA](https://www.finra.org/investors) investor education, and the [IRS](https://www.irs.gov/retirement-plans/traditional-and-roth-iras) page on traditional and Roth IRAs.';

export const resources = [
  {
    label: 'Investor.gov',
    href: 'https://www.investor.gov/introduction-investing',
    note: 'From the SEC',
  },
  {
    label: 'FINRA',
    href: 'https://www.finra.org/investors',
    note: 'Investor education',
  },
  {
    label: 'IRS',
    href: 'https://www.irs.gov/retirement-plans/traditional-and-roth-iras',
    note: 'Traditional and Roth IRAs',
  },
];

export const topics = [
  {
    slug: 'market',
    title: 'How the stock market works',
    summary: 'Exchanges, prices, hours, and the major indexes.',
    blocks: [
      { type: 'heading', text: 'A marketplace for shares' },
      {
        type: 'prose',
        text: 'The stock market is where people and institutions buy and sell shares of publicly traded companies. In the U.S., the two best-known exchanges are the New York Stock Exchange (NYSE) and Nasdaq. Exchanges are the venues that match buyers with sellers and publish prices.',
      },
      { type: 'heading', text: 'How prices are set' },
      {
        type: 'prose',
        text: 'Prices come from supply and demand. If more people want to buy a stock than sell it at the current price, the price tends to rise. If more want to sell than buy, the price tends to fall. Company news, earnings, the economy, interest rates, and overall investor sentiment can all change that balance.',
      },
      { type: 'heading', text: 'When the market is open' },
      {
        type: 'prose',
        text: 'Most U.S. stocks trade in a regular cash session from 9:30 a.m. to 4:00 p.m. Eastern, Monday through Friday, except market holidays. Some brokers also offer pre-market and after-hours trading, which is typically less active, with wider gaps between buy and sell prices.',
      },
      { type: 'heading', text: 'The major indexes' },
      {
        type: 'prose',
        text: 'An index summarizes how a group of stocks is doing. It is a scoreboard, not something you can buy directly — though many funds are built to track one.',
      },
      {
        type: 'rows',
        items: [
          {
            label: 'S&P 500',
            text: 'About 500 large U.S. companies, weighted mostly by size (market cap). Often used as a stand-in for the broad U.S. stock market.',
          },
          {
            label: 'Dow Jones',
            text: 'The Dow Jones Industrial Average tracks 30 large, well-known U.S. companies and is weighted by share price, not company size.',
          },
          {
            label: 'Nasdaq Composite',
            text: 'All stocks listed on the Nasdaq exchange, with a historically large share of technology companies.',
          },
        ],
      },
      { type: 'heading', text: 'Bull and bear markets' },
      {
        type: 'prose',
        text: 'A bull market is a period when prices are generally rising. A bear market is a period when prices are generally falling. A drop of 20% or more from a recent peak is a widely used rule of thumb for a bear market — a convention, not an official rule.',
      },
    ],
  },
  {
    slug: 'stocks',
    title: 'How an individual stock works',
    summary: 'Shares, dividends, order types, funds, and risk.',
    blocks: [
      { type: 'heading', text: 'Owning a share' },
      {
        type: 'prose',
        text: 'When you buy a share, you own a small piece of that company. If the company does well over time, the value of your share may rise — but it can also fall, and you can lose money, including all of what you invested.',
      },
      { type: 'heading', text: 'Earnings, dividends, and splits' },
      {
        type: 'prose',
        text: 'Companies report their earnings (profits) on a regular schedule, usually every quarter. Some also pay a dividend: a cash payment to shareholders, typically from profits. Dividends are not guaranteed and can be reduced or stopped. A stock split increases the number of shares and lowers the price of each share by about the same proportion, so your overall ownership stays the same. A 2-for-1 split, for example, turns one $100 share into two $50 shares.',
      },
      { type: 'heading', text: 'Market orders vs. limit orders' },
      {
        type: 'prose',
        text: 'When you are ready to buy or sell, you choose an order type. The two you will see first:',
      },
      {
        type: 'pair',
        items: [
          {
            title: 'Market order',
            text: 'Seeks to fill right away at the best available price. That price can move, especially in a fast or thinly traded market.',
          },
          {
            title: 'Limit order',
            text: 'Fills only at a price you set, or a better one. It may not fill at all if the market never reaches that price.',
          },
        ],
      },
      { type: 'heading', text: 'Single stocks, funds, and diversification' },
      {
        type: 'prose',
        text: 'A single stock ties your result to one company. An index fund or an exchange-traded fund (ETF) holds many stocks or other assets in one investment, which is one way to diversify — spreading your money so one company’s problems have less impact. Diversification reduces some risks; it does not eliminate the risk of loss.',
      },
      { type: 'heading', text: 'Time horizon and risk' },
      {
        type: 'prose',
        text: 'Stocks are typically a long-term investment because prices can swing sharply in the short run. Money you may need soon is generally a poor fit for the stock market. Past performance does not predict future results.',
      },
    ],
  },
];

export const glossary = [
  { id: 'share', term: 'Share', text: 'A single unit of ownership in a company.' },
  {
    id: 'ticker',
    term: 'Ticker',
    text: 'The short symbol used to identify a stock or fund, such as AAPL for Apple.',
  },
  {
    id: 'market-cap',
    term: 'Market cap',
    text: 'Short for market capitalization: the share price times the number of shares outstanding — a rough measure of a company’s size. Example: 100 million shares at $50 is a $5 billion market cap. Size labels are conventions, not official rules. Large-cap companies are often those worth about $10 billion or more; mid-cap, roughly $2 billion to $10 billion; small-cap, roughly $250 million to $2 billion. Smaller companies can be more volatile.',
  },
  {
    id: 'pe-ratio',
    term: 'P/E ratio',
    text: 'Price-to-earnings: the share price divided by earnings per share. It is a common (and imperfect) way to see how much investors are paying for each $1 of earnings. Example: a $50 stock with $2.50 of earnings per share has a P/E of 20 ($50 ÷ $2.50). A higher P/E can reflect higher growth expectations — or a more expensive stock. P/E can be misleading if earnings are temporarily depressed or negative, and it should not be used alone.',
  },
  {
    id: 'eps',
    term: 'EPS',
    text: 'Earnings per share: a company’s profit divided by the number of shares. It is the “E” in the P/E ratio.',
  },
  {
    id: 'dividend-yield',
    term: 'Dividend yield',
    text: 'The annual dividend per share divided by the current share price, shown as a percentage. Example: a $2 annual dividend on a $50 stock is a 4% yield. Yields change as the price or the dividend changes, and a high yield can be a warning if the dividend is at risk.',
  },
  {
    id: 'volume',
    term: 'Volume',
    text: 'How many shares traded in a given period, often one day. Unusually high volume can mean more interest or news.',
  },
  {
    id: 'week-range',
    term: '52-week high/low',
    text: 'The highest and lowest prices over the past 52 weeks — a quick look at the recent range. They are not predictions.',
  },
  {
    id: 'bid-ask',
    term: 'Bid / ask',
    text: 'The bid is the highest price a buyer is currently offering; the ask (or offer) is the lowest price a seller is asking. The difference is the spread. A market buy typically pays near the ask; a market sell typically receives near the bid.',
  },
  {
    id: 'etf',
    term: 'ETF',
    text: 'An exchange-traded fund: a basket of stocks or other assets that trades on an exchange throughout the day, like a stock.',
  },
  {
    id: 'index-fund',
    term: 'Index fund',
    text: 'A fund designed to track an index, such as the S&P 500, rather than trying to pick winners. Index funds can be mutual funds or ETFs.',
  },
  {
    id: 'beta',
    term: 'Beta / volatility',
    text: 'Volatility is how much a price tends to swing. Beta compares that movement with a benchmark, often the S&P 500. A beta of 1 has tended to move with the market; above 1, more than the market; below 1, less. Beta is based on past data and can change.',
  },
  {
    id: 'accounts',
    term: 'Brokerage vs. IRA / Roth',
    text: 'A taxable brokerage account is a standard account for buying stocks and funds. You can generally take money out at any time, and you may owe tax on dividends and on capital gains when you sell. A traditional IRA is a retirement account: contributions may be tax-deductible, and withdrawals in retirement are typically taxed as ordinary income. A Roth IRA is funded with money you have already paid tax on; qualified withdrawals in retirement are generally tax-free. Both IRAs have annual contribution limits, income rules, and usually a 10% additional tax on withdrawals before age 59½, with exceptions. For current rules, see the [IRS](https://www.irs.gov/retirement-plans/traditional-and-roth-iras).',
  },
  {
    id: 'capital-gains',
    term: 'Capital gains',
    text: 'The profit if you sell an investment for more than you paid (your cost basis). In a taxable account, gains on investments held one year or less are generally short-term and taxed like ordinary income; gains on investments held more than one year are generally long-term and often taxed at lower rates. Losses can sometimes offset gains. Tax rules are individual — this is not tax advice.',
  },
];

export const steps = [
  { id: 'purpose', text: 'Decide why you are investing and when you might need the money.' },
  {
    id: 'account',
    text: 'Choose an account type — a taxable brokerage account, a traditional IRA, a Roth IRA, or another account that fits your situation. Tax treatment differs, and the right choice depends on you.',
  },
  {
    id: 'broker',
    text: 'Pick a reputable broker, read the fees, and complete the application and identity checks.',
  },
  { id: 'fund', text: 'Fund the account and confirm the money is available to trade.' },
  {
    id: 'orders',
    text: 'Learn the broker’s order ticket — especially the difference between a market order and a limit order — before you place a first trade.',
  },
  {
    id: 'start-small',
    text: 'Consider starting simply, and avoid putting in money you cannot afford to lose or may need soon.',
  },
  {
    id: 'advice',
    text: 'If you are unsure, consider speaking with a qualified financial adviser or tax professional.',
  },
];
