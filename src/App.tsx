import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Search,
  Filter,
  SlidersHorizontal,
  Clock,
  CheckCircle2,
  AlertCircle,
  Bookmark,
  TrendingUp,
  ArrowRight,
  ShieldAlert,
  Building,
  Layers,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import {
  Opportunity,
  MatchResult,
  StudentProfile,
  StudentSkill,
  CareerRole,
  Skill,
  ApplicationTrack,
  ApplicationStatus,
  OpportunityType,
  WorkMode,
  SkillProficiency,
  SkillCategory
} from './types';
import { Navbar } from './components/Navbar';
import { OpportunityCard } from './components/OpportunityCard';
import { OpportunityDetailModal } from './components/OpportunityDetailModal';
import { CareerGapAnalyzer } from './components/CareerGapAnalyzer';
import { ProfileView } from './components/ProfileView';
import { ApplicationTrackerView } from './components/ApplicationTrackerView';
import { SkillLibraryView } from './components/SkillLibraryView';
import { UniversityDashboard } from './components/UniversityDashboard';
import { AdminPanel } from './components/AdminPanel';
import { ResumeUploadModal } from './components/ResumeUploadModal';
import { CVOpportunityAnalyzer } from './components/CVOpportunityAnalyzer';
import { CourseRoadmapView } from './components/CourseRoadmapView';
import { ProgrammingLanguagesHub } from './components/ProgrammingLanguagesHub';
import { AIChatbotModal } from './components/AIChatbotModal';
import { StudentAuthModal } from './components/StudentAuthModal';
import { Bot, MessageSquare, Code } from 'lucide-react';

