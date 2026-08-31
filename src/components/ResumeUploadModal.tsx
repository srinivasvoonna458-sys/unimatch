import React, { useState } from 'react';
import {
  X,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { StudentSkill, SkillProficiency } from '../types';

interface ResumeUploadModalProps {
  onClose: () => void;
  onConfirmImport: (extractedSkills: string[], extractedEducation: any, extractedProjects: any[]) => void;
}

export const ResumeUploadModal: React.FC<ResumeUploadModalProps> = ({
  onClose,
  onConfirmImport
}) => {
  const [step, setStep] = useState<'upload' | 'analyzing' | 'review'>('upload');
  const [fileName, setFileName] = useState<string>('Srinivas_Resume_AI.pdf');
  const [pastedText, setPastedText] = useState<string>('');
  const [extractedSkills, setExtractedSkills] = useState<{ name: string; checked: boolean }[]>([]);
  const [extractedEdu, setExtractedEdu] = useState<any>(null);
  const [extractedProjects, setExtractedProjects] = useState<any[]>([]);

  const handleSimulateAnalysis = async () => {
    setStep('analyzing');
    try {
      const res = await fetch('/api/resume/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: fileName,
          resumeText: pastedText
        })
      });
      const data = await res.json();
      const skillsFound: string[] = data.extractedData?.skillsFound || [
        'Python',
        'Machine Learning',
        'PyTorch',
        'C++',
        'SQL',
        'Git',
        'Docker',
        'Computer Vision'
      ];

      setExtractedSkills(skillsFound.map(name => ({ name, checked: true })));
      setExtractedEdu(data.extractedData?.education || {
        degree: 'B.Tech Computer Science',
        college: 'Apex Institute of Engineering & Technology',
        cgpa: 8.2,
        semester: 4
      });
      setExtractedProjects(data.extractedData?.projectsFound || []);
      setStep('review');
    } catch (err) {
      setStep('review');
    }
  };

  const handleToggleSkill = (index: number) => {
    const next = [...extractedSkills];
    next[index].checked = !next[index].checked;
    setExtractedSkills(next);
  };

  const handleAcceptAll = () => {
    const approvedSkills = extractedSkills.filter(s => s.checked).map(s => s.name);
    onConfirmImport(approvedSkills, extractedEdu, extractedProjects);
    onClose();
  };

  return (
    <div
      id="resume-upload-overlay"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="resume-upload-modal"
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Opportunity Matcher</span>
          </div>

          <h2 className="text-xl font-black text-white">Smart Resume Extraction</h2>
          <p className="text-xs text-slate-300 mt-1">
            Extract your technical skills, projects, and education to automatically generate opportunity matches.
          </p>
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {step === 'upload' && (
            <div className="space-y-6">
              {/* Drag & Drop Upload Zone */}
              <div
                onClick={handleSimulateAnalysis}
                className="border-2 border-dashed border-indigo-200 hover:border-indigo-500 rounded-3xl p-8 text-center bg-indigo-50/40 hover:bg-indigo-50/80 transition-all cursor-pointer group"
              >
                <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto mb-3 shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
                  <Upload className="w-7 h-7" />
                </div>
                <div className="font-bold text-slate-900 text-sm">
                  Click to Upload Resume (PDF / DOCX)
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Supports standard resume formats up to 10MB
                </div>
              </div>

              {/* Or paste resume text */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Or Paste Resume Text
                </div>
                <textarea
                  rows={4}
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste work experience, projects, tools, and education text here..."
                  className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end">
                <button
                  id="parse-resume-now-btn"
                  onClick={handleSimulateAnalysis}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 transition-all flex items-center gap-2"
                >
                  <span>Extract Profile Information</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 'analyzing' && (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <div className="font-bold text-slate-900 text-base">
                Analyzing Resume Structure...
              </div>
              <div className="text-xs text-slate-500 max-w-sm mx-auto">
                Parsing technical skills, matching against UniMatch Global Skills Library, and calculating project domains.
              </div>
            </div>
          )}

          {step === 'review' && (
            <div className="space-y-6">
              <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                    Information Found (Review Before Adding)
                  </h4>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    "Review extracted skills below. Uncheck any items you do not wish to record."
                  </p>
                </div>
              </div>

              {/* Extracted Skills Checklist */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Extracted Technical Skills ({extractedSkills.filter(s => s.checked).length} selected)
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {extractedSkills.map((sk, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleToggleSkill(idx)}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                        sk.checked
                          ? 'bg-indigo-50/80 border-indigo-300 text-indigo-900 shadow-2xs'
                          : 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2
                          className={`w-4 h-4 ${sk.checked ? 'text-indigo-600' : 'text-slate-300'}`}
                        />
                        <span>{sk.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Extracted Projects preview */}
              {extractedProjects.length > 0 && (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Extracted Projects
                  </h4>
                  {extractedProjects.map((p, i) => (
                    <div key={i} className="text-xs">
                      <div className="font-bold text-slate-900">{p.title}</div>
                      <div className="text-slate-600 mt-0.5">{p.description}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {step === 'review' && (
          <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
            <button
              onClick={() => setStep('upload')}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              Back
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                id="accept-resume-data-btn"
                onClick={handleAcceptAll}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 transition-all flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Accept & Update Profile</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
