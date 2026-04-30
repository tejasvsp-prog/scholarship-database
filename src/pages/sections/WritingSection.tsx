import { useStore } from '../../store';
import { Field, Textarea, Select, Checkbox, SectionHeader } from '../../components/ui';

export const PERSONAL_ESSAY_PROMPTS = [
  'Some students have a background, identity, interest, or talent that is so meaningful they believe their application would be incomplete without it. If this sounds like you, please share your story.',
  'The lessons we take from obstacles we encounter can be fundamental to later success. Recount a time when you faced a challenge, setback, or failure. How did it affect you, and what did you learn from the experience?',
  'Reflect on a time when you questioned or challenged a belief or idea. What prompted your thinking? What was the outcome?',
  'Reflect on something that someone has done for you that has made you happy or thankful in a surprising way. How has this gratitude affected or motivated you?',
  'Discuss an accomplishment, event, or realization that sparked a period of personal growth and a new understanding of yourself or others.',
  'Describe a topic, idea, or concept you find so engaging that it makes you lose all track of time. Why does it captivate you? What or who do you turn to when you want to learn more?',
  'Share an essay on any topic of your choice. It can be one you’ve already written, one that responds to a different prompt, or one of your own design.',
];

function wordCount(s: string) {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

export function WritingSection() {
  const { profile, updateSection } = useStore();
  const w = profile.writing;
  const update = <K extends keyof typeof w>(key: K, value: (typeof w)[K]) =>
    updateSection('writing', { ...w, [key]: value });

  const wc = wordCount(w.personalEssay);
  const remaining = 650 - wc;
  const overLimit = remaining < 0;

  return (
    <div>
      <SectionHeader
        title="Writing"
        subtitle="Your personal essay travels with every application. 250–650 words."
      />

      <Field label="Choose a prompt" required>
        <Select
          value={w.personalEssayPrompt}
          onChange={(e) => update('personalEssayPrompt', e.target.value)}
        >
          <option value="">Select a prompt</option>
          {PERSONAL_ESSAY_PROMPTS.map((p, i) => (
            <option key={i} value={p}>
              Prompt {i + 1}: {p.slice(0, 80)}{p.length > 80 ? '…' : ''}
            </option>
          ))}
        </Select>
      </Field>

      {w.personalEssayPrompt && (
        <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm italic text-slate-700">
          {w.personalEssayPrompt}
        </p>
      )}

      <Field label="Personal essay" required className="mt-4">
        <Textarea
          rows={14}
          value={w.personalEssay}
          onChange={(e) => update('personalEssay', e.target.value)}
          placeholder="Begin writing here. Your draft auto-saves to this device."
        />
      </Field>
      <div
        className={`mt-1 text-right text-xs ${
          overLimit ? 'font-semibold text-rose-600' : wc < 250 ? 'text-amber-600' : 'text-slate-500'
        }`}
      >
        {wc} words {overLimit ? `(${Math.abs(remaining)} over limit)` : `(${remaining} remaining)`}
      </div>

      <Field label="Additional information (optional)" className="mt-6" hint="Up to 650 words. Anything not covered elsewhere.">
        <Textarea rows={6} value={w.additionalInfo} onChange={(e) => update('additionalInfo', e.target.value)} />
      </Field>

      <div className="mt-8 space-y-4 rounded-lg border border-slate-200 bg-slate-50/40 p-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Disciplinary History</h3>
        <Checkbox
          label="Have you ever been found responsible for a disciplinary violation at any educational institution?"
          checked={w.disciplinaryHistory}
          onChange={(v) => update('disciplinaryHistory', v)}
        />
        {w.disciplinaryHistory && (
          <Field label="Please explain">
            <Textarea value={w.disciplinaryExplanation} onChange={(e) => update('disciplinaryExplanation', e.target.value)} />
          </Field>
        )}
        <Checkbox
          label="Have you ever been adjudicated or convicted of a misdemeanor or felony?"
          checked={w.criminalHistory}
          onChange={(v) => update('criminalHistory', v)}
        />
        {w.criminalHistory && (
          <Field label="Please explain">
            <Textarea value={w.criminalExplanation} onChange={(e) => update('criminalExplanation', e.target.value)} />
          </Field>
        )}
      </div>
    </div>
  );
}
