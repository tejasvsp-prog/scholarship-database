import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type {
  Activity,
  Application,
  Honor,
  Profile,
  ProfileSectionKey,
  User,
} from './types';

const EMPTY_ACTIVITY: Activity = {
  type: '',
  position: '',
  organization: '',
  description: '',
  hoursPerWeek: '',
  weeksPerYear: '',
  grades: [],
  timing: '',
  continueInCollege: false,
};

export const EMPTY_PROFILE: Profile = {
  personal: {
    legalFirstName: '',
    legalMiddleName: '',
    legalLastName: '',
    preferredName: '',
    previousLastName: '',
    pronouns: '',
    dob: '',
    sexAssignedAtBirth: '',
    genderIdentity: '',
    raceEthnicity: [],
    religion: '',
    militaryStatus: '',
    citizenshipStatus: '',
    countriesOfCitizenship: '',
    birthCity: '',
    birthCountry: '',
    yearsInUS: '',
    primaryLanguage: '',
    otherLanguages: '',
    ssn: '',
    feeWaiver: false,
  },
  contact: {
    email: '',
    altEmail: '',
    phoneCell: '',
    phoneHome: '',
    permanentAddress: '',
    apartment: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
    mailingSameAsPermanent: true,
    mailingAddress: '',
  },
  family: {
    householdStatus: '',
    parentsMaritalStatus: '',
    numSiblings: '',
    parent1Relationship: '',
    parent1FirstName: '',
    parent1LastName: '',
    parent1Living: '',
    parent1Education: '',
    parent1Occupation: '',
    parent1Employer: '',
    parent1Email: '',
    parent2Relationship: '',
    parent2FirstName: '',
    parent2LastName: '',
    parent2Living: '',
    parent2Education: '',
    parent2Occupation: '',
    parent2Employer: '',
    parent2Email: '',
  },
  education: {
    currentSchool: '',
    schoolType: '',
    schoolCity: '',
    schoolState: '',
    schoolCountry: 'United States',
    startDate: '',
    expectedGraduation: '',
    classSize: '',
    classRank: '',
    rankingSystem: '',
    gpaScale: '4.0',
    cumulativeGPA: '',
    weightedGPA: '',
    collegesAttended: '',
    collegeCredits: '',
    graduatedEarly: false,
    collegeBoardProfile: '',
  },
  testing: {
    willSubmitTests: '',
    sat: { test: 'SAT', date: '', score: '' },
    act: { test: 'ACT', date: '', score: '' },
    ap: [],
    ib: [],
    toefl: { test: 'TOEFL', date: '', score: '' },
    additional: '',
  },
  activities: [{ ...EMPTY_ACTIVITY }],
  honors: [{ title: '', level: '', grade: '' }],
  writing: {
    personalEssayPrompt: '',
    personalEssay: '',
    additionalInfo: '',
    disciplinaryHistory: false,
    disciplinaryExplanation: '',
    criminalHistory: false,
    criminalExplanation: '',
  },
  courses: {
    scheduleType: '',
    termsPerYear: '',
    courses: [],
  },
};

type StoreValue = {
  user: User | null;
  signIn: (email: string, name: string) => void;
  signOut: () => void;
  profile: Profile;
  setProfile: (p: Profile) => void;
  updateSection: <K extends ProfileSectionKey>(key: K, value: Profile[K]) => void;
  applications: Application[];
  startApplication: (scholarshipId: string) => Application;
  saveApplication: (app: Application) => void;
  submitApplication: (id: string) => void;
  deleteApplication: (id: string) => void;
  getApplicationFor: (scholarshipId: string) => Application | undefined;
  sectionCompleteness: Record<ProfileSectionKey, number>;
  overallCompleteness: number;
};

const StoreCtx = createContext<StoreValue | null>(null);

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function newId() {
  return Math.random().toString(36).slice(2, 10);
}

function isFilled(v: unknown): boolean {
  if (v == null) return false;
  if (typeof v === 'string') return v.trim().length > 0;
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return true;
  if (Array.isArray(v)) return v.some(isFilled);
  if (typeof v === 'object') return Object.values(v as Record<string, unknown>).some(isFilled);
  return false;
}

function sectionPercent(obj: unknown): number {
  if (!obj || typeof obj !== 'object') return 0;
  if (Array.isArray(obj)) {
    if (obj.length === 0) return 0;
    const filled = obj.filter(isFilled).length;
    return Math.round((filled / Math.max(obj.length, 1)) * 100);
  }
  const entries = Object.values(obj as Record<string, unknown>);
  if (entries.length === 0) return 0;
  const filled = entries.filter(isFilled).length;
  return Math.round((filled / entries.length) * 100);
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => loadJSON<User | null>('sh_user', null));
  const [profile, setProfileState] = useState<Profile>(() =>
    loadJSON<Profile>('sh_profile', EMPTY_PROFILE),
  );
  const [applications, setApplications] = useState<Application[]>(() =>
    loadJSON<Application[]>('sh_applications', []),
  );

  useEffect(() => {
    localStorage.setItem('sh_user', JSON.stringify(user));
  }, [user]);
  useEffect(() => {
    localStorage.setItem('sh_profile', JSON.stringify(profile));
  }, [profile]);
  useEffect(() => {
    localStorage.setItem('sh_applications', JSON.stringify(applications));
  }, [applications]);

  const value = useMemo<StoreValue>(() => {
    const sectionCompleteness: Record<ProfileSectionKey, number> = {
      personal: sectionPercent(profile.personal),
      contact: sectionPercent(profile.contact),
      family: sectionPercent(profile.family),
      education: sectionPercent(profile.education),
      testing: sectionPercent(profile.testing),
      activities: sectionPercent(profile.activities),
      honors: sectionPercent(profile.honors),
      writing: sectionPercent(profile.writing),
      courses: sectionPercent(profile.courses),
    };
    const vals = Object.values(sectionCompleteness);
    const overall = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);

    return {
      user,
      signIn: (email, name) => setUser({ email, name }),
      signOut: () => setUser(null),
      profile,
      setProfile: setProfileState,
      updateSection: (key, value) =>
        setProfileState((prev) => ({ ...prev, [key]: value })),
      applications,
      startApplication: (scholarshipId) => {
        const existing = applications.find((a) => a.scholarshipId === scholarshipId);
        if (existing) return existing;
        const app: Application = {
          id: newId(),
          scholarshipId,
          status: 'in_progress',
          createdAt: new Date().toISOString(),
          essayAnswers: {},
          recommenderName: '',
          recommenderEmail: '',
          ferpaWaiver: false,
        };
        setApplications((p) => [...p, app]);
        return app;
      },
      saveApplication: (app) =>
        setApplications((prev) => prev.map((a) => (a.id === app.id ? app : a))),
      submitApplication: (id) =>
        setApplications((prev) =>
          prev.map((a) =>
            a.id === id ? { ...a, status: 'submitted', submittedAt: new Date().toISOString() } : a,
          ),
        ),
      deleteApplication: (id) =>
        setApplications((prev) => prev.filter((a) => a.id !== id)),
      getApplicationFor: (sid) => applications.find((a) => a.scholarshipId === sid),
      sectionCompleteness,
      overallCompleteness: overall,
    };
  }, [user, profile, applications]);

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export const EMPTY_ACTIVITY_ROW: Activity = EMPTY_ACTIVITY;
export const EMPTY_HONOR_ROW: Honor = { title: '', level: '', grade: '' };
