import {
  Skill,
  CareerRole,
  Opportunity,
  StudentProfile,
  User,
  ApplicationTrack,
  NotificationItem,
  UniversityAnalytics,
  MatchResult,
  CareerReadinessAnalysis,
  UserRole
} from '../../src/types';
import {
  INITIAL_SKILLS,
  INITIAL_CAREERS,
  INITIAL_OPPORTUNITIES,
  INITIAL_STUDENTS,
  INITIAL_USERS,
  INITIAL_APPLICATIONS,
  INITIAL_SAVED_IDS,
  INITIAL_NOTIFICATIONS
} from './seed';
import { matchOpportunityForStudent, analyzeCareerReadiness } from '../ai/matcher';

// Relational In-Memory Store
class DatabaseStore {
  private skills: Map<string, Skill> = new Map();
  private careers: Map<string, CareerRole> = new Map();
  private opportunities: Map<string, Opportunity> = new Map();
  private students: Map<string, StudentProfile> = new Map();
  private users: Map<string, User> = new Map();
  private applications: Map<string, ApplicationTrack> = new Map();
  private savedOpportunities: Map<string, Set<string>> = new Map(); // studentId -> Set<opportunityId>
  private notifications: Map<string, NotificationItem[]> = new Map(); // userId -> NotificationItem[]

  constructor() {
    this.seed();
  }

  private seed() {
    INITIAL_SKILLS.forEach(s => this.skills.set(s.id, { ...s }));
    INITIAL_CAREERS.forEach(c => this.careers.set(c.id, { ...c }));
    INITIAL_OPPORTUNITIES.forEach(o => this.opportunities.set(o.id, { ...o }));
    INITIAL_STUDENTS.forEach(s => this.students.set(s.id, { ...s }));
    INITIAL_USERS.forEach(u => this.users.set(u.id, { ...u }));
    INITIAL_APPLICATIONS.forEach(a => this.applications.set(a.id, { ...a }));

    // Set saved for demo student
    const demoSaved = new Set<string>(INITIAL_SAVED_IDS);
    this.savedOpportunities.set('stud-demo', demoSaved);

    // Set notifications
    this.notifications.set('user-stud-demo', [...INITIAL_NOTIFICATIONS]);
  }

  // --- USERS & AUTH ---
  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  getUserByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  createUser(user: User): User {
    this.users.set(user.id, user);
    return user;
  }

  // --- STUDENTS ---
  getStudentById(id: string): StudentProfile | undefined {
    return this.students.get(id);
  }

  getStudentByUserId(userId: string): StudentProfile | undefined {
    return Array.from(this.students.values()).find(s => s.userId === userId);
  }

  getAllStudents(): StudentProfile[] {
    return Array.from(this.students.values());
  }

  updateStudentProfile(id: string, updates: Partial<StudentProfile>): StudentProfile | undefined {
    const current = this.students.get(id);
    if (!current) return undefined;

    const updated = { ...current, ...updates };
    // Recalculate profile completion percentage
    let score = 20; // Base info
    if (updated.college && updated.branch && updated.cgpa) score += 20;
    if (updated.skills && updated.skills.length >= 3) score += 25;
    if (updated.projects && updated.projects.length >= 1) score += 15;
    if (updated.careerGoalId) score += 10;
    if (updated.certifications && updated.certifications.length >= 1) score += 5;
    if (updated.bio) score += 5;

    updated.profileCompletion = Math.min(100, score);
    this.students.set(id, updated);
    return updated;
  }

  // --- SKILLS ---
  getAllSkills(): Skill[] {
    return Array.from(this.skills.values());
  }

  getSkillById(id: string): Skill | undefined {
    return this.skills.get(id);
  }

  createSkill(skill: Skill): Skill {
    this.skills.set(skill.id, skill);
    return skill;
  }

  updateSkill(id: string, updates: Partial<Skill>): Skill | undefined {
    const current = this.skills.get(id);
    if (!current) return undefined;
    const updated = { ...current, ...updates };
    this.skills.set(id, updated);
    return updated;
  }

  deleteSkill(id: string): boolean {
    return this.skills.delete(id);
  }

  // --- CAREERS ---
  getAllCareers(): CareerRole[] {
    return Array.from(this.careers.values());
  }

  getCareerById(id: string): CareerRole | undefined {
    return this.careers.get(id);
  }

