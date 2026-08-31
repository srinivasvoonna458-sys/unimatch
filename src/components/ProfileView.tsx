import React, { useState } from 'react';
import {
  User,
  GraduationCap,
  Sparkles,
  Award,
  Code,
  FileText,
  Plus,
  Trash2,
  Edit2,
  ExternalLink,
  Github,
  CheckCircle2,
  AlertCircle,
  Upload,
  BookOpen,
  Briefcase,
  Layers,
  Globe,
  Link2
} from 'lucide-react';
import {
  StudentProfile,
  StudentSkill,
  Project,
  Certification,
  SkillProficiency,
  SkillCategory,
  CareerRole,
  Skill
} from '../types';

interface ProfileViewProps {
  profile: StudentProfile;
  careerRoles: CareerRole[];
  availableSkills: Skill[];
  onUpdateProfile: (updates: Partial<StudentProfile>) => void;
  onAddSkill: (skill: Partial<StudentSkill>) => void;
  onDeleteSkill: (skillId: string) => void;
  onAddProject: (project: Partial<Project>) => void;
  onDeleteProject: (projId: string) => void;
  onOpenResumeModal: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  careerRoles,
  availableSkills,
  onUpdateProfile,
  onAddSkill,
  onDeleteSkill,
  onAddProject,
  onDeleteProject,
  onOpenResumeModal
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'skills' | 'projects' | 'education' | 'certifications'>('skills');

  // Skill Add Modal State
  const [addSkillOpen, setAddSkillOpen] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<SkillCategory>('Programming');
  const [newSkillProficiency, setNewSkillProficiency] = useState<SkillProficiency>('Intermediate');
  const [newSkillEvidence, setNewSkillEvidence] = useState('');

