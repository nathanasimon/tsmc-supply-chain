import type { ViewName } from '../types';

const VIEWS: { key: ViewName; label: string }[] = [
  { key: 'taiwan', label: 'Taiwan' },
  { key: 'global', label: 'Global' },
  { key: 'eastAsia', label: 'East Asia' },
  { key: 'americas', label: 'Americas' },
  { key: 'europe', label: 'Europe' },
];

interface Props {
  active: ViewName;
  onChange: (view: ViewName) => void;
}

export default function ViewControls({ active, onChange }: Props) {
  return (
    <div className="overlay-views">
      {VIEWS.map((v) => (
        <button
          key={v.key}
          className={`view-pill ${active === v.key ? 'active' : ''}`}
          onClick={() => onChange(v.key)}
        >
          {v.label}
        </button>
      ))}
    </div>
  );
}
