export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  level: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Languages and problem-solving foundations',
    level: 'Working knowledge',
    skills: ['Python', 'C', 'C++'],
  },
  {
    id: 'data',
    title: 'Data Science',
    description: 'Data manipulation, exploration and visualisation',
    level: 'Developing',
    skills: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Plotly',
    ],
  },
  {
    id: 'machine-learning',
    title: 'AI & Machine Learning',
    description: 'Core concepts and practical experimentation',
    level: 'Currently learning',
    skills: [
      'Machine Learning',
      'Scikit-learn',
      'Feature Engineering',
      'Model Evaluation',
      'Computer Vision',
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    description: 'Tools used in development and experimentation',
    level: 'Working knowledge',
    skills: [
      'Git',
      'GitHub',
      'Jupyter Notebook',
      'VS Code',
      'PowerShell',
    ],
  },
];