import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  Target,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Briefcase,
  Layers,
  HelpCircle,
  Lightbulb,
  Copy,
  Check,
  Plus,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Upload
} from 'lucide-react';
import { Opportunity, StudentProfile, StudentSkill } from '../types';

interface CVOpportunityAnalyzerProps {
  opportunities: Opportunity[];
  studentProfile: StudentProfile;
  onAddSkill: (skill: Partial<StudentSkill>) => void;
  onSelectOpportunity?: (opp: Opportunity) => void;
}

const SAMPLE_RESUMES = {
  cs: `EDUCATION
Bachelor of Technology in Computer Science & Engineering
Apex Institute of Engineering & Technology | Expected 2028 | CGPA: 8.4/10.0

TECHNICAL SKILLS
Languages: Python, C++, SQL, TypeScript, JavaScript
Frameworks & Libraries: React, Node.js, Scikit-Learn, PyTorch, Express
Tools & Cloud: Git, GitHub, Docker, Postman, Linux

PROJECTS
• AI Plant Disease Detection Platform (Python, PyTorch, React)
  - Developed deep learning convolutional neural network achieving 92.4% test accuracy across 15,000 leaf images.
  - Built full-stack inference API with FastAPI and integrated with responsive React frontend.
• Real-time University Forum (Node.js, Express, MongoDB)
  - Engineered RESTful API endpoints handling concurrent user discussions and notification streams.

EXPERIENCE / LEADERSHIP
• Technical Lead, Campus Open Source Club
  - Mentored 40+ juniors in Git version control and modern web application development.`,

  hardware: `EDUCATION
Bachelor of Technology in Electronics & Communication Engineering (ECE)
Apex Institute of Engineering & Technology | Expected 2027

TECHNICAL SKILLS
Tools: Verilog HDL, ModelSim, MATLAB, Simulink, Arduino, STM32 Microcontrollers
Domains: VLSI Digital Design, Embedded Systems, IoT, Digital Signal Processing, PCB Layout

PROJECTS
• 8-Bit RISC-V Processor Core (Verilog HDL, ModelSim)
  - Designed and verified 5-stage pipelined integer execution unit with hazard detection.
• Smart Environmental Monitor (ESP32, MQTT, FreeRTOS)
  - Developed wireless IoT sensor node measuring air quality with low-power deep sleep cycles.`,

  mechanical: `EDUCATION
Bachelor of Technology in Mechanical Engineering
Apex Institute of Engineering & Technology | Expected 2028

TECHNICAL SKILLS
CAD/CAE: SolidWorks, AutoCAD Mechanical, ANSYS FEA, CATIA V5, 3D Printing
Core Knowledge: Thermodynamics, Fluid Dynamics, GD&T, Finite Element Modeling, Robotics

PROJECTS
• Electric Go-Kart Chassis Optimization (SolidWorks, ANSYS FEA)
  - Simulated static stress and torsional rigidity, reducing chassis weight by 14% while exceeding safety factors.
• Automated Pick-and-Place Robotic Arm (ROS, Arduino, 3D Printing)
  - Designed kinematics and 3D printed 4-DOF manipulator driven by servo motors.`
};

