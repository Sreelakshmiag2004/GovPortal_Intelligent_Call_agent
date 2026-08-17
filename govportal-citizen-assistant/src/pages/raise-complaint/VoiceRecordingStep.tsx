import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ArrowLeft, 
  Mic, 
  Pause, 
  Play, 
  Square, 
  RotateCcw, 
  FileText, 
  Sparkles, 
  Check, 
  Volume2
} from 'lucide-react';

export const VoiceRecordingStep: React.FC = () => {
  const { 
    complaintDraft, 
    setComplaintDraft, 
    simulateAIProcessing, 
  } = useApp();

  const [seconds, setSeconds] = useState(complaintDraft.recordingTime || 25);
  const [isPlaying, setIsPlaying] = useState(false);

  // Simulated recording timer
  useEffect(() => {
    let interval: any;
    if (complaintDraft.isRecording && !complaintDraft.isPaused && !isPlaying) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [complaintDraft.isRecording, complaintDraft.isPaused, isPlaying]);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')} : ${String(secs).padStart(2, '0')}`;
  };

  const handleBackToMethodSelection = () => {
    setComplaintDraft((prev) => ({
      ...prev,
      step: 'method-selection',
    }));
  };

  const handleSwitchToText = () => {
    setComplaintDraft((prev) => ({
      ...prev,
      step: 'text-description',
      mode: 'text',
      isRecording: false,
    }));
  };

  const handlePauseToggle = () => {
    setComplaintDraft((prev) => ({
      ...prev,
      isPaused: !prev.isPaused,
    }));
  };

  const handleStop = () => {
    setComplaintDraft((prev) => ({
      ...prev,
      isRecording: false,
      isPaused: false,
      recordingTime: seconds,
    }));
  };

  const handlePlayToggle = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleReRecord = () => {
    setSeconds(0);
    setIsPlaying(false);
    setComplaintDraft((prev) => ({
      ...prev,
      recordingTime: 0,
      isRecording: true,
      isPaused: false,
    }));
  };

  const handleProceedToAI = () => {
    setComplaintDraft((prev) => ({
      ...prev,
      mode: 'voice',
      recordingTime: seconds,
      description: 'Continuous heavy water pipe leakage bursting through the main asphalt road causing puddle formation and water wastage for the past 24 hours.',
    }));
    simulateAIProcessing();
  };

  return (
    <div id="raise-complaint-flow" className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-150">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Raise Complaint
        </h1>
      </div>

      {/* Main Elevated Card matching reference screen */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-10 relative">
        
        {/* Back Link */}
        <button
          id="record-step-back-btn"
          onClick={handleBackToMethodSelection}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-[#003B95] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Method Selection</span>
        </button>

        {/* Mode Switcher Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200/60">
            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold bg-white text-[#003B95] shadow-xs cursor-default"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>Voice Recording</span>
            </button>
            <button
              type="button"
              onClick={handleSwitchToText}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Text Description</span>
            </button>
          </div>
        </div>

        {/* Voice Recording UI matching reference image */}
        <div className="flex flex-col items-center text-center space-y-8 py-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#001D4A] tracking-tight mb-2">
              Record Your Complaint
            </h2>
            <p className="text-sm text-slate-500 font-normal">
              Please describe your issue clearly.
            </p>
          </div>

          {/* Circular Green Meter Display with Pulse */}
          <div className="relative flex items-center justify-center my-4">
            {/* Outer Pulse Ring */}
            {complaintDraft.isRecording && !complaintDraft.isPaused && !isPlaying && (
              <div className="absolute w-52 h-52 rounded-full bg-emerald-100/50 animate-pulse-ring pointer-events-none" />
            )}

            {/* Main Circular Box */}
            <div className="w-44 h-44 rounded-full bg-[#EAFBF3] border-[6px] border-[#D1F7E4] flex flex-col items-center justify-center z-10 shadow-sm transition-transform">
              <Mic className="w-8 h-8 text-[#10B981] mb-2" />
              <span className="text-2xl font-extrabold text-[#0D9488] tracking-wider font-mono">
                {formatTimer(seconds)}
              </span>
            </div>
          </div>

          {/* Status Text */}
          <div className="text-xs font-medium text-slate-400">
            {isPlaying ? (
              <span className="text-blue-600 font-semibold flex items-center gap-1.5 justify-center">
                <Volume2 className="w-4 h-4 animate-bounce" /> Playing recorded preview...
              </span>
            ) : complaintDraft.isPaused ? (
              <span className="text-amber-600 font-semibold">Recording paused</span>
            ) : !complaintDraft.isRecording ? (
              <span className="text-emerald-600 font-semibold">Recording completed</span>
            ) : (
              <span className="animate-pulse text-slate-400">Recording...</span>
            )}
          </div>

          {/* Controls Row: Pause, Stop, Play, Re-record */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            {/* Pause / Resume */}
            <button
              id="voice-pause-btn"
              onClick={handlePauseToggle}
              className="px-5 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-2 transition-all shadow-2xs cursor-pointer"
            >
              <Pause className="w-3.5 h-3.5 text-slate-600" />
              <span>{complaintDraft.isPaused ? 'Resume' : 'Pause'}</span>
            </button>

            {/* Stop Button (Red border) */}
            <button
              id="voice-stop-btn"
              onClick={handleStop}
              className="px-5 py-2.5 rounded-lg border-2 border-rose-500 hover:bg-rose-50 text-rose-600 text-xs font-bold flex items-center gap-2 transition-all shadow-2xs cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
              <span>Stop</span>
            </button>

            {/* Play Button */}
            <button
              id="voice-play-btn"
              onClick={handlePlayToggle}
              className="px-5 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-2 transition-all shadow-2xs cursor-pointer"
            >
              <Play className={`w-3.5 h-3.5 ${isPlaying ? 'fill-[#003B95] text-[#003B95]' : 'text-slate-600'}`} />
              <span>{isPlaying ? 'Stop Play' : 'Play'}</span>
            </button>

            {/* Re-record Button */}
            <button
              id="voice-rerecord-btn"
              onClick={handleReRecord}
              className="px-5 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-2 transition-all shadow-2xs cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
              <span>Re-record</span>
            </button>
          </div>
        </div>

        {/* Action Button to trigger AI Processing */}
        <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-end gap-4">
          <button
            id="proceed-ai-analysis-btn"
            onClick={handleProceedToAI}
            className="px-6 py-3 bg-[#003B95] hover:bg-[#002D72] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md flex items-center gap-2.5 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-blue-200" />
            <span>Process with AI Assistant</span>
          </button>
        </div>
      </div>
    </div>
  );
};
