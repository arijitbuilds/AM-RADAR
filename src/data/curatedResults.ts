export interface CuratedResult {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  tags: string[];
}

export const curatedResults: CuratedResult[] = [
  {
    id: '1',
    title: 'YouTube Growth Strategy 2026',
    description: 'Master the new algorithm changes and leverage AI-driven content creation for explosive growth.',
    url: 'https://example.com/yt-growth',
    category: 'YouTube Growth',
    tags: ['youtube', 'growth', 'strategy']
  },
  {
    id: '2',
    title: 'Top 10 AI Tools for Productivity',
    description: 'A curated list of the most effective AI tools to automate your workflow and save hours every day.',
    url: 'https://example.com/ai-tools',
    category: 'AI Tools',
    tags: ['ai', 'productivity', 'tools']
  },
  {
    id: '3',
    title: 'Modern Business Ideas for Solopreneurs',
    description: 'Low-capital, high-margin business models that are trending in 2026.',
    url: 'https://example.com/business-ideas',
    category: 'Business Ideas',
    tags: ['business', 'startup', 'solopreneur']
  },
  {
    id: '4',
    title: 'Study Hacks for High Performance',
    description: 'Scientific techniques to improve focus, memory retention, and overall academic performance.',
    url: 'https://example.com/study-hacks',
    category: 'Study Hacks',
    tags: ['study', 'learning', 'productivity']
  },
  {
    id: '5',
    title: 'Viral Shorts Secrets',
    description: 'How to create short-form content that consistently goes viral across TikTok, Reels, and YouTube Shorts.',
    url: 'https://example.com/viral-shorts',
    category: 'YouTube Growth',
    tags: ['shorts', 'viral', 'content']
  },
  {
    id: '6',
    title: 'Ceo Arijit Mahata - Visionary Leadership',
    description: 'Insights into the leadership style and vision of Arijit Mahata, CEO of AM Radar.',
    url: 'https://example.com/arijit-mahata',
    category: 'Business Ideas',
    tags: ['ceo', 'leadership', 'arijit mahata']
  }
];
