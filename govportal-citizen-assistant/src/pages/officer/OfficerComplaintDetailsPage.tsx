import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ArrowLeft, 
  Download, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  User, 
  Building2, 
  Calendar, 
  AlertTriangle, 
  Check, 
  ArrowRight, 
  FileText, 
  RotateCcw, 
  Play, 
  Zap, 
  X,
  ExternalLink
} from 'lucide-react';
import { OFFICER_PRIMARY_COMPLAINT } from '../../data/officerData';
import { OfficerUpdateStatusDrawer } from '../../components/officer/OfficerUpdateStatusDrawer';

export const OfficerComplaintDetailsPage: React.FC = () => {
  const { goBack, selectedComplaintId } = useApp();
  const [isUpdateDrawerOpen, setIsUpdateDrawerOpen] = useState(false);
  const [complaintStatus, setComplaintStatus] = useState<string>(OFFICER_PRIMARY_COMPLAINT.status);
  const [isAiCardDismissed, setIsAiCardDismissed] = useState(false);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);

  const displayId = selectedComplaintId || OFFICER_PRIMARY_COMPLAINT.id;

  const showToast = (msg: string) => {
    setActionSuccessMsg(msg);
    setTimeout(() => {
      setActionSuccessMsg(null);
    }, 2500);
  };

  const handleStartWork = () => {
    setComplaintStatus('In Progress');
    showToast('Work started on complaint ' + displayId);
  };

  const handleMarkResolved = () => {
    setComplaintStatus('Resolved');
    showToast('Complaint ' + displayId + ' marked as Resolved!');
  };

  const handleEscalate = () => {
    setComplaintStatus('Escalated');
    showToast('Complaint escalated to Divisional Executive Engineer.');
  };

  const handleDrawerSave = (newStatus: string) => {
    setComplaintStatus(newStatus);
    showToast(`Status updated to "${newStatus}" successfully!`);
  };

  return (
    <div id="officer-complaint-details-screen" className="space-y-5 animate-in fade-in duration-200">
      {/* Toast Notification */}
      {actionSuccessMsg && (
        <div className="fixed top-20 right-8 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-xl text-xs font-bold flex items-center gap-2 animate-in slide-in-from-top-4 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{actionSuccessMsg}</span>
        </div>
      )}

      {/* Top Bar with Back and Download buttons matching Screenshot 4 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            id="officer-details-back-btn"
            onClick={goBack}
            className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-600 transition-colors flex items-center gap-1 font-bold text-xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <div className="h-4 w-px bg-slate-300 mx-1" />
          <h1 className="text-base font-bold text-slate-900">
            Complaint ID: <span className="text-[#003B95] font-mono">{displayId}</span>
          </h1>
        </div>

        {/* Download Button */}
        <button
          id="officer-download-complaint-btn"
          onClick={() => showToast('Complaint dossier downloaded as PDF.')}
          className="px-3.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-lg transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-slate-600" />
          <span>Download</span>
        </button>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left / Main Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Complaint Summary Card */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-5 sm:p-6 space-y-4">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Complaint Summary
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-xs">
              <div>
                <span className="text-slate-400 font-semibold block mb-0.5">Issue</span>
                <span className="font-bold text-slate-900 text-sm">
                  {OFFICER_PRIMARY_COMPLAINT.issue}
                </span>
              </div>

              <div>
                <span className="text-slate-400 font-semibold block mb-0.5">Category</span>
                <span className="font-bold text-slate-800">
                  {OFFICER_PRIMARY_COMPLAINT.category}
                </span>
              </div>

              <div>
                <span className="text-slate-400 font-semibold block mb-0.5">Location</span>
                <span className="font-bold text-slate-800">
                  {OFFICER_PRIMARY_COMPLAINT.location}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div>
                  <span className="text-slate-400 font-semibold block mb-0.5">Priority</span>
                  <span className="inline-block px-2 py-0.5 rounded bg-rose-50 text-rose-600 border border-rose-200 font-bold text-[11px]">
                    {OFFICER_PRIMARY_COMPLAINT.priority}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 font-semibold block mb-0.5">Status</span>
                  <span className="inline-block px-2.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-bold text-[11px]">
                    {complaintStatus}
                  </span>
                </div>
              </div>

              <div className="sm:col-span-2 pt-2 border-t border-slate-100">
                <span className="text-slate-400 font-semibold block mb-0.5">SLA / Due Date</span>
                <div className="flex items-center gap-1.5 font-bold text-rose-600">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{OFFICER_PRIMARY_COMPLAINT.slaDueDate}</span>
                  <span className="text-rose-500 font-semibold">
                    {OFFICER_PRIMARY_COMPLAINT.slaOverdueNotice}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-slate-400 font-semibold block mb-0.5">Source</span>
                <span className="font-bold text-slate-800">
                  {OFFICER_PRIMARY_COMPLAINT.source}
                </span>
              </div>

              <div>
                <span className="text-slate-400 font-semibold block mb-0.5">AI Confidence</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full" 
                      style={{ width: `${OFFICER_PRIMARY_COMPLAINT.aiConfidence}%` }}
                    />
                  </div>
                  <span className="font-bold text-emerald-700 text-xs">
                    {OFFICER_PRIMARY_COMPLAINT.aiConfidence}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 2-col Row: Citizen Info & Assignment Info matching Screenshot 4 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Citizen Information Card */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                  Citizen Information
                </h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-xs">
                    {OFFICER_PRIMARY_COMPLAINT.citizen.initials}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {OFFICER_PRIMARY_COMPLAINT.citizen.name}
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Mobile: {OFFICER_PRIMARY_COMPLAINT.citizen.mobile}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Email: {OFFICER_PRIMARY_COMPLAINT.citizen.email}
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => showToast('Citizen verification records verified.')}
                className="text-xs font-bold text-[#003B95] hover:underline flex items-center gap-1 mt-2 cursor-pointer"
              >
                <span>View Full Citizen Profile</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>

            {/* Assignment Info Card */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-4 sm:p-5">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                Assignment Info
              </h3>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 font-semibold block">Assigned To:</span>
                  <span className="font-bold text-slate-800">
                    {OFFICER_PRIMARY_COMPLAINT.assignment.assignedTo}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block">Assigned On:</span>
                  <span className="font-semibold text-slate-700">
                    {OFFICER_PRIMARY_COMPLAINT.assignment.assignedOn}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block">Department:</span>
                  <span className="font-semibold text-slate-700">
                    {OFFICER_PRIMARY_COMPLAINT.assignment.department}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Summary + Lifecycle + Action Buttons (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* AI Generated Summary Card (Sparkles Icon + Light Blue tint) */}
          {!isAiCardDismissed && (
            <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-4 sm:p-5 relative animate-in fade-in duration-150">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5 font-bold text-xs text-[#003B95]">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span>AI Generated Summary</span>
                </div>
                <button
                  onClick={() => setIsAiCardDismissed(true)}
                  className="text-slate-400 hover:text-slate-600 p-0.5 rounded cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed mb-3">
                {OFFICER_PRIMARY_COMPLAINT.aiSummary}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-1.5">
                {OFFICER_PRIMARY_COMPLAINT.aiTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 bg-blue-100/70 text-[#003B95] text-[10px] font-bold rounded-md border border-blue-200/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Lifecycle Stepper Card matching Screenshot 4 */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-5">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Lifecycle
            </h3>

            <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {/* 1. New */}
              <div className="relative flex items-start justify-between text-xs">
                <div className="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-2xs">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </div>
                <div>
                  <span className="font-bold text-slate-800 block">New</span>
                  <span className="text-[11px] text-slate-400">16 May, 10:30 AM</span>
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  AI Auto-Routed
                </span>
              </div>

              {/* 2. Verified */}
              <div className="relative flex items-start justify-between text-xs">
                <div className="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-2xs">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </div>
                <div>
                  <span className="font-bold text-slate-800 block">Verified</span>
                  <span className="text-[11px] text-slate-400">16 May, 10:32 AM</span>
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  By System
                </span>
              </div>

              {/* 3. Assigned */}
              <div className="relative flex items-start justify-between text-xs">
                <div className="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-[#003B95] text-white flex items-center justify-center shadow-2xs">
                  <ArrowRight className="w-2.5 h-2.5 stroke-[3]" />
                </div>
                <div>
                  <span className="font-bold text-slate-800 block">Assigned</span>
                  <span className="text-[11px] text-slate-400">16 May, 10:35 AM</span>
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  To You
                </span>
              </div>

              {/* 4. In Progress */}
              <div className="relative flex items-start justify-between text-xs">
                <div className="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center ring-4 ring-blue-100 shadow-2xs">
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
                <div>
                  <span className="font-bold text-[#003B95] block">In Progress</span>
                  <span className="text-[11px] text-slate-400">You</span>
                </div>
                <span className="px-2 py-0.5 bg-blue-100 text-[#003B95] font-bold text-[10px] rounded-full">
                  Current
                </span>
              </div>

              {/* 5. Resolved */}
              <div className="relative flex items-start justify-between text-xs">
                <div className="absolute -left-6 top-0.5 w-4 h-4 rounded-full border-2 border-slate-300 bg-white" />
                <div>
                  <span className="font-medium text-slate-400 block">Resolved</span>
                  <span className="text-[11px] text-slate-400">Pending</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons matching Screenshot 4 */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-5 space-y-2.5">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Actions
            </h3>

            {/* Start Work */}
            <button
              id="officer-action-start-work"
              onClick={handleStartWork}
              className="w-full py-2.5 bg-[#06184C] hover:bg-[#002D72] text-white font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Start Work</span>
            </button>

            {/* Update Status -> Opens Slide-over Drawer! */}
            <button
              id="officer-action-update-status"
              onClick={() => setIsUpdateDrawerOpen(true)}
              className="w-full py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
              <span>Update Status</span>
            </button>

            {/* Add Internal Note */}
            <button
              id="officer-action-internal-note"
              onClick={() => showToast('Internal notes dialog opened.')}
              className="w-full py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-slate-600" />
              <span>Add Internal Note</span>
            </button>

            {/* Escalate */}
            <button
              id="officer-action-escalate"
              onClick={handleEscalate}
              className="w-full py-2.5 bg-rose-50 hover:bg-rose-100/80 border border-rose-200 text-rose-700 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-rose-600" />
              <span>Escalate</span>
            </button>

            {/* Mark as Resolved */}
            <button
              id="officer-action-mark-resolved"
              onClick={handleMarkResolved}
              className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-300 text-emerald-800 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Mark as Resolved</span>
            </button>
          </div>
        </div>
      </div>

      {/* Slide-over Update Status Drawer */}
      <OfficerUpdateStatusDrawer
        isOpen={isUpdateDrawerOpen}
        onClose={() => setIsUpdateDrawerOpen(false)}
        complaintId={displayId}
        currentStatus={complaintStatus}
        onSave={handleDrawerSave}
      />
    </div>
  );
};
