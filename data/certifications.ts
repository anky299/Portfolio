export interface CertificationRecord {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: string;
  credentialId?: string;
  skillsCovered: string[];
  description: string;
}

export const certificationsData: CertificationRecord[] = [
  {
    id: 'data-science-beginners',
    title: 'Data Science for Beginners',
    issuer: 'Board Infinity',
    issueDate: 'Feb 2026',
    category: 'Data Science & Analytics',
    skillsCovered: ['Data Analysis', 'Python Fundamentals', 'Data Visualization', 'Statistical Analysis'],
    description: 'Fundamental certification covering data analysis methodologies, statistical concepts, and data exploration techniques.'
  },
  {
    id: 'healthy-habits',
    title: 'Healthy Habits for Healthy Life',
    issuer: 'Edutech Hub',
    issueDate: 'Oct 2025',
    category: 'Wellness & Professional Discipline',
    skillsCovered: ['Time Management', 'Personal Discipline', 'Productivity Systems', 'Wellbeing'],
    description: 'Specialized course focusing on personal habit formation, daily routine optimization, and maintaining physical and mental health.'
  }
];
