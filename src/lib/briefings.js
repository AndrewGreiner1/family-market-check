import { validateBriefing } from './validateBriefing.js';

const modules = import.meta.glob('../../content/briefings/*.json', {
  eager: true,
  import: 'default',
});

function fileId(path) {
  const name = path.split('/').pop() || path;
  return name.replace(/\.json$/i, '');
}

function compute() {
  const briefings = [];
  const errors = [];

  for (const [path, data] of Object.entries(modules)) {
    const id = fileId(path);
    if (id.startsWith('_')) continue;
    const problems = validateBriefing(id, data);
    if (problems.length > 0) {
      errors.push({ id, message: problems.join(' ') });
      continue;
    }
    briefings.push({ id, ...data });
  }

  briefings.sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    const rank = { morning: 0, evening: 1 };
    return rank[b.session] - rank[a.session];
  });

  return { briefings, errors };
}

let cache;

export function loadBriefings() {
  if (!cache) cache = compute();
  return cache;
}

export function getBriefing(id) {
  return loadBriefings().briefings.find((briefing) => briefing.id === id) || null;
}
