import { useStore } from '../../store';
import { Field, Input, Checkbox, SectionHeader } from '../../components/ui';

export function ContactSection() {
  const { profile, updateSection } = useStore();
  const c = profile.contact;
  const update = <K extends keyof typeof c>(key: K, value: (typeof c)[K]) =>
    updateSection('contact', { ...c, [key]: value });

  return (
    <div>
      <SectionHeader title="Contact" subtitle="How scholarship committees should reach you." />

      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Email & Phone
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Primary email" required>
          <Input type="email" value={c.email} onChange={(e) => update('email', e.target.value)} />
        </Field>
        <Field label="Alternate email">
          <Input type="email" value={c.altEmail} onChange={(e) => update('altEmail', e.target.value)} />
        </Field>
        <Field label="Cell phone" required>
          <Input value={c.phoneCell} onChange={(e) => update('phoneCell', e.target.value)} />
        </Field>
        <Field label="Home phone">
          <Input value={c.phoneHome} onChange={(e) => update('phoneHome', e.target.value)} />
        </Field>
      </div>

      <h3 className="mt-8 mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Permanent Address
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Street address" required className="sm:col-span-2">
          <Input value={c.permanentAddress} onChange={(e) => update('permanentAddress', e.target.value)} />
        </Field>
        <Field label="Apt / Unit">
          <Input value={c.apartment} onChange={(e) => update('apartment', e.target.value)} />
        </Field>
        <Field label="City" required>
          <Input value={c.city} onChange={(e) => update('city', e.target.value)} />
        </Field>
        <Field label="State / Province" required>
          <Input value={c.state} onChange={(e) => update('state', e.target.value)} />
        </Field>
        <Field label="ZIP / Postal code" required>
          <Input value={c.zip} onChange={(e) => update('zip', e.target.value)} />
        </Field>
        <Field label="Country" required>
          <Input value={c.country} onChange={(e) => update('country', e.target.value)} />
        </Field>
      </div>

      <h3 className="mt-8 mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Mailing Address
      </h3>
      <Checkbox
        label="My mailing address is the same as my permanent address"
        checked={c.mailingSameAsPermanent}
        onChange={(v) => update('mailingSameAsPermanent', v)}
      />
      {!c.mailingSameAsPermanent && (
        <Field label="Mailing address" className="mt-3">
          <Input
            value={c.mailingAddress}
            onChange={(e) => update('mailingAddress', e.target.value)}
            placeholder="Full mailing address"
          />
        </Field>
      )}
    </div>
  );
}
