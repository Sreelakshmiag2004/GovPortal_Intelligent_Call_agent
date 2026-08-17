import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bot,
  Sparkles,
  CheckCircle2,
  Loader2,
  ArrowRight,
} from 'lucide-react';

export const AIProcessingStep: React.FC = () => {
  const { complaintDraft, setComplaintDraft } = useApp();

  const [progress, setProgress] = useState(15);
  const [step1Done, setStep1Done] = useState(false);
  const [step2Done, setStep2Done] = useState(false);
  const [step3Done, setStep3Done] = useState(false);
  const [step4Done, setStep4Done] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setProgress(40);
      setStep1Done(true);
    }, 600);

    const t2 = setTimeout(() => {
      setProgress(70);
      setStep2Done(true);
    }, 1300);

    const t3 = setTimeout(() => {
      setProgress(90);
      setStep3Done(true);
    }, 2000);

    const t4 = setTimeout(() => {
      setProgress(100);
      setStep4Done(true);
    }, 2600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const category =
    complaintDraft.category || 'Analyzing...';

  const department =
    complaintDraft.department || 'Analyzing...';

  const priority =
    complaintDraft.priority || 'Medium';

  const location =
    complaintDraft.location || 'Not specified';

  return (
    <div
      id="ai-processing-step"
      className="max-w-2xl mx-auto py-8 space-y-8 animate-in fade-in duration-200"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-8 sm:p-12 text-center space-y-8">

        {/* AI Icon */}
        <div className="relative inline-flex items-center justify-center">

          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#003B95] to-blue-500 text-white flex items-center justify-center shadow-lg animate-bounce">
            <Sparkles className="w-10 h-10" />
          </div>

          <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1.5 rounded-full ring-4 ring-white">
            <Bot className="w-4 h-4" />
          </div>

        </div>

        {/* Header */}
        <div className="space-y-2">

          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            GovPortal AI Assistant is Processing
          </h2>

          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            Extracting semantic details, detecting civic department, and assessing grievance priority...
          </p>

        </div>

        {/* Progress */}
        <div className="space-y-2">

          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-0.5 border border-slate-200">

            <div
              className="bg-[#003B95] h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

          <div className="flex justify-between text-[11px] font-bold text-slate-400">
            <span>Analyzing Input</span>
            <span>{progress}% Completed</span>
          </div>

        </div>

        {/* AI Pipeline */}
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-200/80 text-left space-y-3.5 text-xs font-medium">

          {/* Transcription */}
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              {step1Done ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <Loader2 className="w-4 h-4 text-[#003B95] animate-spin shrink-0" />
              )}

              <span
                className={
                  step1Done
                    ? 'text-slate-800 font-semibold'
                    : 'text-slate-500'
                }
              >
                Transcribing voice audio & natural language
              </span>

            </div>

            {step1Done && (
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                Transcribed
              </span>
            )}

          </div>

          {/* Department */}
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              {step2Done ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : step1Done ? (
                <Loader2 className="w-4 h-4 text-[#003B95] animate-spin shrink-0" />
              ) : (
                <span className="w-4 h-4 rounded-full border border-slate-300 shrink-0" />
              )}

              <span
                className={
                  step2Done
                    ? 'text-slate-800 font-semibold'
                    : 'text-slate-500'
                }
              >
                Auto-classifying department:{' '}
                <strong className="text-[#003B95]">
                  {department}
                </strong>
              </span>

            </div>

            {step2Done && (
              <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                Matched
              </span>
            )}

          </div>

          {/* Category & Priority */}
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              {step3Done ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : step2Done ? (
                <Loader2 className="w-4 h-4 text-[#003B95] animate-spin shrink-0" />
              ) : (
                <span className="w-4 h-4 rounded-full border border-slate-300 shrink-0" />
              )}

              <span
                className={
                  step3Done
                    ? 'text-slate-800 font-semibold'
                    : 'text-slate-500'
                }
              >
                Category:{' '}
                <strong>
                  {category}
                </strong>{' '}
                | Priority:{' '}
                <strong className="text-rose-600">
                  {priority}
                </strong>
              </span>

            </div>

            {step3Done && (
              <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded">
                Calculated
              </span>
            )}

          </div>

          {/* Location */}
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              {step4Done ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : step3Done ? (
                <Loader2 className="w-4 h-4 text-[#003B95] animate-spin shrink-0" />
              ) : (
                <span className="w-4 h-4 rounded-full border border-slate-300 shrink-0" />
              )}

              <span
                className={
                  step4Done
                    ? 'text-slate-800 font-semibold'
                    : 'text-slate-500'
                }
              >
                Location:{' '}
                <strong>
                  {location}
                </strong>
              </span>

            </div>

            {step4Done && (
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                Ready
              </span>
            )}

          </div>

        </div>

        {/* Transcript preview */}
        {complaintDraft.description && (
          <div className="text-left bg-blue-50/60 border border-blue-100 rounded-xl p-4">

            <p className="text-[10px] font-bold text-[#003B95] uppercase tracking-wide mb-1">
              Whisper Transcript
            </p>

            <p className="text-xs text-slate-700 leading-relaxed">
              {complaintDraft.description}
            </p>

          </div>
        )}

        {/* Continue */}
        <button
          id="skip-ai-animation-btn"
          onClick={() => {
            setComplaintDraft((prev) => ({
              ...prev,
              step: 'review',
            }));
          }}
          className="text-xs font-bold text-[#003B95] hover:underline inline-flex items-center gap-1"
        >
          <span>Continue to Review Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

      </div>
    </div>
  );
};