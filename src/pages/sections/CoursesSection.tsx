import { useStore } from '../../store';
import type { CourseEntry } from '../../types';
import { Field, Input, Select, SectionHeader, Button } from '../../components/ui';

const LEVELS = ['Regular', 'Honors', 'Accelerated', 'AP', 'IB', 'Dual Enrollment', 'College'];

export function CoursesSection() {
  const { profile, updateSection } = useStore();
  const c = profile.courses;
  const set = (next: typeof c) => updateSection('courses', next);

  function updateCourse(idx: number, patch: Partial<CourseEntry>) {
    set({ ...c, courses: c.courses.map((co, i) => (i === idx ? { ...co, ...patch } : co)) });
  }

  return (
    <div>
      <SectionHeader
        title="Courses & Grades"
        subtitle="Self-report your courses. Many scholarship committees use this in lieu of an official transcript."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Schedule type">
          <Select value={c.scheduleType} onChange={(e) => set({ ...c, scheduleType: e.target.value })}>
            <option value="">Select</option>
            <option>Year-long courses</option>
            <option>Semester courses</option>
            <option>Trimester courses</option>
            <option>Quarter courses</option>
            <option>Block schedule</option>
          </Select>
        </Field>
        <Field label="Terms per year">
          <Input value={c.termsPerYear} onChange={(e) => set({ ...c, termsPerYear: e.target.value })} />
        </Field>
      </div>

      <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="p-3">Course</th>
              <th className="p-3">Level</th>
              <th className="p-3">Grade</th>
              <th className="p-3">Credits</th>
              <th className="p-3">Year</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {c.courses.length === 0 && (
              <tr>
                <td colSpan={6} className="p-4 text-center text-slate-500">
                  No courses added yet.
                </td>
              </tr>
            )}
            {c.courses.map((co, i) => (
              <tr key={i} className="border-t border-slate-200">
                <td className="p-2">
                  <Input value={co.name} onChange={(e) => updateCourse(i, { name: e.target.value })} />
                </td>
                <td className="p-2">
                  <Select value={co.level} onChange={(e) => updateCourse(i, { level: e.target.value })}>
                    <option value="">—</option>
                    {LEVELS.map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </Select>
                </td>
                <td className="p-2">
                  <Input value={co.grade} onChange={(e) => updateCourse(i, { grade: e.target.value })} />
                </td>
                <td className="p-2">
                  <Input value={co.credits} onChange={(e) => updateCourse(i, { credits: e.target.value })} />
                </td>
                <td className="p-2">
                  <Input value={co.year} onChange={(e) => updateCourse(i, { year: e.target.value })} placeholder="e.g., 11" />
                </td>
                <td className="p-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => set({ ...c, courses: c.courses.filter((_, idx) => idx !== i) })}
                  >
                    ✕
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4">
        <Button
          variant="secondary"
          onClick={() =>
            set({
              ...c,
              courses: [
                ...c.courses,
                { name: '', level: '', grade: '', credits: '', year: '' },
              ],
            })
          }
        >
          + Add course
        </Button>
      </div>
    </div>
  );
}
