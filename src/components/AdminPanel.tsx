import React, { useState } from 'react';
import {
  Shield,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  Building,
  Calendar,
  Layers,
  Sparkles,
  BarChart3,
  Briefcase
} from 'lucide-react';
import { Opportunity, Skill, CareerRole, OpportunityType, WorkMode, SkillCategory } from '../types';

interface AdminPanelProps {
  opportunities: Opportunity[];
  skills: Skill[];
  careers: CareerRole[];
  onCreateOpportunity: (opp: Partial<Opportunity>) => void;
  onDeleteOpportunity: (id: string) => void;
  onCreateSkill: (skill: Partial<Skill>) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  opportunities,
  skills,
  careers,
  onCreateOpportunity,
  onDeleteOpportunity,
  onCreateSkill
}) => {
  const [activeTab, setActiveTab] = useState<'opportunities' | 'skills' | 'careers'>('opportunities');

  // New Opportunity Form State
  const [createOppModalOpen, setCreateOppModalOpen] = useState(false);
  const [oppTitle, setOppTitle] = useState('');
  const [oppOrg, setOppOrg] = useState('');
  const [oppType, setOppType] = useState<OpportunityType>('Internship');
  const [oppWorkMode, setOppWorkMode] = useState<WorkMode>('Hybrid');
  const [oppLocation, setOppLocation] = useState('Bengaluru / Hybrid');
  const [oppDeadline, setOppDeadline] = useState('2026-09-30T23:59:59Z');
  const [oppMinCgpa, setOppMinCgpa] = useState('7.0');
  const [oppBranches, setOppBranches] = useState('CSE, AIML, ECE');
  const [oppReqSkills, setOppReqSkills] = useState('Python, Machine Learning, SQL');
  const [oppPrefSkills, setOppPrefSkills] = useState('PyTorch, Docker, Git');
  const [oppDesc, setOppDesc] = useState('');
  const [oppStipend, setOppStipend] = useState('₹50,000 / month');
  const [oppUrl, setOppUrl] = useState('https://careers.example.com');

  // New Skill Form State
  const [createSkillModalOpen, setCreateSkillModalOpen] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCat, setNewSkillCat] = useState<SkillCategory>('Programming');
  const [newSkillAliases, setNewSkillAliases] = useState('');

  const handleCreateOppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oppTitle || !oppOrg) return;

    onCreateOpportunity({
      title: oppTitle,
      organization: oppOrg,
      opportunityType: oppType,
      workMode: oppWorkMode,
      location: oppLocation,
      deadline: oppDeadline,
      minCgpa: parseFloat(oppMinCgpa) || 0,
      eligibleBranches: oppBranches.split(',').map(b => b.trim()),
      eligibleSemesters: [4, 6, 8],
      requiredSkills: oppReqSkills.split(',').map(s => s.trim()),
      preferredSkills: oppPrefSkills.split(',').map(s => s.trim()),
      description: oppDesc,
      stipendOrPrize: oppStipend,
      applicationUrl: oppUrl,
      status: 'Active'
    });

    setCreateOppModalOpen(false);
    setOppTitle('');
    setOppOrg('');
    setOppDesc('');
  };

  const handleCreateSkillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName) return;

    onCreateSkill({
      name: newSkillName.trim(),
      category: newSkillCat,
      aliases: newSkillAliases ? newSkillAliases.split(',').map(a => a.trim()) : []
    });

    setCreateSkillModalOpen(false);
    setNewSkillName('');
    setNewSkillAliases('');
  };

  return (
    <div id="admin-panel" className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl">
        <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-500/20 text-purple-300 text-xs font-bold uppercase tracking-wider mb-2 border border-purple-400/20 w-fit">
          <Shield className="w-3.5 h-3.5" />
          <span>Platform Administrator Console</span>
        </div>
        <h1 className="text-2xl font-black text-white">System Governance & Entity Management</h1>
        <p className="text-xs text-slate-300 mt-1">
          Publish university-wide opportunities, audit normalized skill catalogs, and calibrate role taxonomies.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 space-x-6 text-xs sm:text-sm font-semibold">
        <button
          onClick={() => setActiveTab('opportunities')}
          className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'opportunities'
              ? 'border-purple-600 text-purple-600 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Opportunities ({opportunities.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('skills')}
          className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'skills'
              ? 'border-purple-600 text-purple-600 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Skill Taxonomies ({skills.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('careers')}
          className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'careers'
              ? 'border-purple-600 text-purple-600 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Career Role Taxonomies ({careers.length})</span>
        </button>
      </div>

      {/* OPPORTUNITIES TAB */}
      {activeTab === 'opportunities' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Active Published Opportunities</h3>
            <button
              id="admin-create-opp-btn"
              onClick={() => setCreateOppModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Create Opportunity</span>
            </button>
          </div>

          <div className="space-y-3">
            {opportunities.map(opp => (
              <div
                key={opp.id}
                className="p-5 bg-white rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
                      {opp.opportunityType}
                    </span>
                    <span className="text-xs font-semibold text-slate-600">{opp.organization}</span>
                    <span className="text-xs text-slate-400">• Closes {new Date(opp.deadline).toLocaleDateString()}</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900">{opp.title}</h4>
                  <div className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                    <span>Required: {opp.requiredSkills.join(', ')}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onDeleteOpportunity(opp.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete opportunity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SKILLS TAB */}
      {activeTab === 'skills' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Standardized Skill Library</h3>
            <button
              onClick={() => setCreateSkillModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Skill Definition</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {skills.map(sk => (
              <div key={sk.id} className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                  <span>{sk.category}</span>
                  <span>Demand: {sk.demandScore}%</span>
                </div>
                <div className="font-bold text-slate-900 text-sm">{sk.name}</div>
                {sk.aliases.length > 0 && (
                  <div className="text-[10px] text-slate-500 mt-1">
                    Aliases: {sk.aliases.join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CAREERS TAB */}
      {activeTab === 'careers' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {careers.map(car => (
            <div key={car.id} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
              <div>
                <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wider">{car.industry}</span>
                <h4 className="text-lg font-black text-slate-900 mt-0.5">{car.title}</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{car.description}</p>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Priority Skills Matrix</div>
                <div className="flex flex-wrap gap-1.5">
                  {car.skills.map((s, i) => (
                    <span
                      key={i}
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        s.priority === 'High'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {s.skillName} ({s.priority})
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CREATE OPPORTUNITY MODAL */}
      {createOppModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-xl rounded-2xl p-6 shadow-2xl border border-slate-200 my-8">
            <h3 className="text-base font-bold text-slate-900 mb-1">Create New Opportunity</h3>
            <p className="text-xs text-slate-500 mb-4">
              Add a verified opportunity to the UniMatch database.
            </p>

            <form onSubmit={handleCreateOppSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Deep Learning Summer Intern"
                    value={oppTitle}
                    onChange={(e) => setOppTitle(e.target.value)}
                    className="w-full p-2 rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Organization</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Nvidia AI Lab"
                    value={oppOrg}
                    onChange={(e) => setOppOrg(e.target.value)}
                    className="w-full p-2 rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Type</label>
                  <select
                    value={oppType}
                    onChange={(e) => setOppType(e.target.value as OpportunityType)}
                    className="w-full p-2 rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="Internship">Internship</option>
                    <option value="Hackathon">Hackathon</option>
                    <option value="Scholarship">Scholarship</option>
                    <option value="Research">Research</option>
                    <option value="Competition">Competition</option>
                    <option value="Fellowship">Fellowship</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Open Source">Open Source</option>
                    <option value="Campus Opportunity">Campus Opportunity</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Work Mode</label>
                  <select
                    value={oppWorkMode}
                    onChange={(e) => setOppWorkMode(e.target.value as WorkMode)}
                    className="w-full p-2 rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-site">On-site</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Required Skills (comma separated)</label>
                  <input
                    type="text"
                    required
                    value={oppReqSkills}
                    onChange={(e) => setOppReqSkills(e.target.value)}
                    className="w-full p-2 rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Preferred Skills</label>
                  <input
                    type="text"
                    value={oppPrefSkills}
                    onChange={(e) => setOppPrefSkills(e.target.value)}
                    className="w-full p-2 rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  value={oppDesc}
                  onChange={(e) => setOppDesc(e.target.value)}
                  placeholder="Detailed problem statement and responsibilities..."
                  className="w-full p-2 rounded-lg border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Min CGPA</label>
                  <input
                    type="number"
                    step="0.1"
                    value={oppMinCgpa}
                    onChange={(e) => setOppMinCgpa(e.target.value)}
                    className="w-full p-2 rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Stipend / Prize</label>
                  <input
                    type="text"
                    value={oppStipend}
                    onChange={(e) => setOppStipend(e.target.value)}
                    className="w-full p-2 rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateOppModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-600 font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-xs"
                >
                  Publish Opportunity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE SKILL MODAL */}
      {createSkillModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-1">Add Skill Definition</h3>
            <form onSubmit={handleCreateSkillSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Skill Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., PyTorch, Rust, Kubernetes"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Category</label>
                <select
                  value={newSkillCat}
                  onChange={(e) => setNewSkillCat(e.target.value as SkillCategory)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="Programming">Programming</option>
                  <option value="AI/ML">AI/ML</option>
                  <option value="Web">Web Development</option>
                  <option value="Data">Data</option>
                  <option value="Software Engineering">Software Engineering</option>
                  <option value="Cloud/DevOps">Cloud/DevOps</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                  <option value="Electronics/Hardware">Electronics/Hardware</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Aliases (comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g., torch, pytorch2"
                  value={newSkillAliases}
                  onChange={(e) => setNewSkillAliases(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300"
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateSkillModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-600 font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs"
                >
                  Save Skill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
