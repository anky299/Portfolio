export interface DetailedProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tagline: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  category: 'Full Stack Systems' | 'Web Applications' | 'Data & Visualizations';
  featured: boolean;
  githubUrl?: string | null;
  liveUrl?: string | null;
  architectureHighlights: string[];
  whatILearned: string[];
  visualType: 'roomsync' | 'habitflow' | 'weatherwatcher';
}

export const projectsData: DetailedProject[] = [
  {
    id: 'roomsync',
    number: '01',
    title: 'SyncRoom',
    subtitle: 'Room-Based Synchronized Listening Platform',
    tagline: 'Real-time media synchronization platform enabling friends to listen together across devices with host controls and latency management.',
    problem: 'Friends wanted to listen to the same music together in real time across different locations and devices, but manual playback synchronization caused constant timing drift and lag.',
    solution: 'Engineered a room-based platform featuring a latency-control mechanism, host-controlled playback access, integrated Spotify and YouTube API streams, live chat, and shared playlist queues supporting 10–20 concurrent users per room.',
    keyFeatures: [
      'Room-based synchronized playback across multi-device clients',
      'Host-controlled playback access & room governance',
      'Dual Spotify API & YouTube API media stream integration',
      'Latency-control mechanism & jitter compensation',
      'Shared real-time playlist queue management',
      'Integrated live text chat for room participants',
      'Support for 10–20 concurrent users per room session'
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Prisma ORM',
      'NextAuth.js',
      'Tailwind CSS',
      'Three.js',
      'Spotify API',
      'YouTube API',
      'Docker'
    ],
    category: 'Full Stack Systems',
    featured: true,
    githubUrl: 'https://github.com/anky299/SyncRoom',
    liveUrl: 'https://sync-room-eftf.vercel.app/',
    architectureHighlights: [
      'Built a latency-control algorithm compensating for client network jitter',
      'Designed host authorization workflow for room media state mutation',
      'Containerized development environment with Docker for reproducible builds'
    ],
    whatILearned: [
      'Architecting real-time state synchronization algorithms across distributed web clients.',
      'Managing third-party OAuth authentication tokens safely with NextAuth.js.',
      'Handling WebSocket event streams and managing low-latency audio sync buffering.'
    ],
    visualType: 'roomsync'
  },
  {
    id: 'habitflow',
    number: '02',
    title: 'HabbitFlow',
    subtitle: 'Habit-Tracking & Analytics Application',
    tagline: 'Data-driven habit tracker with streak visualization, progress analytics, and competitive social challenges.',
    problem: 'Maintaining long-term consistency in personal habits is difficult without structured visualization, social accountability, and progress feedback.',
    solution: 'Developed a full-stack tracking application combining secure authentication, automated habit reminders, streak tracking, daily/weekly/monthly analytics charts, and competitive social challenges.',
    keyFeatures: [
      'Secure user authentication & profile management',
      'Streak tracking system with consistency indicators',
      'Automated daily habit reminders',
      'Daily, weekly, and monthly progress breakdown charts',
      'Social challenges & competitive friend tracking',
      'Responsive data visualization dashboards'
    ],
    technologies: [
      'React',
      'Tailwind CSS',
      'FastAPI (Python)',
      'PostgreSQL',
      'SQLAlchemy',
      'Supabase / NextAuth',
      'Vercel / Render'
    ],
    category: 'Web Applications',
    featured: false,
    githubUrl: 'https://github.com/anky299/HabbitFlow',
    liveUrl: null,
    architectureHighlights: [
      'FastAPI asynchronous backend endpoints for metric aggregation',
      'PostgreSQL relational schema with indexed streak tracking tables',
      'Responsive charts built with modern utility styling'
    ],
    whatILearned: [
      'Designing relational database schemas optimized for historical daily metric aggregation.',
      'Building asynchronous Python backend APIs using FastAPI and SQLAlchemy ORM.',
      'Implementing streak calculation logic resilient to timezone variations.'
    ],
    visualType: 'habitflow'
  },
  {
    id: 'weatherwatcher',
    number: '03',
    title: 'Weather Anomaly Detector',
    subtitle: 'Location-Search Weather & Anomaly Tool',
    tagline: 'Interactive weather visualization tool featuring historical average comparisons, anomaly detection, and 3D WebGL Earth visualization.',
    problem: 'Standard weather applications present static current temperatures without context on historical averages or localized weather anomaly detection.',
    solution: 'Built an interactive location-search weather tool that ingests OpenWeather API data, computes historical average deviations, highlights weather anomalies, and renders an interactive 3D WebGL Earth sphere.',
    keyFeatures: [
      'Real-time weather data fetching via OpenWeather API',
      'Historical weather average comparison algorithms',
      'Temperature & precipitation anomaly detection',
      'Interactive 3D WebGL Earth globe visualization',
      'Responsive trend charts & location search'
    ],
    technologies: [
      'Python',
      'Flask',
      'Gunicorn',
      'JavaScript',
      'HTML5 / CSS3',
      'Jinja2',
      'Three.js / WebGL',
      'Render / Vercel'
    ],
    category: 'Data & Visualizations',
    featured: false,
    githubUrl: 'https://github.com/anky299/weather-anomaly-detection',
    liveUrl: 'https://weather-watcher-two.vercel.app/',
    architectureHighlights: [
      'Flask backend handling third-party OpenWeather API rate limiting and response caching',
      'Three.js WebGL sphere rendering global location coordinates dynamically',
      'Responsive client search interface with historical anomaly indicators'
    ],
    whatILearned: [
      'Ingesting and caching third-party REST API telemetry efficiently in Flask.',
      'Mathematical modeling of weather anomaly deviations against historical baselines.',
      'Creating interactive 3D WebGL sphere geometry and mapping coordinates with Three.js.'
    ],
    visualType: 'weatherwatcher'
  }
];
