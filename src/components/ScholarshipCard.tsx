import { Link } from 'react-router-dom';
import type { Scholarship } from '../types';
import { Badge } from './ui';
import { useStore } from '../store';

export function ScholarshipCard({ s }: { s: Scholarship }) {
  const { getApplicationFor } = useStore();
  const app = getApplicationFor(s.id);
  const deadline = new Date(s.deadline);
  const daysLeft = Math.ceil((deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <Link
      to={`/scholarship/${s.id}`}
      className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {s.sponsor}
          </div>
          <h3 className="mt-1 font-display text-lg text-slate-900 group-hover:text-brand-700">
            {s.name}
          </h3>
        </div>
        <div className="text-right">
          <div className="font-display text-2xl text-brand-700">
            ${s.amount.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500">award</div>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-slate-600">{s.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        <Badge tone="blue">{s.level}</Badge>
        {s.tags.slice(0, 3).map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between pt-4 text-xs">
        <span className={daysLeft <= 14 ? 'font-medium text-rose-600' : 'text-slate-500'}>
          {daysLeft > 0 ? `${daysLeft} days left` : 'Closed'} · Due{' '}
          {deadline.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
        </span>
        {app && (
          <Badge tone={app.status === 'submitted' ? 'green' : 'amber'}>
            {app.status === 'submitted' ? 'Submitted' : 'In progress'}
          </Badge>
        )}
      </div>
    </Link>
  );
}
