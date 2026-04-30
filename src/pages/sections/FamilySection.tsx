import { useStore } from '../../store';
import { Field, Input, Select, SectionHeader } from '../../components/ui';

export function FamilySection() {
  const { profile, updateSection } = useStore();
  const f = profile.family;
  const update = <K extends keyof typeof f>(key: K, value: (typeof f)[K]) =>
    updateSection('family', { ...f, [key]: value });

  function ParentBlock({ idx }: { idx: 1 | 2 }) {
    const k = (suffix: string) => `parent${idx}${suffix}` as keyof typeof f;
    const get = (suffix: string) => f[k(suffix)] as string;
    const set = (suffix: string, value: string) =>
      updateSection('family', { ...f, [k(suffix)]: value });
    return (
      <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
        <div className="mb-3 text-sm font-semibold text-slate-900">Parent / Guardian {idx}</div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Relationship">
            <Select value={get('Relationship')} onChange={(e) => set('Relationship', e.target.value)}>
              <option value="">Select</option>
              <option>Mother</option>
              <option>Father</option>
              <option>Stepmother</option>
              <option>Stepfather</option>
              <option>Legal guardian</option>
              <option>Other</option>
            </Select>
          </Field>
          <Field label="Living?">
            <Select value={get('Living')} onChange={(e) => set('Living', e.target.value)}>
              <option value="">Select</option>
              <option>Yes</option>
              <option>No</option>
            </Select>
          </Field>
          <Field label="First name">
            <Input value={get('FirstName')} onChange={(e) => set('FirstName', e.target.value)} />
          </Field>
          <Field label="Last name">
            <Input value={get('LastName')} onChange={(e) => set('LastName', e.target.value)} />
          </Field>
          <Field label="Education level">
            <Select value={get('Education')} onChange={(e) => set('Education', e.target.value)}>
              <option value="">Select</option>
              <option>Less than high school</option>
              <option>High school diploma / GED</option>
              <option>Some college</option>
              <option>Associate's degree</option>
              <option>Bachelor's degree</option>
              <option>Master's degree</option>
              <option>Doctoral / Professional</option>
            </Select>
          </Field>
          <Field label="Occupation">
            <Input value={get('Occupation')} onChange={(e) => set('Occupation', e.target.value)} />
          </Field>
          <Field label="Employer">
            <Input value={get('Employer')} onChange={(e) => set('Employer', e.target.value)} />
          </Field>
          <Field label="Email">
            <Input type="email" value={get('Email')} onChange={(e) => set('Email', e.target.value)} />
          </Field>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader title="Family" subtitle="Information about your household and parents/guardians." />

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Household status">
          <Select value={f.householdStatus} onChange={(e) => update('householdStatus', e.target.value)}>
            <option value="">Select</option>
            <option>Live with both parents</option>
            <option>Live with one parent</option>
            <option>Live with guardian</option>
            <option>Other</option>
          </Select>
        </Field>
        <Field label="Parents' marital status">
          <Select value={f.parentsMaritalStatus} onChange={(e) => update('parentsMaritalStatus', e.target.value)}>
            <option value="">Select</option>
            <option>Married / Partnered</option>
            <option>Divorced</option>
            <option>Separated</option>
            <option>Widowed</option>
            <option>Never married</option>
          </Select>
        </Field>
        <Field label="Number of siblings">
          <Input type="number" min="0" value={f.numSiblings} onChange={(e) => update('numSiblings', e.target.value)} />
        </Field>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ParentBlock idx={1} />
        <ParentBlock idx={2} />
      </div>
    </div>
  );
}
