import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Trash2,
  Edit2,
  Building,
  Calendar,
  AlertCircle,
  FileText,
  Bookmark,
  ChevronRight,
  Filter,
  Plus
} from 'lucide-react';
import { ApplicationTrack, ApplicationStatus, Opportunity } from '../types';

interface ApplicationTrackerViewProps {
  applications: ApplicationTrack[];
  onUpdateStatus: (id: string, newStatus: ApplicationStatus, notes?: string) => void;
  onDeleteApplication: (id: string) => void;
  onSelectOpportunity: (opp: Opportunity) => void;
}

export const ApplicationTrackerView: React.FC<ApplicationTrackerViewProps> = ({
  applications = [],
  onUpdateStatus,
  onDeleteApplication,
  onSelectOpportunity
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editNotes, setEditNotes] = useState<string>('');

  const statusColumns: { label: ApplicationStatus; color: string; bg: string }[] = [
    { label: 'Applied', color: 'text-blue-700 border-blue-200', bg: 'bg-blue-50' },
    { label: 'Under Review', color: 'text-amber-700 border-amber-200', bg: 'bg-amber-50' },
    { label: 'Shortlisted', color: 'text-indigo-700 border-indigo-200', bg: 'bg-indigo-50' },
    { label: 'Interview', color: 'text-purple-700 border-purple-200', bg: 'bg-purple-50' },
    { label: 'Selected', color: 'text-emerald-700 border-emerald-200', bg: 'bg-emerald-50' },
    { label: 'Rejected', color: 'text-slate-600 border-slate-200', bg: 'bg-slate-50' }
  ];

  const appList = applications || [];

  const filteredApps = filterStatus === 'All'
    ? appList
    : appList.filter(a => a.status === filterStatus);

  const handleStartEdit = (app: ApplicationTrack) => {
    setEditingId(app.id);
    setEditNotes(app.notes || '');
  };

  const handleSaveNotes = (id: string, currentStatus: ApplicationStatus) => {
    onUpdateStatus(id, currentStatus, editNotes);
    setEditingId(null);
  };

  return (
    <div id="application-tracker-view" className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Opportunity Pipeline</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900">Application Status Tracker</h1>
          <p className="text-xs text-slate-500 mt-1">
            Track and manage your applied internships, hackathons, and research fellowship stages.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setFilterStatus('All')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              filterStatus === 'All'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All ({appList.length})
          </button>

          {statusColumns.map(col => {
            const count = appList.filter(a => a.status === col.label).length;
            if (count === 0 && filterStatus !== col.label) return null;
            return (
              <button
                key={col.label}
                onClick={() => setFilterStatus(col.label)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  filterStatus === col.label
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {col.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Applications List */}
      {filteredApps.length > 0 ? (
        <div className="space-y-4">
          {filteredApps.map((app) => {
            const isEditing = editingId === app.id;
            return (
              <div
                key={app.id}
                id={`application-item-${app.id}`}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {app.opportunity?.opportunityType || 'Opportunity'}
                    </span>

                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                      <Building className="w-3.5 h-3.5 text-slate-400" />
                      <span>{app.opportunity?.organization || 'Organization'}</span>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-slate-400">
                      <Calendar className="w-3 h-3" />
                      <span>Applied on {new Date(app.appliedDate).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <h3
                    onClick={() => app.opportunity && onSelectOpportunity(app.opportunity)}
                    className="text-base font-bold text-slate-900 hover:text-indigo-600 cursor-pointer transition-colors"
                  >
                    {app.opportunity?.title || 'Opportunity Title'}
                  </h3>

                  {isEditing ? (
                    <div className="mt-3 flex items-center gap-2">
                      <input
                        type="text"
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        placeholder="Add personal notes or interview dates..."
                        className="flex-1 p-2 rounded-lg border border-slate-300 text-xs text-slate-800 focus:outline-indigo-500"
                      />
                      <button
                        onClick={() => handleSaveNotes(app.id, app.status)}
                        className="px-3 py-2 rounded-lg bg-indigo-600 text-white font-bold text-xs"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-3 py-2 rounded-lg border border-slate-300 text-slate-600 text-xs"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="mt-2 text-xs text-slate-600 flex items-center gap-2">
                      <span className="italic">
                        {app.notes ? `"${app.notes}"` : 'No notes recorded.'}
                      </span>
                      <button
                        onClick={() => handleStartEdit(app)}
                        className="text-slate-400 hover:text-indigo-600 p-0.5"
                        title="Edit notes"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Status Selector & Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <div className="relative">
                    <select
                      value={app.status}
                      onChange={(e) => onUpdateStatus(app.id, e.target.value as ApplicationStatus, app.notes)}
                      className="px-3 py-2 rounded-xl text-xs font-bold border border-slate-300 bg-slate-50 text-slate-800 focus:outline-indigo-500 cursor-pointer"
                    >
                      <option value="Applied">Applied</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Shortlisted">Shortlisted</option>
                      <option value="Interview">Interview</option>
                      <option value="Selected">Selected</option>
                      <option value="Rejected">Rejected</option>
                      <option value="Saved">Saved</option>
                    </select>
                  </div>

                  {app.externalUrl && (
                    <a
                      href={app.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1"
                      title="Open application portal"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <button
                    onClick={() => onDeleteApplication(app.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-slate-200">
          <CheckCircle2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No applications in this category</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
            When you apply to internships, hackathons, or research programs on official portals, track them here to monitor progress.
          </p>
        </div>
      )}
    </div>
  );
};
