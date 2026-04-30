import { useStore } from '../../store';
import type { TestEntry } from '../../types';
import { Field, Input, Select, SectionHeader, Textarea, Button } from '../../components/ui';

export function TestingSection() {
  const { profile, updateSection } = useStore();
  const t = profile.testing;
  const update = <K extends keyof typeof t>(key: K, value: (typeof t)[K]) =>
    updateSection('testing', { ...t, [key]: value });

  function row(label: string, entry: TestEntry, onChange: (e: TestEntry) => void) {
    return (
      <div className="grid gap-4 rounded-lg border border-slate-200 p-4 sm:grid-cols-3">
        <div className="text-sm font-semibold text-slate-900">{label}</div>
        <Field label="Date taken">
          <Input type="month" value={entry.date} onChange={(e) => onChange({ ...entry, date: e.target.value })} />
        </Field>
        <Field label="Score">
          <Input value={entry.score} onChange={(e) => onChange({ ...entry, score: e.target.value })} />
        </Field>
      </div>
    );
  }

  function ListEditor({
    label,
    list,
    onChange,
    placeholder,
  }: {
    label: string;
    list: TestEntry[];
    onChange: (l: TestEntry[]) => void;
    placeholder: string;
  }) {
    return (
      <div className="rounded-lg border border-slate-200 p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-sm font-semibold text-slate-900">{label}</div>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => onChange([...list, { test: placeholder, date: '', score: '' }])}
          >
            + Add
          </Button>
        </div>
        {list.length === 0 && <div className="text-xs text-slate-500">No entries yet.</div>}
        <div className="space-y-3">
          {list.map((row, i) => (
            <div key={i} className="grid gap-3 sm:grid-cols-[1.5fr_1fr_1fr_auto]">
              <Input
                placeholder={`${placeholder} subject`}
                value={row.test}
                onChange={(e) =>
                  onChange(list.map((r, idx) => (idx === i ? { ...r, test: e.target.value } : r)))
                }
              />
              <Input
                type="month"
                value={row.date}
                onChange={(e) =>
                  onChange(list.map((r, idx) => (idx === i ? { ...r, date: e.target.value } : r)))
                }
              />
              <Input
                placeholder="Score"
                value={row.score}
                onChange={(e) =>
                  onChange(list.map((r, idx) => (idx === i ? { ...r, score: e.target.value } : r)))
                }
              />
              <Button variant="ghost" size="sm" onClick={() => onChange(list.filter((_, idx) => idx !== i))}>
                Remove
              </Button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader title="Testing" subtitle="Add only the tests you would like reported." />

      <Field label="Do you plan to submit standardized test scores?" className="mb-6">
        <Select value={t.willSubmitTests} onChange={(e) => update('willSubmitTests', e.target.value)}>
          <option value="">Select</option>
          <option>Yes</option>
          <option>No</option>
          <option>Undecided</option>
        </Select>
      </Field>

      <div className="space-y-4">
        {row('SAT', t.sat, (e) => update('sat', e))}
        {row('ACT', t.act, (e) => update('act', e))}
        {row('TOEFL', t.toefl, (e) => update('toefl', e))}
        <ListEditor label="AP Exams" list={t.ap} onChange={(l) => update('ap', l)} placeholder="AP" />
        <ListEditor label="IB Exams" list={t.ib} onChange={(l) => update('ib', l)} placeholder="IB" />
      </div>

      <Field label="Additional testing notes" className="mt-6">
        <Textarea value={t.additional} onChange={(e) => update('additional', e.target.value)} />
      </Field>
    </div>
  );
}
