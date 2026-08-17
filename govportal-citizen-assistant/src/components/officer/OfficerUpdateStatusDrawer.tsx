import React, { useState } from 'react';
import { X, Save, Calendar, Plus, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

interface OfficerUpdateStatusDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  complaintId: string;
  currentStatus: string;
  onSave?: (updatedStatus: string, actionTaken: string) => void;
}

export const OfficerUpdateStatusDrawer: React.FC<OfficerUpdateStatusDrawerProps> = ({
  isOpen,
  onClose,
  complaintId,
  currentStatus,
  onSave,
}) => {
  const [status, setStatus] = useState<string>(currentStatus || 'In Progress');
  const [actionTaken, setActionTaken] = useState<string>(
    'Inspection team dispatched to Park Street junction. Located pipeline joint rupture at valve station #4. Replacement parts ordered from central depot. Repair crew scheduled for 2:00 PM.'
  );
  const [followUpDate, setFollowUpDate] = useState<string>('2025-05-17');
  const [photos, setPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1584467735815-f778f274e296?w=200&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?w=200&auto=format&fit=crop&q=60',
  ]);
  const [isSavedSuccess, setIsSavedSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavedSuccess(true);
    setTimeout(() => {
      setIsSavedSuccess(false);
      if (onSave) {
        onSave(status, actionTaken);
      }
      onClose();
    }, 800);
  };

  const handleAddPhoto = () => {
    setPhotos(prev => [
      ...prev,
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=200&auto=format&fit=crop&q=60'
    ]);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div 
        id="officer-update-status-drawer"
        className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-250 border-l border-slate-200"
      >
        {/* Drawer Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Update Status
            </h2>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">
              Complaint ID: <span className="text-[#003B95] font-mono">{complaintId}</span>
            </p>
          </div>
          <button
            id="close-update-status-drawer"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Form Body */}
        <form onSubmit={handleSave} className="p-5 sm:p-6 space-y-5 flex-1">
          {/* Status Selection */}
          <div>
            <label htmlFor="officer-status-select" className="block text-xs font-bold text-slate-700 mb-1.5">
              Status <span className="text-red-500">*</span>
            </label>
            <select
              id="officer-status-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#003B95] focus:ring-1 focus:ring-[#003B95] transition-all cursor-pointer"
            >
              <option value="In Progress">In Progress</option>
              <option value="Under Inspection">Under Inspection</option>
              <option value="Pending / On Hold">Pending / On Hold</option>
              <option value="Escalated">Escalated</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          {/* Action Taken Textarea */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="officer-action-taken-input" className="text-xs font-bold text-slate-700">
                Action Taken <span className="text-red-500">*</span>
              </label>
              <span className="text-[11px] text-slate-400 font-medium">
                {actionTaken.length}/500
              </span>
            </div>
            <textarea
              id="officer-action-taken-input"
              rows={4}
              required
              maxLength={500}
              value={actionTaken}
              onChange={(e) => setActionTaken(e.target.value)}
              placeholder="Describe the actions taken so far..."
              className="w-full p-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-[#003B95] focus:ring-1 focus:ring-[#003B95] transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Add Photo (Optional) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              Add Photo (Optional)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              {photos.map((url, idx) => (
                <div key={idx} className="relative w-20 h-20 rounded-lg overflow-hidden border border-slate-200 group shadow-2xs">
                  <img
                    src={url}
                    alt={`Site evidence ${idx + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] font-bold px-1 rounded">
                    {idx === 0 ? 'Before' : 'After'}
                  </span>
                </div>
              ))}

              <button
                type="button"
                id="officer-add-photo-btn"
                onClick={handleAddPhoto}
                className="w-20 h-20 rounded-lg border-2 border-dashed border-slate-300 hover:border-[#003B95] hover:bg-blue-50/50 flex flex-col items-center justify-center text-slate-400 hover:text-[#003B95] transition-all cursor-pointer"
              >
                <Plus className="w-5 h-5 mb-0.5" />
                <span className="text-[10px] font-bold">Add</span>
              </button>
            </div>
          </div>

          {/* Next Follow-up (Optional) */}
          <div>
            <label htmlFor="officer-followup-date" className="block text-xs font-bold text-slate-700 mb-1.5">
              Next Follow-up (Optional)
            </label>
            <div className="relative">
              <input
                id="officer-followup-date"
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                className="w-full pl-3.5 pr-10 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-[#003B95] focus:ring-1 focus:ring-[#003B95] transition-all"
              />
              <Calendar className="w-4 h-4 text-slate-400 absolute right-3.5 top-3 pointer-events-none" />
            </div>
          </div>

          {isSavedSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2 text-emerald-800 text-xs font-semibold animate-in fade-in duration-150">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Status and action log updated successfully!</span>
            </div>
          )}
        </form>

        {/* Drawer Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3 sticky bottom-0">
          <button
            type="button"
            id="cancel-update-status-btn"
            onClick={onClose}
            className="px-4 py-2.5 border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold text-xs rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            id="save-update-status-btn"
            onClick={handleSave}
            className="px-5 py-2.5 bg-[#003B95] hover:bg-[#002D72] text-white font-bold text-xs rounded-lg shadow-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Update</span>
          </button>
        </div>
      </div>
    </div>
  );
};
