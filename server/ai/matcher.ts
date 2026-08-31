import {
  StudentProfile,
  Opportunity,
  MatchResult,
  CareerRole,
  SkillProficiency,
  CareerReadinessAnalysis
} from '../../src/types';
import { calculateSemanticOverlap } from './tfIdf';

// Proficiency multipliers
const PROFICIENCY_WEIGHTS: Record<SkillProficiency, number> = {
  Beginner: 0.55,
  Intermediate: 0.8,
  Advanced: 0.95,
  Expert: 1.0,
};

// Standardized skill normalizer to match aliases (e.g., "ML" -> "Machine Learning", "node" -> "Node.js")
export function normalizeSkillName(name: string): string {
  if (!name) return '';
  const cleaned = name.trim().toLowerCase();
  const aliasMap: Record<string, string> = {
    'ml': 'machine learning',
    'ai': 'artificial intelligence',
    'nlp': 'natural language processing',
    'cv': 'computer vision',
    'dl': 'deep learning',
    'dsa': 'data structures and algorithms',
    'reactjs': 'react',
    'react.js': 'react',
    'nodejs': 'node.js',
    'ts': 'typescript',
    'js': 'javascript',
    'py': 'python',
    'postgres': 'postgresql',
    'gcp': 'google cloud',
    'k8s': 'kubernetes',
    'genai': 'generative ai'
  };
  return aliasMap[cleaned] || cleaned;
}

export function isSkillMatch(skillA: string, skillB: string): boolean {
  const normA = normalizeSkillName(skillA);
  const normB = normalizeSkillName(skillB);
  if (normA === normB) return true;
  if (normA.includes(normB) || normB.includes(normA)) return true;
  return false;
}

export interface MatchingWeights {
  skillWeight: number;      // 40%
  semanticWeight: number;   // 20%
  careerWeight: number;     // 15%
  projectWeight: number;    // 10%
  academicWeight: number;   // 10%
  preferenceWeight: number; // 5%
}

export const DEFAULT_WEIGHTS: MatchingWeights = {
  skillWeight: 40,
  semanticWeight: 20,
  careerWeight: 15,
  projectWeight: 10,
  academicWeight: 10,
  preferenceWeight: 5,
};

/**
 * 1. Skill Matching Engine (Max 40 points)
 */
export function calculateSkillMatch(
  studentProfile: StudentProfile,
  opportunity: Opportunity
): {
  score: number;
  matchingSkills: { name: string; proficiency: SkillProficiency; isRequired: boolean }[];
  missingSkills: { name: string; isRequired: boolean }[];
} {
  const requiredSkills = opportunity.requiredSkills || [];
  const preferredSkills = opportunity.preferredSkills || [];
  const studentSkills = studentProfile.skills || [];

  const matchingSkills: { name: string; proficiency: SkillProficiency; isRequired: boolean }[] = [];
  const missingSkills: { name: string; isRequired: boolean }[] = [];

  let requiredEarned = 0;
  let preferredEarned = 0;

  // Process required skills (70% of skill score)
  for (const reqSkill of requiredSkills) {
    const found = studentSkills.find(s => isSkillMatch(s.skillName, reqSkill));
    if (found) {
      const profWeight = PROFICIENCY_WEIGHTS[found.proficiency] || 0.75;
      requiredEarned += profWeight;
      matchingSkills.push({
        name: reqSkill,
        proficiency: found.proficiency,
        isRequired: true
      });
    } else {
      missingSkills.push({
        name: reqSkill,
        isRequired: true
      });
    }
  }

  // Process preferred skills (30% of skill score)
  for (const prefSkill of preferredSkills) {
    const found = studentSkills.find(s => isSkillMatch(s.skillName, prefSkill));
    if (found) {
      const profWeight = PROFICIENCY_WEIGHTS[found.proficiency] || 0.75;
      preferredEarned += profWeight;
      // avoid duplicate in matching list if same as required
      if (!matchingSkills.some(m => isSkillMatch(m.name, prefSkill))) {
        matchingSkills.push({
          name: prefSkill,
          proficiency: found.proficiency,
          isRequired: false
        });
      }
    } else {
      if (!missingSkills.some(m => isSkillMatch(m.name, prefSkill))) {
        missingSkills.push({
          name: prefSkill,
          isRequired: false
        });
      }
    }
  }

  const reqScore = requiredSkills.length > 0
    ? (requiredEarned / requiredSkills.length) * 28 // 28 of 40 points
    : 28;

  const prefScore = preferredSkills.length > 0
    ? (preferredEarned / preferredSkills.length) * 12 // 12 of 40 points
    : 12;

  const totalSkillScore = Math.min(40, reqScore + prefScore);

  return {
    score: Math.round(totalSkillScore * 10) / 10,
    matchingSkills,
    missingSkills
  };
}

