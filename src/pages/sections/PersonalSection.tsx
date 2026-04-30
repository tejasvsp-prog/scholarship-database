import { useStore } from '../../store';
import { Field, Input, Select, Checkbox, SectionHeader } from '../../components/ui';

const ETHNICITIES = [
  'American Indian or Alaska Native',
  'Asian',
  'Black or African American',
  'Hispanic or Latino',
  'Native Hawaiian or Other Pacific Islander',
  'White',
  'Prefer not to say',
];

export function PersonalSection() {
  const { profile, updateSection } = useStore();
  const p = profile.personal;
  const update = <K extends keyof typeof p>(key: K, value: (typeof p)[K]) =>
    updateSection('personal', { ...p, [key]: value });

  function toggleEthnicity(value: string) {
    const has = p.raceEthnicity.includes(value);
    update('raceEthnicity', has ? p.raceEthnicity.filter((v) => v !== value) : [...p.raceEthnicity, value]);
  }

  return (
    <div>
      <SectionHeader
        title="Profile"
        subtitle="Basic information and demographics. All fields can be updated later."
      />

      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Legal Name
      </h3>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Legal first name" required>
          <Input value={p.legalFirstName} onChange={(e) => update('legalFirstName', e.target.value)} />
        </Field>
        <Field label="Middle name">
          <Input value={p.legalMiddleName} onChange={(e) => update('legalMiddleName', e.target.value)} />
        </Field>
        <Field label="Legal last name" required>
          <Input value={p.legalLastName} onChange={(e) => update('legalLastName', e.target.value)} />
        </Field>
        <Field label="Preferred first name">
          <Input value={p.preferredName} onChange={(e) => update('preferredName', e.target.value)} />
        </Field>
        <Field label="Previous last name">
          <Input value={p.previousLastName} onChange={(e) => update('previousLastName', e.target.value)} />
        </Field>
        <Field label="Pronouns" hint="e.g., she/her, he/him, they/them">
          <Input value={p.pronouns} onChange={(e) => update('pronouns', e.target.value)} />
        </Field>
      </div>

      <h3 className="mt-8 mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Demographics
      </h3>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Date of birth" required>
          <Input type="date" value={p.dob} onChange={(e) => update('dob', e.target.value)} />
        </Field>
        <Field label="Sex assigned at birth">
          <Select value={p.sexAssignedAtBirth} onChange={(e) => update('sexAssignedAtBirth', e.target.value)}>
            <option value="">Select</option>
            <option>Female</option>
            <option>Male</option>
            <option>Prefer not to say</option>
          </Select>
        </Field>
        <Field label="Gender identity">
          <Input value={p.genderIdentity} onChange={(e) => update('genderIdentity', e.target.value)} />
        </Field>
        <Field label="Religion (optional)">
          <Input value={p.religion} onChange={(e) => update('religion', e.target.value)} />
        </Field>
        <Field label="US Armed Forces status">
          <Select value={p.militaryStatus} onChange={(e) => update('militaryStatus', e.target.value)}>
            <option value="">Select</option>
            <option>None</option>
            <option>Currently serving</option>
            <option>Veteran</option>
            <option>Dependent of someone serving</option>
          </Select>
        </Field>
      </div>

      <div className="mt-4">
        <div className="mb-2 text-sm font-medium text-slate-700">Race / Ethnicity (select all that apply)</div>
        <div className="grid gap-2 sm:grid-cols-2">
          {ETHNICITIES.map((e) => (
            <Checkbox
              key={e}
              label={e}
              checked={p.raceEthnicity.includes(e)}
              onChange={() => toggleEthnicity(e)}
            />
          ))}
        </div>
      </div>

      <h3 className="mt-8 mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Citizenship
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Citizenship status" required>
          <Select value={p.citizenshipStatus} onChange={(e) => update('citizenshipStatus', e.target.value)}>
            <option value="">Select</option>
            <option>U.S. Citizen or U.S. National</option>
            <option>U.S. Dual Citizen</option>
            <option>U.S. Permanent Resident</option>
            <option>U.S. Refugee or Asylee</option>
            <option>Other (Non-U.S.)</option>
          </Select>
        </Field>
        <Field label="Country/countries of citizenship">
          <Input value={p.countriesOfCitizenship} onChange={(e) => update('countriesOfCitizenship', e.target.value)} />
        </Field>
        <Field label="City of birth">
          <Input value={p.birthCity} onChange={(e) => update('birthCity', e.target.value)} />
        </Field>
        <Field label="Country of birth">
          <Input value={p.birthCountry} onChange={(e) => update('birthCountry', e.target.value)} />
        </Field>
        <Field label="Years lived in the U.S.">
          <Input value={p.yearsInUS} onChange={(e) => update('yearsInUS', e.target.value)} />
        </Field>
        <Field label="Primary language at home">
          <Input value={p.primaryLanguage} onChange={(e) => update('primaryLanguage', e.target.value)} />
        </Field>
        <Field label="Other languages spoken" className="sm:col-span-2">
          <Input value={p.otherLanguages} onChange={(e) => update('otherLanguages', e.target.value)} />
        </Field>
      </div>

      <h3 className="mt-8 mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Other
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Social Security Number (optional)" hint="Encrypted in browser only — used for some scholarship verification.">
          <Input value={p.ssn} onChange={(e) => update('ssn', e.target.value)} />
        </Field>
        <div className="flex items-center">
          <Checkbox
            label="I qualify for a Common Application fee waiver"
            checked={p.feeWaiver}
            onChange={(v) => update('feeWaiver', v)}
          />
        </div>
      </div>
    </div>
  );
}
