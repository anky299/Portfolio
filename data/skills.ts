export interface TechNode {
  id: string;
  name: string;
  category: 'Languages' | 'Web' | 'Database & Tools' | 'Frameworks';
  description: string;
  usedInProjects?: string[];
  connectedTo: string[]; // Node IDs connected in constellation graph
  x: number; // Percentage coordinate X for constellation positioning
  y: number; // Percentage coordinate Y for constellation positioning
  iconName: string;
}

export interface SoftSkill {
  id: string;
  name: string;
  tagline: string;
  description: string;
  iconName: string;
}

export const techNodesData: TechNode[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    description: 'High-level programming language used for software development, script automation, and algorithm implementation.',
    usedInProjects: ['HabitFlow', 'WeatherWatcher'],
    connectedTo: ['c', 'mysql', 'git'],
    x: 25,
    y: 20,
    iconName: 'FileCode'
  },
  {
    id: 'c',
    name: 'C',
    category: 'Languages',
    description: 'Low-level procedural programming language fundamental for understanding memory management and computer architecture.',
    connectedTo: ['python', 'mysql'],
    x: 18,
    y: 50,
    iconName: 'Cpu'
  },
  {
    id: 'html',
    name: 'HTML5',
    category: 'Web',
    description: 'Semantic markup language providing structure and accessibility standards for web applications.',
    connectedTo: ['css', 'react'],
    x: 75,
    y: 20,
    iconName: 'Globe'
  },
  {
    id: 'css',
    name: 'CSS3',
    category: 'Web',
    description: 'Modern styling, layout systems, flexbox/grid architecture, and keyframe visual animations.',
    connectedTo: ['html', 'react', 'nextjs'],
    x: 82,
    y: 50,
    iconName: 'Layout'
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database & Tools',
    description: 'Relational database management system for structured data modeling, indexing, and SQL querying.',
    connectedTo: ['python', 'c', 'git'],
    x: 30,
    y: 80,
    iconName: 'Database'
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Database & Tools',
    description: 'Distributed version control system for tracking code changes, branching, and repository history.',
    connectedTo: ['github', 'mysql', 'python'],
    x: 55,
    y: 85,
    iconName: 'GitBranch'
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Database & Tools',
    description: 'Cloud platform for code hosting, pull request reviews, version control collaboration, and CI workflows.',
    connectedTo: ['git', 'nextjs'],
    x: 72,
    y: 80,
    iconName: 'Github'
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frameworks',
    description: 'Declarative component-based UI framework for building responsive user interfaces.',
    usedInProjects: ['Developer Universe Portfolio'],
    connectedTo: ['html', 'css', 'nextjs', 'typescript'],
    x: 60,
    y: 28,
    iconName: 'Layers'
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frameworks',
    description: 'React framework featuring App Router architecture, server components, static generation, and performance optimization.',
    usedInProjects: ['Developer Universe Portfolio'],
    connectedTo: ['react', 'css', 'typescript', 'github'],
    x: 42,
    y: 28,
    iconName: 'Terminal'
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Languages',
    description: 'Typed superset of JavaScript enhancing code safety, refactoring confidence, and architecture readability.',
    usedInProjects: ['Developer Universe Portfolio'],
    connectedTo: ['react', 'nextjs', 'python'],
    x: 50,
    y: 15,
    iconName: 'Code'
  }
];

export const softSkillsData: SoftSkill[] = [
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    tagline: 'Algorithmic Logic & Decomposition',
    description: 'Breaking down complex computing challenges into modular, testable, and efficient sub-problems.',
    iconName: 'Brain'
  },
  {
    id: 'team-collaboration',
    name: 'Team Collaboration',
    tagline: 'Cross-functional Communication',
    description: 'Working seamlessly across team environments, sharing knowledge, and contributing to code reviews.',
    iconName: 'Users'
  },
  {
    id: 'time-management',
    name: 'Time Management',
    tagline: 'Prioritization & Delivery',
    description: 'Balancing academic coursework, engineering projects, and self-directed skill enhancement efficiently.',
    iconName: 'Clock'
  },
  {
    id: 'adaptability',
    name: 'Adaptability',
    tagline: 'Rapid Technology Adoption',
    description: 'Quickly mastering new programming paradigms, frameworks, and developer workflows as technology evolves.',
    iconName: 'Compass'
  }
];
