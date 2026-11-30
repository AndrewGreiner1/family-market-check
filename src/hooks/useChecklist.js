import { useEffect, useState } from 'react';
import { steps } from '../content/guide.js';

export const CHECKLIST_KEY = 'family-market-checklist-v1';

const IDS = new Set(steps.map((step) => step.id));

function read() {
  try {
    const raw = localStorage.getItem(CHECKLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id) => typeof id === 'string' && IDS.has(id));
  } catch {
    return [];
  }
}

function write(ids) {
  try {
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(ids));
    return true;
  } catch {
    return false;
  }
}

export function useChecklist() {
  const [checked, setChecked] = useState(read);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    setSaved(write(checked));
  }, [checked]);

  function toggle(id) {
    setChecked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  return {
    checked,
    toggle,
    saved,
    total: steps.length,
    count: checked.length,
  };
}
