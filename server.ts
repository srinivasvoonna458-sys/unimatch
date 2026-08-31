import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './server/data/db';
import {
  User,
  StudentProfile,
  StudentSkill,
  Project,
  Opportunity,
  ApplicationTrack,
  Skill,
  CareerRole
} from './src/types';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body Parser with 10MB limit for resume uploads
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // Request Logging
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      console.log(`[API] ${req.method} ${req.path}`);
    }
    next();
  });

  // Current session user helper (Defaults to demo student user for instant preview)
  let currentSessionUserId = 'user-stud-demo';

  // ==========================================
  // 1. AUTHENTICATION ENDPOINTS
  // ==========================================

  app.get('/api/auth/me', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    const studentProfile = user.studentProfileId ? db.getStudentById(user.studentProfileId) : undefined;
    res.json({
      user,
      studentProfile
    });
  });

  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { email, role } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    let user = db.getUserByEmail(email);
    if (!user) {
      // Create user if logging in for demo
      const id = `user-${Date.now()}`;
      user = db.createUser({
        id,
        email,
        name: email.split('@')[0],
        role: role || 'student',
        studentProfileId: role === 'student' ? 'stud-demo' : undefined
      });
    }
    currentSessionUserId = user.id;
    const studentProfile = user.studentProfileId ? db.getStudentById(user.studentProfileId) : undefined;
    res.json({
      token: `jwt_token_${user.id}`,
      user,
      studentProfile
    });
  });

  app.post('/api/auth/register', (req: Request, res: Response) => {
    const { email, name, role, branch, semester, cgpa, college } = req.body;
    if (!email || !name) {
      return res.status(400).json({ error: 'Email and name are required' });
    }

    if (db.getUserByEmail(email)) {
      return res.status(400).json({ error: 'Account with this email already exists' });
    }

    const userId = `user-${Date.now()}`;
    const studentId = `stud-${Date.now()}`;

    if (role === 'student' || !role) {
      // Create student profile
      const newProfile: StudentProfile = {
        id: studentId,
        userId,
        name,
        email,
        college: college || 'Apex Institute of Engineering & Technology',
        branch: branch || 'CSE',
        semester: semester ? Number(semester) : 4,
        cgpa: cgpa ? Number(cgpa) : 8.0,
        graduationYear: 2028,
        careerGoalId: 'career-aiml-eng',
        targetRoles: ['AI/ML Engineer'],
        preferredLocations: ['Remote', 'Bengaluru'],
        bio: 'Aspiring engineering student exploring opportunities.',
        profileCompletion: 60,
        skills: [
          {
            id: `ss-${Date.now()}-1`,
            studentId,
            skillId: 'sk-python',
            skillName: 'Python',
            category: 'Programming',
            proficiency: 'Intermediate'
          }
        ],
        projects: [],
        certifications: [],
        interests: ['Artificial Intelligence']
      };
      db.updateStudentProfile(studentId, newProfile);
    }

    const user: User = {
      id: userId,
      email,
      name,
      role: role || 'student',
      studentProfileId: role === 'student' || !role ? studentId : undefined
    };
    db.createUser(user);
    currentSessionUserId = user.id;

    res.status(201).json({
      token: `jwt_token_${user.id}`,
      user,
      studentProfile: role === 'student' || !role ? db.getStudentById(studentId) : undefined
    });
  });

  app.post('/api/auth/switch-demo', (req: Request, res: Response) => {
    const { role } = req.body;
    if (role === 'student') {
      currentSessionUserId = 'user-stud-demo';
    } else if (role === 'admin') {
      currentSessionUserId = 'user-admin';
    } else if (role === 'university') {
      currentSessionUserId = 'user-university';
    }
    const user = db.getUserById(currentSessionUserId);
    const studentProfile = user?.studentProfileId ? db.getStudentById(user.studentProfileId) : undefined;
    res.json({ user, studentProfile });
  });

  app.post('/api/auth/logout', (req: Request, res: Response) => {
    res.json({ message: 'Logged out successfully' });
  });

  // ==========================================
  // 2. STUDENT PROFILE & SKILLS & PROJECTS
  // ==========================================

  app.get('/api/student/profile', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const profile = db.getStudentById(studentId);
    if (!profile) {
      return res.status(404).json({ error: 'Student profile not found' });
    }
    res.json(profile);
  });

  app.put('/api/student/profile', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const updated = db.updateStudentProfile(studentId, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Student profile not found' });
    }
    res.json(updated);
  });

  // Student Skills CRUD
  app.get('/api/student/skills', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const profile = db.getStudentById(studentId);
    res.json(profile?.skills || []);
  });

  app.post('/api/student/skills', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const profile = db.getStudentById(studentId);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const { skillName, category, proficiency, yearsExperience, evidence } = req.body;
    if (!skillName) return res.status(400).json({ error: 'skillName is required' });

    // Check if skill already exists in profile
    const existingIndex = profile.skills.findIndex(
      s => s.skillName.toLowerCase() === skillName.toLowerCase()
    );

    const newSkill: StudentSkill = {
      id: `ss-${Date.now()}`,
      studentId,
      skillId: `sk-${skillName.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
      skillName,
      category: category || 'Programming',
      proficiency: proficiency || 'Intermediate',
      yearsExperience: yearsExperience ? Number(yearsExperience) : undefined,
      evidence: evidence || undefined
    };

    let updatedSkills = [...profile.skills];
    if (existingIndex >= 0) {
      updatedSkills[existingIndex] = { ...updatedSkills[existingIndex], ...newSkill };
    } else {
      updatedSkills.push(newSkill);
    }

    const updated = db.updateStudentProfile(studentId, { skills: updatedSkills });
    res.status(201).json(updated?.skills || updatedSkills);
  });

  app.put('/api/student/skills/:id', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const profile = db.getStudentById(studentId);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const skillId = req.params.id;
    const updatedSkills = profile.skills.map(s => (s.id === skillId ? { ...s, ...req.body } : s));
    const updated = db.updateStudentProfile(studentId, { skills: updatedSkills });
    res.json(updated?.skills || updatedSkills);
  });

  app.delete('/api/student/skills/:id', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const profile = db.getStudentById(studentId);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const skillId = req.params.id;
    const updatedSkills = profile.skills.filter(s => s.id !== skillId);
    const updated = db.updateStudentProfile(studentId, { skills: updatedSkills });
    res.json(updated?.skills || updatedSkills);
  });

  // Student Projects CRUD
  app.get('/api/student/projects', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const profile = db.getStudentById(studentId);
    res.json(profile?.projects || []);
  });

  app.post('/api/student/projects', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const profile = db.getStudentById(studentId);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const { title, description, skills, repoUrl, liveUrl } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    const newProject: Project = {
      id: `proj-${Date.now()}`,
      studentId,
      title,
      description,
      skills: Array.isArray(skills) ? skills : (skills ? skills.split(',').map((s: string) => s.trim()) : []),
      repoUrl,
      liveUrl,
      startDate: new Date().toISOString().split('T')[0]
    };

    const updatedProjects = [...profile.projects, newProject];
    const updated = db.updateStudentProfile(studentId, { projects: updatedProjects });
    res.status(201).json(updated?.projects || updatedProjects);
  });

  app.put('/api/student/projects/:id', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const profile = db.getStudentById(studentId);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const projId = req.params.id;
    const updatedProjects = profile.projects.map(p =>
      p.id === projId ? { ...p, ...req.body } : p
    );
    const updated = db.updateStudentProfile(studentId, { projects: updatedProjects });
    res.json(updated?.projects || updatedProjects);
  });

  app.delete('/api/student/projects/:id', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const profile = db.getStudentById(studentId);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const projId = req.params.id;
    const updatedProjects = profile.projects.filter(p => p.id !== projId);
    const updated = db.updateStudentProfile(studentId, { projects: updatedProjects });
    res.json(updated?.projects || updatedProjects);
  });

  // Career Readiness & Skill Gaps
  app.get('/api/student/career-readiness', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const careerId = req.query.careerId as string | undefined;

    const analysis = db.getCareerReadiness(studentId, careerId);
    if (!analysis) {
      return res.status(404).json({ error: 'Career analysis could not be generated' });
    }
    res.json(analysis);
  });

  app.get('/api/student/skill-gaps', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const analysis = db.getCareerReadiness(studentId);
    res.json(analysis?.topSkillsToImprove || []);
  });

  // ==========================================
  // 3. RESUME UPLOAD & PARSER (Review & Confirmation Flow)
  // ==========================================

  app.post('/api/resume/upload', (req: Request, res: Response) => {
    const { filename, resumeText } = req.body;
    const sampleText = resumeText ||
      `Experienced in Python, Machine Learning, PyTorch, C++, SQL, Docker, and Git.
       Project: Real-time Object Detection with YOLO and PyTorch.
       Education: B.Tech Computer Science, Semester 4, CGPA 8.5.
       Certifications: DeepLearning.AI Specialization.`;

    // Extract extracted entities deterministically
    const allSkills = db.getAllSkills();
    const extractedSkills: string[] = [];

    allSkills.forEach(s => {
      const regex = new RegExp(`\\b${s.name}\\b`, 'i');
      if (regex.test(sampleText)) {
        extractedSkills.push(s.name);
      }
    });

    res.json({
      filename: filename || 'resume.pdf',
      extractedData: {
        skillsFound: Array.from(new Set(extractedSkills)),
        education: {
          degree: 'B.Tech Computer Science and Engineering',
          college: 'Apex Institute of Engineering & Technology',
          cgpa: 8.2,
          semester: 4
        },
        projectsFound: [
          {
            title: 'Real-time Object Detection Pipeline',
            description: 'Trained model with PyTorch and YOLO with real-time video stream bounding boxes.',
            skills: ['Python', 'PyTorch', 'Computer Vision']
          }
        ],
        certificationsFound: ['DeepLearning.AI Machine Learning Specialization']
      },
      message: 'Resume analyzed successfully. Please review and confirm before adding to your profile.'
    });
  });

  // ==========================================
  // 4. OPPORTUNITIES & RECOMMENDATIONS
  // ==========================================

  app.get('/api/opportunities', (req: Request, res: Response) => {
    const { type, workMode, search, branch, minCgpa, status } = req.query;
    let list = db.getAllOpportunities();

    if (type && type !== 'All') {
      list = list.filter(o => o.opportunityType === type);
    }
    if (workMode && workMode !== 'All') {
      list = list.filter(o => o.workMode === workMode);
    }
    if (status && status !== 'All') {
      list = list.filter(o => o.status === status);
    }
    if (search) {
      const q = (search as string).toLowerCase();
      list = list.filter(
        o =>
          o.title.toLowerCase().includes(q) ||
          o.organization.toLowerCase().includes(q) ||
          o.description.toLowerCase().includes(q) ||
          o.requiredSkills.some(s => s.toLowerCase().includes(q))
      );
    }
    if (branch && branch !== 'All Branches') {
      list = list.filter(
        o =>
          o.eligibleBranches.includes('All Branches') ||
          o.eligibleBranches.some(b => b.toLowerCase() === (branch as string).toLowerCase())
      );
    }
    if (minCgpa) {
      list = list.filter(o => (o.minCgpa || 0) <= Number(minCgpa));
    }

    res.json(list);
  });

  app.get('/api/opportunities/:id', (req: Request, res: Response) => {
    const opp = db.getOpportunityById(req.params.id);
    if (!opp) {
      return res.status(404).json({ error: 'Opportunity not found' });
    }
    res.json(opp);
  });

  app.post('/api/opportunities', (req: Request, res: Response) => {
    const body = req.body;
    if (!body.title || !body.organization || !body.opportunityType || !body.deadline) {
      return res.status(400).json({ error: 'Title, organization, opportunityType, and deadline are required' });
    }

    const newOpp: Opportunity = {
      id: `opp-${Date.now()}`,
      title: body.title,
      organization: body.organization,
      organizationLogo: body.organizationLogo || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&auto=format&fit=crop&q=80',
      description: body.description || '',
      opportunityType: body.opportunityType,
      location: body.location || 'Bengaluru / Hybrid',
      workMode: body.workMode || 'Hybrid',
      deadline: body.deadline,
      minCgpa: body.minCgpa ? Number(body.minCgpa) : 0,
      eligibleBranches: Array.isArray(body.eligibleBranches) ? body.eligibleBranches : ['All Branches'],
      eligibleSemesters: Array.isArray(body.eligibleSemesters) ? body.eligibleSemesters : [2, 4, 6, 8],
      requiredSkills: Array.isArray(body.requiredSkills) ? body.requiredSkills : [],
      preferredSkills: Array.isArray(body.preferredSkills) ? body.preferredSkills : [],
      educationRequirements: body.educationRequirements || '',
      experienceRequirements: body.experienceRequirements || '',
      applicationUrl: body.applicationUrl || 'https://unimatch.internal',
      status: body.status || 'Active',
      createdDate: new Date().toISOString(),
      stipendOrPrize: body.stipendOrPrize || ''
    };

    const saved = db.createOpportunity(newOpp);
    res.status(201).json(saved);
  });

  app.put('/api/opportunities/:id', (req: Request, res: Response) => {
    const updated = db.updateOpportunity(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Opportunity not found' });
    }
    res.json(updated);
  });

  app.delete('/api/opportunities/:id', (req: Request, res: Response) => {
    const success = db.deleteOpportunity(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Opportunity not found' });
    }
    res.json({ message: 'Opportunity deleted successfully' });
  });

  // Recommendations with Full Match Scores
  app.get('/api/recommendations', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const recommendations = db.getRecommendationsForStudent(studentId);
    res.json(recommendations);
  });

  app.get('/api/opportunities/:id/match', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const match = db.getOpportunityMatch(studentId, req.params.id);
    if (!match) {
      return res.status(404).json({ error: 'Match calculation failed or opportunity not found' });
    }
    res.json(match);
  });

  // ==========================================
  // 5. APPLICATIONS & SAVED OPPORTUNITIES
  // ==========================================

  app.get('/api/applications', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const apps = db.getApplicationsForStudent(studentId);
    res.json(apps);
  });

  app.post('/api/applications', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const { opportunityId, status, notes, externalUrl } = req.body;

    const opp = db.getOpportunityById(opportunityId);
    if (!opp) {
      return res.status(404).json({ error: 'Opportunity not found' });
    }

    const newApp: ApplicationTrack = {
      id: `app-${Date.now()}`,
      studentId,
      opportunityId,
      opportunity: opp,
      appliedDate: new Date().toISOString(),
      status: status || 'Applied',
      notes: notes || '',
      externalUrl: externalUrl || opp.applicationUrl,
      updatedAt: new Date().toISOString()
    };

    const saved = db.createApplication(newApp);
    res.status(201).json(saved);
  });

  app.put('/api/applications/:id', (req: Request, res: Response) => {
    const updated = db.updateApplication(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Application record not found' });
    }
    res.json(updated);
  });

  app.delete('/api/applications/:id', (req: Request, res: Response) => {
    const success = db.deleteApplication(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Application record not found' });
    }
    res.json({ message: 'Application removed' });
  });

  app.get('/api/saved', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const savedIds = db.getSavedOpportunityIds(studentId);
    const opportunities = savedIds
      .map(id => db.getOpportunityById(id))
      .filter((o): o is Opportunity => o !== undefined);
    res.json({ savedIds, opportunities });
  });

  app.post('/api/saved', (req: Request, res: Response) => {
    const user = db.getUserById(currentSessionUserId);
    const studentId = user?.studentProfileId || 'stud-demo';
    const { opportunityId } = req.body;
    if (!opportunityId) return res.status(400).json({ error: 'opportunityId is required' });

    const result = db.toggleSaveOpportunity(studentId, opportunityId);
    res.json(result);
  });

  // ==========================================
  // 6. GLOBAL SKILLS & CAREERS LIBRARY
  // ==========================================

  app.get('/api/skills', (req: Request, res: Response) => {
    const skills = db.getAllSkills();
    res.json(skills);
  });

  app.post('/api/skills', (req: Request, res: Response) => {
    const { name, category, aliases, description } = req.body;
    if (!name) return res.status(400).json({ error: 'Skill name is required' });

    const newSkill: Skill = {
      id: `sk-${Date.now()}`,
      name,
      category: category || 'Programming',
      aliases: Array.isArray(aliases) ? aliases : [],
      description: description || '',
      demandScore: 70,
      isVerified: true
    };
    const saved = db.createSkill(newSkill);
    res.status(201).json(saved);
  });

  app.get('/api/careers', (req: Request, res: Response) => {
    const careers = db.getAllCareers();
    res.json(careers);
  });

  app.post('/api/careers', (req: Request, res: Response) => {
    const body = req.body;
    if (!body.title || !body.industry) {
      return res.status(400).json({ error: 'Title and industry are required' });
    }

    const newCareer: CareerRole = {
      id: `career-${Date.now()}`,
      title: body.title,
      industry: body.industry,
      description: body.description || '',
      skills: Array.isArray(body.skills) ? body.skills : []
    };
    const saved = db.createCareer(newCareer);
    res.status(201).json(saved);
  });

  // ==========================================
  // 7. NOTIFICATIONS
  // ==========================================

  app.get('/api/notifications', (req: Request, res: Response) => {
    const list = db.getNotifications(currentSessionUserId);
    res.json(list);
  });

  app.post('/api/notifications/:id/read', (req: Request, res: Response) => {
    db.markNotificationAsRead(currentSessionUserId, req.params.id);
    res.json({ message: 'Marked as read' });
  });

  // ==========================================
  // 8. ADMIN & UNIVERSITY ANALYTICS
  // ==========================================

  app.get('/api/admin/stats', (req: Request, res: Response) => {
    const analytics = db.getUniversityAnalytics();
    res.json(analytics);
  });

  app.get('/api/admin/students', (req: Request, res: Response) => {
    const students = db.getAllStudents();
    res.json(students);
  });

  app.get('/api/university/analytics', (req: Request, res: Response) => {
    const analytics = db.getUniversityAnalytics();
    res.json(analytics);
  });

  // ==========================================
  // 9. AI MENTOR, CHATBOT & CV ANALYSIS (GEMINI)
  // ==========================================

  app.post('/api/ai/mentor-advice', async (req: Request, res: Response) => {
    const { opportunityTitle, careerGoal, matchedSkills, missingSkills } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Fallback deterministic response
      return res.json({
        advice: `To maximize your candidate profile for ${opportunityTitle}, focus on hands-on practical applications of ${missingSkills?.slice(0, 2).join(' and ') || 'the required tools'}. Highlighting real projects with measurable outcomes is the most effective way to strengthen your application.`
      });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are an expert university career mentor. A student aiming for "${careerGoal}" is looking at "${opportunityTitle}".
They currently match skills: [${matchedSkills?.join(', ')}].
Skills not yet added to their profile: [${missingSkills?.join(', ')}].
Provide a supportive, concise 2-sentence piece of tactical advice on what they can build or learn next to become a competitive candidate. Never claim they 'do not know' something, just advise on profile enhancement.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      res.json({ advice: response.text || 'Focus on building portfolio projects that demonstrate practical competency.' });
    } catch (err: any) {
      res.json({
        advice: `Strengthen your portfolio with projects covering ${missingSkills?.slice(0, 2).join(' and ') || 'the required skills'} to showcase your domain readiness.`
      });
    }
  });

  // Online AI Chatbot for any student query (opportunities, skills, career roadmaps, preparation)
  app.post('/api/ai/chat', async (req: Request, res: Response) => {
    const { message, history, studentContext } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const allOpps = db.getAllOpportunities();
    const allSkills = db.getAllSkills();
    const apiKey = process.env.GEMINI_API_KEY;

    // Opportunity & Skill context for LLM
    const oppSummary = allOpps.slice(0, 8).map(o => `• [${o.id}] ${o.title} at ${o.organization} (${o.opportunityType}, Mode: ${o.workMode}, Required: ${o.requiredSkills.join(', ')})`).join('\n');
    const studentInfo = studentContext
      ? `Student Branch: ${studentContext.branch || 'Engineering'}, Semester: ${studentContext.semester || 4}, Target Roles: ${studentContext.targetRoles?.join(', ') || 'Tech Roles'}, Known Skills: ${studentContext.skills?.map((s: any) => s.skillName || s).join(', ') || 'Not specified'}`
      : 'Student exploring opportunities.';

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const systemPrompt = `You are UniMatch AI, a top-tier University Career & Opportunity Advisor.
Your purpose is to answer any question or query from university students regarding:
1. Internships, hackathons, research programs, scholarships, and fellowships.
2. Career roadmap guidance across all branches (CSE, IT, ECE, EEE, Mechanical, Civil, Biotech, Chemical, MBA/Finance, UI/UX Design).
3. Skill learning pathways, project ideas, ATS resume optimization, and interview preparation.
4. Technical explanations and conceptual doubts.

Current Active Opportunities on UniMatch Platform:
${oppSummary}

Student Profile Details:
${studentInfo}

Instructions:
- Be encouraging, precise, actionable, and structured with bullet points.
- When referencing platform opportunities, mention the organization and required skills.
- Offer 2-3 follow-up prompt questions at the bottom of your response in the format "Follow-up suggestions: [Question 1] | [Question 2] | [Question 3]".
- Keep answers engaging and concise (under 250 words unless deep roadmap is requested).`;

        const conversationPrompt = `${systemPrompt}\n\nUser Query: ${message}`;
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: conversationPrompt
        });

        const replyText = response.text || 'I am here to help you navigate opportunities, roadmaps, and skills.';
        
        // Extract matched opportunity IDs if mentioned
        const matchedOpportunityIds = allOpps
          .filter(o => replyText.toLowerCase().includes(o.title.toLowerCase().slice(0, 15)) || replyText.toLowerCase().includes(o.organization.toLowerCase()))
          .map(o => o.id);

        return res.json({
          reply: replyText,
          matchedOpportunityIds: matchedOpportunityIds.slice(0, 3),
          relatedSkills: allSkills.filter(s => replyText.toLowerCase().includes(s.name.toLowerCase())).map(s => s.name).slice(0, 5)
        });
      } catch (err: any) {
        console.error('[Gemini AI Chat Error]', err?.message);
        // Fall back gracefully to knowledge engine below
      }
    }

    // Dynamic Intelligent Fallback Knowledge Engine (Runs offline / without API key)
    const lower = message.toLowerCase();
    let reply = '';
    let suggestedQuestions = [
      'What are the best internships for my branch?',
      'How do I make my CV pass ATS filters?',
      'Which high-demand skills should I learn this semester?'
    ];
    let matchedIds: string[] = [];

    if (lower.includes('internship') || lower.includes('google') || lower.includes('isro') || lower.includes('microsoft') || lower.includes('apply')) {
      const matched = allOpps.filter(o => o.opportunityType === 'Internship' || lower.includes(o.organization.toLowerCase()));
      matchedIds = matched.slice(0, 3).map(o => o.id);
      reply = `Here are standout internship programs currently open on UniMatch:\n\n` +
        matched.slice(0, 3).map(o => `• **${o.title}** at **${o.organization}** (${o.workMode})\n  - Required Skills: ${o.requiredSkills.join(', ')}\n  - Stipend/Benefit: ${o.stipendOrPrize}\n  - Deadline: ${new Date(o.deadline).toLocaleDateString()}`).join('\n\n') +
        `\n\n💡 **Tip**: Tailor your resume to match the required skills and highlight practical projects on GitHub!`;
    } else if (lower.includes('hackathon') || lower.includes('sih') || lower.includes('competition')) {
      const matched = allOpps.filter(o => o.opportunityType === 'Hackathon' || o.opportunityType === 'Competition');
      matchedIds = matched.slice(0, 3).map(o => o.id);
      reply = `Participating in hackathons is the fastest way to showcase your abilities. Top active events:\n\n` +
        matched.slice(0, 3).map(o => `• **${o.title}** (${o.organization})\n  - Prize Pool: ${o.stipendOrPrize}\n  - Focus: ${o.description.slice(0, 100)}...`).join('\n\n') +
        `\n\n🏆 **Pro-Tip**: Assemble a cross-functional team with a designer, frontend developer, and domain/backend lead.`;
    } else if (lower.includes('resume') || lower.includes('cv') || lower.includes('ats')) {
      reply = `### Key Strategies for ATS-Friendly CVs:
1. **Direct Keyword Alignment**: Use the exact naming for skills (e.g. *PyTorch*, *React*, *Docker*, *AutoCAD*) as specified in the job posting.
2. **Quantified Bullet Points**: Use the XYZ formula — *"Accomplished [X], measured by [Y], by doing [Z]"*. Example: *"Improved model inference speed by 35% using TensorRT quantization."*
3. **Clean Single-Column Layout**: Avoid nested tables, graphics, or text inside images.
4. **Use our Opportunity CV Matcher**: Navigate to the **CV Analysis** tab to test your CV directly against any job listing!`;
    } else if (lower.includes('roadmap') || lower.includes('semester') || lower.includes('ece') || lower.includes('mech') || lower.includes('civil') || lower.includes('cse') || lower.includes('aiml')) {
      reply = `### University Career Roadmap Guide:
• **Semester 1-2 (Foundations)**: Master core programming (C/C++/Python), Git, and fundamental math.
• **Semester 3-4 (Core Domain Mastery)**: Focus on Data Structures, Algorithms, DBMS, and branch-specific tools (e.g., SolidWorks for MECH, Verilog for ECE, STAAD.Pro for Civil).
• **Semester 5-6 (Projects & Hackathons)**: Build 2 production-grade capstone projects, contribute to open source, and apply for summer internships.
• **Semester 7-8 (System Design & Placements)**: Intensive mock interviews, system design/core viva preparation, and research publishing.

Check out the **Course Roadmaps** tab for your specific branch syllabus breakdown!`;
    } else {
      reply = `Hello! I am your **UniMatch AI Assistant**. I can help you with:
• **Finding Opportunities**: Matching you with live internships, hackathons, and research grants.
• **CV & ATS Optimization**: Analyzing your resume against specific job descriptions.
• **Branch Career Roadmaps**: Step-by-step skill milestones from Semester 1 to Semester 8.
• **Interview Prep & Technical Doubts**: Conceptual questions, DSA, System Design, and domain queries.

Feel free to ask any specific question or describe what career path you are targeting!`;
    }

    res.json({
      reply,
      matchedOpportunityIds: matchedIds,
      relatedSkills: ['Python', 'DSA', 'Machine Learning', 'React', 'Docker'],
      suggestedQuestions
    });
  });

  // CV / Resume Analysis specifically against selected or all opportunities
  app.post('/api/ai/analyze-cv-opp', async (req: Request, res: Response) => {
    const { resumeText, targetOpportunityId, studentSkills } = req.body;
    if (!resumeText) {
      return res.status(400).json({ error: 'Resume text is required' });
    }

    const allOpps = db.getAllOpportunities();
    const targetOpp = targetOpportunityId ? db.getOpportunityById(targetOpportunityId) : allOpps[0];
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && targetOpp) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `You are a Senior Technical Recruiter and ATS Resume Evaluator.
Analyze the following candidate's Resume/CV against this specific Target Opportunity:

TARGET OPPORTUNITY:
- Title: ${targetOpp.title}
- Company/Org: ${targetOpp.organization}
- Type: ${targetOpp.opportunityType}
- Required Skills: ${targetOpp.requiredSkills.join(', ')}
- Preferred Skills: ${targetOpp.preferredSkills.join(', ')}
- Description: ${targetOpp.description}

CANDIDATE RESUME CONTENT:
"""
${resumeText.slice(0, 3000)}
"""

Provide an evaluation in valid JSON strictly conforming to this schema (do NOT include markdown code fences, only raw JSON):
{
  "atsMatchScore": number between 40 and 98,
  "matchLevel": "Strong Match" | "Moderate Match" | "Developing Match",
  "matchedSkills": string[],
  "missingRequiredSkills": string[],
  "missingPreferredSkills": string[],
  "atsStrengths": string[],
  "atsWeaknesses": string[],
  "recommendedBulletEnhancements": [
    { "original": string, "improved": string, "reason": string }
  ],
  "recommendedProjects": [
    { "title": string, "description": string, "targetSkills": string[] }
  ],
  "mockInterviewQuestions": string[],
  "summary": string
}`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt
        });

        const raw = response.text?.replace(/```json|```/g, '').trim() || '{}';
        const parsed = JSON.parse(raw);
        return res.json({
          opportunity: targetOpp,
          analysis: parsed
        });
      } catch (err: any) {
        console.error('[Gemini CV Analysis Error]', err?.message);
        // Fall back to deterministic analysis below
      }
    }

    // Fallback deterministic analysis
    const opp = targetOpp || allOpps[0];
    const resumeLower = resumeText.toLowerCase();
    
    const matchedSkills = opp.requiredSkills.filter(s => resumeLower.includes(s.toLowerCase()));
    const missingReq = opp.requiredSkills.filter(s => !resumeLower.includes(s.toLowerCase()));
    const missingPref = opp.preferredSkills.filter(s => !resumeLower.includes(s.toLowerCase()));

    const totalReq = opp.requiredSkills.length || 1;
    const matchRatio = (matchedSkills.length / totalReq) * 70 + (resumeText.length > 300 ? 15 : 5);
    const atsScore = Math.min(95, Math.max(45, Math.round(matchRatio)));

    const analysisResult = {
      atsMatchScore: atsScore,
      matchLevel: atsScore >= 80 ? 'Strong Match' : atsScore >= 60 ? 'Moderate Match' : 'Developing Match',
      matchedSkills: matchedSkills.length ? matchedSkills : [opp.requiredSkills[0] || 'Python'],
      missingRequiredSkills: missingReq,
      missingPreferredSkills: missingPref,
      atsStrengths: [
        `Relevant educational foundation in engineering/computing`,
        matchedSkills.length > 0 ? `Demonstrated keywords: ${matchedSkills.join(', ')}` : 'Foundational technical coursework included',
        `Clear presentation of academic project achievements`
      ],
      atsWeaknesses: [
        missingReq.length > 0 ? `Missing explicit mention of high-priority keywords: ${missingReq.join(', ')}` : 'Consider adding more quantifiable metrics in project bullet points',
        `Action verbs can be strengthened with business impact metrics (e.g., % improvement, scale)`
      ],
      recommendedBulletEnhancements: [
        {
          original: 'Worked on building machine learning models for classification.',
          improved: `Architected and benchmarked CNN classification pipeline in ${opp.requiredSkills[0] || 'Python'}, achieving 91% validation accuracy and containerized with Docker.`,
          reason: 'Adds specific tech stack keywords, quantified precision metrics, and deployment scope.'
        },
        {
          original: 'Responsible for backend APIs and database queries.',
          improved: `Developed RESTful endpoints with sub-100ms response latencies and optimized SQL indexing across 50K+ records.`,
          reason: 'Highlights measurable performance optimizations rather than routine duties.'
        }
      ],
      recommendedProjects: [
        {
          title: `${opp.title} Capstone Proof-of-Concept`,
          description: `Build a production-grade project directly incorporating ${missingReq.slice(0, 2).join(' and ') || opp.requiredSkills[0]}, deployed publicly with GitHub documentation.`,
          targetSkills: [...missingReq.slice(0, 2), ...opp.preferredSkills.slice(0, 1)]
        }
      ],
      mockInterviewQuestions: [
        `How would you design a scalable solution for ${opp.title} using ${opp.requiredSkills[0] || 'your core stack'}?`,
        `Walk us through the most technically challenging bug in your recent project and how you profiled it.`,
        `How do you evaluate performance bottlenecks and optimize memory usage in production?`
      ],
      summary: `Your CV exhibits a solid foundation for ${opp.organization}. By explicitly integrating missing core tools (${missingReq.join(', ') || 'production deployment metrics'}) and refining bullet points with quantified results, you will significantly improve your ATS ranking.`
    };

    res.json({
      opportunity: opp,
      analysis: analysisResult
    });
  });

  // ==========================================
  // VITE MIDDLEWARE OR STATIC SERVING
  // ==========================================

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UniMatch Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
