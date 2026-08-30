export interface CertificationRecord {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: string;
  credentialId?: string;
  certificateUrl?: string;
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
    certificateUrl: 'https://drive.google.com/file/d/1UIeT0KnhObjvafoN6VMzbYNR6k4O6_15/view?usp=drivesdk',
    skillsCovered: ['Data Analysis', 'Python Fundamentals', 'Data Visualization', 'Statistical Analysis'],
    description: 'Fundamental certification covering data analysis methodologies, statistical concepts, and data exploration techniques.'
  }
];