/**
 * 2. Semantic Similarity Engine (Max 20 points)
 */
export function calculateSemanticSimilarity(
  studentProfile: StudentProfile,
  opportunity: Opportunity
): number {
  // Aggregate student domain text
  const studentText = [
    studentProfile.bio || '',
    studentProfile.targetRoles?.join(' ') || '',
    studentProfile.interests?.join(' ') || '',
    (studentProfile.projects || []).map(p => `${p.title} ${p.description} ${p.skills.join(' ')}`).join(' '),
    (studentProfile.skills || []).map(s => s.skillName).join(' ')
  ].join(' ');

  // Aggregate opportunity domain text
  const oppText = [
    opportunity.title,
    opportunity.description,
    opportunity.opportunityType,
    opportunity.requiredSkills.join(' '),
    opportunity.preferredSkills.join(' '),
    opportunity.educationRequirements || '',
    opportunity.experienceRequirements || ''
  ].join(' ');

  const overlap = calculateSemanticOverlap(studentText, oppText);
  // Scale to 20 points
  const rawScore = overlap * 20;
  // Apply a baseline floor if student has strong skill overlap to prevent sparse TFIDF penalty
  return Math.round(Math.min(20, rawScore + (studentProfile.skills.length > 3 ? 4 : 2)) * 10) / 10;
}

/**
 * 3. Career Alignment Engine (Max 15 points)
 */
export function calculateCareerAlignment(
  studentProfile: StudentProfile,
  opportunity: Opportunity,
  careerRoles: CareerRole[]
): number {
  if (!studentProfile.careerGoalId) {
    // If no specific career chosen, fall back to targetRoles or general tech match
    return 8;
  }

  const career = careerRoles.find(c => c.id === studentProfile.careerGoalId);
  if (!career) return 8;

  const careerHighSkills = career.skills.filter(s => s.priority === 'High').map(s => s.skillName);
  const careerMedSkills = career.skills.filter(s => s.priority === 'Medium').map(s => s.skillName);

  let highMatches = 0;
  let medMatches = 0;

  const allOppSkills = [...opportunity.requiredSkills, ...opportunity.preferredSkills];

  for (const s of allOppSkills) {
    if (careerHighSkills.some(chs => isSkillMatch(chs, s))) highMatches++;
    else if (careerMedSkills.some(cms => isSkillMatch(cms, s))) medMatches++;
  }

  // Title / Industry correlation
  let titleBonus = 0;
  const oppTitle = opportunity.title.toLowerCase();
  const careerTitle = career.title.toLowerCase();
  if (oppTitle.includes(careerTitle) || careerTitle.includes(oppTitle) || opportunity.description.toLowerCase().includes(careerTitle)) {
    titleBonus = 4;
  }

  const rawScore = (highMatches * 3.0) + (medMatches * 1.5) + titleBonus;
  return Math.min(15, Math.max(3, Math.round(rawScore * 10) / 10));
}

/**
 * 4. Project Relevance Engine (Max 10 points)
 */
