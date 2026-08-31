import React, { useState } from 'react';
import {
  User,
  Phone,
  Mail,
  Lock,
  Sparkles,
  CheckCircle2,
  X,
  ArrowRight,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';
import { StudentProfile } from '../types';

interface StudentAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (profile: Partial<StudentProfile>) => void;
}

export const StudentAuthModal: React.FC<StudentAuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess
}) => {
  const [authMode, setAuthMode] = useState<'mobile' | 'email'>('mobile');
  const [isRegister, setIsRegister] = useState<boolean>(false);
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [branch, setBranch] = useState('CSE');
  const [semester, setSemester] = useState('4');
  const [college, setCollege] = useState('Apex Institute of Engineering & Technology');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'mobile' && !mobileNumber.trim()) return;
    if (authMode === 'email' && !email.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
      setOtp('7382'); // Preset demo OTP for instant user testing
    }, 600);
  };

  const handleVerifyAndLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const studentName = name.trim() || (authMode === 'mobile' ? `Student (${mobileNumber.slice(-4)})` : email.split('@')[0]);

      onLoginSuccess({
        name: studentName,
        email: email.trim() || `${studentName.toLowerCase().replace(/\s+/g, '')}@university.edu`,
        phone: mobileNumber.trim() || '+91 9876543210',
        branch: branch,
        semester: parseInt(semester) || 4,
        college: college.trim() || 'Apex Institute of Engineering & Technology',
        cgpa: 0 // Optional / unforced
      });
      onClose();
    }, 500);
  };

  const handleQuickDemoLogin = (demoName: string, demoBranch: string) => {
    onLoginSuccess({
      name: demoName,
      branch: demoBranch,
      email: `${demoName.toLowerCase().replace(/\s+/g, '')}@apex.edu`,
      phone: '+91 9876543210',
      semester: 4,
      college: 'Apex Institute of Engineering & Technology'
    });
    onClose();
  };

  return (
    <div
      id="student-auth-modal-overlay"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
    >
      <div
        id="student-auth-modal-card"
        className="bg-white w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden"
      >
        <button
          id="close-auth-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center shadow-md shadow-indigo-100 text-white">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-900">Student Account Login</h2>
            <p className="text-xs text-slate-500 font-medium">100% Free • Personalized Opportunity Intelligence</p>
          </div>
        </div>

        {/* Auth Method Selector */}
        <div className="flex p-1 bg-slate-100 rounded-xl mb-5 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setAuthMode('mobile');
              setOtpSent(false);
            }}
            className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              authMode === 'mobile' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Mobile Number</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAuthMode('email');
              setOtpSent(false);
            }}
            className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              authMode === 'email' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email Address</span>
          </button>
        </div>

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Your Full Name</label>
              <input
                type="text"
                required
                placeholder="Enter your name (e.g. Alex Kumar)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {authMode === 'mobile' ? (
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Mobile Number</label>
                <div className="flex gap-2">
                  <span className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 font-bold text-xs">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="98765 43210"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="flex-1 p-3 rounded-xl border border-slate-300 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="block font-semibold text-slate-700 mb-1">University / Personal Email</label>
                <input
                  type="email"
                  required
                  placeholder="student@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Branch</label>
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
                >
                  <option value="CSE">CSE</option>
                  <option value="AI & Data Science">AI & Data Science</option>
                  <option value="ECE">ECE</option>
                  <option value="EEE">EEE</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="Civil">Civil</option>
                  <option value="Biotechnology">Biotechnology</option>
                  <option value="Chemical">Chemical</option>
                  <option value="MBA / Business">MBA / BBA</option>
                  <option value="Design & UX">Design & UX</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Semester</label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                    <option key={sem} value={sem.toString()}>Semester {sem}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              id="send-auth-otp-btn"
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-100 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {loading ? (
                <span>Sending Secure Verification Code...</span>
              ) : (
                <>
                  <span>Continue with {authMode === 'mobile' ? 'Mobile OTP' : 'Email Code'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyAndLogin} className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Verification code sent to <strong>{authMode === 'mobile' ? `+91 ${mobileNumber}` : email}</strong>
              </span>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Enter 4-Digit OTP</label>
              <input
                type="text"
                maxLength={6}
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="7382"
                className="w-full p-3 rounded-xl border border-slate-300 text-center tracking-widest text-lg font-bold text-slate-900 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
              <span className="text-[10px] text-slate-400 text-center block mt-1">
                Demo code autofilled (7382) for instant free access
              </span>
            </div>

            <button
              id="verify-login-btn"
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-xs shadow-md shadow-indigo-100 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <span>Verifying...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify & Enter Dashboard</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setOtpSent(false)}
              className="w-full text-center text-xs font-semibold text-indigo-600 hover:underline pt-1 cursor-pointer"
            >
              Edit number or details
            </button>
          </form>
        )}

        {/* 1-Click Fast Switch Demo Logins */}
        <div className="mt-6 pt-4 border-t border-slate-100">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
            Or quick login with custom profile:
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('Aarav Patel', 'CSE')}
              className="p-2 rounded-xl bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 border border-slate-200 text-left transition-all text-[11px] cursor-pointer"
            >
              <div className="font-bold text-slate-800">Aarav Patel</div>
              <div className="text-[10px] text-slate-400">CSE • Sem 4</div>
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('Pooja Nair', 'ECE')}
              className="p-2 rounded-xl bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 border border-slate-200 text-left transition-all text-[11px] cursor-pointer"
            >
              <div className="font-bold text-slate-800">Pooja Nair</div>
              <div className="text-[10px] text-slate-400">ECE • Sem 6</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
