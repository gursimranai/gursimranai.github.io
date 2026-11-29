
export type ProjectStatus = 'Built' | 'Prototype' | 'In Progress';

export interface ProjectCaseStudy {
  overview: string;
  technicalApproach: string;
  engineeringFocus: string[];
  currentState: string;
  scopeNote: string;
}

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
  caseStudy: ProjectCaseStudy;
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
    caseStudy: {
      overview:
        'Aladdin Analyst AI is a modular Python toolkit designed to turn raw tabular datasets into structured analysis workflows and useful outputs.',
      technicalApproach:
        'The project is organised around data ingestion, profiling, quality assessment, cleaning, pipeline execution, insight generation, visualisation and reporting.',
      engineeringFocus: [
        'Structured data ingestion',
        'Data profiling and quality checks',
        'Reusable cleaning workflows',
        'Automated insights and recommendations',
        'Testing and maintainable modules',
      ],
      currentState:
        'The core toolkit has been implemented, with automated tests and code-quality checks forming part of the development workflow.',
      scopeNote:
        'This is a Python data-analysis toolkit. Its capabilities should not be confused with a fully autonomous enterprise analytics platform.',
    },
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
    caseStudy: {
      overview:
        'YOLO Vision explores practical computer vision through object and face detection on image and video inputs.',
      technicalApproach:
        'The prototype uses YOLO-based detection models with OpenCV for image and video processing, presented through a Streamlit interface.',
      engineeringFocus: [
        'Object detection workflows',
        'Face detection experiments',
        'Image and video input handling',
        'Confidence threshold configuration',
        'Interactive detection visualisation',
      ],
      currentState:
        'The application is a working prototype for detection experiments. Further evaluation and validation are still needed.',
      scopeNote:
        'Face detection identifies the presence and location of faces. It does not identify who a person is. No benchmark accuracy or evaluation metrics are currently claimed.',
    },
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
    caseStudy: {
      overview:
        'A content-based movie discovery project that recommends films by comparing their metadata and textual characteristics.',
      technicalApproach:
        'Movie metadata is transformed into text features using TF-IDF, with cosine similarity used to find movies with related representations.',
      engineeringFocus: [
        'Movie metadata preparation',
        'Text feature extraction',
        'TF-IDF vectorisation',
        'Cosine similarity',
        'Recommendation interface and movie information',
      ],
      currentState:
        'The recommendation workflow has been implemented. The broader application and remaining integration and testing work are still in progress.',
      scopeNote:
        'This repository represents the content-based recommendation project. CineMatch-AI is a separate hybrid recommendation project and is not included in this case study.',
    },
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
    caseStudy: {
      overview:
        'MazeCraft is an algorithm experimentation project focused on generating maze environments and exploring paths through them.',
      technicalApproach:
        'The project explores procedural maze generation, graph representations and search strategies to investigate how algorithms navigate generated environments.',
      engineeringFocus: [
        'Procedural maze generation',
        'Graph and grid representations',
        'Pathfinding algorithms',
        'Search strategy comparisons',
        'Route visualisation experiments',
      ],
      currentState:
        'The project is under active development, with algorithm experiments and interactive exploration forming its central direction.',
      scopeNote:
        'This is an ongoing algorithm and procedural-generation project. Comparative performance claims are not made here.',
    },
  },
];