  createCareer(career: CareerRole): CareerRole {
    this.careers.set(career.id, career);
    return career;
  }

  updateCareer(id: string, updates: Partial<CareerRole>): CareerRole | undefined {
    const current = this.careers.get(id);
    if (!current) return undefined;
    const updated = { ...current, ...updates };
    this.careers.set(id, updated);
    return updated;
  }

  // --- OPPORTUNITIES ---
  getAllOpportunities(): Opportunity[] {
    return Array.from(this.opportunities.values());
  }

  getOpportunityById(id: string): Opportunity | undefined {
    return this.opportunities.get(id);
  }

  createOpportunity(opportunity: Opportunity): Opportunity {
    this.opportunities.set(opportunity.id, opportunity);
    return opportunity;
  }

  updateOpportunity(id: string, updates: Partial<Opportunity>): Opportunity | undefined {
    const current = this.opportunities.get(id);
    if (!current) return undefined;
    const updated = { ...current, ...updates };
    this.opportunities.set(id, updated);
    return updated;
  }

  deleteOpportunity(id: string): boolean {
    return this.opportunities.delete(id);
  }

  // --- RECOMMENDATIONS & MATCHING ---
  getRecommendationsForStudent(studentId: string): MatchResult[] {
    const student = this.getStudentById(studentId);
    if (!student) return [];

    const opps = this.getAllOpportunities();
    const careers = this.getAllCareers();

    const matches: MatchResult[] = opps.map(opp =>
      matchOpportunityForStudent(student, opp, careers)
    );

    // Sort by Score descending
    matches.sort((a, b) => b.score - a.score);
    return matches;
  }

  getOpportunityMatch(studentId: string, opportunityId: string): MatchResult | undefined {
    const student = this.getStudentById(studentId);
    const opp = this.getOpportunityById(opportunityId);
    if (!student || !opp) return undefined;

    const careers = this.getAllCareers();
    return matchOpportunityForStudent(student, opp, careers);
  }

  getCareerReadiness(studentId: string, careerId?: string): CareerReadinessAnalysis | undefined {
    const student = this.getStudentById(studentId);
    if (!student) return undefined;

    const targetCareerId = careerId || student.careerGoalId || 'career-aiml-eng';
    const career = this.getCareerById(targetCareerId);
    if (!career) return undefined;

    return analyzeCareerReadiness(student, career);
  }

  // --- SAVED OPPORTUNITIES ---
  getSavedOpportunityIds(studentId: string): string[] {
    const saved = this.savedOpportunities.get(studentId);
    return saved ? Array.from(saved) : [];
  }

  toggleSaveOpportunity(studentId: string, opportunityId: string): { isSaved: boolean; savedIds: string[] } {
    if (!this.savedOpportunities.has(studentId)) {
      this.savedOpportunities.set(studentId, new Set());
    }
    const set = this.savedOpportunities.get(studentId)!;
    let isSaved = false;

    if (set.has(opportunityId)) {
      set.delete(opportunityId);
      isSaved = false;
    } else {
      set.add(opportunityId);
      isSaved = true;
    }
    return { isSaved, savedIds: Array.from(set) };
  }

