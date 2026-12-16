// News, milestones and awards shown on the home page, newest first.
//
// Add an entry anywhere in this array — the feed sorts by date for you.
//
//   id    (required)  unique string, used as the React key
//   date  (required)  '2026-07', '2026-07-14', or just '2026' — all render sensibly
//   text  (required)  the announcement itself
//   tag   (optional)  renders as a "(blog)" style prefix — e.g. 'blog', 'paper',
//                     'talk', 'shipped', 'award', 'role', 'milestone'
//   href  (optional)  makes the text clickable.
//                       starts with '/'  -> internal route  (e.g. '/blog?post=my-slug')
//                       starts with http -> opens in a new tab
//
// Example of a blog announcement:
//
//   {
//     id: 'poet-writeup',
//     date: '2026-07-14',
//     tag: 'blog',
//     text: 'Why supervised prompt optimization beat our hand-tuned prompts',
//     href: '/blog?post=poet-writeup',
//   },
//
// Performance and business numbers are deliberately kept out of this feed and
// left in the Experience bullets — see the note in the repo history if unsure.

export const news = [
   {
    id: 'Neurips',
    date: '2026-09',
    tag: 'milestone',
    text: "Presented at and attended @ NeurIPS 2026. Read the blog post!",
    href: 'https://darsh-agarwal.github.io/#/blog?post=neurips_2026',
  },
  {
    id: 'TCCML-To ML or not To ML',
    date: '2026-09',
    tag: 'paper',
    text: "To ML or not To ML? training-Free Spatial Interpolation for Sparse Climate Monitoring accepted at NeurIPS'2026, Tackling climate change with machine learning (TCCML) workshop by CCAI!",
    href: 'https://www.climatechange.ai/papers/neurips2026/120/paper.pdf',
  },
  {
    // TODO: set the quarter this was awarded
    id: 'meesho-star-performer',
    date: '2025-12',
    tag: 'award',
    text: 'Named Star Performer of the Quarter at Meesho for work on product match.',
  },
  {
    id: 'pes-graduation',
    date: '2025-09',
    tag: 'milestone',
    text: 'Graduated from PES University with honours, B.Tech in Computer Science and Engineering and a specialisation in Machine Intelligence & Data Science.',
  },
  {
    id: 'pes-outstanding-achievement',
    date: '2025-08',
    tag: 'award',
    text: 'Received two Outstanding Achievement Awards from PES University as an outgoing student, for entrepreneurship and extra-curricular contributions.',
  },
  {
    id: 'meesho-start',
    date: '2025-06',
    tag: 'role',
    text: 'Joined Meesho as a Data Scientist, working on representation learning for retrieval and personalization.',
  },
  {
    id: 'iccai-2025',
    date: '2025-08',
    tag: 'paper',
    text: 'RJ-AI accepted and presented at ICCAI-2025, Kyoto — first author.',
    href: 'https://ieeexplore.ieee.org/document/11106069',
  },
  {
    id: 'meesho-hackathon',
    date: '2025-11',
    tag: 'award',
    text: '2nd runner-up at the Meesho Fulfilment & Experience hackathon, for a stateless QR replacement for OTP messaging.',
  },
  {
    id: 'g2-best-project',
    date: '2024-08',
    tag: 'award',
    text: 'Won best project and presentation award of the G2 summer internship program.',
  },
  {
    id: 'icdds-2024',
    date: '2025-03',
    tag: 'paper',
    text: 'Unified framework for classical music generation using GANs, VAEs, and Diffusion published at IEEE ICDDS-2024 — joint first author.',
    href: 'https://ieeexplore.ieee.org/document/10910803',
  },
  {
    id: 'easyeats-hackathon',
    date: '2024-02',
    tag: 'award',
    text: 'EasyEats won Hasgeek’s Open Source AI Hackathon (Meta & Microsoft), plus a special prize from Accel.',
    href: 'https://github.com/FoodStats/EasyEats',
  },
  {
    id: 'robonautica-2023',
    date: '2023-10',
    tag: 'award',
    text: '2nd place at IISc’s Robonautica, a nationwide robotics and computer vision challenge.',
  },
  {
    id: 'imagine-cup-2022',
    date: '2022-02',
    tag: 'award',
    text: 'Top 8 finalist at Microsoft Imagine Cup India, for a COVID-19 educational platform for underserved students.',
  },
];
