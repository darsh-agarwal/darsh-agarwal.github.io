// Sourced from Darsh_Agarwal__resume_MSR.pdf and Darsh_Agarwal__resume_ds.pdf

export const person = {
  name: 'Darsh Agarwal',
  email: 'darshbloxx95@hotmail.com',
  resumeFile: '/resume.pdf',
  resumeDownloadName: 'Darsh_Agarwal_Resume.pdf',
  profileImageAlt: 'Darsh giving an address at a Model UN conference.',
  social: [
    { id: 'gh', label: 'GitHub', href: 'https://github.com/blastemperor406', icon: 'github' },
    { id: 'lin', label: 'LinkedIn', href: 'https://linkedin.com/in/darshagarwal', icon: 'linkedin' },
    { id: 'mail', label: 'Email', href: 'mailto:darshbloxx95@hotmail.com', icon: 'email' },
    // { id: 'lc', label: 'LeetCode', href: 'https://leetcode.com/darshbloxx95', icon: 'leetcode' },
    // {
    //   id: 'cf',
    //   label: 'Codeforces',
    //   href: 'https://codeforces.com/profile/blastemperor_406',
    //   icon: 'codeforces',
    // },
    // { id: 'kg', label: 'Kaggle', href: 'https://www.kaggle.com/darshagarwal41', icon: 'kaggle' },
  ],
  links: {
    satieJeTeVeux: 'https://www.youtube.com/watch?v=6z82sEybJec',
  },
};

export const education = {
  school: 'PES University',
  location: 'Bangalore, India',
  degree: "Bachelor's in Technology — Computer Science and Engineering",
  period: 'Sep. 2021 – Sep. 2025',
  cgpa: '8.62',
  specialization: 'Machine Intelligence and Data Science',
  summary:
    'B.Tech CSE (MIDS) at PES University — CGPA 8.62, with awards and core ML/data science coursework.',
  highlights: [
    'Extra Curricular Excellence Award and Entrepreneurial Spirit Award at graduation.',
    'Relevant coursework: Reinforcement Learning, Linear Algebra, Machine Intelligence, Big Data, Information Retrieval, Data Analytics, Deep Learning.',
  ],
};

export const experiences = [
  {
    id: 'meesho',
    role: 'Data Scientist I',
    company: 'Meesho',
    companyLinkedIn: 'https://www.linkedin.com/company/meesho/',
    logoDomain: 'meesho.com',
    period: 'Jun. 2025 – Present',
    location: 'Bangalore, India',
    summary:
      'Production ML for product similarity, prompt optimization (POET), and embedding-based retrieval at Meesho scale.',
    bullets: [
      'Developed key components of a production-grade multimodal vLLM judge pipeline for product similarity, enabling downstream pricing and discounting systems; contributed to ~1% Net Merchandise Value (NMV) growth.',
      'Developed POET, an organization-wide supervised prompt optimization framework (DSPy-based), adopted across 10+ projects, reducing inference cost by 54% while improving task accuracy by ~3% over manual prompting.',
      'Developing a unified product–user embedding space using two-tower and sequence-based architectures for large-scale retrieval and personalization.',
      'Conducted structured user cohort-level ablations on temporal resolution and behavioral filtering; observed uplift in top-K retrieval category diversity under hybrid monthly–global cohort design.',
      'Investigating hyperbolic embedding spaces as non-Euclidean alternatives to model hierarchical e-commerce taxonomies.',
      'Performed architecture-conscious trade-off analysis of multimodal embedding models (FLAVA, Gemma, Qwen) across PR-AUC, NDCG, and retrieval benchmarks.',
      'Engineered physics-inspired interaction features and large-scale distributional analysis of user–item behavior to enhance embedding separability.',
      'Explored multi-hop policies over Knowledge Graphs for query expansion and presented state-of-the-art literature surveys on representation learning and LLM evaluation.',
    ],
  },
  {
    id: 'att',
    role: 'Staff Associate Technical Intern — Data Science',
    company: 'AT&T',
    companyLinkedIn: 'https://www.linkedin.com/company/att/',
    logoDomain: 'att.com',
    period: 'Jan. 2025 – Jun. 2025',
    location: 'Bangalore, India',
    summary:
      'Agentic SDLC automation, LLM document routing, merge-conflict ML, and Spark-scale telecom alarm analysis.',
    bullets: [
      'Collaborated on research to automate the SDLC by orchestrating multi-agent workflows using Airflow and DAG-based architectures.',
      'Independently researched and developed an ML-based code merge conflict classifier; synthesized academic literature to architect the v1 system for LLM-driven autonomous resolution.',
      'Engineered a sequential LLM pipeline for enterprise document classification and fine-tuned RoBERTa models for semantic query routing and FAQ resolution.',
      'Executed temporal and distributional analysis across billions of sequential network alarm signals using Apache Spark (Palantir Foundry) to model stage-wise degradation patterns preceding telecom tower outages.',
    ],
  },
  {
    id: 'g2',
    role: 'Data and Engineering Intern',
    company: 'G2.com',
    companyLinkedIn: 'https://www.linkedin.com/company/g2crowd/',
    logoDomain: 'g2.com',
    period: 'Jun. 2024 – Aug. 2024',
    location: 'Bangalore, India',
    summary: 'Unified Snowflake ML pipelines (95% cost cut) and Argo-based automated training/deployment.',
    bullets: [
      'Re-architected two parallel Snowflake data pipelines into a unified workflow supporting churn and propensity modelling, reducing runtime and compute cost by 95%.',
      'Automated end-to-end model training and deployment using Argo workflows, improving experiment reproducibility and reducing pipeline maintenance overhead by 50%.',
      'Received the best project presentation award for the summer internship program.',
    ],
  },
];

