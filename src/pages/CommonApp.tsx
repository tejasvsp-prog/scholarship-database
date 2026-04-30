import { useState } from 'react';
import type { ProfileSectionKey } from '../types';
import { useStore } from '../store';
import { ProgressBar, Card } from '../components/ui';
import { PersonalSection } from './sections/PersonalSection';
import { ContactSection } from './sections/ContactSection';
import { FamilySection } from './sections/FamilySection';
import { EducationSection } from './sections/EducationSection';
import { TestingSection } from './sections/TestingSection';
import { ActivitiesSection } from './sections/ActivitiesSection';
import { HonorsSection } from './sections/HonorsSection';
import { WritingSection } from './sections/WritingSection';
import { CoursesSection } from './sections/CoursesSection';

const SECTIONS: { key: ProfileSectionKey; label: string; description: string }[] = [
  { key: 'personal', label: 'Profile', description: 'Name, demographics, citizenship' },
  { key: 'contact', label: 'Contact', description: 'Address, phone, email' },
  { key: 'family', label: 'Family', description: 'Household, parents, siblings' },
  { key: 'education', label: 'Education', description: 'School, GPA, class rank' },
  { key: 'testing', label: 'Testing', description: 'SAT, ACT, AP, IB, TOEFL' },
  { key: 'activities', label: 'Activities', description: 'Up to 10 activities' },
  { key: 'honors', label: 'Honors', description: 'Up to 5 academic honors' },
  { key: 'writing', label: 'Writing', description: 'Personal essay, additional info' },
  { key: 'courses', label: 'Courses & Grades', description: 'Self-reported coursework' },
];

export default function CommonApp() {
  const { sectionCompleteness, overallCompleteness } = useStore();
  const [active, setActive] = useState<ProfileSectionKey>('personal');

  function renderSection() {
    switch (active) {
      case 'personal':
        return <PersonalSection />;
      case 'contact':
        return <ContactSection />;
      case 'family':
        return <FamilySection />;
      case 'education':
        return <EducationSection />;
      case 'testing':
        return <TestingSection />;
      case 'activities':
        return <ActivitiesSection />;
      case 'honors':
        return <HonorsSection />;
      case 'writing':
        return <WritingSection />;
      case 'courses':
        return <CoursesSection />;
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-slate-900">Common App</h1>
        <p className="mt-1 text-sm text-slate-600">
          Build your profile once. Every scholarship application reuses these answers.
        </p>
        <div className="mt-4 flex items-center gap-3">
          <div className="flex-1 max-w-md">
            <ProgressBar value={overallCompleteness} />
          </div>
          <span className="text-sm font-medium text-slate-700">
            {overallCompleteness}% complete
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <nav className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {SECTIONS.map((s) => {
              const pct = sectionCompleteness[s.key];
              const isActive = active === s.key;
              return (
                <button
                  key={s.key}
                  onClick={() => setActive(s.key)}
                  className={`group flex w-full items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 text-left transition last:border-b-0 ${
                    isActive
                      ? 'bg-brand-50'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <div
                      className={`text-sm font-medium ${
                        isActive ? 'text-brand-700' : 'text-slate-900'
                      }`}
                    >
                      {s.label}
                    </div>
                    <div className="truncate text-[11px] text-slate-500">{s.description}</div>
                  </div>
                  <div className="flex h-7 w-7 flex-none items-center justify-center rounded-full text-[10px] font-semibold">
                    {pct === 100 ? (
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-500 text-white">
                        ✓
                      </span>
                    ) : (
                      <span
                        className={`grid h-7 w-7 place-items-center rounded-full border ${
                          pct > 0
                            ? 'border-brand-300 bg-brand-50 text-brand-700'
                            : 'border-slate-200 bg-white text-slate-400'
                        }`}
                      >
                        {pct}%
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </nav>
        </aside>

        <main>
          <Card>{renderSection()}</Card>
        </main>
      </div>
    </div>
  );
}
