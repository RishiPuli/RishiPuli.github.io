export interface Achievement {
  id: string;
  title: string;
  metric: string;
  context: string;
  date: string;
  description: string;
  verifiedSource: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'amazon-ml-challenge',
    title: 'Amazon ML Challenge 2025',
    metric: 'Rank 4,063 / 80,000+ (Top 5%)',
    context: 'National Competitive ML Hackathon',
    date: 'Oct 2025',
    description:
      'Engineered an end-to-end supervised machine learning pipeline with feature engineering, gradient-boosted & ensemble model selection, and rapid inference under strict competitive time constraints.',
    verifiedSource: 'Verified in resumes & github.com/RishiPuli/Amazon-ML-Challenge-25',
  },
  {
    id: 'academic-excellence',
    title: 'Academic Standing — SRMIST',
    metric: '9.8 / 10.0 CGPA',
    context: 'B.Tech CSE (AI & ML)',
    date: '2023 – Present',
    description:
      'Maintained a 9.8 CGPA across core computer science, statistical modeling, deep learning, database systems, and distributed computing coursework.',
    verifiedSource: 'Verified across academic resumes & SRMIST enrollment',
  },
  {
    id: 'leetcode-dsa',
    title: 'Algorithmic Problem Solving (LeetCode)',
    metric: '1,414 Rating · 150+ Solved',
    context: 'Weekly & Biweekly Contests',
    date: '2024 – 2026',
    description:
      'Consistent contest participant solving 150+ algorithmic problems across arrays, binary search, trees, graphs, and dynamic programming in Python and C++.',
    verifiedSource: 'Verified across technical resumes & dsa-cp-prep repository',
  },
  {
    id: 'hackathons',
    title: 'Competitive Hackathons & Engineering Sprints',
    metric: '4 Verified Hackathon Participations',
    context: 'Adobe India · CodeFest ’25 · Hack the Cosmos · Ultron 8.0',
    date: '2025',
    description:
      'Participated in Round 1 Online MCQ + Coding of the Adobe India Hackathon (Team ByteForce), CodeFest ’25 36-hour Hackathon (Team SpyTech), Hack the Cosmos (CSI SRM-KTR), and Ultron 8.0 24-hour Hackathon.',
    verifiedSource: 'Verified via participation certificates in repository archive',
  },
];