export const academicEngagements = [
  {
    id: 'pes-ta',
    role: 'Sole Teaching Assistant for Graphs in Deep Learning @ PES University',
    period: 'Academic engagement',
    location: 'Bangalore, India',
    summary: 'Sole TA for Graphs in Deep Learning — taught GNNs and mentored student research.',
    bullets: [
      'Prepared, taught, and graded coursework on Graph Neural Networks and graph-based data science problems.',
      'Guided student research projects with periodic check-ins.',
    ],
  },
  {
    id: 'pes-io',
    role: 'Data Science & ML Instructor — Peer Teaching Program (PESU IO)',
    period: 'Academic engagement',
    location: 'Bangalore, India',
    summary: 'Designed and taught an end-to-end data science & ML course for university peers.',
    bullets: [
      'Designed and instructed “Everything Data All at Once”, scaling from statistical theory to large-scale ML and Big Data systems.',
    ],
  },
  {
    id: 'castle-chess',
    role: 'Lead Researcher & Founder — Castle Chess AI',
    period: 'Independent initiative',
    location: 'Bangalore, India',
    summary: 'Founded a research group exploring MCTS and RL for chess game-tree search.',
    bullets: [
      'Founded and led exploration of exploration–exploitation trade-offs in game-tree optimization using MCTS and horizon-based search strategies.',
    ],
  },
];

export const projects = [
  {
    id: 'easyeats',
    name: 'EasyEats',
    link: 'https://github.com/FoodStats/EasyEats',
    tech: 'OpenAPI, SciPy, Pandas, NumPy, Scikit-learn, PyTorch, Streamlit',
    summary:
      'Hackathon-winning personalized meal recommender using symbolic regression and constrained optimization.',
    bullets: [
      'Personalized meal recommendation using symbolic regression and non-linear programming to model user-specific utility functions across nutrition, behavior, price, and ratings.',
      'Achieved 10% improvement in user satisfaction and ~55× reduction in computation cost vs. global recommendation baselines.',
      'Won Hasgeek’s Open Source AI Hackathon (Meta & Microsoft); Rs. 1 lakh prize plus Rs. 1 lakh special prize from Accel Private Equity.',
    ],
  },
  {
    id: 'aqvis',
    name: 'AQVis',
    link: 'https://github.com/Blastemperor406/AQvis-23/tree/main',
    tech: 'Apache Spark, Kafka, Cassandra, PyTorch, React.js, Node.js, HiveMQ',
    summary: 'Real-time IoT air-quality platform with Spark/Kafka and 95% accurate AQI forecasting.',
    bullets: [
      'Scalable real-time IoT air quality monitoring with HiveMQ, Kafka, Spark, and Cassandra for distributed telemetry ingestion.',
      'Voronoi-based spatial interpolation and SVM models for multi-class AQI classification and time-series forecasting; 95% predictive accuracy.',
    ],
  },
];

export const publications = [
  {
    id: 'rj-ai',
    title: 'RJ-AI: A Radio Jockey Agent developed using Markov Models and Personality Fine-tuning',
    venue: 'ICCAI-2025, Kyoto, Japan (First Author)',
    link: 'https://ieeexplore.ieee.org/document/11106069',
    links: [
      { label: 'IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/11106069' },
      {
        label: 'Manuscript',
        url: 'https://drive.google.com/file/d/1DI2TpilQ4uSAYtK-DOsqZIGKVhn7Ymrs/view?usp=share_link',
      },
    ],
    summary: 'First-author IEEE work on an HMM + LLM radio-jockey agent with context-aware playlists.',
    bullets: [
      'Architected an AI voice agent integrating HMMs with parameter-efficient fine-tuned LLMs for personality-driven conversational dynamics.',
      'Engineered a context-aware recommendation algorithm for dynamic playlist generation using temporal, meteorological, and real-time news signals.',
    ],
  },
  {
    id: 'music-gen',
    title: 'Unified Framework for Classical Music Generation Using GANs, VAEs, and Diffusion',
    venue: 'IEEE ICDDS-2024, Bangalore, India (Joint First Author)',
    link: 'https://ieeexplore.ieee.org/document/10910803',
    links: [{ label: 'IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/10910803' }],
    summary: 'Joint first-author paper on GAN/VAE/diffusion ensemble for classical music generation.',
    bullets: [
      'Ensemble framework leveraging GANs and VAEs for latent structure preservation and Diffusion models for generative diversity in symbolic classical music.',
      'Evaluated with Jensen–Shannon Divergence (JSD = 0.5463), indicating creative structural separation while preserving stylistic patterns.',
    ],
  },
];

export const awardsSummary =
  'Hackathon wins, internship awards, and recognitions across Meesho, G2, IISc, and Microsoft Imagine Cup.';

export const awards = [
  '2nd place in IISc’s Robonautica 2023 (nationwide robotics and computer vision challenge).',
  'Best project presentation award — G2 summer internship program.',
  'Top 8 finalist — Microsoft Imagine Cup India 2022 (COVID-19 educational platform for underserved students).',
  '2nd runner-up — Meesho Fulfilment and Experience hackathon 2025 (stateless QR replacement for OTP messaging).',
  'Star performer of the Quarter — Meesho product match initiatives.',
];