  // Project Add Modal State
  const [addProjectOpen, setAddProjectOpen] = useState(false);
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjSkills, setNewProjSkills] = useState('');
  const [newProjRepo, setNewProjRepo] = useState('');
  const [newProjLive, setNewProjLive] = useState('');

  // Edit Bio / Education Modal
  const [editEduOpen, setEditEduOpen] = useState(false);
  const [editName, setEditName] = useState(profile.name || '');
  const [editEmail, setEditEmail] = useState(profile.email || '');
  const [editPhone, setEditPhone] = useState(profile.phone || '');
  const [editCgpa, setEditCgpa] = useState(profile.cgpa ? profile.cgpa.toString() : '');
  const [editBranch, setEditBranch] = useState(profile.branch);
  const [editCollege, setEditCollege] = useState(profile.college);
  const [editGithub, setEditGithub] = useState(profile.githubUrl || 'https://github.com/srinivasvoonna458-sys');
  const [editLinkedin, setEditLinkedin] = useState(profile.linkedinUrl || '');
  const [editPortfolio, setEditPortfolio] = useState(profile.portfolioUrl || '');
  const [editBio, setEditBio] = useState(profile.bio || '');

  const handleSaveSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    onAddSkill({
      skillName: newSkillName.trim(),
      category: newSkillCategory,
      proficiency: newSkillProficiency,
      evidence: newSkillEvidence.trim() || undefined
    });

    setNewSkillName('');
    setNewSkillEvidence('');
    setAddSkillOpen(false);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim() || !newProjDesc.trim()) return;

    onAddProject({
      title: newProjTitle.trim(),
      description: newProjDesc.trim(),
      skills: newProjSkills ? newProjSkills.split(',').map(s => s.trim()) : [],
      repoUrl: newProjRepo.trim() || undefined,
      liveUrl: newProjLive.trim() || undefined
    });

    setNewProjTitle('');
    setNewProjDesc('');
    setNewProjSkills('');
    setNewProjRepo('');
    setNewProjLive('');
    setAddProjectOpen(false);
  };

  const handleSaveEducation = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: editName.trim() || profile.name,
      email: editEmail.trim() || profile.email,
      phone: editPhone.trim() || profile.phone,
      cgpa: parseFloat(editCgpa) || 0,
      branch: editBranch,
      college: editCollege,
      githubUrl: editGithub.trim() || undefined,
      linkedinUrl: editLinkedin.trim() || undefined,
      portfolioUrl: editPortfolio.trim() || undefined,
      bio: editBio
    });
    setEditEduOpen(false);
  };

  const selectedCareer = careerRoles.find(c => c.id === profile.careerGoalId);

  return (
    <div id="profile-view" className="space-y-8 animate-in fade-in duration-300">
      {/* Profile Header Hero */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-5">
          <img
            src={profile.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'}
            alt={profile.name}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-indigo-100 shadow-sm"
          />

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900">{profile.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                {profile.branch}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">{profile.college}</p>

            <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs">
              {profile.cgpa > 0 ? (
                <span className="font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                  CGPA: <span className="text-indigo-600 font-black">{profile.cgpa.toFixed(1)}</span> / 10.0
                </span>
              ) : (
                <button
                  onClick={() => setEditEduOpen(true)}
                  className="font-medium text-slate-500 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
                >
                  + Add CGPA (Optional)
                </button>
              )}

              {profile.email && (
                <span className="font-medium text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg">
                  {profile.email}
                </span>
              )}

              {profile.githubUrl && (
                <a
                  id="profile-github-link"
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-slate-800 hover:text-indigo-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Github className="w-3.5 h-3.5 text-slate-700" />
                  <span>{profile.githubUrl.replace('https://github.com/', '@')}</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              )}

              {selectedCareer && (
                <span className="font-semibold text-slate-700 bg-indigo-50/70 border border-indigo-100 px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Target: {selectedCareer.title}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Profile Completion & Resume Upload CTA */}
        <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3 min-w-[220px]">
          <div className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center justify-between text-xs font-bold mb-1.5">
              <span className="text-slate-500 uppercase tracking-wider">Profile Completeness</span>
              <span className="text-indigo-600">{profile.profileCompletion}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${profile.profileCompletion}%` }}
              ></div>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full">
            <button
              id="upload-resume-btn"
              onClick={onOpenResumeModal}
              className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-100 transition-all flex items-center justify-center gap-2"
            >
              <Upload className="w-4 h-4" />
              <span>Parse Resume (AI)</span>
            </button>

            <button
              id="edit-education-btn"
              onClick={() => setEditEduOpen(true)}
              className="p-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 transition-colors"
              title="Edit Profile Information"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-slate-200 space-x-6 text-xs sm:text-sm font-semibold">
        <button
          onClick={() => setActiveSubTab('skills')}
          className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeSubTab === 'skills'
              ? 'border-indigo-600 text-indigo-600 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Code className="w-4 h-4" />
          <span>My Skills ({profile.skills.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('projects')}
          className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeSubTab === 'projects'
              ? 'border-indigo-600 text-indigo-600 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Projects ({profile.projects.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('education')}
          className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeSubTab === 'education'
              ? 'border-indigo-600 text-indigo-600 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Education & Bio</span>
        </button>

        <button
          onClick={() => setActiveSubTab('certifications')}
          className={`py-3 border-b-2 transition-colors flex items-center gap-2 ${
            activeSubTab === 'certifications'
              ? 'border-indigo-600 text-indigo-600 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Certifications ({profile.certifications.length})</span>
        </button>
      </div>

      {/* SUB-TAB 1: SKILLS MANAGEMENT */}
      {activeSubTab === 'skills' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recorded Technical Skills</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Every skill includes a verified proficiency and optional project/coursework evidence.
              </p>
            </div>

            <button
              id="add-skill-button"
              onClick={() => setAddSkillOpen(true)}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Skill</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {profile.skills.map((skill) => (
              <div
                key={skill.id}
                className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-indigo-200 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      {skill.category}
                    </span>
                    <button
                      onClick={() => onDeleteSkill(skill.id)}
                      className="p-1 rounded-md text-slate-300 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Remove skill"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h4 className="text-base font-black text-slate-900">{skill.skillName}</h4>

                  <div className="mt-2 flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                        skill.proficiency === 'Expert'
                          ? 'bg-purple-100 text-purple-800'
                          : skill.proficiency === 'Advanced'
                          ? 'bg-emerald-100 text-emerald-800'
                          : skill.proficiency === 'Intermediate'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {skill.proficiency}
                    </span>

                    {skill.yearsExperience && (
                      <span className="text-[11px] text-slate-500 font-medium">
                        {skill.yearsExperience} yrs exp
                      </span>
                    )}
                  </div>
                </div>

                {skill.evidence && (
                  <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-600 flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="italic line-clamp-1">{skill.evidence}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: PROJECTS MANAGEMENT */}
      {activeSubTab === 'projects' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Portfolio & Academic Projects</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Projects directly boost your project relevance score in matching opportunities.
              </p>
            </div>

            <button
              id="add-project-button"
              onClick={() => setAddProjectOpen(true)}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Project</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.projects.map((project) => (
              <div
                key={project.id}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-indigo-200 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-base font-black text-slate-900">{project.title}</h4>
                    <button
                      onClick={() => onDeleteProject(project.id)}
                      className="p-1 rounded-md text-slate-300 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Remove project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mt-1">{project.description}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.skills.map((sk, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-slate-100 text-slate-700"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-3 text-xs">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-slate-700 hover:text-indigo-600 flex items-center gap-1"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Repository</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-indigo-600 hover:underline flex items-center gap-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: EDUCATION & BIO */}
      {activeSubTab === 'education' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Professional Biography
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
              {profile.bio || 'No biography written yet. Click edit to add a brief overview of your academic focus.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Institution</div>
              <div className="text-sm font-bold text-slate-900 mt-1">{profile.college}</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Academic Discipline</div>
              <div className="text-sm font-bold text-slate-900 mt-1">
                {profile.branch}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Cumulative GPA (CGPA)</div>
              <div className="text-sm font-bold text-slate-900 mt-1">
                {profile.cgpa.toFixed(1)} / 10.0
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Preferred Locations</div>
              <div className="text-sm font-bold text-slate-900 mt-1">
                {profile.preferredLocations.join(', ') || 'Remote, All India'}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 sm:col-span-2">
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1.5">Developer Profiles & Links</div>
              <div className="flex flex-wrap items-center gap-3 mt-1">
                {profile.githubUrl ? (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>{profile.githubUrl}</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-500">No GitHub linked</span>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold hover:bg-blue-100 transition-colors"
                  >
                    <Link2 className="w-4 h-4" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3 text-blue-400" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: CERTIFICATIONS */}
      {activeSubTab === 'certifications' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.certifications.map((cert) => (
              <div key={cert.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{cert.name}</h4>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      Issued by {cert.issuingOrg} • {cert.issueDate}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ADD SKILL MODAL */}
      {addSkillOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-1">Add Skill to Profile</h3>
            <p className="text-xs text-slate-500 mb-4">
              Select or type a skill and set your proficiency level.
            </p>

            <form onSubmit={handleSaveSkill} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Skill Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Python, TensorFlow, Docker, PyTorch"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-800 focus:outline-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Category</label>
                <select
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value as SkillCategory)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800 bg-white"
                >
                  <option value="Programming">Programming</option>
                  <option value="AI/ML">AI/ML</option>
                  <option value="Web">Web Development</option>
                  <option value="Data">Data & Databases</option>
                  <option value="Software Engineering">Software Engineering</option>
                  <option value="Cloud/DevOps">Cloud & DevOps</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                  <option value="Electronics/Hardware">Electronics & Hardware</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Proficiency Level</label>
                <select
                  value={newSkillProficiency}
                  onChange={(e) => setNewSkillProficiency(e.target.value as SkillProficiency)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800 bg-white font-medium"
                >
                  <option value="Beginner">Beginner (Basic syntax / coursework)</option>
                  <option value="Intermediate">Intermediate (Built projects with it)</option>
                  <option value="Advanced">Advanced (Extensive project & optimization knowledge)</option>
                  <option value="Expert">Expert (Production architecture & deep mastery)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Evidence / Proof (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g., AI Image Classifier project, Coursera cert"
                  value={newSkillEvidence}
                  onChange={(e) => setNewSkillEvidence(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800 focus:outline-indigo-500"
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddSkillOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-600 font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs"
                >
                  Add Skill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD PROJECT MODAL */}
      {addProjectOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-1">Add Portfolio Project</h3>
            <p className="text-xs text-slate-500 mb-4">
              Share details about what you designed and built.
            </p>

            <form onSubmit={handleSaveProject} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Project Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Real-time Object Detection with YOLO"
                  value={newProjTitle}
                  onChange={(e) => setNewProjTitle(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-800 focus:outline-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Description & Architecture</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Explain what the project does, algorithms used, and outcomes achieved..."
                  value={newProjDesc}
                  onChange={(e) => setNewProjDesc(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800 focus:outline-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Skills / Technologies (comma separated)</label>
                <input
                  type="text"
                  placeholder="Python, PyTorch, OpenCV, Docker"
                  value={newProjSkills}
                  onChange={(e) => setNewProjSkills(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800 focus:outline-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">GitHub Repo URL (Optional)</label>
                <input
                  type="url"
                  placeholder="https://github.com/your-username/repo"
                  value={newProjRepo}
                  onChange={(e) => setNewProjRepo(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800 focus:outline-indigo-500"
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddProjectOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-600 font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT EDUCATION & PROFILE MODAL */}
      {editEduOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <h3 className="text-base font-bold text-slate-900 mb-1">Edit Student Profile Details</h3>
            <p className="text-xs text-slate-500 mb-4">
              Update your name, contact details, and branch preferences.
            </p>

            <form onSubmit={handleSaveEducation} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="student@university.edu"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    placeholder="+91 9876543210"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">CGPA (Optional, out of 10)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  placeholder="e.g. 8.5 (or leave blank)"
                  value={editCgpa}
                  onChange={(e) => setEditCgpa(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Course & Discipline Branch</label>
                <select
                  value={editBranch}
                  onChange={(e) => setEditBranch(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800 bg-white"
                >
                  <option value="CSE">Computer Science & Engineering (CSE)</option>
                  <option value="AI & Data Science">AI, Machine Learning & Data Science</option>
                  <option value="ECE">Electronics & Communication (ECE)</option>
                  <option value="EEE">Electrical & Electronics (EEE)</option>
                  <option value="Mechanical">Mechanical Engineering & Automation</option>
                  <option value="Civil">Civil & Structural Engineering</option>
                  <option value="Biotechnology">Biotechnology & Biomedical</option>
                  <option value="Chemical">Chemical & Process Engineering</option>
                  <option value="MBA / Business">MBA, Business & Finance</option>
                  <option value="Design & UX">UI/UX & Creative Product Design</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">College / University</label>
                <input
                  type="text"
                  value={editCollege}
                  onChange={(e) => setEditCollege(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">GitHub Profile URL</label>
                <input
                  type="url"
                  placeholder="https://github.com/srinivasvoonna458-sys"
                  value={editGithub}
                  onChange={(e) => setEditGithub(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">LinkedIn Profile URL (Optional)</label>
                <input
                  type="url"
                  placeholder="https://linkedin.com/in/username"
                  value={editLinkedin}
                  onChange={(e) => setEditLinkedin(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Bio</label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-800"
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditEduOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-600 font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
