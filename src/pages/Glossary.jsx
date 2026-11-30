import { useMemo, useState } from 'react';
import { disclaimer, footer, glossary, glossaryNote } from '../content/guide.js';
import { RichText } from '../components/RichText.jsx';
import { FinePrint, Sheet } from '../components/Sheet.jsx';
import { usePageTitle } from '../lib/usePageTitle.js';

function termMatches(entry, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const blob = `${entry.term}\n${entry.text}`.toLowerCase();
  if (blob.includes(q)) return true;
  const compactQuery = q.replace(/[^a-z0-9]+/g, '');
  const compactTerm = entry.term.toLowerCase().replace(/[^a-z0-9]+/g, '');
  return compactQuery.length > 1 && compactTerm.includes(compactQuery);
}

export function Glossary() {
  usePageTitle('Key terms');
  const [query, setQuery] = useState('');
  const matches = useMemo(
    () => glossary.filter((entry) => termMatches(entry, query)),
    [query],
  );

  return (
    <Sheet
      eyebrow="Family Market News · Guide"
      meta="Key terms"
      title="Key terms"
      kicker={glossaryNote}
      back={{ to: '/learn', label: 'All sections' }}
    >
      <div className="sticky-search">
        <label className="search">
          <span className="sr-only">Search key terms</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search, such as P/E or market cap"
            enterKeyHint="search"
          />
          {query ? (
            <button type="button" onClick={() => setQuery('')}>
              Clear
            </button>
          ) : null}
        </label>
        <p className="results" aria-live="polite">
          {query ? `${matches.length} of ${glossary.length} terms` : `${glossary.length} terms`}
        </p>
      </div>
      {matches.length === 0 ? (
        <p className="empty" role="status">
          No terms match “{query.trim()}”.
        </p>
      ) : (
        <div className="panel glossary">
          {matches.map((entry) => (
            <article className="term" key={entry.id} id={entry.id}>
              <h2>{entry.term}</h2>
              <p>
                <RichText text={entry.text} query={query} />
              </p>
            </article>
          ))}
        </div>
      )}
      <FinePrint disclaimer={disclaimer} footer={footer} />
    </Sheet>
  );
}
