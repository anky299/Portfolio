export interface AchievementRecord {
  id: string;
  title: string;
  category: string;
  organiser: string;
  totalTeams: number;
  finalRank: string;
  description: string;
  highlights: string[];
}

export const achievementsData: AchievementRecord[] = [
  {
    id: 'webathon-2',
    title: 'Webathon 2.0',
    category: 'University Hackathon',
    organiser: 'University-Organised Hackathon',
    totalTeams: 100,
    finalRank: 'Top 20',
    description: 'Competitive university-wide web hackathon featuring 100 competing developer teams. Ranked among the Top 20 teams for web application innovation.',
    highlights: [
      'Engineered web application prototype within time-constrained hackathon window.',
      'Ranked among Top 20 teams out of 100 total competing teams.'
    ]
  }
];
