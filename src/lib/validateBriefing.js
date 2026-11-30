const BLOCK_TYPES = new Set([
  'note',
  'prose',
  'sources',
  'label',
  'stats',
  'rows',
  'pair',
  'cards',
  'stories',
  'ideas',
  'heading',
]);

const TONES = new Set(['up', 'down', 'neutral', 'muted']);

const LINK_PATTERN = /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g;

export function isAdviceDisclaimer(text) {
  return typeof text === 'string' && /\bnot\b/i.test(text) && /advice/i.test(text);
}

export function rawUrlIssue(text) {
  if (typeof text !== 'string' || text.length === 0) return null;
  const withoutLinks = text.replace(LINK_PATTERN, '$1');
  if (/https?:\/\/\S+/i.test(withoutLinks)) {
    return 'Use a short named link, written [CNBC](https://...), instead of a raw URL.';
  }
  if (/\[[^\]]+\]\(http:\/\//i.test(text)) {
    return 'Links must start with https://.';
  }
  const links = text.matchAll(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g);
  for (const match of links) {
    const label = match[1].trim();
    if (!label) return 'A link is missing its label.';
    if (/https?:\/\/|www\./i.test(label)) {
      return `The link label “${label}” looks like a URL. Use a short name.`;
    }
    if (label.length > 48) {
      return `The link label “${label}” is too long. Use a short name.`;
    }
  }
  return null;
}

function isRealDate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function requireText(value, where, problems) {
  if (typeof value !== 'string' || !value.trim()) problems.push(`${where} is required.`);
}

function checkLinks(links, where, problems) {
  if (links == null) return;
  if (!Array.isArray(links)) {
    problems.push(`${where} must be a list.`);
    return;
  }
  links.forEach((link, index) => {
    const spot = `${where}[${index}]`;
    if (!link || typeof link !== 'object') {
      problems.push(`${spot} must be an object with label and href.`);
      return;
    }
    requireText(link.label, `${spot}.label`, problems);
    if (typeof link.label === 'string') {
      const issue = rawUrlIssue(link.label);
      if (issue) problems.push(`${spot}.label: ${issue}`);
      if (/https?:\/\/|www\./i.test(link.label)) {
        problems.push(`${spot}.label must be a short name, not a URL.`);
      }
    }
    if (typeof link.href !== 'string' || !/^https:\/\/\S+$/.test(link.href)) {
      problems.push(`${spot}.href must be an https URL.`);
    }
  });
}

function validateBlock(block, where, problems) {
  if (!BLOCK_TYPES.has(block.type)) {
    problems.push(`${where} has unknown type “${block.type}”.`);
    return;
  }

  if (['note', 'prose', 'sources', 'label', 'heading'].includes(block.type)) {
    requireText(block.text, `${where}.text`, problems);
    return;
  }

  if (block.type === 'stats') {
    if (!Array.isArray(block.items) || block.items.length === 0) {
      problems.push(`${where}.items must list at least one figure.`);
      return;
    }
    block.items.forEach((item, index) => {
      const spot = `${where}.items[${index}]`;
      requireText(item?.label, `${spot}.label`, problems);
      requireText(item?.value, `${spot}.value`, problems);
      if (item?.tone != null && !TONES.has(item.tone)) {
        problems.push(`${spot}.tone must be up, down, neutral, or muted.`);
      }
      if (item?.change != null && typeof item.change !== 'string') problems.push(`${spot}.change must be a string.`);
      if (item?.note != null && typeof item.note !== 'string') problems.push(`${spot}.note must be a string.`);
    });
    return;
  }

  if (block.type === 'rows') {
    if (!Array.isArray(block.items) || block.items.length === 0) {
      problems.push(`${where}.items must list at least one row.`);
      return;
    }
    block.items.forEach((item, index) => {
      requireText(item?.label, `${where}.items[${index}].label`, problems);
      requireText(item?.text, `${where}.items[${index}].text`, problems);
    });
    return;
  }

  if (block.type === 'pair') {
    if (!Array.isArray(block.items) || block.items.length === 0) {
      problems.push(`${where}.items must list at least one item.`);
      return;
    }
    block.items.forEach((item, index) => {
      requireText(item?.title, `${where}.items[${index}].title`, problems);
      requireText(item?.text, `${where}.items[${index}].text`, problems);
    });
    return;
  }

  if (block.type === 'cards' || block.type === 'stories') {
    if (!Array.isArray(block.items) || block.items.length === 0) {
      problems.push(`${where}.items must list at least one item.`);
      return;
    }
    block.items.forEach((item, index) => {
      const spot = `${where}.items[${index}]`;
      requireText(item?.title, `${spot}.title`, problems);
      requireText(item?.text, `${spot}.text`, problems);
      if (item?.meta != null && typeof item.meta !== 'string') problems.push(`${spot}.meta must be a string.`);
      checkLinks(item?.links, `${spot}.links`, problems);
    });
    return;
  }

  if (block.type === 'ideas') {
    if (!isAdviceDisclaimer(block.disclaimer)) {
      problems.push(`${where}.disclaimer must say these ideas are not advice.`);
    }
    if (!Array.isArray(block.items) || block.items.length === 0) {
      problems.push(`${where}.items must list at least one idea.`);
      return;
    }
    block.items.forEach((item, index) => {
      const spot = `${where}.items[${index}]`;
      requireText(item?.title, `${spot}.title`, problems);
      requireText(item?.text, `${spot}.text`, problems);
      if (item?.ticker != null && typeof item.ticker !== 'string') problems.push(`${spot}.ticker must be a string.`);
    });
  }
}

