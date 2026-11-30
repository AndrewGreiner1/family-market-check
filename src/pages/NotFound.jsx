import { Sheet } from '../components/Sheet.jsx';
import { usePageTitle } from '../lib/usePageTitle.js';

export function NotFound() {
  usePageTitle('Page not found');
  return (
    <Sheet
      eyebrow="Family Market"
      title="Page not found"
      kicker="That section is not part of this guide."
      back={{ to: '/learn', label: 'All sections' }}
    />
  );
}
