import { Link, useParams } from 'react-router-dom';
import { disclaimer, footer, topics } from '../content/guide.js';
import { Blocks } from '../components/Blocks.jsx';
import { Callout, FinePrint, Sheet } from '../components/Sheet.jsx';
import { usePageTitle } from '../lib/usePageTitle.js';
import { NotFound } from './NotFound.jsx';

export function Topic() {
  const { slug } = useParams();
  const topic = topics.find((item) => item.slug === slug);
  usePageTitle(topic?.title || 'Guide');

  if (!topic) return <NotFound />;

  return (
    <Sheet
      eyebrow="Family Market News · Guide"
      meta="Beginner"
      title={topic.title}
      back={{ to: '/learn', label: 'All sections' }}
    >
      {topic.notice ? <Callout kicker="Not tax or investment advice">{topic.notice}</Callout> : null}
      <section className="block">
        <Blocks blocks={topic.blocks} />
        {topic.related?.map((item) => (
          <p className="note related" key={item.to}>
            <Link to={item.to}>{item.label}</Link>
          </p>
        ))}
      </section>
      <FinePrint disclaimer={disclaimer} footer={footer} />
    </Sheet>
  );
}