export function calculateProjectRelevance(
  studentProfile: StudentProfile,
  opportunity: Opportunity
): {
  score: number;
  matchingProjects: { title: string; matchedSkills: string[]; reason: string }[];
} {
  const projects = studentProfile.projects || [];
  if (projects.length === 0) {
    return { score: 0, matchingProjects: [] };
  }

  const oppSkills = [...opportunity.requiredSkills, ...opportunity.preferredSkills];
  const matchingProjects: { title: string; matchedSkills: string[]; reason: string }[] = [];

  let totalProjectScore = 0;

  for (const proj of projects) {
    const matchedSkills = proj.skills.filter(ps =>
      oppSkills.some(os => isSkillMatch(ps, os))
    );

    if (matchedSkills.length > 0) {
      const reason = `Project uses ${matchedSkills.slice(0, 3).join(', ')} directly relevant to the ${opportunity.opportunityType.toLowerCase()}`;
      matchingProjects.push({
        title: proj.title,
        matchedSkills,
        reason
      });
      totalProjectScore += matchedSkills.length * 2.5;
    }
  }

  return {
    score: Math.min(10, Math.round(totalProjectScore * 10) / 10),
    matchingProjects
  };
}

/**
 * 5. Academic Eligibility Engine (Max 10 points)
 */
export function checkAcademicEligibility(
  studentProfile: StudentProfile,
  opportunity: Opportunity
): {
  isEligible: boolean;
  score: number;
  cgpaEligible: boolean;
  branchEligible: boolean;
  semesterEligible: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  // CGPA Check
  const requiredCgpa = opportunity.minCgpa || 0;
  const studentCgpa = studentProfile.cgpa || 0;
  const cgpaEligible = requiredCgpa === 0 || studentCgpa >= requiredCgpa;
  if (!cgpaEligible) {
    issues.push(`Required CGPA: ${requiredCgpa.toFixed(1)} (Your CGPA: ${studentCgpa.toFixed(1)})`);
  }

  // Branch Check
  const eligibleBranches = opportunity.eligibleBranches || [];
  const studentBranch = studentProfile.branch || '';
  const branchEligible =
    eligibleBranches.length === 0 ||
    eligibleBranches.includes('All Branches') ||
    eligibleBranches.some(b => b.toLowerCase() === studentBranch.toLowerCase());
  if (!branchEligible) {
    issues.push(`Eligible branches: ${eligibleBranches.join(', ')} (Your branch: ${studentBranch})`);
  }

  // Semester Check
  const eligibleSemesters = opportunity.eligibleSemesters || [];
  const studentSem = studentProfile.semester || 1;
  const semesterEligible =
    eligibleSemesters.length === 0 ||
    eligibleSemesters.includes(studentSem);
  if (!semesterEligible) {
    issues.push(`Eligible semesters: ${eligibleSemesters.join(', ')} (Your semester: ${studentSem})`);
  }

  const isEligible = cgpaEligible && branchEligible && semesterEligible;

  // Score computation
  let academicScore = 0;
  if (cgpaEligible) academicScore += 4;
  if (branchEligible) academicScore += 3;
  if (semesterEligible) academicScore += 3;

  return {
    isEligible,
    score: academicScore,
    cgpaEligible,
    branchEligible,
    semesterEligible,
    issues
  };
}

/**
 * 6. Work Mode & Location Preference Engine (Max 5 points)
 */
export function calculatePreferenceAlignment(
  studentProfile: StudentProfile,
  opportunity: Opportunity
): number {
  let score = 2.5; // baseline

  if (opportunity.workMode === 'Remote') {
    score += 2.5; // Remote matches any student location preference
  } else if (
    studentProfile.preferredLocations &&
    studentProfile.preferredLocations.some(loc =>
      opportunity.location.toLowerCase().includes(loc.toLowerCase())
    )
  ) {
    score += 2.5;
  } else {
    score += 1.0;
  }

  return Math.min(5, score);
}

/**
 * 7. Master Match Engine
 */
