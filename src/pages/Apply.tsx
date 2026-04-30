import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { findScholarship } from '../data/scholarships';
import { useStore } from '../store';
import { Badge, Button, Card, Checkbox, Field, Input, ProgressBar, Textarea } from '../components/ui';

function wordCount(s: string) {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

export default function Apply() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { profile, getApplicationFor, startApplication, saveApplication, submitApplication, overallCompleteness } =
    useStore();
  const s = id ? findScholarship(id) : undefined;

  const existing = id ? getApplicationFor(id) : undefined;
  const [app, setApp] = useState(() => existing ?? (id ? startApplication(id) : null));
  const [step, setStep] = useState<'review' | 'essays' | 'recommender' | 'submit'>('review');

  useEffect(() => {
    if (!app && id) setApp(startApplication(id));
  }, [app, id, startApplication]);

  if (!s) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl">Scholarship not found</h1>
        <Link to="/browse" className="mt-4 inline-block text-brand-700 hover:underline">
          ← Back to browse
        </Link>
      </div>
    );
  }
  if (!app) return null;

  function persist(next: Partial<typeof app>) {
    if (!app) return;
    const updated = { ...app, ...next };
    setApp(updated);
    saveApplication(updated);
  }

  const essaysFilled = s.essayPrompts.every((_, i) => app.essayAnswers[i]?.trim());
  const recommenderFilled = !!app.recommenderName && !!app.recommenderEmail && app.ferpaWaiver;
  const profileReady = overallCompleteness >= 70;
  const canSubmit = essaysFilled && recommenderFilled && profileReady && app.status !== 'submitted';

  const STEPS: { key: typeof step; label: string; done: boolean }[] = [
    { key: 'review', label: 'Review profile', done: profileReady },
    { key: 'essays', label: 'Scholarship essays', done: essaysFilled },
    { key: 'recommender', label: 'Recommender & FERPA', done: recommenderFilled },
    { key: 'submit', label: 'Review & submit', done: app.status === 'submitted' },
  ];

  const completed = STEPS.filter((x) => x.done).length;
  const progress = Math.round((completed / STEPS.length) * 100);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link to={`/scholarship/${s.id}`} className="text-sm text-brand-700 hover:underline">
        ← Back to scholarship
      </Link>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-500">Application</div>
          <h1 className="font-display text-3xl text-slate-900">{s.name}</h1>
          <div className="mt-1 text-sm text-slate-600">
            {s.sponsor} · ${s.amount.toLocaleString()} · Due{' '}
            {new Date(s.deadline).toLocaleDateString()}
          </div>
        </div>
        {app.status === 'submitted' && <Badge tone="green">Submitted</Badge>}
      </div>

      <div className="mt-4 max-w-md">
        <ProgressBar value={progress} />
        <div className="mt-1 text-xs text-slate-500">
          {completed} of {STEPS.length} steps complete
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside>
          <nav className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {STEPS.map((st, i) => {
              const active = step === st.key;
              return (
                <button
                  key={st.key}
                  onClick={() => setStep(st.key)}
                  className={`flex w-full items-center gap-3 border-b border-slate-100 px-4 py-3 text-left text-sm last:border-b-0 ${
                    active ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`grid h-6 w-6 flex-none place-items-center rounded-full text-[11px] font-semibold ${
                      st.done
                        ? 'bg-emerald-500 text-white'
                        : active
                        ? 'bg-brand-600 text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {st.done ? '✓' : i + 1}
                  </span>
                  <span className="font-medium">{st.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main>
          <Card>
            {step === 'review' && (
              <ReviewStep
                profileReady={profileReady}
                onContinue={() => setStep('essays')}
              />
            )}
            {step === 'essays' && (
              <EssaysStep
                prompts={s.essayPrompts}
                answers={app.essayAnswers}
                onChange={(idx, v) => persist({ essayAnswers: { ...app.essayAnswers, [idx]: v } })}
                onContinue={() => setStep('recommender')}
              />
            )}
            {step === 'recommender' && (
              <RecommenderStep
                name={app.recommenderName}
                email={app.recommenderEmail}
                ferpa={app.ferpaWaiver}
                onChange={(patch) => persist(patch)}
                onContinue={() => setStep('submit')}
              />
            )}
            {step === 'submit' && (
              <SubmitStep
                steps={STEPS}
                canSubmit={canSubmit}
                submitted={app.status === 'submitted'}
                profile={profile}
                scholarshipName={s.name}
                onSubmit={() => {
                  if (canSubmit) {
                    submitApplication(app.id);
                    setApp({ ...app, status: 'submitted', submittedAt: new Date().toISOString() });
                    setTimeout(() => navigate('/dashboard'), 800);
                  }
                }}
              />
            )}
          </Card>
        </main>
      </div>
    </div>
  );
}

function ReviewStep({
  profileReady,
  onContinue,
}: {
  profileReady: boolean;
  onContinue: () => void;
}) {
  const { profile, sectionCompleteness, overallCompleteness } = useStore();
  return (
    <div>
      <h2 className="font-display text-2xl text-slate-900">Review your Common App profile</h2>
      <p className="mt-1 text-sm text-slate-600">
        Your profile auto-fills this application. Make sure everything is current before continuing.
      </p>
      <div className="mt-5 flex items-center gap-3">
        <div className="flex-1 max-w-md">
          <ProgressBar value={overallCompleteness} />
        </div>
        <span className="text-sm font-semibold text-slate-900">{overallCompleteness}%</span>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {(Object.keys(sectionCompleteness) as Array<keyof typeof sectionCompleteness>).map((k) => (
          <div key={k} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <span className="capitalize text-slate-700">{k}</span>
            <Badge tone={sectionCompleteness[k] === 100 ? 'green' : sectionCompleteness[k] > 0 ? 'amber' : 'slate'}>
              {sectionCompleteness[k]}%
            </Badge>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-lg bg-slate-50 p-4 text-sm">
        <div className="font-medium text-slate-900">
          {profile.personal.legalFirstName} {profile.personal.legalLastName || '—'}
        </div>
        <div className="text-slate-600">
          {profile.education.currentSchool || 'No school listed'} · GPA{' '}
          {profile.education.cumulativeGPA || '—'}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link to="/common-app">
          <Button variant="secondary">Edit Common App</Button>
        </Link>
        <Button onClick={onContinue} disabled={!profileReady}>
          {profileReady ? 'Continue to essays →' : 'Complete profile to continue (70% min)'}
        </Button>
      </div>
    </div>
  );
}

function EssaysStep({
  prompts,
  answers,
  onChange,
  onContinue,
}: {
  prompts: string[];
  answers: Record<number, string>;
  onChange: (idx: number, value: string) => void;
  onContinue: () => void;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl text-slate-900">Scholarship-specific essays</h2>
      <p className="mt-1 text-sm text-slate-600">
        These are unique to this scholarship. Your answers auto-save.
      </p>

      <div className="mt-6 space-y-6">
        {prompts.map((p, i) => {
          const ans = answers[i] ?? '';
          const wc = wordCount(ans);
          return (
            <div key={i}>
              <div className="mb-2 text-sm font-medium text-slate-700">Prompt {i + 1}</div>
              <p className="mb-2 rounded-lg bg-slate-50 p-3 text-sm italic text-slate-700">{p}</p>
              <Textarea rows={8} value={ans} onChange={(e) => onChange(i, e.target.value)} />
              <div className="mt-1 text-right text-xs text-slate-500">{wc} words</div>
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <Button onClick={onContinue}>Continue →</Button>
      </div>
    </div>
  );
}

function RecommenderStep({
  name,
  email,
  ferpa,
  onChange,
  onContinue,
}: {
  name: string;
  email: string;
  ferpa: boolean;
  onChange: (patch: { recommenderName?: string; recommenderEmail?: string; ferpaWaiver?: boolean }) => void;
  onContinue: () => void;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl text-slate-900">Recommender & FERPA</h2>
      <p className="mt-1 text-sm text-slate-600">
        Most scholarships require one letter of recommendation. We'll email your recommender for
        you.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Recommender's full name" required>
          <Input value={name} onChange={(e) => onChange({ recommenderName: e.target.value })} />
        </Field>
        <Field label="Recommender's email" required>
          <Input type="email" value={email} onChange={(e) => onChange({ recommenderEmail: e.target.value })} />
        </Field>
      </div>

      <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50/50 p-4 text-sm text-slate-700">
        <p className="font-medium text-slate-900">FERPA Waiver</p>
        <p className="mt-1 text-xs text-slate-600">
          Under the Family Educational Rights and Privacy Act of 1974, you have the right to access
          letters of recommendation. By checking the box below, you waive that right. Most students
          waive — recommendations are typically considered more candid.
        </p>
        <div className="mt-3">
          <Checkbox
            label="I waive my right to inspect this letter of recommendation."
            checked={ferpa}
            onChange={(v) => onChange({ ferpaWaiver: v })}
          />
        </div>
      </div>

      <div className="mt-6">
        <Button onClick={onContinue}>Continue →</Button>
      </div>
    </div>
  );
}

function SubmitStep({
  steps,
  canSubmit,
  submitted,
  profile,
  scholarshipName,
  onSubmit,
}: {
  steps: { label: string; done: boolean }[];
  canSubmit: boolean;
  submitted: boolean;
  profile: ReturnType<typeof useStore>['profile'];
  scholarshipName: string;
  onSubmit: () => void;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl text-slate-900">Review & submit</h2>
      <p className="mt-1 text-sm text-slate-600">
        You can submit once every step is complete. Submission is final.
      </p>

      <ul className="mt-6 divide-y divide-slate-200 rounded-lg border border-slate-200">
        {steps.map((s) => (
          <li key={s.label} className="flex items-center justify-between px-4 py-3 text-sm">
            <span className="text-slate-700">{s.label}</span>
            <Badge tone={s.done ? 'green' : 'amber'}>{s.done ? 'Complete' : 'Incomplete'}</Badge>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
        <div className="font-medium text-slate-900">Submitting as</div>
        <div>
          {profile.personal.legalFirstName} {profile.personal.legalLastName} ·{' '}
          {profile.contact.email || '—'}
        </div>
        <div className="mt-1 text-xs text-slate-500">For: {scholarshipName}</div>
      </div>

      <div className="mt-6">
        {submitted ? (
          <div className="rounded-lg bg-emerald-50 p-4 text-sm text-emerald-800">
            🎉 Submitted! Redirecting to your dashboard...
          </div>
        ) : (
          <Button onClick={onSubmit} disabled={!canSubmit} size="lg">
            {canSubmit ? 'Submit application' : 'Complete remaining steps'}
          </Button>
        )}
      </div>
    </div>
  );
}
