import { useStore, EMPTY_ACTIVITY_ROW } from '../../store';
import type { Activity } from '../../types';
import { Field, Input, Select, Checkbox, SectionHeader, Textarea, Button, Badge } from '../../components/ui';

const ACTIVITY_TYPES = [
  'Academic',
  'Art',
  'Athletics: Club',
  'Athletics: Junior Varsity',
  'Athletics: Varsity',
  'Career Oriented',
  'Community Service (Volunteer)',
  'Computer / Technology',
  'Cultural',
  'Dance',
  'Debate / Speech',
  'Environmental',
  'Family Responsibilities',
  'Foreign Exchange',
  'Internship',
  'Journalism / Publication',
  'Junior R.O.T.C.',
  'LGBT',
  'Music: Instrumental',
  'Music: Vocal',
  'Religious',
  'Research',
  'Robotics',
  'School Spirit',
  'Science / Math',
  'Student Govt. / Politics',
  'Theater / Drama',
  'Work (Paid)',
  'Other Club / Activity',
];

const GRADE_LEVELS = ['9', '10', '11', '12', 'Post-grad'];

export function ActivitiesSection() {
  const { profile, updateSection } = useStore();
  const list = profile.activities;
  const set = (next: Activity[]) => updateSection('activities', next);

  function update(idx: number, patch: Partial<Activity>) {
    set(list.map((a, i) => (i === idx ? { ...a, ...patch } : a)));
  }

  function toggleGrade(idx: number, g: string) {
    const a = list[idx];
    const has = a.grades.includes(g);
    update(idx, { grades: has ? a.grades.filter((x) => x !== g) : [...a.grades, g] });
  }

  return (
    <div>
      <SectionHeader
        title="Activities"
        subtitle="List up to 10 activities — clubs, sports, jobs, family responsibilities, etc."
        right={<Badge>{list.length} of 10</Badge>}
      />

      <div className="space-y-4">
        {list.map((a, i) => (
          <div key={i} className="rounded-lg border border-slate-200 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-semibold text-slate-900">Activity {i + 1}</div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => set(list.filter((_, idx) => idx !== i))}
              >
                Remove
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Activity type" required>
                <Select value={a.type} onChange={(e) => update(i, { type: e.target.value })}>
                  <option value="">Select</option>
                  {ACTIVITY_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </Select>
              </Field>
              <Field label="Position / Leadership">
                <Input
                  value={a.position}
                  onChange={(e) => update(i, { position: e.target.value })}
                  placeholder="e.g., Captain, Editor"
                />
              </Field>
              <Field label="Organization / Group" className="sm:col-span-2">
                <Input value={a.organization} onChange={(e) => update(i, { organization: e.target.value })} />
              </Field>
              <Field
                label="Description"
                hint="What you did, your impact. (150 character max suggested)"
                className="sm:col-span-2"
              >
                <Textarea
                  value={a.description}
                  onChange={(e) => update(i, { description: e.target.value })}
                  maxLength={300}
                />
              </Field>
              <Field label="Hours / week">
                <Input
                  type="number"
                  value={a.hoursPerWeek}
                  onChange={(e) => update(i, { hoursPerWeek: e.target.value })}
                />
              </Field>
              <Field label="Weeks / year">
                <Input
                  type="number"
                  value={a.weeksPerYear}
                  onChange={(e) => update(i, { weeksPerYear: e.target.value })}
                />
              </Field>
              <Field label="When did you participate?" className="sm:col-span-2">
                <div className="flex flex-wrap gap-2">
                  {GRADE_LEVELS.map((g) => {
                    const checked = a.grades.includes(g);
                    return (
                      <button
                        type="button"
                        key={g}
                        onClick={() => toggleGrade(i, g)}
                        className={`rounded-full border px-3 py-1 text-xs ${
                          checked
                            ? 'border-brand-500 bg-brand-50 text-brand-700'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        Grade {g}
                      </button>
                    );
                  })}
                </div>
              </Field>
              <Field label="Timing">
                <Select value={a.timing} onChange={(e) => update(i, { timing: e.target.value })}>
                  <option value="">Select</option>
                  <option>School year</option>
                  <option>School break</option>
                  <option>All year</option>
                </Select>
              </Field>
              <div className="flex items-end">
                <Checkbox
                  label="I intend to participate in college"
                  checked={a.continueInCollege}
                  onChange={(v) => update(i, { continueInCollege: v })}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {list.length < 10 && (
        <div className="mt-4">
          <Button variant="secondary" onClick={() => set([...list, { ...EMPTY_ACTIVITY_ROW }])}>
            + Add another activity
          </Button>
        </div>
      )}
    </div>
  );
}