  // --- APPLICATIONS ---
  getApplicationsForStudent(studentId: string): ApplicationTrack[] {
    return Array.from(this.applications.values())
      .filter(a => a.studentId === studentId)
      .map(a => ({
        ...a,
        opportunity: this.getOpportunityById(a.opportunityId) || a.opportunity
      }))
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  createApplication(app: ApplicationTrack): ApplicationTrack {
    this.applications.set(app.id, app);
    return app;
  }

  updateApplication(id: string, updates: Partial<ApplicationTrack>): ApplicationTrack | undefined {
    const current = this.applications.get(id);
    if (!current) return undefined;
    const updated = { ...current, ...updates, updatedAt: new Date().toISOString() };
    this.applications.set(id, updated);
    return updated;
  }

  deleteApplication(id: string): boolean {
    return this.applications.delete(id);
  }

  // --- NOTIFICATIONS ---
  getNotifications(userId: string): NotificationItem[] {
    return (this.notifications.get(userId) || []).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  markNotificationAsRead(userId: string, notifId: string): void {
    const list = this.notifications.get(userId);
    if (!list) return;
    const item = list.find(n => n.id === notifId);
    if (item) item.isRead = true;
  }

  // --- UNIVERSITY ANALYTICS ---
  getUniversityAnalytics(): UniversityAnalytics {
    const students = this.getAllStudents();
    const opportunities = this.getAllOpportunities();
    const applications = Array.from(this.applications.values());
    const careers = this.getAllCareers();
    const skills = this.getAllSkills();

    const totalStudents = students.length;
    const activeStudents = Math.round(totalStudents * 0.88);
    const totalOpportunities = opportunities.length;
    const totalApplications = applications.length;

    // 1. Popular Career Goals
    const careerCounts = new Map<string, number>();
    students.forEach(s => {
      if (s.careerGoalId) {
        const c = careers.find(car => car.id === s.careerGoalId);
        const name = c ? c.title : s.careerGoalId;
        careerCounts.set(name, (careerCounts.get(name) || 0) + 1);
      }
    });

    const popularCareers = Array.from(careerCounts.entries())
      .map(([name, count]) => ({
        name,
        count,
        percentage: Math.round((count / Math.max(1, totalStudents)) * 100)
      }))
      .sort((a, b) => b.count - a.count);

    // 2. Skill Demand vs Supply Gap
    // Calculate opportunity demand
    const skillDemandCount = new Map<string, number>();
    opportunities.forEach(opp => {
      const allSkills = new Set([...opp.requiredSkills, ...opp.preferredSkills]);
      allSkills.forEach(skName => {
        skillDemandCount.set(skName, (skillDemandCount.get(skName) || 0) + 1);
      });
    });

    // Calculate student supply
    const studentSupplyCount = new Map<string, number>();
    students.forEach(s => {
      s.skills.forEach(sk => {
        studentSupplyCount.set(sk.skillName, (studentSupplyCount.get(sk.skillName) || 0) + 1);
      });
    });

    const topDemandedSkills: UniversityAnalytics['topDemandedSkills'] = [];

    // Check top demand skills
    const sortedDemandSkills = Array.from(skillDemandCount.entries()).sort((a, b) => b[1] - a[1]);

    sortedDemandSkills.slice(0, 10).forEach(([skillName, demandCount]) => {
      const foundSkill = skills.find(sk => sk.name.toLowerCase() === skillName.toLowerCase());
      const category = foundSkill ? foundSkill.category : 'Programming';

      const demandPct = Math.round((demandCount / Math.max(1, totalOpportunities)) * 100);
      const supplyCount = studentSupplyCount.get(skillName) || 0;
      const supplyPct = Math.round((supplyCount / Math.max(1, totalStudents)) * 100);
      const gapPct = Math.max(0, demandPct - supplyPct);

      topDemandedSkills.push({
        name: skillName,
        category,
        demandCount,
        demandPercentage: demandPct,
        studentSupplyCount: supplyCount,
        studentSupplyPercentage: supplyPct,
        gapPercentage: gapPct
      });
    });

    // 3. Opportunities by Type
    const typeCountMap = new Map<string, number>();
    opportunities.forEach(opp => {
      typeCountMap.set(opp.opportunityType, (typeCountMap.get(opp.opportunityType) || 0) + 1);
    });
    const opportunitiesByType = Array.from(typeCountMap.entries()).map(([type, count]) => ({
      type: type as any,
      count
    }));

    // 4. Applications by Status
    const statusCountMap = new Map<string, number>();
    applications.forEach(app => {
      statusCountMap.set(app.status, (statusCountMap.get(app.status) || 0) + 1);
    });
    const applicationsByStatus = Array.from(statusCountMap.entries()).map(([status, count]) => ({
      status: status as any,
      count
    }));

    // 5. Branch Distribution
    const branchCountMap = new Map<string, number>();
    students.forEach(s => {
      branchCountMap.set(s.branch, (branchCountMap.get(s.branch) || 0) + 1);
    });
    const branchDistribution = Array.from(branchCountMap.entries()).map(([branch, count]) => ({
      branch,
      count
    }));

    return {
      totalStudents,
      activeStudents,
      totalOpportunities,
      totalApplications,
      popularCareers,
      topDemandedSkills,
      opportunitiesByType,
      applicationsByStatus,
      branchDistribution,
      participationRate: Math.round((applications.length / Math.max(1, totalStudents)) * 100)
    };
  }
}

export const db = new DatabaseStore();
