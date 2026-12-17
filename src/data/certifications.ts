export interface Certification {
  id: string;
  name: string;
  issuer: string;
  category: 'Cloud & AI' | 'Enterprise AI' | 'Foundations & Badges';
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  featured: boolean;
  summary: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'aws-ai-practitioner',
    name: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    category: 'Cloud & AI',
    issueDate: 'Mar 21, 2026',
    expiryDate: 'Mar 21, 2029',
    credentialId: '07d325f2be0d4140a45afcc8174d91f9',
    verificationUrl: 'https://aws.amazon.com/verification',
    featured: true,
    summary:
      'Validates foundational and applied proficiency in AI/ML concepts, generative AI architectures, Bedrock workflows, responsible AI guardrails, and AWS ML services.',
  },
  {
    id: 'aws-cloud-practitioner',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    category: 'Cloud & AI',
    issueDate: 'Mar 22, 2026',
    expiryDate: 'Mar 22, 2029',
    credentialId: '46db1e0fae4242e495af178fc03e5eb0',
    verificationUrl: 'https://aws.amazon.com/verification',
    featured: true,
    summary:
      'Validates core AWS cloud architecture, security & IAM shared responsibility, networking, storage, compute, and cloud economics.',
  },
  {
    id: 'sap-genai-developer',
    name: 'SAP Certified – SAP Generative AI Developer',
    issuer: 'SAP',
    category: 'Enterprise AI',
    issueDate: 'Mar 15, 2026',
    expiryDate: 'Mar 16, 2027',
    verificationUrl: 'https://www.credly.com/badges/de2b9f39-28ab-4690-9338-bd6a3e3b453b',
    featured: true,
    summary:
      'Validates ability to extend SAP BTP applications with LLMs using SAP AI Core, SAP AI Launchpad, and the SAP Generative AI Hub.',
  },
  {
    id: 'salesforce-agentforce',
    name: 'Salesforce Certified Agentforce Specialist',
    issuer: 'Salesforce',
    category: 'Enterprise AI',
    issueDate: 'Feb 22, 2026',
    credentialId: '7476257',
    verificationUrl: 'https://sforce.co/verifycerts',
    featured: false,
    summary:
      'Covers autonomous AI agent design, prompt engineering, Data Cloud grounding, and multi-agent interoperability (100% section score in Multi-Agent Interoperability).',
  },
  {
    id: 'gcp-launchpad',
    name: 'Google Cloud Career Launchpad – Cloud Engineer Track',
    issuer: 'Google Cloud',
    category: 'Cloud & AI',
    issueDate: 'May 8, 2026',
    expiryDate: 'Never expires',
    credentialId: 'YTy2YVhl',
    featured: false,
    summary:
      'Completed all courses and hands-on labs in the Google Cloud Career Launchpad Cloud Engineer curriculum.',
  },
  {
    id: 'oci-foundations',
    name: 'Oracle Cloud Infrastructure 2024 Certified Foundations Associate',
    issuer: 'Oracle University',
    category: 'Cloud & AI',
    issueDate: 'Feb 19, 2025',
    expiryDate: 'Feb 19, 2027',
    credentialId: '101229030OCI2024FNDCFA',
    featured: false,
    summary:
      'Foundational certification covering OCI compute, networking, identity, storage, and cloud security fundamentals.',
  },
  {
    id: 'hf-agents',
    name: 'Fundamentals of Agents (Unit 1 Certificate)',
    issuer: 'Hugging Face',
    category: 'Foundations & Badges',
    issueDate: 'Jan 8, 2026',
    featured: false,
    summary: 'Completed Unit 1 of the Hugging Face Agents Course covering tool-calling agent loops.',
  },
  {
    id: 'aws-academy-genai',
    name: 'AWS Academy Graduate – Generative AI Foundations',
    issuer: 'AWS Academy',
    category: 'Foundations & Badges',
    issueDate: 'Oct 1, 2025',
    verificationUrl: 'https://www.credly.com/badges/a0499b16-1d7c-4909-9dae-bdd64efa6b65',
    featured: false,
    summary: '12-hour foundational course on LLMs, prompt engineering, and generative AI architectures.',
  },
  {
    id: 'ibm-python-ds',
    name: 'Python for Data Science',
    issuer: 'IBM',
    category: 'Foundations & Badges',
    issueDate: 'Feb 18, 2025',
    verificationUrl: 'https://www.credly.com/badges/4acfb001-9d5c-42ac-95fd-c5e1634b6b7c',
    featured: false,
    summary: 'Validated Python data analysis foundations with Pandas, NumPy, and scientific workflows.',
  },
];
