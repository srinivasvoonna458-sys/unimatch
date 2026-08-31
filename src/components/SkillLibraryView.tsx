import React, { useState } from 'react';
import {
  Search,
  Filter,
  CheckCircle2,
  Plus,
  Sparkles,
  Award,
  Layers,
  Code,
  Shield,
  TrendingUp
} from 'lucide-react';
import { Skill, SkillCategory, StudentSkill, SkillProficiency } from '../types';

interface SkillLibraryViewProps {
  skills: Skill[];
  studentSkills: StudentSkill[];
  onAddSkillToProfile: (skillName: string, category: SkillCategory, proficiency: SkillProficiency, evidence?: string) => void;
}

export const SkillLibraryView: React.FC<SkillLibraryViewProps> = ({
  skills = [],
  studentSkills = [],
  onAddSkillToProfile
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSkillModal, setSelectedSkillModal] = useState<Skill | null>(null);
  const [chosenProficiency, setChosenProficiency] = useState<SkillProficiency>('Intermediate');
  const [chosenEvidence, setChosenEvidence] = useState('');

  const categories: string[] = [
    'All',
    'AI/ML',
    'Programming',
    'Web',
    'Data',
    'Software Engineering',
    'Cloud/DevOps',
    'Cybersecurity',
    'Electronics/Hardware'
  ];

  const skillList = skills || [];
  const studSkillList = studentSkills || [];

  const filteredSkills = skillList.filter(s => {
    const matchesCat = selectedCategory === 'All' || s.category === selectedCategory;
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.aliases || []).some(a => a.toLowerCase().includes(searchQuery.toLowerCase())) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const isSkillInProfile = (skillName: string) => {
    return studSkillList.some(s => s.skillName.toLowerCase() === skillName.toLowerCase());
  };

  const handleOpenAddModal = (skill: Skill) => {
    setSelectedSkillModal(skill);
    setChosenProficiency('Intermediate');
    setChosenEvidence('');
  };

  const handleConfirmAdd = () => {
    if (!selectedSkillModal) return;
    onAddSkillToProfile(
      selectedSkillModal.name,
      selectedSkillModal.category,
      chosenProficiency,
      chosenEvidence.trim() || undefined
    );
    setSelectedSkillModal(null);
  };

  return (
    <div id="skill-library-view" className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
            <Layers className="w-3.5 h-3.5" />
            <span>Global Knowledge Library</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900">Standardized Skill Directory</h1>
          <p className="text-xs text-slate-500 mt-1">
            Browse 100+ recognized industry engineering skills and sync them with your candidate profile.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search tools, frameworks, aliases..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 bg-slate-50 focus:bg-white focus:outline-indigo-500 transition-all shadow-2xs"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredSkills.map(skill => {
          const inProfile = isSkillInProfile(skill.name);
          const studentSkillObj = studentSkills.find(s => s.skillName.toLowerCase() === skill.name.toLowerCase());

          return (
            <div
              key={skill.id}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-600">
                    {skill.category}
                  </span>

                  {skill.demandScore && (
                    <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600" title="Industry Opportunity Demand Index">
                      <TrendingUp className="w-3 h-3" />
                      <span>{skill.demandScore}%</span>
                    </div>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900">{skill.name}</h3>

                {skill.aliases.length > 0 && (
                  <div className="text-[11px] text-slate-400 mt-1 truncate">
                    Aliases: {skill.aliases.join(', ')}
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                {inProfile ? (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{studentSkillObj?.proficiency || 'Added'}</span>
                  </span>
                ) : (
                  <button
                    onClick={() => handleOpenAddModal(skill)}
                    className="w-full py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs border border-indigo-200 transition-colors flex items-center justify-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add to Profile</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Proficiency Selection Modal */}
      {selectedSkillModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Add {selectedSkillModal.name} to Profile
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Select your current proficiency level and optional evidence.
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
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Evidence / Proof (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g., Course project, certificate, lab work"
                  value={chosenEvidence}
                  onChange={(e) => setChosenEvidence(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800 focus:outline-indigo-500"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedSkillModal(null)}
                className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-600 font-semibold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmAdd}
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