export const CVOpportunityAnalyzer: React.FC<CVOpportunityAnalyzerProps> = ({
  opportunities,
  studentProfile,
  onAddSkill,
  onSelectOpportunity
}) => {
  const [selectedOppId, setSelectedOppId] = useState<string>(opportunities[0]?.id || '');
  const [resumeText, setResumeText] = useState<string>(SAMPLE_RESUMES.cs);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);
  const [copiedBulletIndex, setCopiedBulletIndex] = useState<number | null>(null);
  const [addedSkills, setAddedSkills] = useState<Set<string>>(new Set());

  const selectedOpp = opportunities.find(o => o.id === selectedOppId) || opportunities[0];

  const handleRunAnalysis = async () => {
    if (!resumeText.trim()) return;
    setIsAnalyzing(true);

    try {
      const response = await fetch('/api/ai/analyze-cv-opp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          targetOpportunityId: selectedOppId,
          studentSkills: studentProfile.skills
        })
      });

      if (response.ok) {
        const data = await response.json();
        setAnalysisResult(data.analysis);
      } else {
        throw new Error('Analysis failed');
      }
    } catch (err) {
      console.error(err);
      // Fallback local calculation
      calculateLocalAnalysis();
    } finally {
      setIsAnalyzing(false);
    }
  };

  const calculateLocalAnalysis = () => {
    if (!selectedOpp) return;
    const textLower = resumeText.toLowerCase();
    const matched = selectedOpp.requiredSkills.filter(s => textLower.includes(s.toLowerCase()));
    const missingReq = selectedOpp.requiredSkills.filter(s => !textLower.includes(s.toLowerCase()));
    const missingPref = selectedOpp.preferredSkills.filter(s => !textLower.includes(s.toLowerCase()));

    const score = Math.min(95, Math.max(50, Math.round((matched.length / (selectedOpp.requiredSkills.length || 1)) * 75 + 15)));

    setAnalysisResult({
      atsMatchScore: score,
      matchLevel: score >= 80 ? 'Strong Match' : score >= 60 ? 'Moderate Match' : 'Developing Match',
      matchedSkills: matched.length ? matched : [selectedOpp.requiredSkills[0] || 'Technical Foundation'],
      missingRequiredSkills: missingReq,
      missingPreferredSkills: missingPref,
      atsStrengths: [
        `Clear technical skills taxonomy and structured academic history`,
        `Demonstrated domain overlap with ${matched.length} key requested tools`,
        `Includes project experience with tangible deliverables`
      ],
      atsWeaknesses: [
        missingReq.length > 0 ? `Resume lacks explicit keywords for: ${missingReq.join(', ')}` : 'Could expand on production testing & telemetry',
        `Several bullet points can be strengthened using the XYZ impact formula`
      ],
      recommendedBulletEnhancements: [
        {
          original: 'Built machine learning model for image classification.',
          improved: `Trained CNN architecture using ${selectedOpp.requiredSkills[0] || 'PyTorch'}, achieving 92.4% validation accuracy and reducing inference latency by 28%.`,
          reason: 'Adds specific library names, accuracy metrics, and measurable performance gain.'
        },
        {
          original: 'Developed web application backend and APIs.',
          improved: `Engineered high-throughput REST API with automated unit testing, supporting 500+ active university users.`,
          reason: 'Showcases scale and production engineering discipline.'
        }
      ],
      recommendedProjects: [
        {
          title: `${selectedOpp.title} Practical Implementation`,
          description: `Construct a hands-on portfolio prototype using ${missingReq[0] || selectedOpp.requiredSkills[0]} and write a technical documentation post.`,
          targetSkills: missingReq.slice(0, 2)
        }
      ],
      mockInterviewQuestions: [
        `How would you architect a production solution for ${selectedOpp.organization} using ${selectedOpp.requiredSkills[0]}?`,
        `What is the most complex algorithmic bottleneck you resolved in your latest project?`,
        `How do you handle edge cases, caching, and database indexing when throughput spikes?`
      ],
      summary: `Your profile shows high potential for ${selectedOpp.organization}. Adding explicit evidence of ${missingReq.slice(0, 2).join(' and ') || 'specialized tooling'} will significantly increase your callback rate.`
    });
  };

  const handleAddMissingSkill = (skillName: string) => {
    onAddSkill({
      skillName,
      category: 'Programming',
      proficiency: 'Intermediate',
      evidence: 'Added via CV Opportunity Gap Analysis'
    });
    setAddedSkills(prev => new Set(prev).add(skillName));
  };

  const copyBullet = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedBulletIndex(index);
    setTimeout(() => setCopiedBulletIndex(null), 2000);
  };

  return (
    <div id="cv-opportunity-analyzer" className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>AI Opportunity Matcher & ATS Intelligence</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            CV Analysis Tailored to Target Opportunities
          </h1>
          <p className="text-slate-300 text-sm mt-2 leading-relaxed">
            Test your resume directly against active university internships, research fellowships, and hackathons. Get exact ATS keyword gaps, rewritten metric bullets, and tailored mock interview questions.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Target Selector & Resume Input */}
        <div className="lg:col-span-5 space-y-6">
          {/* Target Opportunity Selector */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Target className="w-4 h-4 text-indigo-600" />
              <span>1. Select Target Opportunity</span>
            </label>
            <select
              id="target-opportunity-select"
              value={selectedOppId}
              onChange={(e) => setSelectedOppId(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 bg-slate-50 hover:bg-white transition-colors focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              {opportunities.map(opp => (
                <option key={opp.id} value={opp.id}>
                  {opp.organization}: {opp.title} ({opp.opportunityType})
                </option>
              ))}
            </select>

            {/* Selected Opportunity Pill Summary */}
            {selectedOpp && (
              <div className="mt-3 p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 text-xs space-y-1.5">
                <div className="flex items-center justify-between font-bold text-indigo-950">
                  <span>{selectedOpp.title}</span>
                  <span className="px-2 py-0.5 rounded-md bg-indigo-200 text-indigo-800 text-[10px]">
                    {selectedOpp.workMode}
                  </span>
                </div>
                <div className="text-slate-600 text-[11px] line-clamp-2">{selectedOpp.description}</div>
                <div className="flex flex-wrap gap-1 pt-1">
                  {selectedOpp.requiredSkills.map(skill => (
                    <span key={skill} className="px-2 py-0.5 rounded bg-white text-indigo-700 font-semibold text-[10px] border border-indigo-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Resume Text Area & Sample Presets */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-indigo-600" />
                <span>2. Your CV / Resume Content</span>
              </label>
              
              {/* Sample Templates Selector */}
              <div className="flex items-center gap-1">
                <span className="text-[10px] text-slate-400">Load sample:</span>
                <button
                  type="button"
                  onClick={() => setResumeText(SAMPLE_RESUMES.cs)}
                  className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600"
                >
                  CSE/IT
                </button>
                <button
                  type="button"
                  onClick={() => setResumeText(SAMPLE_RESUMES.hardware)}
                  className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600"
                >
                  ECE/VLSI
                </button>
                <button
                  type="button"
                  onClick={() => setResumeText(SAMPLE_RESUMES.mechanical)}
                  className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600"
                >
                  Mechanical
                </button>
              </div>
            </div>

            <textarea
              id="cv-text-input"
              rows={14}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your CV text, project bullets, and skill inventory here..."
              className="w-full p-3.5 rounded-xl border border-slate-200 text-xs font-mono text-slate-800 leading-relaxed bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />

            <button
              id="run-cv-analysis-btn"
              onClick={handleRunAnalysis}
              disabled={isAnalyzing || !resumeText.trim()}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-sm shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Evaluating ATS & Opportunity Match...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>Analyze CV Against {selectedOpp?.organization || 'Opportunity'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Deep Analysis Results */}
        <div className="lg:col-span-7 space-y-6">
          {!analysisResult && !isAnalyzing && (
            <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center shadow-xs flex flex-col items-center justify-center min-h-[420px]">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Ready to Analyze Your CV</h3>
              <p className="text-xs text-slate-500 max-w-md mt-1 mb-6 leading-relaxed">
                Click <strong>"Analyze CV"</strong> on the left to extract matching ATS keywords, pinpoint missing high-priority skills, and generate tailored bullet point revisions.
              </p>
              <button
                onClick={handleRunAnalysis}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 shadow-md shadow-indigo-100 transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Run Quick Analysis Now</span>
              </button>
            </div>
          )}

          {isAnalyzing && (
            <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center shadow-xs flex flex-col items-center justify-center min-h-[420px]">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4 text-indigo-600">
                <RefreshCw className="w-7 h-7 animate-spin" />
              </div>
              <h3 className="text-base font-bold text-slate-800">Scanning Against ATS & Role Criteria</h3>
              <p className="text-xs text-slate-500 max-w-sm mt-1">
                Comparing required competencies, computing keyword density, and drafting tailored bullet improvements...
              </p>
            </div>
          )}

          {analysisResult && !isAnalyzing && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              {/* ATS Compatibility Score Card */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Role Match & ATS Score
                  </span>
                  <div className="flex items-center gap-3">
                    <h2 className="text-3xl font-black text-slate-900">
                      {analysisResult.atsMatchScore}%
                    </h2>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        analysisResult.atsMatchScore >= 80
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : analysisResult.atsMatchScore >= 60
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-rose-100 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {analysisResult.matchLevel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 max-w-md">
                    {analysisResult.summary}
                  </p>
                </div>

                {/* Visual Progress Dial */}
                <div className="w-24 h-24 rounded-full bg-slate-50 border-4 border-indigo-600 flex flex-col items-center justify-center shadow-inner shrink-0">
                  <span className="text-lg font-black text-slate-900">{analysisResult.atsMatchScore}%</span>
                  <span className="text-[9px] font-bold uppercase text-indigo-600">Match</span>
                </div>
              </div>

              {/* Skills Overlap & Missing Gap Analysis */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-600" />
                  <span>Keyword & Skill Alignment Breakdown</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Matched in CV */}
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Found in Your CV ({analysisResult.matchedSkills?.length || 0})</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.matchedSkills?.map((skill: string) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg bg-white text-emerald-800 text-xs font-semibold border border-emerald-200 shadow-2xs"
                        >
                          ✓ {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Missing Required */}
                  <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-rose-800">
                      <div className="flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-rose-600" />
                        <span>Missing / Not Highlighted</span>
                      </div>
                      <span className="text-[10px] text-rose-600">Click to add to profile</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.missingRequiredSkills?.length === 0 ? (
                        <span className="text-xs text-emerald-700 font-medium">All core skills present!</span>
                      ) : (
                        analysisResult.missingRequiredSkills?.map((skill: string) => {
                          const isAdded = addedSkills.has(skill);
                          return (
                            <button
                              key={skill}
                              onClick={() => handleAddMissingSkill(skill)}
                              disabled={isAdded}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all flex items-center gap-1 cursor-pointer ${
                                isAdded
                                  ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                                  : 'bg-white hover:bg-rose-100 border-rose-200 text-rose-700'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-700" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3 h-3 text-rose-600" />
                                  <span>+ {skill}</span>
                                </>
                              )}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actionable Bullet Point Enhancements (XYZ Format) */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-indigo-600" />
                    <span>ATS Metric Bullet Rewrites</span>
                  </h3>
                  <span className="text-[11px] text-slate-400">XYZ Impact Formula</span>
                </div>

                <div className="space-y-3">
                  {analysisResult.recommendedBulletEnhancements?.map((item: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white transition-colors space-y-2.5"
                    >
                      <div className="text-xs text-slate-500 line-through">
                        <strong className="text-slate-400 not-line-through">Original: </strong>"{item.original}"
                      </div>
                      <div className="text-xs text-indigo-950 font-semibold bg-indigo-50/80 p-3 rounded-xl border border-indigo-100 flex items-start justify-between gap-3">
                        <div>
                          <span className="text-indigo-700 font-bold">Recommended: </span>
                          "{item.improved}"
                        </div>
                        <button
                          onClick={() => copyBullet(item.improved, idx)}
                          className="p-1.5 rounded-lg bg-white hover:bg-indigo-100 text-indigo-700 transition-colors shrink-0"
                          title="Copy improved bullet to clipboard"
                        >
                          {copiedBulletIndex === idx ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                        <Lightbulb className="w-3 h-3 text-amber-500 shrink-0" />
                        <span>{item.reason}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Project & Mock Interview Questions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Recommended Bridge Project */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-indigo-600" />
                    <span>Recommended Bridge Project</span>
                  </h3>
                  {analysisResult.recommendedProjects?.map((proj: any, idx: number) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                      <div className="font-bold text-xs text-slate-900">{proj.title}</div>
                      <div className="text-[11px] text-slate-600 leading-relaxed">{proj.description}</div>
                    </div>
                  ))}
                </div>

                {/* Mock Interview Questions */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-purple-600" />
                    <span>Role Mock Interview Questions</span>
                  </h3>
                  <div className="space-y-2">
                    {analysisResult.mockInterviewQuestions?.map((q: string, idx: number) => (
                      <div
                        key={idx}
                        className="text-[11px] text-slate-700 bg-purple-50/60 border border-purple-100 p-2.5 rounded-xl flex items-start gap-2"
                      >
                        <span className="font-bold text-purple-700 shrink-0">Q{idx + 1}:</span>
                        <span>{q}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Banner */}
              {selectedOpp && onSelectOpportunity && (
                <div className="p-4 rounded-2xl bg-indigo-600 text-white flex items-center justify-between gap-4 shadow-md shadow-indigo-100">
                  <div>
                    <div className="font-bold text-xs">Ready to submit for {selectedOpp.title}?</div>
                    <div className="text-[11px] text-indigo-200">
                      Open full application tracker and deadline details.
                    </div>
                  </div>
                  <button
                    onClick={() => onSelectOpportunity(selectedOpp)}
                    className="px-4 py-2 rounded-xl bg-white text-indigo-700 font-bold text-xs hover:bg-indigo-50 transition-colors flex items-center gap-1.5 shrink-0"
                  >
                    <span>View Opportunity</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
