
export interface JourneyItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  type: 'education' | 'development' | 'project';
}

export const journey: JourneyItem[] = [
  {
    id: 'computer-science',
    period: '2026 — 2030',
    title: 'B.Tech Computer Science Engineering',
    organization: 'Chitkara University',
    description:
      'Undergraduate studies specialising in Artificial Intelligence and Machine Learning, building foundations in computer science, programming and intelligent systems.',
    type: 'education',
  },
  {
    id: 'python-development',
    period: 'Ongoing',
    title: 'Python & Software Development',
    organization: 'Independent Learning',
    description:
      'Developing practical programming skills through Python projects, modular code, testing, debugging and software engineering practices.',
    type: 'development',
  },
  {
    id: 'machine-learning',
    period: 'Ongoing',
    title: 'Machine Learning Exploration',
    organization: 'Learning & Experimentation',
    description:
      'Exploring data preparation, feature engineering, classical machine learning, model evaluation and the fundamentals of deep learning.',
    type: 'development',
  },
  {
    id: 'project-building',
    period: 'Ongoing',
    title: 'Building Practical Projects',
    organization: 'Personal Engineering Portfolio',
    description:
      'Applying concepts through data analysis tools, computer vision experiments, recommendation systems and procedural generation.',
    type: 'project',
  },
];
