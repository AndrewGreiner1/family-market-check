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
  {
    slug: 'taxes',
    title: 'Taxes and investing',
    summary: 'Capital gains, dividends, wash sales, and the tax forms.',
    notice:
      'This is general information about U.S. rules. It is not tax advice or financial advice, and it is not a recommendation to buy, sell, or hold anything. Where a dollar figure appears, the year and the IRS page are named with it. Talk with a qualified tax professional before you act.',
    related: [{ to: '/learn/retirement', label: 'IRAs and retirement accounts' }],
    blocks: [
      { type: 'heading', text: 'Short-term and long-term capital gains' },
      {
        type: 'prose',
        text: 'A capital gain is the profit when you sell an investment for more than your basis. A capital loss is the reverse. In a taxable account, that result is what can show up on your tax return for the year you sell.',
      },
      {
        type: 'prose',
        text: 'The IRS sorts gains and losses by how long you held the investment. If you held it for more than one year, it is generally long-term. If you held it for one year or less, it is generally short-term. You usually count from the day after you acquired it through the day you sold it. [IRS: capital gains](https://www.irs.gov/taxtopics/tc409)',
      },
      {
        type: 'prose',
        text: 'Short-term gains are taxed like ordinary income. A net long-term gain is often taxed at lower rates than ordinary income. Those rates depend on your taxable income, and the income cutoffs change by year. This page does not list the bracket amounts. Use the IRS page for the year you are filing.',
      },
      { type: 'heading', text: 'Qualified and ordinary dividends' },
      {
        type: 'prose',
        text: 'A dividend is a payment from a company, or from a fund, to its owners. Taxable dividends are ordinary income. Qualified dividends are a subset of ordinary dividends that can be taxed at the lower long-term capital-gain rates. The payer is supposed to mark the qualified amount on Form 1099-DIV. [IRS: dividends](https://www.irs.gov/taxtopics/tc404)',
      },
      {
        type: 'prose',
        text: 'The box on the form is not the whole test. For common stock, you generally must have held the shares for more than 60 days during the 121-day period that starts 60 days before the ex-dividend date. Count the day you sold, not the day you bought. [IRS: Publication 550](https://www.irs.gov/publications/p550)',
      },
      { type: 'heading', text: 'Cost basis' },
      {
        type: 'prose',
        text: 'Basis is the starting number for the gain or loss. For something you bought, it is generally what it cost you. A gift or an inheritance can use a different basis. Reinvested dividends and some fees can change it too. Your broker often tracks basis for covered shares and reports it, but you are still responsible for the number on your return. [IRS: cost basis](https://www.irs.gov/taxtopics/tc703)',
      },
      { type: 'heading', text: 'Realized and unrealized' },
      {
        type: 'rows',
        items: [
          {
            label: 'Unrealized',
            text: 'The price has moved, and you still hold the investment. That paper gain or loss is not, by itself, a sale. In a taxable account you generally do not owe tax just because the quote changed.',
          },
          {
            label: 'Realized',
            text: 'You sold, or otherwise disposed of, the investment. The difference between what you received and your basis is a gain or a loss for that tax year.',
          },
        ],
      },
      { type: 'heading', text: 'Tax-loss harvesting and the wash-sale rule' },
      {
        type: 'prose',
        text: 'Tax-loss harvesting means selling an investment that is down so the realized loss can offset realized gains, and sometimes a limited amount of ordinary income. It is a tax idea people discuss. It is not, by itself, a reason to sell, and it is not advice to do so.',
      },
      {
        type: 'prose',
        text: 'A wash sale blocks the deduction when you sell stock or securities at a loss and, within 30 days before or after that sale, you buy substantially identical stock or securities. The disallowed loss is generally added to the basis of the new shares. Buying the replacement in an IRA can disallow the loss too. You cannot deduct the loss just because the form left it off. [IRS: wash sales](https://www.irs.gov/instructions/i1040sd)',
      },
      { type: 'heading', text: 'The forms you get' },
      {
        type: 'rows',
        items: [
          {
            label: '1099-B',
            text: 'Brokers use Form 1099-B to report sales of stocks and other securities, including the proceeds and, often, the basis. [IRS: Form 1099-B](https://www.irs.gov/forms-pubs/about-form-1099-b)',
          },
          {
            label: '1099-DIV',
            text: 'Form 1099-DIV reports dividends and distributions. Ordinary dividends and the amount that is qualified are listed separately. [IRS: Form 1099-DIV](https://www.irs.gov/forms-pubs/about-form-1099-div)',
          },
        ],
      },
      {
        type: 'prose',
        text: 'These forms are information for your return. They are not a bill, and they are not a complete picture if you have more than one account.',
      },
      { type: 'heading', text: 'Taxable account or retirement account' },
      {
        type: 'prose',
        text: 'In a taxable brokerage account, dividends and realized gains can be taxed in the year they happen. You can usually take money out without a retirement-account penalty. You may still owe tax on what you earned.',
      },
      {
        type: 'prose',
        text: 'Inside a traditional IRA or a pre-tax workplace plan, you generally do not pay tax each year on dividends and gains inside the account. Withdrawals later are typically taxed as ordinary income. A Roth is funded with money that has already been taxed, and qualified withdrawals are generally tax-free. Those accounts have their own withdrawal rules, covered in the retirement section.',
      },
      { type: 'heading', text: 'Talk with a tax professional' },
      {
        type: 'prose',
        text: 'Filing status, income, and the type of account change the result. A qualified tax professional can apply the rules to you. This page cannot.',
      },
    ],
  },
  {
    slug: 'retirement',
    title: 'IRAs and retirement accounts',
    summary: 'Traditional and Roth IRAs, workplace plans, and a teaching order.',
    notice:
      'This is general information about U.S. rules. It is not tax advice or financial advice, and it is not a recommendation to open an account or to contribute any amount. Where a dollar figure appears, the year and the IRS page are named with it. Talk with a qualified tax professional before you act.',
    related: [{ to: '/learn/taxes', label: 'Taxes and investing' }],
    blocks: [
      { type: 'heading', text: 'Traditional IRA and Roth IRA' },
      {
        type: 'prose',
        text: 'Both are individual retirement accounts. The plain difference is when the money is taxed. You can read the IRS overview here: [IRS: traditional and Roth IRAs](https://www.irs.gov/retirement-plans/traditional-and-roth-iras).',
      },
      {
        type: 'rows',
        items: [
          {
            label: 'Traditional',
            text: 'Contributions may be tax-deductible. Growth inside the account is not taxed each year. Withdrawals in retirement are typically taxed as ordinary income. The deduction can phase out if you, or your spouse, is covered by a retirement plan at work.',
          },
          {
            label: 'Roth',
            text: 'You contribute money you have already paid tax on. Qualified withdrawals in retirement are generally tax-free. Your income can limit or block a Roth IRA contribution for the year.',
          },
        ],
      },
      {
        type: 'prose',
        text: 'For 2026, the IRS says contributions to all of your traditional IRAs and Roth IRAs together can’t be more than $7,500 ($8,600 if you are age 50 or older), or your taxable compensation for the year if that is less. Rollovers do not count toward that limit. [IRS: IRA limits](https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-ira-contribution-limits)',
      },
      {
        type: 'prose',
        text: 'For 2026, the IRS phases out Roth IRA contributions between $153,000 and $168,000 for single filers and heads of household, and between $242,000 and $252,000 for married couples filing jointly. For a married person filing separately, the range remains $0 to $10,000. Those ranges are from the IRS announcement of the following year’s adjustments, IR-2026-136. [IRS: retirement limits](https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500)',
      },
      { type: 'label', text: '2026 traditional IRA deduction phase-out' },
      {
        type: 'note',
        text: 'These ranges apply when you, or in one case your spouse, are covered by a workplace retirement plan. If neither of you is covered, the IRS says the phase-out does not apply. Same source as the Roth ranges above, IR-2026-136.',
      },
      {
        type: 'rows',
        items: [
          { label: 'Single, covered at work', text: '$81,000 to $91,000.' },
          { label: 'Married filing jointly, you are covered', text: '$129,000 to $149,000.' },
          { label: 'You are not covered, your spouse is', text: '$242,000 to $252,000.' },
          { label: 'Married filing separately, you are covered', text: '$0 to $10,000.' },
        ],
      },
      { type: 'heading', text: 'Early withdrawals' },
      {
        type: 'prose',
        text: 'You can take money from a traditional IRA, but a 10% additional tax generally applies if you do it before age 59½. That tax is on top of ordinary income tax on the taxable part. Exceptions exist, and they are specific. Publication 590-B is the IRS explanation for IRA distributions. [IRS: IRA distributions](https://www.irs.gov/publications/p590b)',
      },
      { type: 'heading', text: '401(k), 403(b), and an employer match' },
      {
        type: 'prose',
        text: 'A 401(k) is a workplace retirement plan common at private employers. A 403(b) is a similar plan often used by public schools and many nonprofits. You choose how much of your pay to contribute, and the plan’s rules can be stricter than the IRS limit.',
      },
      {
        type: 'prose',
        text: 'For 2026, the employee elective deferral limit for 401(k), 403(b), governmental 457, and the federal Thrift Savings Plan is $24,500. Plans may allow an extra catch-up contribution for people age 50 or older. The IRS page has those catch-up amounts. [IRS: 401(k) limits](https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits)',
      },
      {
        type: 'prose',
        text: 'Some employers add money when you contribute. That is a match. The plan document says whether there is one and how it is calculated. There is no single match that every job offers. A match is pay you receive only if you contribute enough to earn it.',
      },
      { type: 'heading', text: 'Roth 401(k)' },
      {
        type: 'prose',
        text: 'Some workplace plans let you designate contributions as Roth. You pay tax on that money now. A qualified withdrawal from the designated Roth account is generally tax-free. It is not a Roth IRA. It lives inside the workplace plan and uses that plan’s deferral limit, not the separate IRA limit. The employer match is not automatically Roth money. Ask the plan how the match is taxed.',
      },
      { type: 'heading', text: 'Rollovers' },
      {
        type: 'prose',
        text: 'A rollover moves retirement money from one eligible account to another, such as from a 401(k) to an IRA after you leave a job. A direct rollover or a trustee-to-trustee transfer goes between the institutions. If the payment is made out to you instead, you generally have 60 days to complete the rollover. A workplace plan must withhold 20% when it pays you directly, so rolling over the full amount means replacing the withheld part from other money. [IRS: rollovers](https://www.irs.gov/retirement-plans/plan-participant-employee/rollovers-of-retirement-plan-and-ira-distributions)',
      },
      { type: 'heading', text: 'Required minimum distributions' },
      {
        type: 'prose',
        text: 'You generally cannot leave traditional IRA or workplace-plan money untouched forever. The IRS says you generally have to start withdrawals when you reach age 73. The first one can often wait until April 1 of the following year. Later ones are due by December 31. Roth IRAs, and designated Roth accounts in a 401(k) or 403(b), do not require withdrawals while the owner is alive. Beneficiaries follow different rules. [IRS: RMDs](https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-required-minimum-distributions-rmds)',
      },
      { type: 'heading', text: 'Which account first' },
      {
        type: 'prose',
        text: 'What follows is a teaching order used in plain-English classes. It is not a plan for you. A job without a match, a high-interest debt, or money you need sooner can change it.',
      },
      {
        type: 'rows',
        items: [
          {
            label: '1. The match',
            text: 'If a workplace plan offers a match, this order puts contributing enough to receive the full match first. The match is pay tied to your contribution.',
          },
          {
            label: '2. An IRA',
            text: 'Next, a traditional IRA or a Roth IRA, if you are allowed to contribute and one of them fits how you want the money taxed.',
          },
          {
            label: '3. More at work',
            text: 'Then more in the 401(k) or 403(b), up to the plan’s rules and the IRS deferral limit.',
          },
          {
            label: '4. A taxable account',
            text: 'A regular brokerage account is the place for investing outside those retirement accounts, including money you may need before retirement age.',
          },
        ],
      },
      { type: 'heading', text: 'Talk with a tax professional' },
      {
        type: 'prose',
        text: 'Contribution limits, income phase-outs, and withdrawal rules are personal. A qualified tax professional, or the plan administrator, can apply them to you. This page cannot.',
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
  {
    id: 'cost-basis',
    term: 'Cost basis',
    text: 'The starting number for a gain or loss, generally what you paid for an investment you bought. Gifts, inheritances, and reinvested dividends can change it. This is not tax advice. [IRS: cost basis](https://www.irs.gov/taxtopics/tc703)',
  },
  {
    id: 'realized-gain',
    term: 'Realized gain',
    text: 'A gain that counts because you sold or otherwise disposed of the investment. In a taxable account it can be taxed in that year. This is not tax advice.',
  },
  {
    id: 'unrealized-gain',
    term: 'Unrealized gain',
    text: 'A paper gain. The price is higher than your basis, and you still hold the investment. You generally do not owe tax on it just because the quote changed.',
  },
  {
    id: 'qualified-dividend',
    term: 'Qualified dividend',
    text: 'An ordinary dividend that can be taxed at the lower long-term capital-gain rates if you meet the IRS holding test. The payer reports a figure on Form 1099-DIV. This is not tax advice. [IRS: dividends](https://www.irs.gov/taxtopics/tc404)',
  },
  {
    id: 'ordinary-dividend',
    term: 'Ordinary dividend',
    text: 'A taxable dividend. Qualified dividends are a subset of ordinary dividends. Both can appear on Form 1099-DIV. This is not tax advice.',
  },
  {
    id: 'wash-sale',
    term: 'Wash sale',
    text: 'Selling stock or securities at a loss and buying substantially identical ones within 30 days before or after the sale. You generally cannot deduct that loss. This is not tax advice. [IRS: wash sales](https://www.irs.gov/instructions/i1040sd)',
  },
  {
    id: 'tax-loss-harvesting',
    term: 'Tax-loss harvesting',
    text: 'Selling an investment that is down so the realized loss can offset gains. A wash sale can disallow the loss. It is a tax idea, not advice to sell.',
  },
  {
    id: 'form-1099-b',
    term: 'Form 1099-B',
    text: 'The form a broker uses to report sales of stocks and other securities, including proceeds and often the basis. [IRS: Form 1099-B](https://www.irs.gov/forms-pubs/about-form-1099-b)',
  },
  {
    id: 'form-1099-div',
    term: 'Form 1099-DIV',
    text: 'The form that reports dividends and distributions, including ordinary dividends and the amount that is qualified. [IRS: Form 1099-DIV](https://www.irs.gov/forms-pubs/about-form-1099-div)',
  },
  {
    id: 'traditional-ira',
    term: 'Traditional IRA',
    text: 'An individual retirement account. Contributions may be deductible. Withdrawals in retirement are typically taxed as ordinary income. Yearly dollar limits are on the IRS page. This is not tax advice. [IRS: IRA limits](https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-ira-contribution-limits)',
  },
  {
    id: 'roth-ira',
    term: 'Roth IRA',
    text: 'An individual retirement account funded with money you have already paid tax on. Qualified withdrawals are generally tax-free. Income can limit the contribution. This is not tax advice. [IRS: traditional and Roth IRAs](https://www.irs.gov/retirement-plans/traditional-and-roth-iras)',
  },
  {
    id: '401k',
    term: '401(k)',
    text: 'A workplace retirement plan common at private employers. You contribute from your pay, up to an IRS limit that changes by year. Some plans offer a match. This is not tax advice. [IRS: 401(k) limits](https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits)',
  },
  {
    id: '403b',
    term: '403(b)',
    text: 'A workplace retirement plan often used by public schools and many nonprofits. Employee deferrals share the same IRS limit as a 401(k). This is not tax advice.',
  },
  {
    id: 'employer-match',
    term: 'Employer match',
    text: 'Money an employer adds when you contribute to a workplace plan. The plan sets the formula. There is no single match that every job offers.',
  },
  {
    id: 'roth-401k',
    term: 'Roth 401(k)',
    text: 'A designated Roth account inside a workplace plan. Contributions are after tax. It is not a Roth IRA, and it uses the workplace deferral limit. This is not tax advice.',
  },
  {
    id: 'rollover',
    term: 'Rollover',
    text: 'Moving retirement money from one eligible account to another. A direct transfer goes between institutions. If the payment is made out to you, you generally have 60 days to finish the rollover. This is not tax advice. [IRS: rollovers](https://www.irs.gov/retirement-plans/plan-participant-employee/rollovers-of-retirement-plan-and-ira-distributions)',
  },
  {
    id: 'rmd',
    term: 'Required minimum distribution',
    text: 'The minimum you generally must withdraw from a traditional IRA or workplace plan. The IRS says that generally starts at age 73. Roth IRAs do not require one while the owner is alive. This is not tax advice. [IRS: RMDs](https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-required-minimum-distributions-rmds)',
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
