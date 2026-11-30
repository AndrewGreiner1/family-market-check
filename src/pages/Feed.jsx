import { Link } from 'react-router-dom';
import { loadBriefings } from '../lib/briefings.js';
import { formatDate, sessionName } from '../lib/format.js';
import { usePageTitle } from '../lib/usePageTitle.js';

export function Feed() {
  usePageTitle('Briefings');
  const { briefings, errors } = loadBriefings();

  return (
    <div className="column">
      <header className="hero sheet-header">
        <p className="eyebrow">Family Market</p>
        <h1>Briefings</h1>
        <p className="sub">Morning and evening, newest first.</p>
      </header>
      <div className="feed">
        {errors.map((error) => (
          <article className="problem" role="alert" key={error.id}>
            <p className="section-label">Could not read {error.id}</p>
            <p>{error.message}</p>
          </article>
        ))}
        {briefings.length === 0 && errors.length === 0 ? (
          <article className="feed-card static">
            <h2>No briefings yet</h2>
            <p className="excerpt">Add a file in content/briefings and this list will pick it up.</p>
          </article>
        ) : null}
        {briefings.map((briefing) => (
          <Link className="feed-card" to={`/briefings/${briefing.id}`} key={briefing.id}>
            <div className="feed-kicker">
              <span className="section-label">{sessionName(briefing.session)}</span>
              {briefing.sample ? <span className="sample-flag">Sample</span> : null}
              <span className="feed-date">{formatDate(briefing.date)}</span>
            </div>
            <h2>{briefing.title}</h2>
            <p className="excerpt">{briefing.bottomLine}</p>
            <span className="more">Read briefing</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
