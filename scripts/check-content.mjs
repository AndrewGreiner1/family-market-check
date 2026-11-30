import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as guide from '../src/content/guide.js';
import { collectTextIssues, validateBriefing } from '../src/lib/validateBriefing.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const briefingDir = path.join(root, 'content/briefings');
const problems = [];

function mustInclude(haystack, phrase, where) {
  if (!haystack.includes(phrase)) problems.push(`${where} is missing “${phrase}”.`);
}

const guideIssues = collectTextIssues(guide);
guideIssues.forEach((issue) => problems.push(`guide: ${issue}`));

const guideText = fs.readFileSync(path.join(root, 'src/content/guide.js'), 'utf8');
[
  'New York Stock Exchange (NYSE) and Nasdaq',
  '9:30 a.m. to 4:00 p.m. Eastern',
  'drop of 20% or more',
  '2-for-1 split',
  '100 million shares at $50',
  'P/E of 20',
  '4% yield',
  '10% additional tax',
  '59½',
  'investor.gov/introduction-investing',
  'finra.org/investors',
  'irs.gov/retirement-plans/traditional-and-roth-iras',
  'not a recommendation to buy, sell, or hold any security',
].forEach((phrase) => mustInclude(guideText, phrase, 'guide'));

const terms = guide.glossary.map((entry) => entry.term);
if (!terms.includes('P/E ratio')) problems.push('Glossary is missing P/E ratio.');
if (!terms.includes('Market cap')) problems.push('Glossary is missing Market cap.');
['Cost basis', 'Wash sale', 'Form 1099-B', 'Form 1099-DIV', 'Roth IRA', '401(k)', 'Required minimum distribution'].forEach(
  (term) => {
    if (!terms.includes(term)) problems.push(`Glossary is missing ${term}.`);
  },
);
const topicTitles = guide.topics.map((topic) => topic.title);
['Taxes and investing', 'IRAs and retirement accounts'].forEach((title) => {
  if (!topicTitles.includes(title)) problems.push(`Learn is missing “${title}”.`);
});
[
  'It is not tax advice or financial advice',
  'For 2026, the IRS says contributions to all of your traditional IRAs and Roth IRAs together',
  '$7,500 ($8,600 if you are age 50 or older)',
  '$24,500',
  'between $153,000 and $168,000',
  'age 73',
  'within 30 days before or after',
  'irs.gov/taxtopics/tc409',
  'irs.gov/retirement-plans/plan-participant-employee/retirement-topics-ira-contribution-limits',
  'irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits',
].forEach((phrase) => mustInclude(guideText, phrase, 'guide'));
if (guide.steps.length !== 7) problems.push(`Checklist should have 7 steps, found ${guide.steps.length}.`);
if (guide.resources.length !== 3) problems.push('Official sources should list Investor.gov, FINRA, and the IRS.');

const files = fs
  .readdirSync(briefingDir)
  .filter((name) => name.endsWith('.json') && !name.startsWith('_'));

if (!files.includes('2026-11-30-morning.json')) {
  problems.push('The seed briefing content/briefings/2026-11-30-morning.json is missing.');
}

for (const name of files) {
  const full = path.join(briefingDir, name);
  let data;
  try {
    data = JSON.parse(fs.readFileSync(full, 'utf8'));
  } catch (error) {
    problems.push(`${name} is not valid JSON: ${error.message}`);
    continue;
  }
  const id = name.replace(/\.json$/i, '');
  validateBriefing(id, data).forEach((issue) => problems.push(`${name}: ${issue}`));
}

const seedPath = path.join(briefingDir, '2026-11-30-morning.json');
if (fs.existsSync(seedPath)) {
  const seedText = fs.readFileSync(seedPath, 'utf8');
  const seed = JSON.parse(seedText);
  [
    '7,337.19',
    '50,811.44',
    '24,418.94',
    '2,750.66',
    '4.970%',
    '$83.71',
    '$3,660.50',
    '$58,934.82',
    '104.54',
    '22.37',
    '+165,000',
    '189,000',
    '196,000',
    'Liz Ann Sonders',
    '@bespokeinvest',
    '@sentimentrader',
    '@fundstrat',
    '@biancoresearch',
    'Charles Schwab',
    'Fisher Investments',
    'David Jagielski',
    'Adria Cimino',
    'Adam Levy',
    'NVDA',
    'TSLA',
    'MU',
    'MRVL',
    'CRM',
    'These are ideas to research, not personal financial advice',
    'Sample midday briefing for Mon, Nov 30, 2026',
    'Cyber Monday',
    'Jensen Huang',
    'Morgan Stanley',
    'Mike Wilson',
  ].forEach((phrase) => mustInclude(seedText, phrase, '2026-11-30-morning.json'));

  const titles = seed.sections.map((section) => section.title);
  [
    'Key numbers',
    'What’s moving markets',
    'Jobs Report',
    'This week',
    'From X',
    'Firm outlooks',
    'The Motley Fool',
    'Ideas to watch',
  ].forEach((title) => {
    if (!titles.includes(title)) problems.push(`Seed briefing is missing the “${title}” section.`);
  });

  if (seed.sample !== true) problems.push('The seed briefing must stay marked "sample": true.');
  if (seed.session !== 'morning') problems.push('The seed briefing session must be morning.');
}

if (problems.length > 0) {
  console.error(`Content check failed (${problems.length}):`);
  problems.forEach((problem) => console.error(`- ${problem}`));
  process.exit(1);
}

console.log(`Content check passed (${files.length} briefing file${files.length === 1 ? '' : 's'}).`);
