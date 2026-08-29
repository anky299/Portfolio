export interface EducationRecord {
  id: string;
  year: string;
  period: string;
  degree: string;
  fieldOfStudy: string;
  institution: string;
  location: string;
  grade: string;
  gradeType: 'CGPA' | 'Percentage';
  active?: boolean;
  highlights: string[];
}

export const educationData: EducationRecord[] = [
  {
    id: 'btech-cse',
    year: '2025',
    period: 'Aug 2025 – Present',
    degree: 'Bachelor of Technology (B.Tech)',
    fieldOfStudy: 'Computer Science and Engineering',
    institution: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    grade: '9.31',
    gradeType: 'CGPA',
    active: true,
    highlights: [
      'Pursuing B.Tech in Computer Science and Engineering with a 9.31 CGPA.',
      'Focusing on software engineering principles, algorithm design, data structures, and web system architecture.'
    ]
  },
  {
    id: 'higher-secondary',
    year: '2024',
    period: '2024',
    degree: 'Higher Secondary Education',
    fieldOfStudy: 'Science Stream (Class XII)',
    institution: 'Universal Public School',
    location: 'Deoria, Uttar Pradesh',
    grade: '82%',
    gradeType: 'Percentage',
    active: false,
    highlights: [
      'Completed Higher Secondary Education (Class XII) with 82% score.',
      'Built strong analytical foundation in mathematics, physics, and computer fundamentals.'
    ]
  },
  {
    id: 'secondary',
    year: '2022',
    period: '2022',
    degree: 'Secondary Education',
    fieldOfStudy: 'General Academics (Class X)',
    institution: 'Universal Public School',
    location: 'Deoria, Uttar Pradesh',
    grade: '95%',
    gradeType: 'Percentage',
    active: false,
    highlights: [
      'Completed Secondary Education (Class X) with 95% distinction score.',
      'Demonstrated academic excellence in core science and mathematics.'
    ]
  }
];
