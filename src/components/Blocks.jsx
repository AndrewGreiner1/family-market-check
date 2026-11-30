import { ExternalLink, RichText } from './RichText.jsx';

const IDEA_LINE = 'Not financial advice and not a recommendation to buy or sell.';

function Heading({ level, children }) {
  const Tag = level === 3 ? 'h3' : 'h2';
  return <Tag className="item-title">{children}</Tag>;
}

function CardList({ items }) {
  return (
    <div className="panel">
      {items.map((item, index) => (
        <article className="card" key={`${item.title}-${index}`}>
          <h3>
            {item.title}
            {item.meta ? <span className="meta"> {item.meta}</span> : null}
          </h3>
          <p>
            <RichText text={item.text} />
          </p>
          {item.links?.map((link) => (
            <p className="card-link" key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>
            </p>
          ))}
        </article>
      ))}
    </div>
  );
}

export function Blocks({ blocks, headingLevel = 2 }) {
  return (
    <div className="render">
      {blocks.map((block, index) => (
        <Block key={index} block={block} headingLevel={headingLevel} />
      ))}
    </div>
  );
}

function Block({ block, headingLevel }) {
  if (block.type === 'heading') {
    return <Heading level={headingLevel}>{block.text}</Heading>;
  }

  if (block.type === 'prose') {
    return (
      <p className="prose">
        <RichText text={block.text} />
      </p>
    );
  }

  if (block.type === 'note') {
    return (
      <p className="note">
        <RichText text={block.text} />
      </p>
    );
  }

  if (block.type === 'sources') {
    return (
      <p className="sources">
        <RichText text={block.text} />
      </p>
    );
  }

  if (block.type === 'label') {
    return <p className="sublabel">{block.text}</p>;
  }

  if (block.type === 'stats') {
    return (
      <div className="stats">
        {block.items.map((item) => (
          <article className="stat" key={item.label}>
            <p className="stat-label">{item.label}</p>
            <p className="stat-value">{item.value}</p>
            {item.change ? <p className={`change ${item.tone || 'neutral'}`}>{item.change}</p> : null}
            {item.note ? (
              <p className="stat-note">
                <RichText text={item.note} />
              </p>
            ) : null}
          </article>
        ))}
      </div>
    );
  }

  if (block.type === 'rows') {
    return (
      <div className="panel">
        {block.items.map((item) => (
          <div className="kv" key={item.label}>
            <p className="kv-label">{item.label}</p>
            <p className="kv-text">
              <RichText text={item.text} />
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (block.type === 'pair') {
    return (
      <div className="pair">
        {block.items.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>
              <RichText text={item.text} />
            </p>
          </article>
        ))}
      </div>
    );
  }

  if (block.type === 'stories') {
    return (
      <div className="stories">
        {block.items.map((item) => (
          <article className="story" key={item.title}>
            <h3>{item.title}</h3>
            <p>
              <RichText text={item.text} />
            </p>
          </article>
        ))}
      </div>
    );
  }

  if (block.type === 'cards') return <CardList items={block.items} />;

  if (block.type === 'ideas') {
    return (
      <>
        <p className="ideas-disclaimer">
          <strong>{block.disclaimer}</strong>
        </p>
        <div className="panel">
          {block.items.map((item, index) => (
            <article className="card idea" key={`${item.ticker || item.title}-${index}`}>
              <h3>
                {item.ticker ? <span className="ticker">{item.ticker}</span> : null}
                {item.title}
              </h3>
              <p>
                <RichText text={item.text} />
              </p>
              <p className="idea-note">{IDEA_LINE}</p>
            </article>
          ))}
        </div>
      </>
    );
  }

  return <p className="note">This file includes a block this version of the app cannot show yet.</p>;
}