function walkStrings(value, visit, path) {
  if (typeof value === 'string') {
    if (!path.endsWith('.href')) visit(value, path);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkStrings(item, visit, `${path}[${index}]`));
    return;
  }
  if (value && typeof value === 'object') {
    Object.entries(value).forEach(([key, child]) => {
      walkStrings(child, visit, path ? `${path}.${key}` : key);
    });
  }
}

export function validateBriefing(id, data) {
  const problems = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return ['File must be a JSON object.'];
  }

  const name = typeof id === 'string' ? id.match(/^(\d{4}-\d{2}-\d{2})-(morning|evening)$/) : null;
  if (!name) {
    problems.push('File name must be YYYY-MM-DD-morning.json or YYYY-MM-DD-evening.json.');
  }

  if (typeof data.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.date) || !isRealDate(data.date)) {
    problems.push('date must be a real calendar day written YYYY-MM-DD.');
  } else if (name && data.date !== name[1]) {
    problems.push('date must match the file name.');
  }

  if (data.session !== 'morning' && data.session !== 'evening') {
    problems.push('session must be "morning" or "evening".');
  } else if (name && data.session !== name[2]) {
    problems.push('session must match the file name.');
  }

  requireText(data.title, 'title', problems);
  requireText(data.bottomLine, 'bottomLine', problems);
  if (data.kicker != null && typeof data.kicker !== 'string') problems.push('kicker must be a string.');
  if (data.footer != null && typeof data.footer !== 'string') problems.push('footer must be a string.');
  if (data.sample != null && typeof data.sample !== 'boolean') problems.push('sample must be true or false.');
  if (!isAdviceDisclaimer(data.disclaimer)) problems.push('disclaimer must say this briefing is not advice.');

  if (!Array.isArray(data.sections)) {
    problems.push('sections must be an array.');
  } else {
    data.sections.forEach((section, sectionIndex) => {
      const where = `sections[${sectionIndex}]`;
      if (!section || typeof section !== 'object' || Array.isArray(section)) {
        problems.push(`${where} must be an object.`);
        return;
      }
      if (section.title != null && typeof section.title !== 'string') problems.push(`${where}.title must be a string.`);
      if (!Array.isArray(section.blocks)) {
        problems.push(`${where}.blocks must be an array.`);
        return;
      }
      section.blocks.forEach((block, blockIndex) => {
        const spot = `${where}.blocks[${blockIndex}]`;
        if (!block || typeof block !== 'object' || Array.isArray(block)) {
          problems.push(`${spot} must be an object.`);
          return;
        }
        validateBlock(block, spot, problems);
      });
    });
  }

  walkStrings(data, (text, path) => {
    const issue = rawUrlIssue(text);
    if (issue) problems.push(`${path}: ${issue}`);
    if (/\b(lorem ipsum|TODO|FIXME)\b/i.test(text)) problems.push(`${path} still has placeholder filler.`);
  }, '');

  return problems;
}

export function collectTextIssues(value) {
  const problems = [];
  walkStrings(value, (text, path) => {
    const issue = rawUrlIssue(text);
    if (issue) problems.push(`${path}: ${issue}`);
  }, '');
  return problems;
}
