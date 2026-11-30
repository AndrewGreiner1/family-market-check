import { Link } from 'react-router-dom';
import { disclaimer, footer, startHere, topics } from '../content/guide.js';
import { Callout, FinePrint, Sheet } from '../components/Sheet.jsx';
import { useChecklist } from '../hooks/useChecklist.js';
import { usePageTitle } from '../lib/usePageTitle.js';

const extras = [
  {
    to: '/learn/glossary',
    title: 'Key terms',
    summary: 'Search P/E, market cap, and the other words on a brokerage screen.',
  },
  {
    to: '/learn/checklist',
    title: 'First steps before you buy',
    summary: 'Seven steps you can tick off on this phone.',
  },
  {
    to: '/learn/sources',
    title: 'Official sources',
    summary: 'Investor.gov, FINRA, and the IRS.',
  },
];

export function LearnHome() {
  usePageTitle('How the market and stocks work');
  const { count, total } = useChecklist();
  const cards = [
    ...topics.map((topic) => ({
      to: `/learn/${topic.slug}`,
      title: topic.title,
      summary: topic.summary,
    })),
    ...extras,
  ];

  return (
    <Sheet
      eyebrow="Family Market News · Guide"
      meta="Beginner"
      title="How the market and stocks work"
      kicker="A plain-English overview before you open an account"
    >
      <Callout kicker="Start here">{startHere}</Callout>
      <section className="block tight">
        <h2 className="section-label">In this guide</h2>
        <div className="navlist">
          {cards.map((card, index) => {
            const progress =
              card.to === '/learn/checklist' && count > 0
                ? count === total
                  ? `All ${total} checked on this phone`
                  : `${count} of ${total} checked on this phone`
                : null;
            return (
              <Link className="navcard" to={card.to} key={card.to}>
                <span className="navcard-index">{String(index + 1).padStart(2, '0')}</span>
                <span>
                  <strong>{card.title}</strong>
                  <span className="blurb">{progress || card.summary}</span>
                </span>
                <span className="chevron" aria-hidden="true">
                  ›
                </span>
              </Link>
            );
          })}
        </div>
      </section>
      <FinePrint disclaimer={disclaimer} footer={footer} />
    </Sheet>
  );
}
