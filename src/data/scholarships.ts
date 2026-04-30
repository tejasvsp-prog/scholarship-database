import type { Scholarship } from '../types';

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'horizon-stem',
    name: 'Horizon STEM Excellence Award',
    sponsor: 'Horizon Foundation',
    amount: 10000,
    deadline: '2026-06-15',
    level: 'Undergraduate',
    fields: ['STEM', 'Engineering', 'Computer Science'],
    eligibility: ['US citizen or permanent resident', 'GPA 3.5+', 'Pursuing a STEM major'],
    tags: ['Merit', 'STEM', 'Renewable'],
    description:
      'A merit-based award for undergraduates pursuing degrees in science, technology, engineering, or mathematics. Recipients gain access to Horizon mentor network and summer research grants.',
    essayPrompts: [
      'Describe a problem in your field that you would like to help solve, and how your studies prepare you for it. (500 words)',
      'Tell us about a time you turned curiosity into action. (300 words)',
    ],
  },
  {
    id: 'first-gen-rising',
    name: 'First-Gen Rising Scholars',
    sponsor: 'National Education Trust',
    amount: 5000,
    deadline: '2026-05-01',
    level: 'Undergraduate',
    fields: ['Any'],
    eligibility: ['First-generation college student', 'Demonstrated financial need', 'Any major'],
    tags: ['First-Gen', 'Need-Based'],
    description:
      'Supports first-generation college students with one-time tuition assistance plus a peer-coaching program through graduation.',
    essayPrompts: [
      'What does being the first in your family to attend college mean to you? (400 words)',
      'How will this scholarship change your trajectory? (250 words)',
    ],
  },
  {
    id: 'arts-bridge',
    name: 'ArtsBridge Creative Futures Grant',
    sponsor: 'ArtsBridge Council',
    amount: 7500,
    deadline: '2026-04-20',
    level: 'High School',
    fields: ['Arts', 'Design', 'Music', 'Film'],
    eligibility: ['High school senior', 'Portfolio required', 'Pursuing a creative discipline'],
    tags: ['Arts', 'Portfolio'],
    description:
      'For graduating high school seniors entering a creative discipline. Includes a residency week at the ArtsBridge studio in Brooklyn.',
    essayPrompts: [
      'Describe the body of work you would make with one year and unlimited resources. (500 words)',
      'Who is an artist who shaped you and why? (250 words)',
    ],
  },
  {
    id: 'civic-leaders',
    name: 'Civic Leaders Fellowship',
    sponsor: 'Civic Futures Institute',
    amount: 12000,
    deadline: '2026-07-10',
    level: 'Graduate',
    fields: ['Public Policy', 'Law', 'Social Work'],
    eligibility: ['Graduate student', 'Documented community leadership', 'US-based program'],
    tags: ['Leadership', 'Public Service'],
    description:
      'A fellowship for graduate students committed to public-interest careers, with stipend, summer placement, and a cohort of 25 fellows nationwide.',
    essayPrompts: [
      'Describe a civic problem you have worked on and what you learned from setbacks. (600 words)',
      'Where do you see yourself in ten years and why does it require this fellowship? (300 words)',
    ],
  },
  {
    id: 'green-future',
    name: 'Green Future Climate Award',
    sponsor: 'EarthNow',
    amount: 6000,
    deadline: '2026-05-30',
    level: 'Undergraduate',
    fields: ['Environmental Science', 'Sustainability', 'Engineering'],
    eligibility: ['Any undergraduate year', 'Climate-related project or coursework'],
    tags: ['Climate', 'Renewable'],
    description:
      'Recognizes undergraduates advancing climate solutions through coursework, research, or activism.',
    essayPrompts: [
      'What climate-related project are you most proud of, and what would you do differently? (400 words)',
    ],
  },
  {
    id: 'codeher',
    name: 'CodeHer Women in Tech Scholarship',
    sponsor: 'CodeHer.org',
    amount: 8000,
    deadline: '2026-03-15',
    level: 'Undergraduate',
    fields: ['Computer Science', 'Software Engineering', 'Data Science'],
    eligibility: ['Identify as a woman or non-binary', 'Pursuing a computing degree'],
    tags: ['Women in Tech', 'Diversity'],
    description:
      'Supports women and non-binary students in computing with tuition aid and a one-year mentorship from a senior industry engineer.',
    essayPrompts: [
      'Tell us about a project that made you fall in love with code. (350 words)',
      'How will you pay it forward in tech? (250 words)',
    ],
  },
  {
    id: 'small-town-scholar',
    name: 'Small-Town Scholar Award',
    sponsor: 'Heartland Foundation',
    amount: 3500,
    deadline: '2026-04-05',
    level: 'High School',
    fields: ['Any'],
    eligibility: ['Graduating senior from a town < 25,000', 'GPA 3.0+'],
    tags: ['Rural', 'Community'],
    description:
      'For graduating seniors from small towns who plan to bring their education back to their community.',
    essayPrompts: [
      'How has your hometown shaped what you want to become? (400 words)',
    ],
  },
  {
    id: 'health-heroes',
    name: 'Future Health Heroes Scholarship',
    sponsor: 'MedPath Alliance',
    amount: 9000,
    deadline: '2026-06-01',
    level: 'Undergraduate',
    fields: ['Pre-Med', 'Nursing', 'Public Health'],
    eligibility: ['Pursuing a healthcare-related major', 'Volunteer experience preferred'],
    tags: ['Healthcare', 'Service'],
    description:
      'Tuition support for students entering the healthcare workforce, with optional clinical shadowing placement.',
    essayPrompts: [
      'Describe a moment that confirmed your path into healthcare. (400 words)',
      'What is one thing you would change about US healthcare and why? (250 words)',
    ],
  },
  {
    id: 'global-citizen',
    name: 'Global Citizen Language Award',
    sponsor: 'World Languages Trust',
    amount: 4000,
    deadline: '2026-05-20',
    level: 'Any',
    fields: ['Languages', 'International Studies'],
    eligibility: ['Studying a second language', 'Plan to study abroad within 2 years'],
    tags: ['Study Abroad', 'Languages'],
    description:
      'Helps fund a semester abroad for students committed to deepening fluency in a second language.',
    essayPrompts: [
      'Why this language, why this country, and why now? (350 words)',
    ],
  },
  {
    id: 'entrepreneurs-edge',
    name: "Entrepreneur's Edge Grant",
    sponsor: 'Foundry Ventures',
    amount: 15000,
    deadline: '2026-08-01',
    level: 'Any',
    fields: ['Business', 'Entrepreneurship'],
    eligibility: ['Currently building a venture', 'Open to all students'],
    tags: ['Startup', 'Business'],
    description:
      'A no-strings grant for student founders. Recipients get cash, office hours with Foundry partners, and a demo-day spot.',
    essayPrompts: [
      'What are you building, who is it for, and why you? (500 words)',
      'What is the biggest assumption in your business and how will you test it? (250 words)',
    ],
  },
  {
    id: 'second-chance',
    name: 'Second Chance Returners Scholarship',
    sponsor: 'New Path Education Fund',
    amount: 5500,
    deadline: '2026-07-15',
    level: 'Undergraduate',
    fields: ['Any'],
    eligibility: ['Returning to college after 2+ year gap', '23 years or older'],
    tags: ['Returner', 'Need-Based'],
    description:
      'For adult learners returning to higher education, with childcare stipend available on request.',
    essayPrompts: [
      'What brought you back, and what is different this time? (400 words)',
    ],
  },
  {
    id: 'athlete-academic',
    name: 'Student-Athlete Academic Honors',
    sponsor: 'Champion Mind Foundation',
    amount: 4500,
    deadline: '2026-05-10',
    level: 'High School',
    fields: ['Any'],
    eligibility: ['Varsity athlete', 'GPA 3.6+'],
    tags: ['Athletics', 'Merit'],
    description:
      'Honors graduating senior athletes who have balanced rigorous academics with varsity competition.',
    essayPrompts: [
      'How has your sport made you a better student? (300 words)',
    ],
  },
];

export function findScholarship(id: string): Scholarship | undefined {
  return SCHOLARSHIPS.find((s) => s.id === id);
}
