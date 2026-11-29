
export type ProjectStatus = 'Built' | 'Prototype' | 'In Progress';

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  status: ProjectStatus;
  technologies: string[];
  highlight: string;
  repositoryUrl: string;
}

export const projects: Project[] = [
  {
    id: 'aladdin-analyst',
    number: '01',
    title: 'Aladdin Analyst AI',
    category: 'AI / DATA ENGINEERING',
    description:
      'A Python data-analysis toolkit covering structured data ingestion, profiling, data quality, cleaning workflows, insights, visualisation and reporting.',
    status: 'Built',
    technologies: [
      'Python',
      'Pandas',
      'Data Engineering',
      'Testing',
      'Visualisation',
    ],
    highlight: 'End-to-end data analysis workflow',
    repositoryUrl: 'https://github.com/gursimranai/Aladdin-Analyst-AI',
  },
  {
    id: 'yolo-vision',
    number: '02',
    title: 'YOLO Vision',
    category: 'COMPUTER VISION',
    description:
      'An object and face detection application built around YOLO models, with a Streamlit interface for experimenting with image and video detection.',
    status: 'Prototype',
    technologies: [
      'Python',
      'YOLOv8',
      'OpenCV',
      'Computer Vision',
      'Streamlit',
    ],
    highlight: 'Object and face detection — not identity recognition',
    repositoryUrl: 'https://github.com/gursimranai/YOLO-Face-Detection',
  },
  {
    id: 'movie-recommender',
    number: '03',
    title: 'Movie Recommendation System',
    category: 'MACHINE LEARNING',
    description:
      'A content-based recommendation system that uses movie metadata and TF-IDF similarity to discover films with related characteristics.',
    status: 'In Progress',
    technologies: [
      'Python',
      'Scikit-learn',
      'TF-IDF',
      'Streamlit',
      'TMDB',
    ],
    highlight: 'Content-based recommendation',
    repositoryUrl:
      'https://github.com/gursimranai/Content-Based-Movie-Recommendation-System',
  },
  {
    id: 'mazecraft',
    number: '04',
    title: 'MazeCraft',
    category: 'ALGORITHMS / PROCEDURAL GENERATION',
    description:
      'A Python-powered procedural maze generation and pathfinding project exploring graph algorithms, search strategies and route visualisation.',
    status: 'In Progress',
    technologies: [
      'Python',
      'NumPy',
      'Algorithms',
      'Procedural Generation',
    ],
    highlight: 'Procedural environments and pathfinding',
    repositoryUrl: 'https://github.com/gursimranai/MazeCraft',
  },
];
