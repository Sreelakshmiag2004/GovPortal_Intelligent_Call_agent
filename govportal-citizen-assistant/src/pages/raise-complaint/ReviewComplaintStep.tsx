import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  Check,
  Sparkles,
  MapPin,
  UploadCloud,
  FileText
} from 'lucide-react';
import { PriorityLevel } from '../../types';

export const ReviewComplaintStep: React.FC = () => {
  const {
    complaintDraft,
    setComplaintDraft,
    submitComplaint
  } = useApp();

  /*
   * IMPORTANT:
   * Initialize every field from the actual AI/backend result.
   * No hardcoded demo complaint values are used here.
   */
  const [title, setTitle] = useState(
    complaintDraft.issueTitle || ''
  );

  const [category, setCategory] = useState(
    complaintDraft.category || ''
  );

  const [department, setDepartment] =
    useState(
      complaintDraft.department || ''
    );

  const [priority, setPriority] =
    useState<PriorityLevel>(
      complaintDraft.priority || 'Medium'
    );

  const [location, setLocation] =
    useState(
      complaintDraft.location || ''
    );

  const [description, setDescription] =
    useState(
      complaintDraft.description || ''
    );

  const [attachments, setAttachments] =
    useState<string[]>(
      complaintDraft.attachments || []
    );

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (
      e.target.files &&
      e.target.files[0]
    ) {
      const file =
        e.target.files[0];

      setAttachments(
        prev => [
          ...prev,
          file.name
        ]
      );
    }
  };

  const handleConfirmSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    /*
     * First save the edited values back to the
     * global complaint draft.
     */
    setComplaintDraft(
      prev => ({
        ...prev,

        issueTitle:
          title,

        category:
          category,

        department:
          department,

        priority:
          priority,

        location:
          location,

        description:
          description,

        attachments:
          attachments
      })
    );

    /*
     * submitComplaint() reads the complaintDraft
     * and creates the complaint.
     */
    submitComplaint();
  };

  return (
    <div
      id="review-complaint-step"
      className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-150"
    >

      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Review Complaint
        </h1>

        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Verify the AI-extracted details below.
          You can edit any field before submitting.
        </p>
      </div>

      <form
        onSubmit={handleConfirmSubmit}
        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6"
      >

        {/* Back Button */}
        <button
          type="button"
          onClick={() =>
            setComplaintDraft(
              prev => ({
                ...prev,

                step:
                  prev.mode === 'text'
                    ? 'text-description'
                    : 'voice-recording'
              })
            )
          }
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#003B95] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />

          <span>
            {complaintDraft.mode ===
            'text'
              ? 'Back to Text Description'
              : 'Back to Voice Recording'}
          </span>
        </button>

        {/* AI Banner */}
        <div className="bg-blue-50/80 border border-blue-200 rounded-xl p-4 flex items-center gap-3">

          <div className="w-8 h-8 rounded-lg bg-[#003B95] text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#003B95]">
              {complaintDraft.mode ===
              'text'
                ? 'Auto-Extracted from Text Input'
                : 'Auto-Extracted from Voice Input'}
            </h4>

            <p className="text-[11px] text-slate-600">
              The fields below were analyzed and
              populated by the GovPortal AI Assistant.
            </p>
          </div>

        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Issue Title */}
          <div className="md:col-span-2">

            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Issue Title
            </label>

            <input
              id="review-title-input"
              type="text"
              required
              value={title}
              onChange={e =>
                setTitle(
                  e.target.value
                )
              }
              placeholder="AI-extracted issue title"
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#003B95] focus:bg-white text-slate-800 font-semibold"
            />

          </div>

          {/* Department */}
          <div>

            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Assigned Department
            </label>

            <input
              id="review-department-input"
              type="text"
              value={department}
              onChange={e =>
                setDepartment(
                  e.target.value
                )
              }
              placeholder="AI-assigned department"
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#003B95] focus:bg-white text-slate-800"
            />

          </div>

          {/* Category */}
          <div>

            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Category
            </label>

            <select
              id="review-category-select"
              value={category}
              onChange={e =>
                setCategory(
                  e.target.value
                )
              }
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#003B95] focus:bg-white text-slate-800"
            >

              <option value="">
                Select category
              </option>

              <option value="Water Supply">
                Water Supply & Drainage
              </option>

              <option value="Roads">
                Roads & Infrastructure
              </option>

              <option value="Electricity">
                Electricity & Power
              </option>

              <option value="Sanitation">
                Sanitation & Waste
              </option>

              <option value="Public Transport">
                Public Transport
              </option>

              <option value="Others">
                Others
              </option>

            </select>

          </div>

          {/* Priority */}
          <div>

            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Priority Level
            </label>

            <div className="flex items-center gap-3">

              {(
                [
                  'High',
                  'Medium',
                  'Low'
                ] as PriorityLevel[]
              ).map(
                lvl => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() =>
                      setPriority(
                        lvl
                      )
                    }
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all border ${
                      priority === lvl
                        ? lvl === 'High'
                          ? 'bg-rose-50 border-rose-400 text-rose-700 shadow-xs'
                          : lvl === 'Medium'
                          ? 'bg-amber-50 border-amber-400 text-amber-700 shadow-xs'
                          : 'bg-emerald-50 border-emerald-400 text-emerald-700 shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {lvl}
                  </button>
                )
              )}

            </div>

          </div>

          {/* Location */}
          <div>

            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Location / Landmark
            </label>

            <div className="relative">

              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />

              <input
                id="review-location-input"
                type="text"
                value={location}
                onChange={e =>
                  setLocation(
                    e.target.value
                  )
                }
                placeholder="AI-extracted location, if mentioned"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#003B95] focus:bg-white text-slate-800"
              />

            </div>

          </div>

          {/* Description */}
          <div className="md:col-span-2">

            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Full Description / Transcript
            </label>

            <textarea
              id="review-description-textarea"
              rows={5}
              value={description}
              onChange={e =>
                setDescription(
                  e.target.value
                )
              }
              placeholder="AI-generated transcript or complaint description"
              className="w-full p-3.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#003B95] focus:bg-white text-slate-800 leading-relaxed"
            />

          </div>

          {/* Attachments */}
          <div className="md:col-span-2 space-y-2">

            <label className="block text-xs font-bold text-slate-700">
              Photos & Supporting Documents{' '}
              <span className="text-slate-400 font-normal">
                (Optional)
              </span>
            </label>

            <div className="border-2 border-dashed border-slate-300 rounded-xl p-5 text-center hover:bg-slate-50/60 transition-colors">

              <input
                type="file"
                id="file-upload"
                onChange={
                  handleFileUpload
                }
                className="hidden"
                accept="image/*,.pdf"
              />

              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center"
              >

                <UploadCloud className="w-8 h-8 text-[#003B95] mb-2" />

                <span className="text-xs font-bold text-slate-700">
                  Click to upload photos or drag and drop
                </span>

                <span className="text-[11px] text-slate-400 mt-0.5">
                  PNG, JPG, PDF up to 10MB
                </span>

              </label>

            </div>

            {attachments.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">

                {attachments.map(
                  (file, idx) => (
                    <span
                      key={idx}
                      className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-lg border border-slate-200 flex items-center gap-1.5"
                    >

                      <FileText className="w-3.5 h-3.5 text-slate-500" />

                      {file}

                    </span>
                  )
                )}

              </div>
            )}

          </div>

        </div>

        {/* Action Buttons */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-end gap-3.5">

          <button
            type="button"
            onClick={() =>
              setComplaintDraft(
                prev => ({
                  ...prev,
                  step:
                    'record'
                })
              )
            }
            className="w-full sm:w-auto px-6 py-2.5 border border-slate-300 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-colors"
          >
            Edit Recording
          </button>

          <button
            id="confirm-submit-complaint-btn"
            type="submit"
            className="w-full sm:w-auto px-8 py-3 bg-[#003B95] hover:bg-[#002D72] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
          >

            <Check className="w-4 h-4" />

            <span>
              Confirm & Submit Complaint
            </span>

          </button>

        </div>

      </form>

    </div>
  );
};