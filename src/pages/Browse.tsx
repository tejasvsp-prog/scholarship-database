import { useMemo, useState } from 'react';
import { SCHOLARSHIPS } from '../data/scholarships';
import { ScholarshipCard } from '../components/ScholarshipCard';
import { Input, Select, Card } from '../components/ui';

const LEVELS = ['Any', 'High School', 'Undergraduate', 'Graduate'];
const SORTS = [
  { value: 'deadline', label: 'Deadline (soonest)' },
  { value: 'amount-desc', label: 'Amount (high to low)' },
  { value: 'amount-asc', label: 'Amount (low to high)' },
  { value: 'name', label: 'Name (A–Z)' },
];

export default function Browse() {
  const [q, setQ] = useState('');
  const [level, setLevel] = useState('Any');
  const [minAmount, setMinAmount] = useState('');
  const [tag, setTag] = useState('');
  const [sort, setSort] = useState('deadline');

  const allTags = useMemo(() => {
    const set = new Set<string>();
    SCHOLARSHIPS.forEach((s) => s.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    let list = SCHOLARSHIPS.filter((s) => {
      if (level !== 'Any' && s.level !== level && s.level !== 'Any') return false;
      if (minAmount && s.amount < Number(minAmount)) return false;
      if (tag && !s.tags.includes(tag)) return false;
      if (q) {
        const hay = (s.name + s.sponsor + s.description + s.fields.join(' ') + s.tags.join(' ')).toLowerCase();
        if (!hay.includes(q.toLowerCase())) return false;
      }
      return true;
    });
    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'deadline':
        default:
          return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      }
    });
    return list;
  }, [q, level, minAmount, tag, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-6">
        <h1 className="font-display text-3xl text-slate-900">Browse scholarships</h1>
        <p className="mt-1 text-sm text-slate-600">
          {filtered.length} of {SCHOLARSHIPS.length} scholarships match your filters.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside>
          <Card className="space-y-4">
            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Search
              </div>
              <Input
                placeholder="STEM, first-gen, nursing..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Level
              </div>
              <Select value={level} onChange={(e) => setLevel(e.target.value)}>
                {LEVELS.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </Select>
            </div>
            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Minimum amount
              </div>
              <Input
                type="number"
                placeholder="$0"
                value={minAmount}
                onChange={(e) => setMinAmount(e.target.value)}
              />
            </div>
            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Tag
              </div>
              <Select value={tag} onChange={(e) => setTag(e.target.value)}>
                <option value="">Any tag</option>
                {allTags.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </Select>
            </div>
            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Sort by
              </div>
              <Select value={sort} onChange={(e) => setSort(e.target.value)}>
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </Select>
            </div>
            <button
              onClick={() => {
                setQ('');
                setLevel('Any');
                setMinAmount('');
                setTag('');
                setSort('deadline');
              }}
              className="w-full rounded-md border border-slate-200 py-2 text-sm text-slate-600 hover:bg-slate-50"
            >
              Reset filters
            </button>
          </Card>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <Card className="text-center text-sm text-slate-500">
              No scholarships match your filters. Try widening your search.
            </Card>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {filtered.map((s) => (
                <ScholarshipCard key={s.id} s={s} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
