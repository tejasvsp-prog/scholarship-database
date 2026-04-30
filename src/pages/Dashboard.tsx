import { Link } from 'react-router-dom';
import { useStore } from '../store';
import { findScholarship } from '../data/scholarships';
import { Badge, Button, Card, ProgressBar } from '../components/ui';

export default function Dashboard() {
  const { applications, deleteApplication, overallCompleteness, user } = useStore();

  const submitted = applications.filter((a) => a.status === 'submitted');
  const inProgress = applications.filter((a) => a.status !== 'submitted');

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl text-slate-900">My Scholarships</h1>
          <p className="mt-1 text-sm text-slate-600">
            Welcome back{user ? `, ${user.name.split(' ')[0]}` : ''} — here's your application
            tracker.
          </p>
        </div>
        <Link to="/browse">
          <Button>+ Add scholarship</Button>
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card>
          <div className="text-xs uppercase tracking-wide text-slate-500">Profile completion</div>
          <div className="mt-2 flex items-center gap-3">
            <div className="flex-1"><ProgressBar value={overallCompleteness} /></div>
            <div className="text-sm font-semibold text-slate-900">{overallCompleteness}%</div>
          </div>
          <Link to="/common-app" className="mt-3 inline-block text-xs font-medium text-brand-700 hover:underline">
            Continue Common App →
          </Link>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-wide text-slate-500">In progress</div>
          <div className="mt-2 font-display text-3xl text-slate-900">{inProgress.length}</div>
        </Card>
        <Card>
          <div className="text-xs uppercase tracking-wide text-slate-500">Submitted</div>
          <div className="mt-2 font-display text-3xl text-emerald-600">{submitted.length}</div>
        </Card>
      </div>

      <h2 className="mt-10 mb-4 font-display text-2xl text-slate-900">In progress</h2>
      {inProgress.length === 0 ? (
        <Card className="text-center text-sm text-slate-500">
          No applications in progress. <Link to="/browse" className="text-brand-700 hover:underline">Browse scholarships →</Link>
        </Card>
      ) : (
        <div className="grid gap-4">
          {inProgress.map((app) => {
            const s = findScholarship(app.scholarshipId);
            if (!s) return null;
            const filled = Object.values(app.essayAnswers).filter((v) => v && v.trim()).length;
            const pct = Math.round((filled / Math.max(s.essayPrompts.length, 1)) * 100);
            return (
              <Card key={app.id}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-500">{s.sponsor}</div>
                    <Link to={`/apply/${s.id}`} className="font-display text-lg text-slate-900 hover:text-brand-700">
                      {s.name}
                    </Link>
                    <div className="mt-1 text-xs text-slate-500">
                      Due {new Date(s.deadline).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge tone={pct === 100 ? 'green' : 'amber'}>
                      Essays {pct}% complete
                    </Badge>
                    <div className="flex gap-2">
                      <Link to={`/apply/${s.id}`}>
                        <Button size="sm">Continue</Button>
                      </Link>
                      <Button size="sm" variant="ghost" onClick={() => deleteApplication(app.id)}>
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <h2 className="mt-10 mb-4 font-display text-2xl text-slate-900">Submitted</h2>
      {submitted.length === 0 ? (
        <Card className="text-center text-sm text-slate-500">No submissions yet.</Card>
      ) : (
        <div className="grid gap-3">
          {submitted.map((app) => {
            const s = findScholarship(app.scholarshipId);
            if (!s) return null;
            return (
              <Card key={app.id}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-500">{s.sponsor}</div>
                    <div className="font-display text-lg text-slate-900">{s.name}</div>
                    <div className="text-xs text-slate-500">
                      Submitted {app.submittedAt && new Date(app.submittedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <Badge tone="green">Submitted</Badge>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
