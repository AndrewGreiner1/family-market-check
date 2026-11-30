function linkPattern() {
  return /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g;
}

export function safeHref(href) {
  try {
    const url = new URL(href);
    if (url.protocol !== 'https:') return null;
    return url.href;
  } catch {
    return null;
  }
}

function highlight(text, query) {
  const needle = query?.trim();
  if (!needle) return text;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(${escaped})`, 'ig');
  const parts = text.split(pattern);
  if (parts.length === 1) return text;
  return parts.map((part, index) =>
    part.toLowerCase() === needle.toLowerCase() ? <mark key={index}>{part}</mark> : <span key={index}>{part}</span>,
  );
}

export function RichText({ text, query }) {
  if (!text) return null;
  const nodes = [];
  let last = 0;
  for (const match of text.matchAll(linkPattern())) {
    const index = match.index ?? 0;
    if (index > last) nodes.push({ type: 'text', value: text.slice(last, index) });
    nodes.push({ type: 'link', label: match[1], href: match[2] });
    last = index + match[0].length;
  }
  if (last < text.length) nodes.push({ type: 'text', value: text.slice(last) });

  return (
    <>
      {nodes.map((node, index) => {
        if (node.type === 'text') return <span key={index}>{highlight(node.value, query)}</span>;
        const href = safeHref(node.href);
        if (!href) return <span key={index}>{highlight(node.label, query)}</span>;
        return (
          <a key={index} href={href} target="_blank" rel="noopener noreferrer">
            {highlight(node.label, query)}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        );
      })}
    </>
  );
}

export function ExternalLink({ href, className, children }) {
  const safe = safeHref(href);
  if (!safe) return <span className={className}>{children}</span>;
  return (
    <a className={className} href={safe} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
