import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Bell,
  UserCheck,
  Shield,
  GraduationCap,
  Briefcase,
  Layers,
  FileText,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  Menu,
  X,
  Compass,
  BarChart3,
  Clock,
  Bot,
  LogIn,
  BookOpen,
  Code
} from 'lucide-react';
import { User, NotificationItem, UserRole } from '../types';

interface NavbarProps {
  currentUser?: User | null;
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
  currentView?: string;
  onNavigate?: (view: any) => void;
  userRole?: 'student' | 'admin' | 'university';
  onRoleChange?: (role: 'student' | 'admin' | 'university') => void;
  onSwitchRole?: (role: UserRole) => void;
  notifications?: NotificationItem[];
  onOpenNotifications?: () => void;
  onOpenAuthModal?: () => void;
  onOpenAIChat?: () => void;
  studentName?: string;
  savedCount?: number;
  appliedCount?: number;
  urgentCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  activeTab,
  setActiveTab,
  currentView,
  onNavigate,
  userRole = 'student',
  onRoleChange,
  onSwitchRole,
  notifications = [],
  onOpenNotifications,
  onOpenAuthModal,
  onOpenAIChat,
  studentName = 'Student',
  savedCount = 0,
  appliedCount = 0,
  urgentCount = 0
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [localNotifications, setLocalNotifications] = useState<NotificationItem[]>([]);

  // Fetch or sync notifications safely
  useEffect(() => {
    if (notifications && notifications.length > 0) {
      setLocalNotifications(notifications);
    } else {
      fetch('/api/notifications')
        .then(res => (res.ok ? res.json() : []))
        .then(data => {
          if (Array.isArray(data)) setLocalNotifications(data);
        })
        .catch(() => setLocalNotifications([]));
    }
  }, [notifications]);

  const active = currentView || activeTab || 'dashboard';
  const handleNav = (tabId: string) => {
    if (onNavigate) onNavigate(tabId);
    if (setActiveTab) setActiveTab(tabId);
  };

