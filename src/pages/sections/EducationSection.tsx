import { useStore } from '../../store';
import { Field, Input, Select, Checkbox, SectionHeader, Textarea } from '../../components/ui';

export function EducationSection() {
  const { profile, updateSection } = useStore();
  const e = profile.education;
  const update = <K extends keyof typeof e>(key: K, value: (typeof e)[K]) =>
    updateSection('education', { ...e, [key]: value });

  return (
    <div>
      <SectionHeader title="Education" subtitle="Your current school and academic record." />

      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Current school</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="School name" required className="sm:col-span-2">
          <Input value={e.currentSchool} onChange={(ev) => update('currentSchool', ev.target.value)} />
        </Field>
        <Field label="School type">
          <Select value={e.schoolType} onChange={(ev) => update('schoolType', ev.target.value)}>
            <option value="">Select</option>
            <option>Public</option>
            <option>Private (Independent)</option>
            <option>Religious / Parochial</option>
            <option>Charter</option>
            <option>Homeschool</option>
          </Select>
        </Field>
        <Field label="City"><Input value={e.schoolCity} onChange={(ev) => update('schoolCity', ev.target.value)} /></Field>
        <Field label="State"><Input value={e.schoolState} onChange={(ev) => update('schoolState', ev.target.value)} /></Field>
        <Field label="Country"><Input value={e.schoolCountry} onChange={(ev) => update('schoolCountry', ev.target.value)} /></Field>
        <Field label="Date entered">
          <Input type="month" value={e.startDate} onChange={(ev) => update('startDate', ev.target.value)} />
        </Field>
        <Field label="Expected graduation" required>
          <Input type="month" value={e.expectedGraduation} onChange={(ev) => update('expectedGraduation', ev.target.value)} />
        </Field>
      </div>

      <h3 className="mt-8 mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Class & GPA</h3>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Graduating class size"><Input type="number" value={e.classSize} onChange={(ev) => update('classSize', ev.target.value)} /></Field>
        <Field label="Class rank"><Input value={e.classRank} onChange={(ev) => update('classRank', ev.target.value)} /></Field>
        <Field label="Ranking system">
          <Select value={e.rankingSystem} onChange={(ev) => update('rankingSystem', ev.target.value)}>
            <option value="">Select</option>
            <option>Exact</option>
            <option>Decile</option>
            <option>Quintile</option>
            <option>Quartile</option>
            <option>None reported</option>
          </Select>
        </Field>
        <Field label="GPA scale">
          <Select value={e.gpaScale} onChange={(ev) => update('gpaScale', ev.target.value)}>
            <option>4.0</option>
            <option>5.0</option>
            <option>100</option>
            <option>Other</option>
          </Select>
        </Field>
        <Field label="Cumulative GPA" required><Input value={e.cumulativeGPA} onChange={(ev) => update('cumulativeGPA', ev.target.value)} /></Field>
        <Field label="Weighted GPA"><Input value={e.weightedGPA} onChange={(ev) => update('weightedGPA', ev.target.value)} /></Field>
      </div>

      <h3 className="mt-8 mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Other</h3>
      <Field label="Colleges attended (dual enrollment, etc.)">
        <Textarea value={e.collegesAttended} onChange={(ev) => update('collegesAttended', ev.target.value)} placeholder="School name, dates, credits earned..." />
      </Field>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="College credits earned"><Input value={e.collegeCredits} onChange={(ev) => update('collegeCredits', ev.target.value)} /></Field>
        <Field label="College Board CSS Profile #"><Input value={e.collegeBoardProfile} onChange={(ev) => update('collegeBoardProfile', ev.target.value)} /></Field>
      </div>
      <div className="mt-3">
        <Checkbox label="I graduated or will graduate early" checked={e.graduatedEarly} onChange={(v) => update('graduatedEarly', v)} />
      </div>
    </div>
  );
}
