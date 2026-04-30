import { Link } from 'react-router-dom';
import { SCHOLARSHIPS } from '../data/scholarships';
import { ScholarshipCard } from '../components/ScholarshipCard';
import { Button } from '../components/ui';
import { useStore } from '../store';

export default function Home() {
  const { user } = useStore();
  const totalAmount = SCHOLARSHIPS.reduce((s, x) => s + x.amount, 0);
  const featured = SCHOLARSHIPS.slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-brand-200">
                ✨ One profile · Hundreds of scholarships
              </span>
              <h1 className="mt-5 font-display text-5xl leading-tight text-slate-900 lg:text-6xl">
                The Common App
                <br />
                <span className="text-brand-600">for scholarships.</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg text-slate-600">
                Build your profile once. Browse a curated database of scholarships. Apply to every
                one that fits — without re-typing a single field.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={user ? '/common-app' : '/signin?mode=signup'}>
                  <Button size="lg">{user ? 'Continue your profile' : 'Get started — free'}</Button>
                </Link>
                <Link to="/browse">
                  <Button size="lg" variant="secondary">
                    Browse scholarships
                  </Button>
                </Link>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
                <div>
                  <div className="font-display text-3xl text-slate-900">{SCHOLARSHIPS.length}+</div>
                  <div className="text-xs text-slate-500">Active scholarships</div>
                </div>
                <div>
                  <div className="font-display text-3xl text-slate-900">
                    ${(totalAmount / 1000).toFixed(0)}k
                  </div>
                  <div className="text-xs text-slate-500">In funding</div>
                </div>
                <div>
                  <div className="font-display text-3xl text-slate-900">9</div>
                  <div className="text-xs text-slate-500">Profile sections</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-br from-brand-100 to-transparent blur-2xl" />
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <div className="h-2 w-2 rounded-full bg-rose-400" />
                  <div className="h-2 w-2 rounded-full bg-amber-400" />
                  <div className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="ml-2">scholarhub.app/common-app</span>
                </div>
                <div className="mt-4 grid grid-cols-[140px_1fr] gap-4">
                  <div className="space-y-1.5 text-xs">
                    {[
                      ['Profile', 100],
                      ['Contact', 100],
                      ['Family', 80],
                      ['Education', 100],
                      ['Testing', 60],
                      ['Activities', 70],
                      ['Honors', 40],
                      ['Writing', 90],
                    ].map(([label, pct]) => (
                      <div key={label as string} className="flex items-center justify-between rounded-md bg-slate-50 px-2 py-1.5">
                        <span className="text-slate-700">{label}</span>
                        <span
                          className={`text-[10px] font-semibold ${
                            (pct as number) === 100 ? 'text-emerald-600' : 'text-brand-700'
                          }`}
                        >
                          {pct}%
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
                    <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Personal essay
                    </div>
                    <div className="mt-2 space-y-1">
                      <div className="h-2 w-full rounded bg-slate-200" />
                      <div className="h-2 w-11/12 rounded bg-slate-200" />
                      <div className="h-2 w-10/12 rounded bg-slate-200" />
                      <div className="h-2 w-full rounded bg-slate-200" />
                      <div className="h-2 w-9/12 rounded bg-slate-200" />
                      <div className="h-2 w-11/12 rounded bg-slate-200" />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                      <span>Auto-saved</span>
                      <span className="font-semibold text-emerald-600">487 / 650 words</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: '📝',
              title: 'Build your Common App',
              body: 'Fill out 9 sections — name, family, education, testing, activities, honors, writing, courses. Save once, reuse forever.',
            },
            {
              icon: '🔍',
              title: 'Find scholarships that fit',
              body: 'Filter our curated database by amount, deadline, level, and field. We surface the ones you’re actually eligible for.',
            },
            {
              icon: '🚀',
              title: 'Apply in one click',
              body: 'Your profile auto-fills every application. Add the scholarship-specific essays and submit. Track everything in one dashboard.',
            },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-3 font-display text-xl text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl text-slate-900">Featured scholarships</h2>
            <p className="mt-1 text-sm text-slate-600">A taste of what's in the database.</p>
          </div>
          <Link to="/browse" className="text-sm font-medium text-brand-700 hover:underline">
            See all →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {featured.map((s) => (
            <ScholarshipCard key={s.id} s={s} />
          ))}
        </div>
      </section>

      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <h2 className="font-display text-4xl">Stop retyping. Start applying.</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Free for students. Your data stays in your browser.
          </p>
          <div className="mt-6">
            <Link to={user ? '/common-app' : '/signin?mode=signup'}>
              <Button size="lg">{user ? 'Open Common App' : 'Create your free account'}</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
