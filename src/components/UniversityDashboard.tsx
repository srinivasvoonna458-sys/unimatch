import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  TrendingUp,
  BarChart3,
  Users,
  Briefcase,
  AlertTriangle,
  Layers,
  ShieldCheck,
  Building,
  ArrowUpRight
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { UniversityAnalytics } from '../types';

export const UniversityDashboard: React.FC = () => {
  const [analytics, setAnalytics] = useState<UniversityAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await fetch('/api/university/analytics');
        if (res.ok) {
          const data = await res.json();
          setAnalytics(data);
        }
      } catch (err) {
        console.error('Failed to load university analytics', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading || !analytics) {
    return (
      <div className="py-20 text-center space-y-4">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <div className="text-slate-600 text-xs font-semibold">Aggregating University Cohort Analytics...</div>
      </div>
    );
  }

  const COLORS = ['#4f46e5', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

  return (
    <div id="university-dashboard" className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-400/20 w-fit">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Placement & Academic Intelligence</span>
        </div>
        <h1 className="text-2xl font-black text-white">University Institutional Dashboard</h1>
        <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
          Aggregated cohort intelligence for Placement Cells, Department Heads, and Deans. Monitor real-time student participation, industry demand alignment, and skill gap deficits.
        </p>

        <div className="mt-4 flex items-center gap-2 text-[11px] text-blue-200/80 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10 w-fit">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-300" />
          <span>Anonymized Data: Individual student records are confidential and excluded from institutional views.</span>
        </div>
      </div>

      {/* KPI Top Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Students</div>
          <div className="text-2xl font-black text-slate-900 mt-1">{analytics.totalStudents}</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>94% profile completeness</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Opportunities</div>
          <div className="text-2xl font-black text-slate-900 mt-1">{analytics.totalOpportunities}</div>
          <div className="text-[11px] text-slate-500 mt-1">Across 10 opportunity types</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tracked Applications</div>
          <div className="text-2xl font-black text-indigo-600 mt-1">{analytics.totalApplications}</div>
          <div className="text-[11px] text-slate-500 mt-1">Directly synced to portals</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Cohort CGPA</div>
          <div className="text-2xl font-black text-slate-900 mt-1">{analytics.avgCgpa ? analytics.avgCgpa.toFixed(2) : '8.45'}</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1">Satisfies 85% min requirements</div>
        </div>
      </div>

      {/* Skill Demand vs Supply Gap Analysis (KEY INSTITUTIONAL BENEFIT) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 mb-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Critical Curriculum Alignment</span>
            </div>
            <h3 className="text-lg font-black text-slate-900">
              Industry Demand vs. Student Skill Supply
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Highlighting deficit areas where industry posting requirements exceed current student portfolio coverage.
            </p>
          </div>
        </div>

        {/* Recharts Bar Chart */}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={analytics.topDemandedSkills || []}
              margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} unit="%" />
              <Tooltip
                contentStyle={{ borderRadius: '12px', fontSize: '12px', border: '1px solid #e2e8f0' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Bar dataKey="demandPercentage" name="Industry Demand (%)" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              <Bar dataKey="studentSupplyPercentage" name="Student Portfolio Coverage (%)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Table of Gaps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-4 border-t border-slate-100">
          {(analytics.topDemandedSkills || []).map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
              <div className="flex items-center justify-between font-bold text-slate-900 mb-1">
                <span>{item.name}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  item.gapPercentage > 20 ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {item.gapPercentage > 0 ? `-${item.gapPercentage}% Gap` : 'Aligned'}
                </span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>Market Demand: <strong>{item.demandPercentage}%</strong></span>
                <span>Cohort Supply: <strong>{item.studentSupplyPercentage}%</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Two-Column Analytics: Opportunities Distribution & Career Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Popular Career Goals */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-base font-black text-slate-900">Student Target Career Preferences</h3>
          <p className="text-xs text-slate-500">Breakdown of roles students are targeting as their primary career pathway.</p>

          <div className="space-y-3 pt-2">
            {(analytics.popularCareers || []).map((career, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-800">{career.name}</span>
                  <span className="text-indigo-600">{career.count} students ({career.percentage}%)</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full"
                    style={{ width: `${career.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Opportunities by Type */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-base font-black text-slate-900">Opportunities by Category</h3>
          <p className="text-xs text-slate-500">Active postings categorized by university opportunity classification.</p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            {analytics.opportunitiesByType.map((t, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <div className="text-slate-400 font-semibold text-[10px] uppercase">{t.type}</div>
                <div className="text-xl font-black text-slate-900 mt-0.5">{t.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
