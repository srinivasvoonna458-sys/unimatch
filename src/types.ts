export type UserRole = 'student' | 'admin' | 'university';

export type SkillCategory = 
  | 'Programming'
  | 'Web'
  | 'AI/ML'
  | 'Data'
  | 'Software Engineering'
  | 'Cloud/DevOps'
  | 'Cybersecurity'
  | 'Electronics/Hardware'
  | 'Electrical & Power'
  | 'Mechanical & CAD'
  | 'Civil & Structural'
  | 'Biotech & Biomedical'
  | 'Chemical & Process'
  | 'Business & Management'
  | 'Design & UI/UX'
  | 'Soft Skills & Leadership';

export interface AcademicCourse {
  id: string;
  name: string;
  code: string;
  category: string;
  degrees: string[]; // e.g. ["B.Tech", "B.E.", "M.Tech", "MCA", "MBA"]
  icon: string;
  description: string;
  coreBranches: string[];
  inDemandRoles: string[];
  recommendedSkills: {
    skillName: string;
    category: SkillCategory;
    priority: 'High' | 'Medium';
    level: 'Foundation' | 'Core Domain' | 'Industry/Production' | 'Specialized';
    description: string;
  }[];
  roadmap: {
    stage: string;
    semesterRange: string;
    focus: string;
    keySkills: string[];
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedQuestions?: string[];
  matchedOpportunityIds?: string[];
  relatedSkills?: string[];
  isTyping?: boolean;
}

export type SkillProficiency = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export type OpportunityType = 
  | 'Internship'
  | 'Hackathon'
  | 'Scholarship'
  | 'Research'
  | 'Competition'
  | 'Fellowship'
  | 'Workshop'
  | 'Certification'
  | 'Open Source'
  | 'Campus Opportunity'
  | 'Job';

export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';

export type ApplicationStatus = 
  | 'Saved'
  | 'Applied'
  | 'Under Review'
  | 'Shortlisted'
  | 'Interview'
  | 'Selected'
  | 'Rejected';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  studentProfileId?: string;
  universityDepartment?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  aliases: string[];
  description?: string;
  demandScore?: number; // 0-100
  isVerified?: boolean;
}

export interface StudentSkill {
  id: string;
  studentId: string;
  skillId: string;
  skillName: string;
  category: SkillCategory;
  proficiency: SkillProficiency;
  yearsExperience?: number;
  evidence?: string; // e.g. "AI Image Classifier project", "AWS Certified Cloud Practitioner"
}

export interface Project {
  id: string;
  studentId: string;
  title: string;
  description: string;
  skills: string[];
  repoUrl?: string;
  liveUrl?: string;
  role?: string;
  startDate?: string;
  endDate?: string;
}

export interface Certification {
  id: string;
  studentId: string;
  name: string;
  issuingOrg: string;
  issueDate: string;
  credentialUrl?: string;
  skills: string[];
}

export interface CareerRoleSkill {
  skillId: string;
  skillName: string;
  priority: 'High' | 'Medium' | 'Low';
  reason?: string;
}

export interface CareerRole {
  id: string;
  title: string;
  description: string;
  industry: string;
  icon?: string;
  skills: CareerRoleSkill[];
  recommendedProjectTemplates?: {
    title: string;
    description: string;
    targetSkills: string[];
    whyHelpful: string;
  }[];
}

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  organizationLogo?: string;
  description: string;
  opportunityType: OpportunityType;
  location: string;
  workMode: WorkMode;
  deadline: string; // ISO date string
  minCgpa?: number;
  eligibleBranches: string[];
  eligibleSemesters: number[];
  requiredSkills: string[];
  preferredSkills: string[];
  educationRequirements?: string;
  experienceRequirements?: string;
  applicationUrl: string;
  status: 'Active' | 'Closed' | 'Expired';
  createdDate: string;
  stipendOrPrize?: string;
  featured?: boolean;
  departmentScope?: string;
}

export interface StudentProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  college: string;
  branch: string;
  semester: number;
  cgpa: number;
  graduationYear: number;
  resumeUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  bio?: string;
  careerGoalId?: string;
  targetRoles: string[];
  preferredLocations: string[];
  skills: StudentSkill[];
  projects: Project[];
  certifications: Certification[];
  interests: string[];
  profileCompletion: number; // 0-100
  savedOpportunities?: string[];
}

export interface MatchResult {
  opportunityId: string;
  opportunity: Opportunity;
  score: number; // 0-100
  isEligible: boolean;
  eligibilityBreakdown: {
    cgpaEligible: boolean;
    branchEligible: boolean;
    semesterEligible: boolean;
    issues: string[];
    details: {
      requiredCgpa?: number;
      studentCgpa: number;
      eligibleBranches: string[];
      studentBranch: string;
      eligibleSemesters: number[];
      studentSemester: number;
    };
  };
  scoreBreakdown: {
    skillMatchScore: number;      // max 40
    semanticScore: number;        // max 20
    careerScore: number;          // max 15
    projectScore: number;         // max 10
    academicScore: number;        // max 10
    preferenceScore: number;      // max 5
  };
  matchingSkills: {
    name: string;
    proficiency: SkillProficiency;
    isRequired: boolean;
  }[];
  missingSkills: {
    name: string;
    isRequired: boolean;
  }[];
  matchingProjects: {
    title: string;
    matchedSkills: string[];
    reason: string;
  }[];
  explanations: string[];
  gaps: string[];
  improvementTips: string[];
  whyNotMeReasons: string[];
}

export interface CareerReadinessAnalysis {
  careerId: string;
  careerTitle: string;
  careerDescription: string;
  readinessPercentage: number;
  totalRequiredSkills: number;
  satisfiedSkillsCount: number;
  skillStatusList: {
    skillName: string;
    priority: 'High' | 'Medium' | 'Low';
    status: 'Strong' | 'Developing' | 'Beginner' | 'Not added';
    proficiency?: SkillProficiency;
    evidence?: string;
  }[];
  topSkillsToImprove: {
    skillName: string;
    priority: 'High' | 'Medium' | 'Low';
    reason: string;
  }[];
  recommendedProjects: {
    title: string;
    description: string;
    targetSkills: string[];
    whyHelpful: string;
  }[];
}

export interface ApplicationTrack {
  id: string;
  studentId: string;
  opportunityId: string;
  opportunity: Opportunity;
  appliedDate: string;
  status: ApplicationStatus;
  notes?: string;
  externalUrl?: string;
  updatedAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'deadline' | 'match' | 'gap' | 'system';
  isRead: boolean;
  createdAt: string;
  timestamp?: number;
  opportunityId?: string;
  actionLink?: string;
  relatedOpportunityId?: string;
}

export interface UniversityAnalytics {
  totalStudents: number;
  activeStudents: number;
  totalOpportunities: number;
  totalApplications: number;
  avgCgpa?: number;
  popularCareers: { name: string; count: number; percentage: number }[];
  topCareerGoals?: { name: string; count: number; percentage: number }[];
  topDemandedSkills: {
    name: string;
    category: SkillCategory;
    demandCount: number;
    demandPercentage: number;
    studentSupplyCount: number;
    studentSupplyPercentage: number;
    gapPercentage: number;
  }[];
  skillDemandSupply?: {
    skillName: string;
    industryDemandCount: number;
    studentSupplyCount: number;
    gapScore: number;
  }[];
  opportunitiesByType: { type: OpportunityType; count: number }[];
  applicationsByStatus: { status: ApplicationStatus; count: number }[];
  branchDistribution: { branch: string; count: number }[];
  participationRate: number;
}
