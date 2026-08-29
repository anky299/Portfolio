export interface StatItemData {
  id: string;
  value: string;
  numericValue?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  description: string;
  highlight?: boolean;
}

export interface Profile {
  name: string;
  role: string;
  subRole: string;
  tagline: string;
  bio: string[];
  status: string;
  location: string;
  availability: string;
  stats: StatItemData[];
}

export const profileData: Profile = {
  name: 'Ankit Goswami',
  role: 'Computer Science Student',
  subRole: 'Software Developer',
  tagline: 'Architecting scalable software, exploring core computer science systems & building modern web applications.',
  bio: [
    'I am a Computer Science student and software developer driven by a passion for building practical, well-architected applications. I bridge theoretical computer science principles with modern full-stack development to solve real-world problems.',
    'Whether designing efficient algorithm logic, building responsive web applications with React and Next.js, or exploring system architectures, I focus on write clean, maintainable code with high performance.'
  ],
  status: 'Open to Software Engineering opportunities & collaborations',
  location: 'India',
  availability: 'Available for Projects & Roles',
  stats: [
    {
      id: 'projects',
      value: '03',
      numericValue: 3,
      label: 'PROJECTS',
      description: 'Featured Software Engineering Projects'
    },
    {
      id: 'cgpa',
      value: '9.31',
      numericValue: 9.31,
      label: 'CGPA',
      description: 'Academic Cumulative Grade Point Average',
      highlight: true
    },
    {
      id: 'webathon',
      value: 'TOP 20',
      label: 'WEBATHON',
      description: 'National Webathon Competition Finale'
    },
    {
      id: 'degree',
      value: '2025',
      numericValue: 2025,
      label: 'B.TECH',
      description: 'Computer Science & Engineering Graduation Year'
    }
  ]
};
