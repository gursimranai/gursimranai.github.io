
export interface ProjectCaseStudy {
  projectId: string;
  overview: string;
  problem: string;
  approach: string[];
  implementation: string[];
  engineeringHighlights: string[];
  learnings: string[];
  limitations: string[];
  currentStatus: string;
}

export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    projectId: 'aladdin-analyst',
    overview:
      'Aladdin Analyst AI is a Python-based data-analysis toolkit designed to turn structured datasets into useful analytical outputs through ingestion, profiling, quality checks, cleaning, insights and reporting.',
    problem:
      'Working with raw datasets often requires several disconnected steps. Understanding missing values, inconsistent data, column characteristics and potential analytical directions can become repetitive without a structured workflow.',
    approach: [
      'Build a modular workflow for loading supported structured-data formats.',
      'Profile datasets to understand their columns, types, missing values and distributions.',
      'Identify data-quality issues and provide cleaning recommendations.',
      'Generate analytical insights and visualisations.',
      'Produce structured reports from analysis results.',
    ],
    implementation: [
      'Python-based package architecture.',
      'CSV, Excel, JSON and Parquet ingestion support.',
      'Data profiling and quality analysis.',
      'Data cleaning and reusable pipeline components.',
      'Recommendations, insights and visualisation modules.',
      'Automated tests and code-quality checks.',
    ],
    engineeringHighlights: [
      'Modular package design.',
      'Reusable data-processing components.',
      'Test-driven development and regression testing.',
      'Structured error handling and maintainable interfaces.',
    ],
    learnings: [
      'Designing maintainable Python packages.',
      'Working with structured data and Pandas.',
      'Building reusable processing pipelines.',
      'Writing automated tests for data workflows.',
      'Applying software engineering practices to analytical tools.',
    ],
    limitations: [
      'The project should not be presented as a fully autonomous business analyst.',
      'Generated recommendations and insights require human interpretation.',
      'Supported input formats and analytical behaviour depend on the implemented modules.',
    ],
    currentStatus:
      'Built — the project has a modular implementation and an automated test suite.',
  },
  {
    projectId: 'yolo-vision',
    overview:
      'YOLO Vision explores computer vision through object and face detection using YOLO models, with an application interface for experimenting with image and video inputs.',
    problem:
      'Understanding object detection involves more than running a model. It also requires exploring confidence thresholds, visual outputs, input handling and the practical differences between detection and recognition.',
    approach: [
      'Use pretrained YOLO models for detection experiments.',
      'Process image and video inputs.',
      'Visualise predicted bounding boxes and confidence scores.',
      'Experiment with confidence thresholds and detection behaviour.',
      'Explore webcam-based detection workflows.',
    ],
    implementation: [
      'Python-based detection pipeline.',
      'YOLOv8 model integration.',
      'OpenCV image and video processing.',
      'Streamlit application interface.',
      'Separate object and face detection experiments.',
    ],
    engineeringHighlights: [
      'Image and video input handling.',
      'Model inference integration.',
      'Confidence-threshold experimentation.',
      'Visual presentation of detection results.',
    ],
    learnings: [
      'Understanding object-detection workflows.',
      'Working with pretrained computer-vision models.',
      'Processing image and video streams.',
      'Exploring confidence thresholds.',
      'Distinguishing face detection from identity recognition.',
    ],
    limitations: [
      'This is a prototype and should not be presented as a production surveillance system.',
      "Face detection does not identify a person's identity.",
      'No independently verified accuracy or benchmark metrics are currently claimed.',
      'Detection performance depends on the model, input quality and execution environment.',
    ],
    currentStatus:
      'Prototype — practical detection experiments and application development.',
  },
  {
    projectId: 'movie-recommender',
    overview:
      'A content-based movie recommendation project that uses movie metadata and text similarity to identify films with related characteristics.',
    problem:
      'Finding relevant films in a large catalogue can be difficult when users do not know what to watch next. A recommendation system can use information about movies to suggest related titles.',
    approach: [
      'Prepare movie metadata for recommendation.',
      'Combine relevant textual attributes into feature representations.',
      'Convert text into numerical features using TF-IDF.',
      'Calculate similarity between movie representations.',
      'Return recommendations based on similarity scores.',
    ],
    implementation: [
      'Python data-processing workflow.',
      'Pandas for metadata preparation.',
      'Scikit-learn TF-IDF vectorisation.',
      'Cosine similarity for content comparison.',
      'Streamlit application interface.',
      'TMDB integration for movie information.',
    ],
    engineeringHighlights: [
      'Text preprocessing and feature representation.',
      'Content-based recommendation logic.',
      'Similarity-based retrieval.',
      'Separation of recommendation logic from application presentation.',
    ],
    learnings: [
      'Understanding content-based recommendation systems.',
      'Applying NLP techniques to structured metadata.',
      'Using TF-IDF for text representation.',
      'Understanding cosine similarity.',
      'Connecting recommendation logic with an application interface.',
    ],
    limitations: [
      'Content-based recommendations depend on the available movie metadata.',
      "The system does not automatically understand a user's preferences without additional preference data.",
      'This project is distinct from the separate CineMatch-AI repository.',
    ],
    currentStatus:
      'In Progress — recommendation functionality and application improvements are ongoing.',
  },
  {
    projectId: 'mazecraft',
    overview:
      'MazeCraft is a Python-powered procedural maze generation and pathfinding studio for exploring graph algorithms, search strategies and route visualisation.',
    problem:
      'Understanding pathfinding algorithms becomes easier when maze generation, terrain costs and search behaviour can be explored visually and compared through repeatable experiments.',
    approach: [
      'Generate maze environments programmatically.',
      'Represent traversable spaces and obstacles as structured states.',
      'Explore graph-search strategies.',
      'Compare paths and search behaviour across generated environments.',
      'Visualise algorithmic results and route choices.',
    ],
    implementation: [
      'Python-based procedural generation.',
      'NumPy for numerical and grid-based operations.',
      'Graph and pathfinding algorithms.',
      'Interactive algorithm experimentation.',
      'Visual exploration of generated environments.',
    ],
    engineeringHighlights: [
      'Procedural environment generation.',
      'Grid-based problem representation.',
      'Algorithmic search experimentation.',
      'Separation of environment generation and pathfinding concepts.',
    ],
    learnings: [
      'Understanding graph representations.',
      'Exploring search algorithms.',
      'Working with grid-based environments.',
      'Studying algorithmic complexity and path selection.',
      'Building visual experiments for technical concepts.',
    ],
    limitations: [
      'The project is still in progress.',
      'No comparative performance benchmarks are claimed.',
      'Algorithm availability and visualisation capabilities depend on the current implementation.',
    ],
    currentStatus:
      'In Progress — procedural generation and pathfinding experimentation.',
  },
];

export function getProjectCaseStudy(
  projectId: string,
): ProjectCaseStudy | undefined {
  return projectCaseStudies.find(
    (caseStudy) => caseStudy.projectId === projectId,
  );
}