export function matchOpportunityForStudent(
  studentProfile: StudentProfile,
  opportunity: Opportunity,
  careerRoles: CareerRole[],
  weights: MatchingWeights = DEFAULT_WEIGHTS
): MatchResult {
  const skillResult = calculateSkillMatch(studentProfile, opportunity);
  const semanticScore = calculateSemanticSimilarity(studentProfile, opportunity);
  const careerScore = calculateCareerAlignment(studentProfile, opportunity, careerRoles);
  const projectResult = calculateProjectRelevance(studentProfile, opportunity);
  const eligibility = checkAcademicEligibility(studentProfile, opportunity);
  const preferenceScore = calculatePreferenceAlignment(studentProfile, opportunity);

  // Total raw score (0 - 100)
  const totalScore = Math.min(
    100,
    Math.max(
      15,
      Math.round(
        skillResult.score +
        semanticScore +
        careerScore +
        projectResult.score +
        eligibility.score +
        preferenceScore
      )
    )
  );

  // Generate deterministic "Why You Match" points
  const explanations: string[] = [];

  for (const ms of skillResult.matchingSkills.slice(0, 4)) {
    explanations.push(
      `✓ ${ms.name} matches a ${ms.isRequired ? 'required' : 'preferred'} skill (${ms.proficiency} proficiency)`
    );
  }

  if (projectResult.matchingProjects.length > 0) {
    const topProj = projectResult.matchingProjects[0];
    explanations.push(`✓ Your project '${topProj.title}' demonstrates practical domain experience`);
  }

  if (studentProfile.careerGoalId) {
    const career = careerRoles.find(c => c.id === studentProfile.careerGoalId);
    if (career && careerScore >= 9) {
      explanations.push(`✓ Directly aligns with your career target: ${career.title}`);
    }
  }

  if (eligibility.isEligible) {
    if (opportunity.minCgpa) {
      explanations.push(`✓ Your CGPA (${studentProfile.cgpa}) satisfies the academic requirement (≥ ${opportunity.minCgpa})`);
    } else {
      explanations.push(`✓ Academic branch and semester criteria fully satisfied`);
    }
  }

  // Generate respectful "Profile Gaps" points (DO NOT ASSUME "YOU DON'T KNOW")
  const gaps: string[] = [];
  for (const missing of skillResult.missingSkills) {
    gaps.push(
      `⚪ ${missing.name} has not been added to your profile (${missing.isRequired ? 'Required' : 'Preferred'})`
    );
  }

  // Improvement tips
  const improvementTips: string[] = [];
  if (skillResult.missingSkills.length > 0) {
    const topMissing = skillResult.missingSkills.slice(0, 3).map(m => m.name).join(', ');
    improvementTips.push(`Add or verify skills: ${topMissing} if you possess them`);
    improvementTips.push(`Complete hands-on coursework or mini-projects demonstrating ${topMissing}`);
  }
  if (projectResult.matchingProjects.length === 0) {
    improvementTips.push(`Build a portfolio project targeting ${opportunity.requiredSkills.slice(0, 2).join(' & ')} to boost practical proof`);
  }
  if (!eligibility.cgpaEligible) {
    improvementTips.push(`Look for open-tier or portfolio-first opportunities that do not have rigid CGPA thresholds`);
  }

  // Why Not Me (for scores under 75% or ineligible)
  const whyNotMeReasons: string[] = [];
  if (!eligibility.isEligible) {
    whyNotMeReasons.push(...eligibility.issues.map(issue => `Academic criterion: ${issue}`));
  }
  if (skillResult.missingSkills.filter(m => m.isRequired).length > 0) {
    const reqMissing = skillResult.missingSkills.filter(m => m.isRequired).map(m => m.name).join(', ');
    whyNotMeReasons.push(`Required profile skills not yet recorded: ${reqMissing}`);
  }
  if (projectResult.matchingProjects.length === 0) {
    whyNotMeReasons.push(`No linked student projects matching the specific tech stack of this opportunity`);
  }

  return {
    opportunityId: opportunity.id,
    opportunity,
    score: totalScore,
    isEligible: eligibility.isEligible,
    eligibilityBreakdown: {
      cgpaEligible: eligibility.cgpaEligible,
      branchEligible: eligibility.branchEligible,
      semesterEligible: eligibility.semesterEligible,
      issues: eligibility.issues,
      details: {
        requiredCgpa: opportunity.minCgpa,
        studentCgpa: studentProfile.cgpa || 0,
        eligibleBranches: opportunity.eligibleBranches || [],
        studentBranch: studentProfile.branch || '',
        eligibleSemesters: opportunity.eligibleSemesters || [],
        studentSemester: studentProfile.semester || 1
      }
    },
    scoreBreakdown: {
      skillMatchScore: skillResult.score,
      semanticScore,
      careerScore,
      projectScore: projectResult.score,
      academicScore: eligibility.score,
      preferenceScore
    },
    matchingSkills: skillResult.matchingSkills,
    missingSkills: skillResult.missingSkills,
    matchingProjects: projectResult.matchingProjects,
    explanations,
    gaps,
    improvementTips,
    whyNotMeReasons
  };
}

