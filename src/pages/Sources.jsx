import { disclaimer, footer, resources, resourcesIntro } from '../content/guide.js';
import { ExternalLink, RichText } from '../components/RichText.jsx';
import { FinePrint, Sheet } from '../components/Sheet.jsx';
import { usePageTitle } from '../lib/usePageTitle.js';

export function Sources() {
  usePageTitle('Official sources');
  return (
    <Sheet
      eyebrow="Family Market News · Guide"
      meta="Sources"
      title="Official sources"
      back={{ to: '/learn', label: 'All sections' }}
    >
      <section className="block">
        <p className="prose">
          <RichText text={resourcesIntro} />
        </p>
        <div className="panel">
          {resources.map((resource) => (
            <ExternalLink className="resource-row" href={resource.href} key={resource.href}>
              <span>
                <strong>{resource.label}</strong>
                <span className="blurb">{resource.note}</span>
              </span>
              <span className="chevron" aria-hidden="true">
                ›
              </span>
            </ExternalLink>
          ))}
        </div>
      </section>
      <FinePrint disclaimer={disclaimer} footer={footer} />
    </Sheet>
  );
}
