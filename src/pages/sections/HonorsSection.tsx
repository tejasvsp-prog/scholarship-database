import { useStore, EMPTY_HONOR_ROW } from '../../store';
import type { Honor } from '../../types';
import { Field, Input, Select, SectionHeader, Button, Badge } from '../../components/ui';

const LEVELS = ['School', 'State / Regional', 'National', 'International'];
const GRADES = ['9', '10', '11', '12', 'Post-grad'];

export function HonorsSection() {
  const { profile, updateSection } = useStore();
  const list = profile.honors;
  const set = (next: Honor[]) => updateSection('honors', next);

  function update(idx: number, patch: Partial<Honor>) {
    set(list.map((h, i) => (i === idx ? { ...h, ...patch } : h)));
  }

  return (
    <div>
      <SectionHeader
        title="Honors"
        subtitle="Up to 5 academic honors received since 9th grade (national merit, awards, dean's list, etc.)"
        right={<Badge>{list.length} of 5</Badge>}
      />

      <div className="space-y-3">
        {list.map((h, i) => (
          <div key={i} className="grid gap-3 rounded-lg border border-slate-200 p-3 sm:grid-cols-[2fr_1fr_1fr_auto]">
            <Field label={`Honor ${i + 1}`}>
              <Input value={h.title} onChange={(e) => update(i, { title: e.target.value })} />
            </Field>
            <Field label="Level">
              <Select value={h.level} onChange={(e) => update(i, { level: e.target.value })}>
                <option value="">Select</option>
                {LEVELS.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </Select>
            </Field>
            <Field label="Grade level">
              <Select value={h.grade} onChange={(e) => update(i, { grade: e.target.value })}>
                <option value="">Select</option>
                {GRADES.map((g) => (
                  <option key={g}>Grade {g}</option>
                ))}
              </Select>
            </Field>
            <div className="flex items-end">
              <Button variant="ghost" size="sm" onClick={() => set(list.filter((_, idx) => idx !== i))}>
                Remove
              </Button>
            </div>
          </div>
        ))}
      </div>

      {list.length < 5 && (
        <div className="mt-4">
          <Button variant="secondary" onClick={() => set([...list, { ...EMPTY_HONOR_ROW }])}>
            + Add another honor
          </Button>
        </div>
      )}
    </div>
  );
}
