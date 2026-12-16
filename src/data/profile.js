// Sourced from Darsh_Agarwal__resume_Deepmind.pdf — the only resume variant the site serves.
// Still ahead of this file: the Meesho bullets below predate that resume (no Semantic
// IDs / generative recommenders), AT&T carries two bullets the resume dropped, and G2
// is listed here but not on the resume — intentional, the site can hold more.

export const person = {
  name: 'Darsh Agarwal',
  email: 'darshbloxx95@hotmail.com',
  resumeFile: '/resume.pdf',
  resumeDownloadName: 'Darsh_Agarwal_Resume.pdf',
  profileImageAlt: 'Darsh giving an address at a Model UN conference.',
  social: [
    { id: 'gh', label: 'GitHub', href: 'https://github.com/darsh-agarwal', icon: 'github' },
    { id: 'lin', label: 'LinkedIn', href: 'https://linkedin.com/in/darshagarwal', icon: 'linkedin' },
    { id: 'x', label: 'X (Twitter)', href: 'https://x.com/dash_406', icon: 'x' },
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
    satieJeTeVeux: 'https://youtu.be/wbT9DeULzU4?si=yxlOUUBf7e77slZE',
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
    'Recipient of Extra Curricular Excellence Award and Entrepreneurial Spirit Award at graduation.',
    'Relevant coursework: Reinforcement Learning, Linear Algebra, Machine Intelligence, Big Data, Information Retrieval, Data Analytics, Deep Learning.',
  ],
};

export const experiences = [
  {
    id: 'meesho',
    role: 'Data Scientist',
    company: 'Meesho',
    companyLinkedIn: 'https://www.linkedin.com/company/meesho/',
    logoDomain: 'meesho.com',
    period: 'Jun. 2025 – Present',
    location: 'Bangalore, India',
    summary:
      'Applied research and productionization of deep learning systems at scale for Meesho, spanning generative recommenders, representation learning, and dynamic prompt tuning for multimodal LLMs.',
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
      'Executed applied ML and data science initiatives at AT&T, spanning enterprise developer efficiency with multi-agent SDLC automation and core infrastructure reliability through predictive degradation modeling on billions of telecom tower signals.',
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
    summary: 'Unified and automated churn and propensity modelling data pipelines for G2, improving efficiency by directly eliminating redundant data processes.',
    bullets: [
      'Re-architected two parallel Snowflake data pipelines into a unified workflow supporting churn and propensity modelling, reducing runtime and compute cost by 95%.',
      'Automated end-to-end model training and deployment using Argo workflows, improving experiment reproducibility and reducing pipeline maintenance overhead by 50%.',
      'Received the best project presentation award for the summer internship program.',
    ],
  },
  {
    id: 'pes-innovation-lab',
    role: 'Research Intern',
    company: 'PES Innovation Lab',
    // In collaboration with Next-gen Labs, USA. Logo is the PES University mark
    // (the lab sits inside the university); no separate lab domain exists.
    logoDomain: 'pes.edu',
    period: 'Jun. 2023 - Jan. 2024',
    location: 'Bangalore, India',
    summary:
      'Built AQvis - a distributed IoT platform for real-time air-quality monitoring and AQI forecasting.',
    // Links the word "AQvis" inside the summary to the project report.
    summaryLink: {
      text: 'AQvis',
      url: 'https://drive.google.com/file/d/1peI-4ShXM7rJ05daOOblNWpYtwTaBMXO/view?usp=sharing',
    },
    bullets: [
      'Built AQvis, an end-to-end air quality monitoring, analysis, and visualization system on a distributed system architecture.',
      'Established an IoT pipeline for in-house Arduino-based sensor nodes relaying telemetry to a central server over HiveMQ message queues.',
      'Used Apache Kafka and Spark for real-time streaming, powering AQI classification and forecasting models at ~95% accuracy.',
    ],
  },
  {
    id: 'pyramid',
    role: 'Product Manager',
    company: 'Pyramid Developers',
    companyLinkedIn: 'https://www.linkedin.com/company/pyramid-developers/',
    // Logo saved from their LinkedIn page; no favicon-service entry for them.
    logoSrc: '/logos/pyramid-developers.jpg',
    period: 'Sep. 2022 - Nov. 2023',
    location: 'Remote',
    summary:
      'Product management for web, iOS, and Android end-to-end software delivery for 3  early-stage startup clients.',
    bullets: [
      'Managed product for web, iOS, and Android application development for early-stage startups.',
      'Ran end-to-end project life-cycles using Agile (Scrum), delivering 3 projects on time and within budget.',
    ],
  },
  {
    id: 'assert',
    role: 'Full Stack Developer',
    company: 'Assert',
    // No logoDomain: could not verify a domain that belongs to this company.
    period: 'Oct. 2022 - Dec. 2022',
    location: 'Bengaluru, India',
    summary: 'MERN-stack web application development for an early-stage startup.',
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
    id: 'aqi-classification',
    name: 'Real-time AQI Classification',
    link: 'https://github.com/darsh-agarwal/realtime-aqi-classification',
    tech: 'Python, Scikit-learn, Apache Kafka, Spark Structured Streaming, Cassandra, MQTT',
    summary:
      'SVM classifier for the six AQI severity buckets, behind a streaming sensor-ingest design.',
    bullets: [
      'Classifies raw pollutant readings (PM2.5, NO2, CO, SO2, O3, NH3) into the six standard AQI buckets, so a monitoring node reports interpretable severity rather than raw numbers.',
      'Resampled per bucket before training so the dominant Moderate and Satisfactory classes do not swamp the severe ones; tuned an SVM over C, gamma and kernel with GridSearchCV, evaluated on weighted F1 and recall alongside a confusion matrix.',
      'Streaming ingest designed as sensor to MQTT to Kafka to Spark Structured Streaming to Cassandra, with the Kafka producer and Cassandra schema implemented.',
    ],
  },
];

export const publications = [
  {
    id: 'rj-ai',
    title: 'RJ-AI: A Radio Jockey Agent developed using Markov Models and Personality Fine-tuning',
    venue: 'ICCAI-2025, Kyoto, Japan (First Author)',
    link: 'https://ieeexplore.ieee.org/document/11106069',
    links: [{ label: 'IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/11106069' }],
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

// Awards now live in src/data/news.js as dated entries, so the home page shows
// them in the News timeline rather than as a separate collapsed list.
