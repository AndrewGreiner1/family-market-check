import { Link } from 'react-router-dom';
import { disclaimer, footer, resourcesIntro, steps } from '../content/guide.js';
import { RichText } from '../components/RichText.jsx';
import { FinePrint, Sheet } from '../components/Sheet.jsx';
import { useChecklist } from '../hooks/useChecklist.js';
import { usePageTitle } from '../lib/usePageTitle.js';

export function Checklist() {
  usePageTitle('First steps before you buy');
  const { checked, toggle, saved, count, total } = useChecklist();

  return (
    <Sheet
      eyebrow="Family Market News · Guide"
      meta={count === total ? 'All checked' : `${count} of ${total}`}
      title="First steps before you buy"
      back={{ to: '/learn', label: 'All sections' }}
    >
      <section className="block">
        <p className="note">
          {saved
            ? 'Checks stay in this browser. They are not sent anywhere.'
            : 'This browser did not store the checks. They will last only until you leave the page.'}
        </p>
        <div className="panel checklist">
          {steps.map((step, index) => {
            const on = checked.includes(step.id);
            return (
              <label className="check" data-done={on ? 'true' : 'false'} key={step.id}>
                <input type="checkbox" checked={on} onChange={() => toggle(step.id)} />
                <span>
                  <span className="check-num">{index + 1}</span>
                  {step.text}
                </span>
              </label>
            );
          })}
        </div>
        <p className="prose resources-lead">
          <RichText text={resourcesIntro} />
        </p>
        <p className="note">
          <Link to="/learn/sources">Official sources</Link>
        </p>
      </section>
      <FinePrint disclaimer={disclaimer} footer={footer} />
    </Sheet>
  );
}
