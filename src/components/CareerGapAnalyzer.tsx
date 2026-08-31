import React, { useState, useEffect } from 'react';
import {
  Layers,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Plus,
  ArrowRight,
  TrendingUp,
  Award,
  BookOpen,
  Code,
  Info,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import { CareerRole, StudentProfile, CareerReadinessAnalysis, SkillProficiency } from '../types';

interface CareerGapAnalyzerProps {
  studentProfile: StudentProfile;
  careerRoles: CareerRole[];
  onAddSkill: (skillName: string, proficiency: SkillProficiency, category: any) => void;
  onUpdateCareerGoal: (careerId: string) => void;
}

export const CareerGapAnalyzer: React.FC<CareerGapAnalyzerProps> = ({
  studentProfile,
  careerRoles,
  onAddSkill,
  onUpdateCareerGoal
}) => {
  const [selectedCareerId, setSelectedCareerId] = useState<string>(
    studentProfile.careerGoalId || careerRoles[0]?.id || 'career-aiml-eng'
  );
  const [analysis, setAnalysis] = useState<CareerReadinessAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [addSkillModalOpen, setAddSkillModalOpen] = useState(false);
  const [targetSkillToAdd, setTargetSkillToAdd] = useState<{ name: string; priority: string } | null>(null);
  const [chosenProficiency, setChosenProficiency] = useState<SkillProficiency>('Intermediate');

  // Fetch Career Analysis when selectedCareerId changes
  useEffect(() => {
    const fetchAnalysis = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/student/career-readiness?careerId=${selectedCareerId}`);
        if (res.ok) {
          const data = await res.json();
          setAnalysis(data);
        }
      } catch (err) {
        console.error('Failed to load career analysis', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [selectedCareerId, studentProfile.skills]);

  const selectedCareer = careerRoles.find(c => c.id === selectedCareerId);

  const handleOpenAddSkill = (skillName: string, priority: string) => {
    setTargetSkillToAdd({ name: skillName, priority });
    setChosenProficiency('Intermediate');
    setAddSkillModalOpen(true);
  };

  const handleConfirmAddSkill = () => {
    if (!targetSkillToAdd) return;
    onAddSkill(targetSkillToAdd.name, chosenProficiency, 'Programming');
    setAddSkillModalOpen(false);
  };

  const handleSetAsPrimaryGoal = () => {
    onUpdateCareerGoal(selectedCareerId);
  };

  return (
    <div id="career-gap-analyzer" className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-3 border border-indigo-400/20">
            <Layers className="w-3.5 h-3.5" />
            <span>Target Career Intelligence</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Career Readiness & Skill Gap Analyzer
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
            Compare your profile against industry standards for target engineering roles. Identify which skills you have mastered, which are developing, and what to prioritize building next.
          </p>

          <div className="mt-4 flex items-center gap-2 text-[11px] text-indigo-200/80 bg-white/5 px-3 py-2 rounded-xl border border-white/10 w-fit">
            <Info className="w-4 h-4 shrink-0 text-indigo-300" />
            <span>Note: Career readiness is a guidance indicator based on industry benchmarks, not a guarantee of employment.</span>
          </div>
        </div>
      </div>

      {/* Career Role Selection Bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Select Target Career Role:
          </label>
          <div className="relative">
            <select
              id="career-role-select"
              value={selectedCareerId}
              onChange={(e) => setSelectedCareerId(e.target.value)}
              className="appearance-none bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 pr-10 text-xs sm:text-sm font-bold text-slate-900 focus:outline-indigo-500 cursor-pointer shadow-2xs"
            >
              {careerRoles.map(career => (
                <option key={career.id} value={career.id}>
                  {career.title} ({career.industry})
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {selectedCareerId !== studentProfile.careerGoalId && (
          <button
            id="set-as-primary-goal-btn"
            onClick={handleSetAsPrimaryGoal}
            className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-bold border border-indigo-200 transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Set as My Primary Career Target</span>
          </button>
        )}
      </div>

      {/* Main Analysis Grid */}
      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Columns: Readiness Gauge & Skill Status List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Readiness Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{analysis.careerTitle}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{analysis.careerDescription}</p>
                </div>

                <div className="text-right">
                  <div className="text-3xl font-black text-indigo-600">
                    {analysis.readinessPercentage}%
                  </div>
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Readiness Score
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden mb-4">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transition-all duration-500"
                  style={{ width: `${analysis.readinessPercentage}%` }}
                ></div>
              </div>

              {/* Status Legend */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 pt-3 border-t border-slate-100">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span>🟢 Strong (Advanced / Expert)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                  <span>🔵 Developing (Intermediate)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span>🟡 Beginner</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                  <span>⚪ Not Added</span>
                </span>
              </div>
            </div>

            {/* Comprehensive Skills Breakdown Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Required & High-Priority Industry Skills ({analysis.skillStatusList.length})
                </h4>
                <span className="text-xs font-semibold text-indigo-600">
                  {analysis.satisfiedSkillsCount} of {analysis.totalRequiredSkills} in profile
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {analysis.skillStatusList.map((item, idx) => {
                  const isPresent = item.status !== 'Not added';
                  return (
                    <div
                      key={idx}
                      className="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-base">
                          {item.status === 'Strong' && '🟢'}
                          {item.status === 'Developing' && '🔵'}
                          {item.status === 'Beginner' && '🟡'}
                          {item.status === 'Not added' && '⚪'}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900">{item.skillName}</span>
                            <span
                              className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                                item.priority === 'High'
                                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                  : item.priority === 'Medium'
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {item.priority} Priority
                            </span>
                          </div>

                          <div className="text-xs text-slate-500 mt-0.5">
                            {item.status === 'Not added' ? (
                              <span className="text-slate-400 italic">
                                Has not been added to your profile
                              </span>
                            ) : (
                              <span>
                                Recorded at <strong>{item.proficiency}</strong> level
                                {item.evidence ? ` • Evidence: ${item.evidence}` : ''}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div>
                        {item.status === 'Not added' ? (
                          <button
                            onClick={() => handleOpenAddSkill(item.skillName, item.priority)}
                            className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200 transition-colors flex items-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to Profile</span>
                          </button>
                        ) : (
                          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                            ✓ In Profile
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Top Skills to Improve & Recommended Projects */}
          <div className="space-y-6">
            {/* Top Skills to Improve */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-indigo-600" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Top Skills to Improve Next
                </h4>
              </div>

              <div className="space-y-3">
                {analysis.topSkillsToImprove.map((skill, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                    <div className="flex items-center justify-between font-bold text-slate-900 mb-1">
                      <span className="flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold">
                          {idx + 1}
                        </span>
                        <span>{skill.skillName}</span>
                      </span>
                      <span className="text-[10px] text-indigo-600 font-bold uppercase">
                        {skill.priority} Priority
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      {skill.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Project Ideas */}
            <div className="bg-gradient-to-br from-indigo-50/80 to-blue-50/50 rounded-2xl p-6 border border-indigo-100 shadow-xs">
              <div className="flex items-center gap-2 mb-4">
                <Code className="w-4 h-4 text-indigo-600" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-950">
                  Recommended Project Ideas
                </h4>
              </div>

              <div className="space-y-4">
                {analysis.recommendedProjects.map((proj, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white border border-indigo-100 shadow-2xs">
                    <h5 className="text-xs font-bold text-slate-900">{proj.title}</h5>
                    <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                      {proj.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {proj.targetSkills.map((ts, i) => (
                        <span key={i} className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-50 text-indigo-700 rounded-md">
                          {ts}
                        </span>
                      ))}
                    </div>

                    <div className="mt-2.5 text-[10px] text-slate-500 italic bg-slate-50 p-2 rounded-lg border border-slate-100">
                      <strong>Why this helps:</strong> {proj.whyHelpful}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal to add skill directly from Gap Analyzer */}
      {addSkillModalOpen && targetSkillToAdd && (
        <div
          id="add-skill-from-gap-modal"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Add {targetSkillToAdd.name} to Profile
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Select your proficiency level with {targetSkillToAdd.name}.
            </p>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-2">Proficiency Level</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Beginner', 'Intermediate', 'Advanced', 'Expert'] as SkillProficiency[]).map((prof) => (
                    <button
                      key={prof}
                      type="button"
                      onClick={() => setChosenProficiency(prof)}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-colors text-left ${
                        chosenProficiency === prof
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div>{prof}</div>
                      <div className="text-[10px] opacity-80 font-normal mt-0.5">
                        {prof === 'Beginner' && 'Fundamental concepts'}
                        {prof === 'Intermediate' && 'Built 1-2 projects'}
                        {prof === 'Advanced' && 'Production/lab ready'}
                        {prof === 'Expert' && 'Deep architectural mastery'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setAddSkillModalOpen(false)}
                className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-600 font-semibold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmAddSkill}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs"
              >
                Save Skill
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
