import { useParams } from 'react-router-dom';
import { Blocks } from '../components/Blocks.jsx';
import { Callout, FinePrint, Sheet } from '../components/Sheet.jsx';
import { getBriefing } from '../lib/briefings.js';
import { formatDate, sessionName } from '../lib/format.js';
import { usePageTitle } from '../lib/usePageTitle.js';

export function Reader() {
  const { id } = useParams();
  const briefing = getBriefing(id);
  usePageTitle(briefing?.title || 'Briefing');

  if (!briefing) {
    return (
      <Sheet
        eyebrow="Family Market"
        title="Briefing not found"
        kicker="That file is not in this copy of the site."
        back={{ to: '/briefings', label: 'All briefings' }}
      />
    );
  }

  const eyebrow = briefing.sample ? 'Family Market News · Sample' : 'Family Market News';

  return (
    <Sheet
      eyebrow={eyebrow}
      meta={
        <>
          <span className="session">{sessionName(briefing.session)}</span>
          {' · '}
          {formatDate(briefing.date)}
        </>
      }
      title={briefing.title}
      kicker={briefing.kicker}
      back={{ to: '/briefings', label: 'All briefings' }}
    >
      <Callout kicker="Bottom line">{briefing.bottomLine}</Callout>
      {briefing.sections.map((section, index) => (
        <section className="block" key={`${section.title || 'section'}-${index}`}>
          {section.title ? <h2 className="section-label">{section.title}</h2> : null}
          <Blocks blocks={section.blocks} headingLevel={3} />
        </section>
      ))}
      <FinePrint disclaimer={briefing.disclaimer} footer={briefing.footer} />
    </Sheet>
  );
}