  const handleRoleSelect = (role: 'student' | 'admin' | 'university') => {
    if (onRoleChange) onRoleChange(role);
    if (onSwitchRole) onSwitchRole(role);
    fetch('/api/auth/switch-demo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role })
    }).catch(console.error);
    setRoleDropdownOpen(false);
  };

  const currentActiveRole = userRole || currentUser?.role || 'student';
  const notifList = localNotifications.length > 0 ? localNotifications : (notifications || []);
  const unreadCount = (notifList || []).filter(n => !n?.isRead).length;

  const handleMarkAsRead = async (notifId: string) => {
    try {
      await fetch(`/api/notifications/${notifId}/read`, { method: 'POST' });
      setLocalNotifications(prev =>
        prev.map(n => (n.id === notifId ? { ...n, isRead: true } : n))
      );
    } catch (e) {
      console.error(e);
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'For You', icon: Sparkles, badge: urgentCount > 0 ? `${urgentCount} Urgent` : null },
    { id: 'opportunities', label: 'Opportunities', icon: Compass, badge: null },
    { id: 'languages-hub', label: 'Languages Hub', icon: Code, badge: '20+ Tech' },
    { id: 'cv-analyzer', label: 'CV Analysis', icon: FileText, badge: 'AI' },
    { id: 'course-roadmaps', label: 'Course Roadmaps', icon: BookOpen, badge: 'All Branches' },
    { id: 'career-analyzer', label: 'Career Analyzer', icon: Layers, badge: null },
    { id: 'tracker', label: 'Tracker', icon: CheckCircle2, badge: appliedCount > 0 ? appliedCount : null },
    { id: 'profile', label: 'My Profile', icon: FileText, badge: null }
  ];

  if (currentActiveRole === 'admin') {
    navItems.push({ id: 'admin', label: 'Admin Console', icon: Shield, badge: 'Admin' });
  }

  if (currentActiveRole === 'university' || currentActiveRole === 'admin') {
    navItems.push({ id: 'university', label: 'University Intel', icon: BarChart3, badge: 'Analytics' });
  }

  return (
    <header id="unimatch-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Top Tagline Notification Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>
          <strong>UNIMATCH:</strong> "Don't search for every opportunity. Let UniMatch find the right ones for you."
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Platform Name */}
          <div className="flex items-center gap-3">
            <button
              id="logo-brand-btn"
              onClick={() => handleNav('dashboard')}
              className="flex items-center gap-2.5 text-left group focus:outline-none cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center shadow-md shadow-indigo-100 group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 bg-clip-text text-transparent font-sans">
                  UniMatch
                </span>
                <span className="block text-[10px] uppercase tracking-wider font-semibold text-indigo-600 -mt-1">
                  Opportunity Intelligence
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNav(item.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'text-indigo-600 bg-indigo-50/90 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-indigo-100 text-indigo-700">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls: Role Switcher & Notifications & Avatar */}
          <div className="flex items-center gap-2.5">
            {/* Notification Bell */}
            <div className="relative">
              <button
                id="notifications-toggle-btn"
                onClick={() => {
                  if (onOpenNotifications) onOpenNotifications();
                  setNotificationsOpen(!notificationsOpen);
                }}
                className="relative p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors focus:outline-none cursor-pointer"
                title="View deadline and opportunity notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 text-[10px] font-bold rounded-full bg-rose-500 text-white flex items-center justify-center ring-2 ring-white animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div
                  id="notifications-popup-menu"
                  className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 py-3 px-3 z-50 animate-in fade-in slide-in-from-top-2"
                >
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 px-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Opportunity Alerts ({unreadCount} new)</span>
                    </div>
                    <span className="text-[10px] text-slate-400">Real-time updates</span>
                  </div>

                  <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
                    {notifList.length === 0 ? (
                      <div className="py-6 text-center text-xs text-slate-400">
                        No notifications at this time.
                      </div>
                    ) : (
                      notifList.map(notif => (
                        <div
                          key={notif.id}
                          onClick={() => {
                            handleMarkAsRead(notif.id);
                            if (notif.opportunityId) {
                              handleNav('opportunities');
                            }
                            setNotificationsOpen(false);
                          }}
                          className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                            notif.isRead
                              ? 'bg-slate-50 border-slate-100 text-slate-500'
                              : 'bg-indigo-50/70 border-indigo-100 text-slate-800 font-medium'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="font-semibold text-slate-900">{notif.title}</div>
                            <span className="text-[10px] text-slate-400 whitespace-nowrap">
                              {new Date(notif.timestamp || Date.now()).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-600 mt-1">{notif.message}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Ask AI Chat Button */}
            {onOpenAIChat && (
              <button
                id="navbar-ai-assistant-btn"
                onClick={onOpenAIChat}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white text-xs font-bold shadow-md shadow-indigo-100 transition-all cursor-pointer"
                title="Open AI Career & Query Assistant"
              >
                <Bot className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Ask AI</span>
              </button>
            )}

            {/* Student Auth / Login Button */}
            {onOpenAuthModal && (
              <button
                id="student-login-trigger-btn"
                onClick={onOpenAuthModal}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 hover:border-indigo-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-all cursor-pointer"
                title="Login with Mobile or Email"
              >
                <LogIn className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden md:inline">{studentName ? studentName.split(' ')[0] : 'Account'}</span>
              </button>
            )}

            {/* Role Switcher Pill */}
            <div className="relative">
              <button
                id="role-switch-dropdown-btn"
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-white text-xs font-medium text-slate-700 transition-all shadow-xs cursor-pointer"
              >
                {currentActiveRole === 'admin' ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    <Shield className="w-3.5 h-3.5 text-purple-600" />
                    <span>Admin</span>
                  </>
                ) : currentActiveRole === 'university' ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                    <span>University</span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Student</span>
                  </>
                )}
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {roleDropdownOpen && (
                <div
                  id="role-switch-menu"
                  className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 z-50 animate-in fade-in slide-in-from-top-1"
                >
                  <div className="px-3 py-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    Switch Active Role
                  </div>
                  <button
                    id="switch-to-student-btn"
                    onClick={() => handleRoleSelect('student')}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center gap-2.5 hover:bg-slate-50 transition-colors cursor-pointer ${
                      currentActiveRole === 'student' ? 'text-indigo-600 font-semibold bg-indigo-50/50' : 'text-slate-700'
                    }`}
                  >
                    <UserCheck className="w-4 h-4 text-emerald-500" />
                    <div>
                      <div className="font-medium">Student Dashboard</div>
                      <div className="text-[10px] text-slate-400">Opportunity Matcher & CV</div>
                    </div>
                  </button>

                  <button
                    id="switch-to-admin-btn"
                    onClick={() => handleRoleSelect('admin')}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center gap-2.5 hover:bg-slate-50 transition-colors cursor-pointer ${
                      currentActiveRole === 'admin' ? 'text-purple-600 font-semibold bg-purple-50/50' : 'text-slate-700'
                    }`}
                  >
                    <Shield className="w-4 h-4 text-purple-500" />
                    <div>
                      <div className="font-medium">Platform Admin</div>
                      <div className="text-[10px] text-slate-400">Opportunity & Skill CRUD</div>
                    </div>
                  </button>

                  <button
                    id="switch-to-university-btn"
                    onClick={() => handleRoleSelect('university')}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center gap-2.5 hover:bg-slate-50 transition-colors cursor-pointer ${
                      currentActiveRole === 'university' ? 'text-blue-600 font-semibold bg-blue-50/50' : 'text-slate-700'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4 text-blue-500" />
                    <div>
                      <div className="font-medium">Placement Cell</div>
                      <div className="text-[10px] text-slate-400">Demand vs Supply Intelligence</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu hamburger */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div id="mobile-nav-menu" className="lg:hidden py-3 border-t border-slate-100 space-y-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    handleNav(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-indigo-100 text-indigo-700 font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};