/**
 * 8. Career Gap Analyzer Engine
 */
export function analyzeCareerReadiness(
  studentProfile: StudentProfile,
  careerRole: CareerRole
): CareerReadinessAnalysis {
  const studentSkills = studentProfile.skills || [];
  const careerSkills = careerRole.skills || [];

  let weightedPoints = 0;
  let maxPossiblePoints = 0;
  let satisfiedCount = 0;

  const skillStatusList: CareerReadinessAnalysis['skillStatusList'] = [];
  const topSkillsToImprove: CareerReadinessAnalysis['topSkillsToImprove'] = [];

  for (const cs of careerSkills) {
    const priorityMultiplier = cs.priority === 'High' ? 3 : cs.priority === 'Medium' ? 2 : 1;
    maxPossiblePoints += priorityMultiplier * 1.0;

    const found = studentSkills.find(s => isSkillMatch(s.skillName, cs.skillName));

    if (found) {
      const prof = found.proficiency;
      let status: 'Strong' | 'Developing' | 'Beginner' | 'Not added' = 'Beginner';
      let earnedFrac = 0.5;

      if (prof === 'Expert' || prof === 'Advanced') {
        status = 'Strong';
        earnedFrac = 1.0;
        satisfiedCount++;
      } else if (prof === 'Intermediate') {
        status = 'Developing';
        earnedFrac = 0.75;
        satisfiedCount++;
      } else {
        status = 'Beginner';
        earnedFrac = 0.5;
        satisfiedCount++;
      }

      weightedPoints += priorityMultiplier * earnedFrac;

      skillStatusList.push({
        skillName: cs.skillName,
        priority: cs.priority,
        status,
        proficiency: found.proficiency,
        evidence: found.evidence
      });

      if (status === 'Beginner' || status === 'Developing') {
        topSkillsToImprove.push({
          skillName: cs.skillName,
          priority: cs.priority,
          reason: `Currently at ${prof} level; upgrading to Advanced unlocks higher match rates for ${careerRole.title} positions.`
        });
      }
    } else {
      skillStatusList.push({
        skillName: cs.skillName,
        priority: cs.priority,
        status: 'Not added'
      });

      topSkillsToImprove.push({
        skillName: cs.skillName,
        priority: cs.priority,
        reason: `${cs.priority} priority foundation for ${careerRole.title}. Add to profile once acquired.`
      });
    }
  }

  // Sort top skills by Priority High -> Medium -> Low
  topSkillsToImprove.sort((a, b) => {
    const weight = { High: 3, Medium: 2, Low: 1 };
    return weight[b.priority] - weight[a.priority];
  });

  const readinessPercentage = maxPossiblePoints > 0
    ? Math.min(100, Math.round((weightedPoints / maxPossiblePoints) * 100))
    : 0;

  return {
    careerId: careerRole.id,
    careerTitle: careerRole.title,
    careerDescription: careerRole.description,
    readinessPercentage,
    totalRequiredSkills: careerSkills.length,
    satisfiedSkillsCount: satisfiedCount,
    skillStatusList,
    topSkillsToImprove: topSkillsToImprove.slice(0, 5),
    recommendedProjects: careerRole.recommendedProjectTemplates || [
      {
        title: `${careerRole.title} Showcase Project`,
        description: `Build an end-to-end portfolio application showcasing ${careerRole.skills.slice(0, 3).map(s => s.skillName).join(', ')}.`,
        targetSkills: careerRole.skills.slice(0, 3).map(s => s.skillName),
        whyHelpful: 'Demonstrates practical ability to build real-world systems with required industry tools.'
      }
    ]
  };
}
