import React, { useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Sparkles,
  Plus,
  Check,
  Layers,
  ChevronRight,
  TrendingUp,
  Award,
  Cpu,
  Wrench,
  Building,
  Dna,
  FlaskConical,
  Briefcase,
  Palette,
  Search,
  ExternalLink
} from 'lucide-react';
import { AcademicCourse, StudentProfile, StudentSkill } from '../types';
import { ALL_ACADEMIC_COURSES } from '../data/coursesData';

interface CourseRoadmapViewProps {
  studentProfile: StudentProfile;
  onAddSkill: (skill: Partial<StudentSkill>) => void;
  onSelectCourse?: (courseId: string) => void;
}

const ICON_MAP: Record<string, any> = {
  Cpu: Cpu,
  Sparkles: Sparkles,
  Layers: Layers,
  Wrench: Wrench,
  Building: Building,
  Dna: Dna,
  FlaskConical: FlaskConical,
  Briefcase: Briefcase,
  Palette: Palette,
  BookOpen: BookOpen
};

export const CourseRoadmapView: React.FC<CourseRoadmapViewProps> = ({
  studentProfile,
  onAddSkill,
  onSelectCourse
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    ALL_ACADEMIC_COURSES.find(c => c.coreBranches.some(b => b.toLowerCase().includes(studentProfile.branch.toLowerCase())))?.id || ALL_ACADEMIC_COURSES[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [addedSkills, setAddedSkills] = useState<Set<string>>(new Set());

  const selectedCourse = ALL_ACADEMIC_COURSES.find(c => c.id === selectedCourseId) || ALL_ACADEMIC_COURSES[0];

  const handleAddCourseSkill = (skill: any) => {
    onAddSkill({
      skillName: skill.skillName,
      category: skill.category,
      proficiency: skill.level === 'Foundation' ? 'Beginner' : 'Intermediate',
      evidence: `Course Syllabus: ${selectedCourse.name}`
    });
    setAddedSkills(prev => new Set(prev).add(skill.skillName));
  };

  const filteredCourses = ALL_ACADEMIC_COURSES.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.coreBranches.some(b => b.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const CourseIcon = ICON_MAP[selectedCourse.icon] || GraduationCap;

  return (
    <div id="course-roadmap-view" className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
            <span>All Engineering & Business Course Roadmaps</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Semester Skill Roadmaps & Domain Syllabi
          </h1>
          <p className="text-slate-300 text-sm mt-2 leading-relaxed">
            Explore industry-aligned competencies and semester-by-semester roadmaps across CSE, AI, ECE, EEE, Mechanical, Civil, Biotechnology, Chemical, MBA, and UI/UX Design.
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Course Directory Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses or branches..."
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
              Select Discipline ({filteredCourses.length})
            </div>

            <div className="space-y-1.5 max-h-[550px] overflow-y-auto pr-1">
              {filteredCourses.map(course => {
                const isSelected = course.id === selectedCourseId;
                const Icon = ICON_MAP[course.icon] || GraduationCap;
                return (
                  <button
                    key={course.id}
                    id={`course-tab-${course.id}`}
                    onClick={() => {
                      setSelectedCourseId(course.id);
                      if (onSelectCourse) onSelectCourse(course.id);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-50/90 border-indigo-200 text-indigo-950 shadow-xs font-semibold'
                        : 'bg-slate-50/60 hover:bg-slate-100 border-slate-100 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <div className="text-xs font-bold truncate">{course.name}</div>
                        <div className="text-[10px] text-slate-400">{course.code} • {course.category}</div>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Course Details & Semester Timeline */}
        <div className="lg:col-span-8 space-y-6">
          {/* Selected Course Header Banner */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-100 shrink-0">
                  <CourseIcon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900">{selectedCourse.name}</h2>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {selectedCourse.code}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      Degrees: {selectedCourse.degrees.join(', ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedCourse.description}
            </p>

            {/* In-Demand Industry Roles */}
            <div className="pt-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                In-Demand Career Paths:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedCourse.inDemandRoles.map(role => (
                  <span
                    key={role}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium text-xs border border-slate-200"
                  >
                    🎯 {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Recommended Skills Matrix with One-Click Profile Add */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Industry Recommended Skills ({selectedCourse.recommendedSkills.length})</span>
              </h3>
              <span className="text-xs text-slate-400">Click "+ Add" to save to your profile</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedCourse.recommendedSkills.map((skill, idx) => {
                const isAdded = addedSkills.has(skill.skillName) || studentProfile.skills.some(s => s.skillName.toLowerCase() === skill.skillName.toLowerCase());
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-white hover:border-slate-200 transition-all flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-xs text-slate-900">{skill.skillName}</span>
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          skill.priority === 'High' ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">{skill.description}</p>
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                      <span className="text-[10px] text-slate-400">{skill.category}</span>
                      <button
                        onClick={() => handleAddCourseSkill(skill)}
                        disabled={isAdded}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                          isAdded
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-700" />
                            <span>In Profile</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" />
                            <span>Add Skill</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Semester-by-Semester Roadmap Timeline */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              <span>Semester-by-Semester Progression Roadmap</span>
            </h3>

            <div className="space-y-4">
              {selectedCourse.roadmap.map((stage, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-100 transition-colors space-y-2 relative"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-extrabold text-xs text-indigo-950">
                      {stage.stage}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-800 w-fit">
                      {stage.semesterRange}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600">{stage.focus}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {stage.keySkills.map(k => (
                      <span
                        key={k}
                        className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-indigo-700 font-semibold text-[10px]"
                      >
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
