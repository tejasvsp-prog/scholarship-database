export type Scholarship = {
  id: string;
  name: string;
  sponsor: string;
  amount: number;
  deadline: string;
  level: 'High School' | 'Undergraduate' | 'Graduate' | 'Any';
  fields: string[];
  eligibility: string[];
  tags: string[];
  description: string;
  essayPrompts: string[];
  url?: string;
};

export type Personal = {
  legalFirstName: string;
  legalMiddleName: string;
  legalLastName: string;
  preferredName: string;
  previousLastName: string;
  pronouns: string;
  dob: string;
  sexAssignedAtBirth: string;
  genderIdentity: string;
  raceEthnicity: string[];
  religion: string;
  militaryStatus: string;
  citizenshipStatus: string;
  countriesOfCitizenship: string;
  birthCity: string;
  birthCountry: string;
  yearsInUS: string;
  primaryLanguage: string;
  otherLanguages: string;
  ssn: string;
  feeWaiver: boolean;
};

export type Contact = {
  email: string;
  altEmail: string;
  phoneCell: string;
  phoneHome: string;
  permanentAddress: string;
  apartment: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  mailingSameAsPermanent: boolean;
  mailingAddress: string;
};

export type Family = {
  householdStatus: string;
  parentsMaritalStatus: string;
  numSiblings: string;
  parent1Relationship: string;
  parent1FirstName: string;
  parent1LastName: string;
  parent1Living: string;
  parent1Education: string;
  parent1Occupation: string;
  parent1Employer: string;
  parent1Email: string;
  parent2Relationship: string;
  parent2FirstName: string;
  parent2LastName: string;
  parent2Living: string;
  parent2Education: string;
  parent2Occupation: string;
  parent2Employer: string;
  parent2Email: string;
};

export type Education = {
  currentSchool: string;
  schoolType: string;
  schoolCity: string;
  schoolState: string;
  schoolCountry: string;
  startDate: string;
  expectedGraduation: string;
  classSize: string;
  classRank: string;
  rankingSystem: string;
  gpaScale: string;
  cumulativeGPA: string;
  weightedGPA: string;
  collegesAttended: string;
  collegeCredits: string;
  graduatedEarly: boolean;
  collegeBoardProfile: string;
};

export type TestEntry = {
  test: string;
  date: string;
  score: string;
};

export type Testing = {
  willSubmitTests: string;
  sat: TestEntry;
  act: TestEntry;
  ap: TestEntry[];
  ib: TestEntry[];
  toefl: TestEntry;
  additional: string;
};

export type Activity = {
  type: string;
  position: string;
  organization: string;
  description: string;
  hoursPerWeek: string;
  weeksPerYear: string;
  grades: string[];
  timing: string;
  continueInCollege: boolean;
};

export type Writing = {
  personalEssayPrompt: string;
  personalEssay: string;
  additionalInfo: string;
  disciplinaryHistory: boolean;
  disciplinaryExplanation: string;
  criminalHistory: boolean;
  criminalExplanation: string;
};

export type CourseEntry = {
  name: string;
  level: string;
  grade: string;
  credits: string;
  year: string;
};

export type Courses = {
  scheduleType: string;
  termsPerYear: string;
  courses: CourseEntry[];
};

export type Honor = {
  title: string;
  level: string;
  grade: string;
};

export type Profile = {
  personal: Personal;
  contact: Contact;
  family: Family;
  education: Education;
  testing: Testing;
  activities: Activity[];
  honors: Honor[];
  writing: Writing;
  courses: Courses;
};

export type ApplicationStatus = 'not_started' | 'in_progress' | 'submitted';

export type Application = {
  id: string;
  scholarshipId: string;
  status: ApplicationStatus;
  createdAt: string;
  submittedAt?: string;
  essayAnswers: Record<number, string>;
  recommenderName: string;
  recommenderEmail: string;
  ferpaWaiver: boolean;
};

export type User = { email: string; name: string };

export type ProfileSectionKey =
  | 'personal'
  | 'contact'
  | 'family'
  | 'education'
  | 'testing'
  | 'activities'
  | 'honors'
  | 'writing'
  | 'courses';
