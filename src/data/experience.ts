export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  programType: string;
  period: string;
  duration: string;
  certificateId?: string;
  grade?: string;
  summary: string;
  responsibilities: string[];
  deliverables: string[];
  technologies: string[];
  learningOutcomes: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'aws-eduskills-aiml',
    role: 'AI-ML Virtual Intern',
    organization: 'AWS Academy / AICTE–EduSkills',
    programType: 'Virtual Internship Program (10 Weeks)',
    period: 'Apr 2025 – Jun 2025',
    duration: '10 Weeks',
    certificateId: 'c1d4e944719e3a3c136ef58c6eb32279',
    grade: 'Grade B',
    summary:
      'Completed a 10-week AICTE–EduSkills virtual internship following the AWS Academy Machine Learning and NLP curriculum, applying cloud data engineering and ML workflow design to structured and agricultural datasets.',
    responsibilities: [
      'Designed cloud ETL workflow architectures using AWS Glue, Amazon S3, and Amazon Redshift concepts for structured and semi-structured datasets.',
      'Applied Python data preprocessing, schema design, and SQL query restructuring to prepare clean feature sets for downstream ML models.',
      'Explored supervised ML, NLP pipelines, and Generative AI foundation workflows through AWS Academy hands-on labs.',
    ],
    deliverables: [
      'End-to-end AWS Glue / S3 / Redshift ETL pipeline blueprint and schema optimization exercises',
      'AWS Academy Graduate – Machine Learning Foundations (20h) & ML for NLP (20h) lab completions',
      'SQL query optimization and IAM least-privilege access control configurations',
    ],
    technologies: ['AWS Glue', 'Amazon S3', 'Amazon Redshift', 'IAM', 'Python', 'SQL', 'scikit-learn'],
    learningOutcomes: [
      'Translating raw data lakes into analytics-ready warehouse schemas with IAM governance',
      'Connecting statistical preprocessing and query tuning directly to downstream ML model quality',
    ],
  },
  {
    id: 'aws-eduskills-cloud',
    role: 'Cloud Virtual Intern',
    organization: 'AWS Academy / AICTE–EduSkills',
    programType: 'Virtual Internship Program (10 Weeks)',
    period: 'Jan 2025 – Mar 2025',
    duration: '10 Weeks',
    certificateId: '575137f9874c81a457ca62925967df8a',
    grade: 'Grade E (Excellent)',
    summary:
      'Completed a 10-week AICTE–EduSkills Cloud Virtual Internship backed by 80 hours of AWS Academy Cloud Foundations and Cloud Architecting training.',
    responsibilities: [
      'Architected multi-tier cloud topologies covering VPC networking, compute scaling, S3 storage tiering, and IAM security boundaries.',
      'Evaluated storage lifecycle policies and cost-efficiency trade-offs across distributed cloud storage tiers.',
      'Designed fault-tolerant deployment patterns for web and data services on AWS.',
    ],
    deliverables: [
      'AWS Academy Graduate – Cloud Foundations (20h) & Cloud Architecting (60h) verified badges',
      'Reference multi-AZ VPC, IAM role isolation, and S3 cost-tiering architecture labs',
    ],
    technologies: ['AWS IAM', 'Amazon S3', 'AWS VPC', 'EC2', 'Cloud Architecture'],
    learningOutcomes: [
      'Designing least-privilege cloud security boundaries and cost-aware storage topologies',
      'Understanding high-availability patterns that later informed Dockerized API deployments',
    ],
  },
];
