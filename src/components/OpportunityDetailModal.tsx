import React, { useState } from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  MapPin,
  Building,
  GraduationCap,
  ExternalLink,
  Bookmark,
  Send,
  Plus,
  HelpCircle,
  Compass,
  Briefcase,
  Layers,
  ChevronRight,
  Bot
} from 'lucide-react';
import { Opportunity, MatchResult, StudentProfile, ApplicationStatus } from '../types';

interface OpportunityDetailModalProps {
  opportunity: Opportunity;
  matchResult?: MatchResult;
  studentProfile?: StudentProfile;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onApply: (oppId: string, status: ApplicationStatus, notes?: string) => void;
  onAddSkillQuick: (skillName: string) => void;
}

export const OpportunityDetailModal: React.FC<OpportunityDetailModalProps> = ({
  opportunity,
  matchResult,
  studentProfile,
  isSaved,
  onToggleSave,
  onClose,
  onApply,
  onAddSkillQuick
}) => {
  const [activeTab, setActiveTab] = useState<'why-match' | 'gaps' | 'why-not-me' | 'full-desc'>('why-match');
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [appStatus, setAppStatus] = useState<ApplicationStatus>('Applied');
  const [appNotes, setAppNotes] = useState('');
  const [aiMentorAdvice, setAiMentorAdvice] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const score = matchResult?.score ?? 70;
  const isEligible = matchResult?.isEligible ?? true;

  // Fetch AI Mentor Tactical Advice
  const fetchMentorAdvice = async () => {
    setLoadingAi(true);
    try {
      const res = await fetch('/api/ai/mentor-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          opportunityTitle: opportunity.title,
          careerGoal: studentProfile?.targetRoles?.[0] || 'Software Engineer',
          matchedSkills: matchResult?.matchingSkills.map(m => m.name) || [],
          missingSkills: matchResult?.missingSkills.map(m => m.name) || []
        })
      });
      const data = await res.json();
      setAiMentorAdvice(data.advice);
    } catch (err) {
      setAiMentorAdvice('Focus on developing portfolio projects demonstrating practical capability in missing skills.');
    } finally {
      setLoadingAi(false);
    }
  };

  const handleOfficialApply = () => {
    window.open(opportunity.applicationUrl, '_blank', 'noopener,noreferrer');
    setApplyModalOpen(true);
  };

  const handleConfirmTrack = () => {
    onApply(opportunity.id, appStatus, appNotes);
    setApplyModalOpen(false);
  };

  return (
    <div
      id="opportunity-detail-overlay"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="opportunity-detail-modal"
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Top Header Banner */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none"></div>

          {/* Close button */}
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
              {opportunity.opportunityType}
            </span>
            <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 text-slate-300">
              {opportunity.workMode}
            </span>
            {opportunity.minCgpa ? (
              <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 text-slate-300">
                Min CGPA: {opportunity.minCgpa.toFixed(1)}
              </span>
            ) : null}
            {opportunity.stipendOrPrize && (
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {opportunity.stipendOrPrize}
              </span>
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-snug">
            {opportunity.title}
          </h2>

          <div className="mt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
            <div className="flex items-center gap-1.5 font-semibold text-indigo-300">
              <Building className="w-4 h-4" />
              <span>{opportunity.organization}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-slate-400" />
              <span>{opportunity.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>Deadline: {new Date(opportunity.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
          </div>
        </div>

        {/* Match Overview Ribbon */}
        <div className="bg-indigo-50/80 border-b border-indigo-100 px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white font-extrabold text-base flex items-center justify-center shadow-md shadow-indigo-200">
              {score}%
            </div>
            <div>
              <div className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>Deterministic AI Match Score</span>
              </div>
              <div className="text-[11px] text-slate-500">
                {isEligible ? (
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 inline" />
                    Academically eligible for consideration
                  </span>
                ) : (
                  <span className="text-amber-800 font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600 inline" />
                    Review eligibility requirements below
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="detail-save-btn"
              onClick={() => onToggleSave(opportunity.id)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
                isSaved
                  ? 'bg-indigo-100 border-indigo-300 text-indigo-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-indigo-600' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save Opportunity'}</span>
            </button>

            <button
              id="detail-apply-now-btn"
              onClick={handleOfficialApply}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200 transition-all flex items-center gap-1.5"
            >
              <span>Apply Externally</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="border-b border-slate-200 bg-white px-6 flex space-x-6 text-xs sm:text-sm font-semibold">
          <button
            id="tab-why-match-btn"
            onClick={() => setActiveTab('why-match')}
            className={`py-3.5 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'why-match'
                ? 'border-indigo-600 text-indigo-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Why You Match</span>
          </button>

          <button
            id="tab-profile-gaps-btn"
            onClick={() => setActiveTab('gaps')}
            className={`py-3.5 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'gaps'
                ? 'border-indigo-600 text-indigo-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>Profile Gaps ({matchResult?.missingSkills.length || 0})</span>
          </button>

          <button
            id="tab-why-not-me-btn"
            onClick={() => setActiveTab('why-not-me')}
            className={`py-3.5 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'why-not-me'
                ? 'border-indigo-600 text-indigo-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-indigo-600" />
            <span>Why Not Me & How to Improve</span>
          </button>

          <button
            id="tab-full-desc-btn"
            onClick={() => setActiveTab('full-desc')}
            className={`py-3.5 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'full-desc'
                ? 'border-indigo-600 text-indigo-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Briefcase className="w-4 h-4 text-slate-500" />
            <span>Full Details</span>
          </button>
        </div>

        {/* Modal Scrollable Content Area */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6 text-sm text-slate-700">
          {/* TAB 1: WHY YOU MATCH */}
          {activeTab === 'why-match' && (
            <div className="space-y-6">
              {/* Fact-Checked Explanation Bullets */}
              <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-200/80">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Verified Match Explanations</span>
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-950 font-medium">
                  {matchResult?.explanations && matchResult.explanations.length > 0 ? (
                    matchResult.explanations.map((exp, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></span>
                        <span>{exp}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-slate-500">Your profile meets the initial criteria for this opportunity.</li>
                  )}
                </ul>
              </div>

              {/* Transparent Mathematical Score Breakdown */}
              {matchResult && matchResult.scoreBreakdown && (
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center justify-between">
                    <span>Transparent Scoring Breakdown</span>
                    <span className="text-indigo-600 font-bold">100 Points Scale</span>
                  </h4>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="text-slate-400 font-semibold">Skill Overlap</div>
                      <div className="text-lg font-bold text-slate-900 mt-1">
                        {matchResult.scoreBreakdown.skillMatchScore ?? 0} <span className="text-xs font-normal text-slate-400">/ 40</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Required & preferred tools</div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="text-slate-400 font-semibold">Semantic Match</div>
                      <div className="text-lg font-bold text-slate-900 mt-1">
                        {matchResult.scoreBreakdown.semanticScore ?? 0} <span className="text-xs font-normal text-slate-400">/ 20</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">TF-IDF domain relevance</div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="text-slate-400 font-semibold">Career Target</div>
                      <div className="text-lg font-bold text-slate-900 mt-1">
                        {matchResult.scoreBreakdown.careerScore ?? 0} <span className="text-xs font-normal text-slate-400">/ 15</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Role priority alignment</div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="text-slate-400 font-semibold">Project Relevance</div>
                      <div className="text-lg font-bold text-slate-900 mt-1">
                        {matchResult.scoreBreakdown.projectScore ?? 0} <span className="text-xs font-normal text-slate-400">/ 10</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Practical project proof</div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="text-slate-400 font-semibold">Academic Eligibility</div>
                      <div className="text-lg font-bold text-slate-900 mt-1">
                        {matchResult.scoreBreakdown.academicScore ?? 0} <span className="text-xs font-normal text-slate-400">/ 10</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">CGPA & branch status</div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="text-slate-400 font-semibold">Preferences</div>
                      <div className="text-lg font-bold text-slate-900 mt-1">
                        {matchResult.scoreBreakdown.preferenceScore ?? 0} <span className="text-xs font-normal text-slate-400">/ 5</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Location & work mode</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Matching Skills list */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Matching Skills in Your Profile
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {matchResult?.matchingSkills.map((ms, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <div>
                          <span className="font-bold text-slate-900">{ms.name}</span>
                          <span className="text-[10px] text-slate-400 ml-1.5">({ms.isRequired ? 'Required' : 'Preferred'})</span>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-md font-semibold bg-emerald-100 text-emerald-800 text-[11px]">
                        {ms.proficiency}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROFILE GAPS (CRITICAL PRINCIPLE: NOT "YOU DON'T KNOW") */}
          {activeTab === 'gaps' && (
            <div className="space-y-6">
              <div className="bg-amber-50/70 rounded-2xl p-5 border border-amber-200">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-amber-900">
                      Understanding Your Profile Gaps
                    </h4>
                    <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                      "These skills are required or preferred by the opportunity but are not currently present in your profile. If you have experience with these tools, you can add them to your profile below."
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {matchResult?.missingSkills && matchResult.missingSkills.length > 0 ? (
                  matchResult.missingSkills.map((missing, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-xs">
                          ⚪
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 text-sm">
                            {missing.name}
                            <span className="ml-2 text-xs font-normal text-slate-500">
                              has not been added to your profile
                            </span>
                          </div>
                          <div className="text-xs text-slate-400">
                            {missing.isRequired ? 'Required Skill' : 'Preferred Skill'}
                          </div>
                        </div>
                      </div>

                      <button
                        id={`quick-add-skill-${missing.name}`}
                        onClick={() => onAddSkillQuick(missing.name)}
                        className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs border border-indigo-200 transition-colors flex items-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to My Profile</span>
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                    <div className="font-bold text-slate-800 text-sm">No Missing Skills Recorded</div>
                    <div className="text-xs text-slate-500 mt-1">
                      Your profile satisfies all required and preferred skill tags for this opportunity.
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: WHY NOT ME & HOW TO BECOME A STRONGER MATCH */}
          {activeTab === 'why-not-me' && (
            <div className="space-y-6">
              <div className="bg-slate-900 text-slate-200 p-5 rounded-2xl">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs uppercase tracking-wider font-bold text-indigo-400">
                    Analytical Diagnosis
                  </div>
                  <div className="text-xs font-bold text-white">Current Score: {score}%</div>
                </div>
                <h4 className="text-base font-bold text-white">
                  Why is this opportunity currently rated at {score}%?
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  UniMatch uses transparent scoring based on your profile's verified skills, academic eligibility, career alignment, and portfolio projects.
                </p>
              </div>

              {/* Unmet criteria & Why Not Me */}
              {matchResult?.whyNotMeReasons && matchResult.whyNotMeReasons.length > 0 && (
                <div className="bg-rose-50/70 rounded-2xl p-5 border border-rose-200">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-rose-900 mb-3 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>Factors Limiting Your Match Score</span>
                  </h5>
                  <ul className="space-y-2 text-xs sm:text-sm text-rose-950 font-medium">
                    {matchResult.whyNotMeReasons.map((reason, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-rose-500 font-bold">•</span>
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Concrete improvement guidance */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span>How to Become a Stronger Candidate</span>
                </h5>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                      1
                    </span>
                    <div>
                      <div className="font-bold text-slate-900">Add or verify unlisted tools</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        If you have learned missing tools in coursework or self-study, record them on your profile with proficiency evidence.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                      2
                    </span>
                    <div>
                      <div className="font-bold text-slate-900">Build a targeted portfolio project</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Create a project showcasing {opportunity.requiredSkills.slice(0, 2).join(' & ')} to provide verifiable practical proof.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                      3
                    </span>
                    <div>
                      <div className="font-bold text-slate-900">Earn recognized certifications or open source PRs</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Demonstrate domain initiative through reputable coursework or contributions.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Optional AI Career Mentor advice */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-900 to-slate-900 text-white">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-300">
                    <Bot className="w-4 h-4" />
                    <span>AI Career Mentor Advice</span>
                  </div>
                  {!aiMentorAdvice && (
                    <button
                      onClick={fetchMentorAdvice}
                      disabled={loadingAi}
                      className="px-2.5 py-1 rounded-lg bg-indigo-500/30 hover:bg-indigo-500/50 text-indigo-200 text-xs font-semibold border border-indigo-400/30 transition-colors"
                    >
                      {loadingAi ? 'Analyzing...' : 'Generate Advice'}
                    </button>
                  )}
                </div>

                {aiMentorAdvice ? (
                  <p className="text-xs text-slate-200 leading-relaxed italic bg-white/5 p-3 rounded-xl border border-white/10">
                    "{aiMentorAdvice}"
                  </p>
                ) : (
                  <p className="text-xs text-slate-400">
                    Click to request tactical guidance on optimizing your profile for this specific position.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: FULL DETAILS & DESCRIPTION */}
          {activeTab === 'full-desc' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Opportunity Description
                </h4>
                <p className="text-slate-800 leading-relaxed text-sm whitespace-pre-line">
                  {opportunity.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Academic Eligibility
                  </div>
                  <ul className="text-xs space-y-1.5 text-slate-700">
                    <li><strong>Branches:</strong> {opportunity.eligibleBranches.join(', ')}</li>
                    <li><strong>Semesters:</strong> {opportunity.eligibleSemesters.join(', ')}</li>
                    <li><strong>Min CGPA:</strong> {opportunity.minCgpa ? `${opportunity.minCgpa.toFixed(1)} / 10.0` : 'None required'}</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Requirements & Experience
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {opportunity.experienceRequirements || 'Demonstrated passion in related engineering coursework and projects.'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Action Bar */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-colors"
          >
            Close
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setApplyModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span>Track Application</span>
            </button>

            <button
              onClick={handleOfficialApply}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-indigo-200 transition-all flex items-center gap-2"
            >
              <span>Apply on Official Portal</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mini Modal for Tracking Application Status */}
      {applyModalOpen && (
        <div
          id="track-application-modal"
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-60 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-1">Track Application</h3>
            <p className="text-xs text-slate-500 mb-4">
              Update your application tracker for <strong>{opportunity.title}</strong>.
            </p>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Status</label>
                <select
                  value={appStatus}
                  onChange={(e) => setAppStatus(e.target.value as ApplicationStatus)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-800 bg-white"
                >
                  <option value="Applied">Applied (Submitted on external portal)</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Interview">Interview Scheduled</option>
                  <option value="Selected">Selected / Offer</option>
                  <option value="Saved">Saved</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Notes & Follow-ups (Optional)</label>
                <textarea
                  rows={3}
                  value={appNotes}
                  onChange={(e) => setAppNotes(e.target.value)}
                  placeholder="e.g., Submitted via Google Careers with resume version 2.4"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800 focus:outline-indigo-500"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setApplyModalOpen(false)}
                className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-600 font-semibold text-xs"
              >
                Cancel
              </button>
              <button
                id="save-application-tracking-btn"
                onClick={handleConfirmTrack}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs"
              >
                Save to Tracker
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