export const App: React.FC = () => {
  // Navigation & Role State
  const [currentView, setCurrentView] = useState<
    'dashboard' | 'opportunities' | 'languages-hub' | 'cv-analyzer' | 'course-roadmaps' | 'career-analyzer' | 'tracker' | 'skills' | 'profile' | 'university' | 'admin'
  >('dashboard');
  const [userRole, setUserRole] = useState<'student' | 'admin' | 'university'>('student');

  // Core Data States
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [allOpportunities, setAllOpportunities] = useState<Opportunity[]>([]);
  const [recommendations, setRecommendations] = useState<MatchResult[]>([]);
  const [applications, setApplications] = useState<ApplicationTrack[]>([]);
  const [skillsLibrary, setSkillsLibrary] = useState<Skill[]>([]);
  const [careerRoles, setCareerRoles] = useState<CareerRole[]>([]);
  const [savedOppIds, setSavedOppIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Selected Opportunity & AI / Auth Modals
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);
  const [selectedOppMatch, setSelectedOppMatch] = useState<MatchResult | undefined>(undefined);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Search & Filter State in Opportunities Tab
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('All');
  const [selectedWorkMode, setSelectedWorkMode] = useState<string>('All');
  const [selectedLanguageFilter, setSelectedLanguageFilter] = useState<string>('All');
  const [onlyEligible, setOnlyEligible] = useState(false);
  const [minMatchThreshold, setMinMatchThreshold] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'match' | 'deadline' | 'newest'>('match');

  // Load initial data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [profRes, oppsRes, recsRes, appsRes, skillsRes, careersRes] = await Promise.all([
          fetch('/api/student/profile'),
          fetch('/api/opportunities'),
          fetch('/api/recommendations'),
          fetch('/api/applications'),
          fetch('/api/skills'),
          fetch('/api/careers')
        ]);

        if (profRes.ok) {
          const profData = await profRes.json();
          setProfile(profData);
          setSavedOppIds(profData.savedOpportunities || []);
        }
        if (oppsRes.ok) setAllOpportunities(await oppsRes.json());
        if (recsRes.ok) setRecommendations(await recsRes.json());
        if (appsRes.ok) setApplications(await appsRes.json());
        if (skillsRes.ok) setSkillsLibrary(await skillsRes.json());
        if (careersRes.ok) setCareerRoles(await careersRes.json());
      } catch (err) {
        console.error('Failed to load UniMatch state', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Recalculate recommendations helper
  const refreshRecommendations = async () => {
    try {
      const [profRes, recsRes] = await Promise.all([
        fetch('/api/student/profile'),
        fetch('/api/recommendations')
      ]);
      if (profRes.ok) setProfile(await profRes.json());
      if (recsRes.ok) setRecommendations(await recsRes.json());
    } catch (e) {
      console.error(e);
    }
  };

  // Toggle Save Opportunity
  const handleToggleSave = async (oppId: string) => {
    try {
      const res = await fetch(`/api/student/save-opportunity/${oppId}`, { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setSavedOppIds(data.savedOpportunities);
        if (profile) {
          setProfile({ ...profile, savedOpportunities: data.savedOpportunities });
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Quick Add Skill from Modal or Card
  const handleAddSkillQuick = async (skillName: string, proficiency: SkillProficiency = 'Intermediate', category: SkillCategory = 'Programming') => {
    try {
      const res = await fetch('/api/student/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillName,
          category,
          proficiency,
          evidence: 'Added via UniMatch opportunity matcher'
        })
      });
      if (res.ok) {
        await refreshRecommendations();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Update Application Track
  const handleTrackApplication = async (oppId: string, status: ApplicationStatus, notes?: string) => {
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ opportunityId: oppId, status, notes })
      });
      if (res.ok) {
        const updated = await res.json();
        setApplications(prev => {
          const index = prev.findIndex(a => a.id === updated.id);
          if (index >= 0) {
            const next = [...prev];
            next[index] = updated;
            return next;
          }
          return [updated, ...prev];
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteApplication = async (appId: string) => {
    try {
      await fetch(`/api/applications/${appId}`, { method: 'DELETE' });
      setApplications(prev => prev.filter(a => a.id !== appId));
    } catch (err) {
      console.error(err);
    }
  };

  // Open detail modal with match
  const handleSelectOpportunity = (opp: Opportunity, match?: MatchResult) => {
    setSelectedOpp(opp);
    if (match) {
      setSelectedOppMatch(match);
    } else {
      const foundRec = recommendations.find(r => r.opportunity?.id === opp.id || r.opportunityId === opp.id);
      setSelectedOppMatch(foundRec);
    }
  };

  // Filter & Sort Opportunities
  const oppList = allOpportunities || [];
  const recList = recommendations || [];

  const filteredAndSortedOpportunities = oppList
    .filter(opp => {
      const matchRec = recList.find(r => r?.opportunity?.id === opp?.id || r?.opportunityId === opp?.id);
      const score = matchRec?.score ?? 0;
      const isEligible = matchRec?.isEligible ?? true;

      if (onlyEligible && !isEligible) return false;
      if (score < minMatchThreshold) return false;
      if (selectedTypeFilter !== 'All' && opp?.opportunityType !== selectedTypeFilter) return false;
      if (selectedWorkMode !== 'All' && opp?.workMode !== selectedWorkMode) return false;

      if (selectedLanguageFilter !== 'All') {
        const allSkills = (opp?.requiredSkills || []).concat(opp?.preferredSkills || []);
        const lLower = selectedLanguageFilter.toLowerCase();
        const matchesLang = allSkills.some(s => {
          const sLower = (s || '').toLowerCase();
          return sLower.includes(lLower) || lLower.includes(sLower);
        });
        if (!matchesLang) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = (opp?.title || '').toLowerCase().includes(q);
        const matchesOrg = (opp?.organization || '').toLowerCase().includes(q);
        const matchesSkills = (opp?.requiredSkills || []).some(s => (s || '').toLowerCase().includes(q));
        if (!matchesTitle && !matchesOrg && !matchesSkills) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'match') {
        const scoreA = recList.find(r => r?.opportunity?.id === a?.id || r?.opportunityId === a?.id)?.score ?? 0;
        const scoreB = recList.find(r => r?.opportunity?.id === b?.id || r?.opportunityId === b?.id)?.score ?? 0;
        return scoreB - scoreA;
      }
      if (sortBy === 'deadline') {
        return new Date(a?.deadline || 0).getTime() - new Date(b?.deadline || 0).getTime();
      }
      return new Date(b?.createdDate || 0).getTime() - new Date(a?.createdDate || 0).getTime();
    });

  // Handle Resume Import Confirmation
  const handleConfirmResumeImport = async (extractedSkills: string[], extractedEdu: any, extractedProjects: any[]) => {
    try {
      for (const skillName of extractedSkills) {
        await fetch('/api/student/skills', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            skillName,
            category: 'Programming',
            proficiency: 'Intermediate',
            evidence: 'Extracted from resume'
          })
        });
      }
      if (extractedEdu) {
        await fetch('/api/student/profile', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            college: extractedEdu.college || profile?.college,
            cgpa: extractedEdu.cgpa || profile?.cgpa
          })
        });
      }
      await refreshRecommendations();
    } catch (err) {
      console.error(err);
    }
  };

  // Urgent deadlines (< 4 days)
  const urgentOpportunities = (recommendations || [])
    .filter(r => {
      if (!r?.opportunity?.deadline) return false;
      const diffDays = Math.ceil((new Date(r.opportunity.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
      return diffDays > 0 && diffDays <= 4;
    })
    .slice(0, 3);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <div className="text-sm font-bold tracking-wider text-slate-300">Initializing UniMatch Engine...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans antialiased selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Navigation */}
      <Navbar
        currentView={currentView}
        onNavigate={(v) => {
          if (v === 'ai-chat') {
            setIsAIChatOpen(true);
          } else {
            setCurrentView(v);
          }
        }}
        userRole={userRole}
        onRoleChange={setUserRole}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenAIChat={() => setIsAIChatOpen(true)}
        studentName={profile?.name || 'Student'}
        savedCount={savedOppIds.length}
        appliedCount={applications.length}
        urgentCount={urgentOpportunities.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* VIEW 1: DASHBOARD ("FOR YOU") */}
        {currentView === 'dashboard' && profile && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Student Profile Snapshot & Welcome */}
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300 mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Personalized Intelligence Engine</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black text-white">
                    Welcome back, {profile.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                    {profile.branch}
                    {profile.cgpa && profile.cgpa > 0 ? ` • CGPA ${profile.cgpa.toFixed(1)}` : ''}
                    {profile.targetRoles?.[0] ? ` • Target: ${profile.targetRoles[0]}` : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => setCurrentView('languages-hub')}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Code className="w-3.5 h-3.5" />
                    <span>Languages & Skills Hub</span>
                  </button>

                  <button
                    onClick={() => setCurrentView('cv-analyzer')}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>CV Matcher</span>
                  </button>

                  <button
                    onClick={() => setIsAIChatOpen(true)}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Bot className="w-3.5 h-3.5 text-indigo-300" />
                    <span>Ask AI Mentor</span>
                  </button>

                  <button
                    onClick={() => setCurrentView('career-analyzer')}
                    className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <TrendingUp className="w-4 h-4" />
                    <span>Skill Gaps</span>
                  </button>
                </div>
              </div>

              {/* Quick Stat Pill counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10 text-xs">
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <div className="text-slate-400">High Matches (≥80%)</div>
                  <div className="text-xl font-black text-white mt-0.5">
                    {(recommendations || []).filter(r => (r?.score ?? 0) >= 80).length}
                  </div>
                </div>

                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <div className="text-slate-400">Tracked Applications</div>
                  <div className="text-xl font-black text-white mt-0.5">{(applications || []).length}</div>
                </div>

                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <div className="text-slate-400">Saved Opportunities</div>
                  <div className="text-xl font-black text-white mt-0.5">{(savedOppIds || []).length}</div>
                </div>

                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <div className="text-slate-400">Recorded Skills</div>
                  <div className="text-xl font-black text-emerald-400 mt-0.5">{(profile.skills || []).length}</div>
                </div>
              </div>
            </div>

            {/* Urgent Deadlines Alert Banner */}
            {(urgentOpportunities || []).length > 0 && (
              <div className="bg-amber-50 rounded-2xl p-5 border border-amber-200/80 shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider">
                    <Clock className="w-4 h-4 text-amber-600 animate-pulse" />
                    <span>Urgent Application Deadlines (&lt; 4 Days Left)</span>
                  </div>
                  <span className="text-xs text-amber-700 font-semibold">
                    {urgentOpportunities.length} opportunities closing soon
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {urgentOpportunities.map((matchRes) => {
                    if (!matchRes?.opportunity) return null;
                    return (
                      <div
                        key={matchRes.opportunity.id}
                        onClick={() => handleSelectOpportunity(matchRes.opportunity, matchRes)}
                        className="p-3.5 rounded-xl bg-white border border-amber-200 hover:border-amber-400 cursor-pointer shadow-2xs transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="text-[10px] font-bold text-amber-800 uppercase">
                            {matchRes.opportunity.opportunityType} • {matchRes.opportunity.organization}
                          </div>
                          <h4 className="text-xs font-bold text-slate-900 mt-1 line-clamp-1">
                            {matchRes.opportunity.title}
                          </h4>
                        </div>

                        <div className="mt-3 flex items-center justify-between text-[11px]">
                          <span className="text-rose-700 font-bold">
                            {matchRes.opportunity.deadline ? new Date(matchRes.opportunity.deadline).toLocaleDateString() : 'N/A'}
                          </span>
                          <span className="text-indigo-600 font-bold">{matchRes.score ?? 0}% Match</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Top Recommended Opportunities Section */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Top AI Matches For You</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Ranked strictly using deterministic skill overlap, semantic relevance, and academic eligibility.
                  </p>
                </div>

                <button
                  onClick={() => setCurrentView('opportunities')}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  <span>Explore All ({(allOpportunities || []).length})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Grid of Recommended Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(recommendations || []).slice(0, 6).map((matchRes) => {
                  if (!matchRes?.opportunity) return null;
                  return (
                    <OpportunityCard
                      key={matchRes.opportunity.id}
                      opportunity={matchRes.opportunity}
                      matchResult={matchRes}
                      isSaved={(savedOppIds || []).includes(matchRes.opportunity.id)}
                      onToggleSave={handleToggleSave}
                      onSelect={handleSelectOpportunity}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: ALL OPPORTUNITIES EXPLORER */}
        {currentView === 'opportunities' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header & Filter Controls */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-slate-900">Explore Opportunities</h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Filter across hackathons, internships, research fellowships, and campus projects.
                  </p>
                </div>

                {/* Search Bar */}
                <div className="relative w-full md:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by role, company, skills..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 bg-slate-50 focus:bg-white focus:outline-indigo-500 shadow-2xs"
                  />
                </div>
              </div>

              {/* Filters Row */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={selectedTypeFilter}
                    onChange={(e) => setSelectedTypeFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-bold text-slate-700"
                  >
                    <option value="All">All Categories</option>
                    <option value="Internship">Internships</option>
                    <option value="Hackathon">Hackathons</option>
                    <option value="Scholarship">Scholarships</option>
                    <option value="Research">Research Fellowships</option>
                    <option value="Competition">Competitions</option>
                    <option value="Fellowship">Fellowships</option>
                    <option value="Workshop">Workshops</option>
                    <option value="Certification">Certifications</option>
                    <option value="Open Source">Open Source</option>
                    <option value="Campus Opportunity">Campus Opportunities</option>
                  </select>

                  <select
                    value={selectedWorkMode}
                    onChange={(e) => setSelectedWorkMode(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold text-slate-700"
                  >
                    <option value="All">All Work Modes</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-site">On-site</option>
                  </select>

                  <label className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={onlyEligible}
                      onChange={(e) => setOnlyEligible(e.target.checked)}
                      className="rounded text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>Eligible Only (CGPA & Branch)</span>
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-semibold">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-bold text-indigo-700"
                  >
                    <option value="match">Best Match Score</option>
                    <option value="deadline">Earliest Deadline</option>
                    <option value="newest">Recently Posted</option>
                  </select>
                </div>
              </div>

              {/* Quick Programming Language Filter Row */}
              <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                <span className="text-slate-400 font-bold flex items-center gap-1 shrink-0 mr-1 text-[11px] uppercase tracking-wider">
                  <Code className="w-3.5 h-3.5 text-indigo-500" />
                  Stack:
                </span>
                {[
                  'All', 'Python', 'TypeScript', 'JavaScript', 'Rust', 'Go', 'Java', 'C++',
                  'C', 'Kotlin', 'Swift', 'C#', 'Dart', 'Solidity', 'SQL', 'Bash',
                  'Scala', 'PHP', 'Ruby', 'R', 'Julia', 'Elixir', 'Zig'
                ].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setSelectedLanguageFilter(lang)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold shrink-0 transition-all cursor-pointer ${
                      selectedLanguageFilter === lang
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Opportunities Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedOpportunities.map(opp => {
                const matchRec = recommendations.find(r => r.opportunity?.id === opp.id || r.opportunityId === opp.id);
                return (
                  <OpportunityCard
                    key={opp.id}
                    opportunity={opp}
                    matchResult={matchRec}
                    isSaved={savedOppIds.includes(opp.id)}
                    onToggleSave={handleToggleSave}
                    onSelect={handleSelectOpportunity}
                  />
                );
              })}
            </div>

            {filteredAndSortedOpportunities.length === 0 && (
              <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-slate-200">
                <Search className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <h3 className="text-base font-bold text-slate-800">No opportunities match these criteria</h3>
                <p className="text-xs text-slate-500 mt-1">Try relaxing filters or search terms.</p>
              </div>
            )}
          </div>
        )}

        {/* VIEW: ALL PROGRAMMING LANGUAGES & SKILLS HUB */}
        {currentView === 'languages-hub' && (
          <ProgrammingLanguagesHub
            studentSkills={profile?.skills || []}
            allOpportunities={allOpportunities}
            onAddSkill={async (skillName, category, proficiency) => {
              await handleAddSkillQuick(skillName, proficiency, category);
            }}
            onFilterByLanguage={(langName) => {
              setSelectedLanguageFilter(langName);
              setCurrentView('opportunities');
            }}
            onOpenDetailModal={(opp) => handleSelectOpportunity(opp)}
          />
        )}

        {/* VIEW: CV & OPPORTUNITY ATS ANALYZER */}
        {currentView === 'cv-analyzer' && profile && (
          <CVOpportunityAnalyzer
            opportunities={allOpportunities}
            studentProfile={profile}
            onAddSkill={(sk) => {
              if (sk.skillName) {
                handleAddSkillQuick(sk.skillName, sk.proficiency as any, sk.category as any);
              }
            }}
            onSelectOpportunity={(opp) => handleSelectOpportunity(opp)}
          />
        )}

        {/* VIEW: COURSE ROADMAPS & SKILLS EXPLORER */}
        {currentView === 'course-roadmaps' && profile && (
          <CourseRoadmapView
            studentProfile={profile}
            onAddSkill={(sk) => {
              if (sk.skillName) {
                handleAddSkillQuick(sk.skillName, sk.proficiency as any, sk.category as any);
              }
            }}
          />
        )}

        {/* VIEW 3: CAREER GAP ANALYZER */}
        {currentView === 'career-analyzer' && profile && (
          <CareerGapAnalyzer
            studentProfile={profile}
            careerRoles={careerRoles}
            onAddSkill={(skillName, proficiency, category) => handleAddSkillQuick(skillName, proficiency, category)}
            onUpdateCareerGoal={async (careerId) => {
              await fetch('/api/student/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ careerGoalId: careerId })
              });
              await refreshRecommendations();
            }}
          />
        )}

        {/* VIEW 4: APPLICATION TRACKER */}
        {currentView === 'tracker' && (
          <ApplicationTrackerView
            applications={applications}
            onUpdateStatus={handleTrackApplication}
            onDeleteApplication={handleDeleteApplication}
            onSelectOpportunity={(opp) => handleSelectOpportunity(opp)}
          />
        )}

        {/* VIEW 5: SKILLS LIBRARY */}
        {currentView === 'skills' && profile && (
          <SkillLibraryView
            skills={skillsLibrary}
            studentSkills={profile.skills}
            onAddSkillToProfile={(name, category, prof, evidence) => {
              handleAddSkillQuick(name, prof, category);
            }}
          />
        )}

        {/* VIEW 6: PROFILE MANAGEMENT */}
        {currentView === 'profile' && profile && (
          <ProfileView
            profile={profile}
            careerRoles={careerRoles}
            availableSkills={skillsLibrary}
            onUpdateProfile={async (updates) => {
              const res = await fetch('/api/student/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updates)
              });
              if (res.ok) await refreshRecommendations();
            }}
            onAddSkill={async (skill) => {
              await handleAddSkillQuick(
                skill.skillName || '',
                skill.proficiency || 'Intermediate',
                skill.category || 'Programming'
              );
            }}
            onDeleteSkill={async (skillId) => {
              await fetch(`/api/student/skills/${skillId}`, { method: 'DELETE' });
              await refreshRecommendations();
            }}
            onAddProject={async (proj) => {
              await fetch('/api/student/projects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(proj)
              });
              await refreshRecommendations();
            }}
            onDeleteProject={async (projId) => {
              await fetch(`/api/student/projects/${projId}`, { method: 'DELETE' });
              await refreshRecommendations();
            }}
            onOpenResumeModal={() => setResumeModalOpen(true)}
          />
        )}

        {/* VIEW 7: UNIVERSITY INSTITUTIONAL DASHBOARD */}
        {currentView === 'university' && <UniversityDashboard />}

        {/* VIEW 8: ADMIN PLATFORM PANEL */}
        {currentView === 'admin' && (
          <AdminPanel
            opportunities={allOpportunities}
            skills={skillsLibrary}
            careers={careerRoles}
            onCreateOpportunity={async (opp) => {
              const res = await fetch('/api/opportunities', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(opp)
              });
              if (res.ok) {
                const created = await res.json();
                setAllOpportunities(prev => [created, ...prev]);
                await refreshRecommendations();
              }
            }}
            onDeleteOpportunity={async (id) => {
              await fetch(`/api/opportunities/${id}`, { method: 'DELETE' });
              setAllOpportunities(prev => prev.filter(o => o.id !== id));
              await refreshRecommendations();
            }}
            onCreateSkill={async (sk) => {
              const res = await fetch('/api/skills', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(sk)
              });
              if (res.ok) {
                const created = await res.json();
                setSkillsLibrary(prev => [created, ...prev]);
              }
            }}
          />
        )}
      </main>

      {/* MODAL: OPPORTUNITY DETAIL & "WHY YOU MATCH" */}
      {selectedOpp && (
        <OpportunityDetailModal
          opportunity={selectedOpp}
          matchResult={selectedOppMatch}
          studentProfile={profile || undefined}
          isSaved={savedOppIds.includes(selectedOpp.id)}
          onToggleSave={handleToggleSave}
          onClose={() => setSelectedOpp(null)}
          onApply={(oppId, status, notes) => handleTrackApplication(oppId, status, notes)}
          onAddSkillQuick={(skillName) => handleAddSkillQuick(skillName)}
        />
      )}

      {/* MODAL: RESUME PARSER */}
      {resumeModalOpen && (
        <ResumeUploadModal
          onClose={() => setResumeModalOpen(false)}
          onConfirmImport={handleConfirmResumeImport}
        />
      )}

      {/* MODAL: AI CAREER & DOUBT CHATBOT */}
      <AIChatbotModal
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
        studentProfile={profile || undefined}
        opportunities={allOpportunities}
        onSelectOpportunity={(opp) => {
          handleSelectOpportunity(opp);
          setIsAIChatOpen(false);
        }}
      />

      {/* MODAL: STUDENT AUTH (MOBILE / EMAIL LOGIN) */}
      <StudentAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={async (updatedProfile) => {
          try {
            const res = await fetch('/api/student/profile', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(updatedProfile)
            });
            if (res.ok) {
              await refreshRecommendations();
            }
          } catch (err) {
            console.error(err);
          }
        }}
      />

      {/* FLOATING ACTION: AI CAREER COPILOT BUTTON */}
      {!isAIChatOpen && (
        <button
          id="floating-ai-mentor-btn"
          onClick={() => setIsAIChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 p-3.5 sm:px-4 sm:py-3 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 text-white font-bold text-xs shadow-2xl shadow-indigo-400 hover:shadow-indigo-500 hover:scale-105 transition-all flex items-center gap-2 cursor-pointer border border-white/20 group"
          title="Ask AI Career Copilot"
        >
          <div className="relative">
            <Bot className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          </div>
          <span className="hidden sm:inline font-bold">Ask UniMatch AI</span>
        </button>
      )}
    </div>
  );
};

export default App;
