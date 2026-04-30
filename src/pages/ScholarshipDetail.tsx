import { Link, useNavigate, useParams } from 'react-router-dom';
import { findScholarship } from '../data/scholarships';
import { Badge, Button, Card } from '../components/ui';
import { useStore } from '../store';

export default function ScholarshipDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const s = id ? findScholarship(id) : undefined;
  const { user, getApplicationFor, startApplication, overallCompleteness } = useStore();

  if (!s) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl">Scholarship not found</h1>
        <Link to="/browse" className="mt-4 inline-block text-brand-700 hover:underline">
          Back to browse →
        </Link>
      </div>
    );
  }

  const app = getApplicationFor(s.id);
  const deadline = new Date(s.deadline);
  const daysLeft = Math.ceil((deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  function handleApply() {
    if (!user) {
      navigate(`/signin?next=${encodeURIComponent(`/apply/${s!.id}`)}`);
      return;
    }
    startApplication(s!.id);
    navigate(`/apply/${s!.id}`);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link to="/browse" className="text-sm text-brand-700 hover:underline">
        ← Back to browse
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {s.sponsor}
          </div>
          <h1 className="mt-1 font-display text-4xl text-slate-900">{s.name}</h1>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Badge tone="blue">{s.level}</Badge>
            {s.tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>

          <p className="mt-6 text-base leading-relaxed text-slate-700">{s.description}</p>

          <h2 className="mt-8 font-display text-xl text-slate-900">Eligibility</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {s.eligibility.map((e) => (
              <li key={e} className="flex items-start gap-2">
                <span className="mt-0.5 text-emerald-600">✓</span>
                <span>{e}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-8 font-display text-xl text-slate-900">Fields</h2>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {s.fields.map((f) => (
              <Badge key={f} tone="slate">
                {f}
              </Badge>
            ))}
          </div>

          <h2 className="mt-8 font-display text-xl text-slate-900">Essay prompts</h2>
          <ol className="mt-3 list-decimal space-y-3 pl-5 text-sm text-slate-700 marker:text-brand-600">
            {s.essayPrompts.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ol>
        </div>

        <aside className="lg:sticky lg:top-20 lg:self-start">
          <Card>
            <div className="font-display text-3xl text-brand-700">${s.amount.toLocaleString()}</div>
            <div className="text-xs text-slate-500">award</div>
            <div className="my-4 border-t border-slate-200" />
            <div className="text-sm">
              <div className="text-slate-500">Deadline</div>
              <div className="font-medium text-slate-900">
                {deadline.toLocaleDateString(undefined, {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
              <div className={`mt-1 text-xs ${daysLeft <= 14 ? 'font-semibold text-rose-600' : 'text-slate-500'}`}>
                {daysLeft > 0 ? `${daysLeft} days remaining` : 'Closed'}
              </div>
            </div>
            <div className="mt-5 space-y-2">
              {app?.status === 'submitted' ? (
                <Badge tone="green">Submitted</Badge>
              ) : (
                <Button className="w-full" onClick={handleApply}>
                  {app ? 'Continue application' : 'Start application'}
                </Button>
              )}
              {user && (
                <div className="text-center text-[11px] text-slate-500">
                  Profile {overallCompleteness}% complete — your answers will auto-fill.
                </div>
              )}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
