import React from 'react';
import {
  Calendar,
  MapPin,
  Bookmark,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Clock,
  Building,
  Award,
  Zap
} from 'lucide-react';
import { Opportunity, MatchResult } from '../types';

interface OpportunityCardProps {
  opportunity: Opportunity;
  matchResult?: MatchResult;
  isSaved?: boolean;
  onToggleSave?: (oppId: string) => void;
  onSelect: (opp: Opportunity, match?: MatchResult) => void;
  onQuickApply?: (opp: Opportunity) => void;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({
  opportunity,
  matchResult,
  isSaved = false,
  onToggleSave,
  onSelect,
  onQuickApply
}) => {
  // Format deadline and check urgency
  const deadlineDate = new Date(opportunity.deadline);
  const now = new Date();
  const diffHours = (deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60);
  const diffDays = Math.ceil(diffHours / 24);

  let deadlineBadge = {
    text: `Closes in ${diffDays} days`,
    color: 'bg-slate-100 text-slate-700 border-slate-200'
  };

  if (diffHours <= 0) {
    deadlineBadge = { text: 'Expired / Closed', color: 'bg-red-50 text-red-700 border-red-200' };
  } else if (diffHours <= 24) {
    deadlineBadge = { text: 'Closing Today / 24h', color: 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse' };
  } else if (diffDays <= 2) {
    deadlineBadge = { text: 'Closing Tomorrow', color: 'bg-amber-100 text-amber-800 border-amber-300' };
  } else if (diffDays <= 4) {
    deadlineBadge = { text: `Closing in ${diffDays} days`, color: 'bg-amber-50 text-amber-700 border-amber-200' };
  }

  // Opportunity Type Colors
  const typeStyles: Record<string, string> = {
    Internship: 'bg-blue-50 text-blue-700 border-blue-200',
    Hackathon: 'bg-purple-50 text-purple-700 border-purple-200',
    Scholarship: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Research: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    Competition: 'bg-amber-50 text-amber-700 border-amber-200',
    Fellowship: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    Workshop: 'bg-teal-50 text-teal-700 border-teal-200',
    Certification: 'bg-sky-50 text-sky-700 border-sky-200',
    'Open Source': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Campus Opportunity': 'bg-violet-50 text-violet-700 border-violet-200'
  };

  const score = matchResult?.score ?? null;
  const isEligible = matchResult?.isEligible ?? true;

  // Match score visual styling
  let scoreBadgeColor = 'bg-slate-100 text-slate-700 border-slate-200';
  if (score !== null) {
    if (score >= 85) scoreBadgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-1 ring-emerald-500/20';
    else if (score >= 70) scoreBadgeColor = 'bg-blue-50 text-blue-700 border-blue-200 ring-1 ring-blue-500/20';
    else if (score >= 55) scoreBadgeColor = 'bg-amber-50 text-amber-700 border-amber-200';
    else scoreBadgeColor = 'bg-slate-100 text-slate-600 border-slate-200';
  }

  return (
    <div
      id={`opportunity-card-${opportunity.id}`}
      className="group relative bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-indigo-300 transition-all duration-200 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Banner with Type, Match Score & Bookmark */}
      <div className="p-5 pb-0">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center flex-wrap gap-2">
            {/* Type badge */}
            <span
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg border ${
                typeStyles[opportunity.opportunityType] || 'bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {opportunity.opportunityType}
            </span>

            {/* Work mode */}
            <span className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-slate-100 text-slate-600">
              {opportunity.workMode}
            </span>

            {/* Eligibility chip */}
            {matchResult && !isEligible && (
              <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 text-amber-600" />
                <span>Eligibility note</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Match Score Indicator */}
            {score !== null && (
              <div
                className={`px-2.5 py-1 rounded-xl text-xs font-bold border flex items-center gap-1 shadow-xs ${scoreBadgeColor}`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{score}% Match</span>
              </div>
            )}

            {/* Save Button */}
            {onToggleSave && (
              <button
                id={`save-btn-${opportunity.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave(opportunity.id);
                }}
                className={`p-1.5 rounded-lg border transition-colors ${
                  isSaved
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-600'
                    : 'border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-50'
                }`}
                title={isSaved ? 'Remove from saved' : 'Save opportunity'}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-indigo-600' : ''}`} />
              </button>
            )}
          </div>
        </div>

        {/* Organization & Title */}
        <div className="mt-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
            <Building className="w-3.5 h-3.5 text-slate-400" />
            <span className="truncate">{opportunity.organization}</span>
            {opportunity.stipendOrPrize && (
              <>
                <span>•</span>
                <span className="text-emerald-600 font-bold">{opportunity.stipendOrPrize}</span>
              </>
            )}
          </div>

          <h3
            onClick={() => onSelect(opportunity, matchResult)}
            className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2 cursor-pointer leading-snug"
          >
            {opportunity.title}
          </h3>

          <p className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {opportunity.description}
          </p>
        </div>

        {/* Skills Alignment Tags (Matching ✓ and Not Yet Added ⚪) */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>Skill Alignment</span>
            {matchResult && (
              <span className="text-slate-500 font-medium lowercase">
                {matchResult.matchingSkills.length}/{opportunity.requiredSkills.length} required
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {/* Matching Skills */}
            {matchResult?.matchingSkills.slice(0, 3).map((ms, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1"
                title={`${ms.name} matches (${ms.proficiency})`}
              >
                <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                <span>{ms.name}</span>
              </span>
            ))}

            {/* Profile Gaps / Missing Skills (respectfully stated) */}
            {matchResult?.missingSkills.slice(0, 2).map((missing, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-slate-100 text-slate-600 border border-slate-200 flex items-center gap-1"
                title={`${missing.name} has not been added to your profile`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                <span>{missing.name}</span>
              </span>
            ))}

            {/* Fallback if no matchResult yet */}
            {!matchResult &&
              opportunity.requiredSkills.slice(0, 4).map((sk, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-slate-100 text-slate-700"
                >
                  {sk}
                </span>
              ))}
          </div>
        </div>
      </div>

      {/* Footer Details: Location, Deadline & Primary Action */}
      <div className="p-5 pt-4 mt-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1 text-[11px] text-slate-500 min-w-0">
          <div className="flex items-center gap-1.5 truncate">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{opportunity.location}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold border ${deadlineBadge.color}`}>
              {deadlineBadge.text}
            </span>
          </div>
        </div>

        <button
          id={`view-match-btn-${opportunity.id}`}
          onClick={() => onSelect(opportunity, matchResult)}
          className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold transition-all flex items-center gap-1 shadow-xs hover:shadow-md shrink-0"
        >
          <span>Why You Match</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
