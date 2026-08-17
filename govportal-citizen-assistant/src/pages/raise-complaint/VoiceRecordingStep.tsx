import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PriorityLevel } from '../../types';
import {
  ArrowLeft,
  Mic,
  Pause,
  Play,
  Square,
  RotateCcw,
  FileText,
  Sparkles,
  Volume2,
} from 'lucide-react';

const API_BASE_URL = 'http://127.0.0.1:8000';

export const VoiceRecordingStep: React.FC = () => {
  const { complaintDraft, setComplaintDraft } = useApp();

  const [seconds, setSeconds] = useState(0);
  const [playbackSeconds, setPlaybackSeconds] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [recordingStarted, setRecordingStarted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playbackSourceCreatedRef = useRef(false);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;

    return `${String(mins).padStart(2, '0')} : ${String(secs).padStart(
      2,
      '0'
    )}`;
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    if (
      complaintDraft.isRecording &&
      !complaintDraft.isPaused
    ) {
      interval = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [
    complaintDraft.isRecording,
    complaintDraft.isPaused,
  ]);

  const stopWaveformAnimation = () => {
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(
        animationFrameRef.current
      );

      animationFrameRef.current = null;
    }
  };

  const createAudioContext = () => {
    const AudioContextClass =
      window.AudioContext ||
      (
        window as typeof window & {
          webkitAudioContext?: typeof AudioContext;
        }
      ).webkitAudioContext;

    if (!AudioContextClass) {
      return null;
    }

    if (!audioContextRef.current) {
      audioContextRef.current =
        new AudioContextClass();
    }

    return audioContextRef.current;
  };

  const drawWaveform = () => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;

    if (!canvas || !analyser) {
      return;
    }

    const context = canvas.getContext('2d');

    if (!context) {
      return;
    }

    const width = canvas.width;
    const height = canvas.height;

    const bufferLength =
      analyser.frequencyBinCount;

    const dataArray =
      new Uint8Array(bufferLength);

    const draw = () => {
      animationFrameRef.current =
        requestAnimationFrame(draw);

      analyser.getByteFrequencyData(
        dataArray
      );

      context.clearRect(
        0,
        0,
        width,
        height
      );

      const centerX =
        width / 2;

      const centerY =
        height / 2;

      const barCount = 9;
      const barWidth = 7;
      const gap = 11;
      const maxHeight = 58;

      let totalEnergy = 0;

      const sampleSize =
        Math.min(
          bufferLength,
          40
        );

      for (
        let i = 0;
        i < sampleSize;
        i++
      ) {
        totalEnergy +=
          dataArray[i];
      }

      const averageEnergy =
        totalEnergy /
        sampleSize;

      const gatedEnergy =
        averageEnergy < 18
          ? 0
          : averageEnergy;

      context.shadowColor =
        '#10B981';

      context.shadowBlur = 15;

      context.fillStyle =
        '#10B981';

      for (
        let i = 0;
        i < barCount;
        i++
      ) {
        const dataIndex =
          Math.floor(
            (i / barCount) *
              (bufferLength * 0.4)
          );

        let value =
          dataArray[dataIndex] /
          255;

        if (
          gatedEnergy === 0
        ) {
          value = 0;
        }

        value = Math.min(
          1,
          value * 1.35
        );

        const centerBoost =
          1 -
          (i / barCount) *
            0.45;

        const barHeight =
          Math.max(
            4,
            value *
              maxHeight *
              centerBoost
          );

        const leftX =
          centerX -
          (i + 1) *
            (barWidth + gap);

        const rightX =
          centerX +
          i *
            (barWidth + gap);

        const y =
          centerY -
          barHeight / 2;

        context.beginPath();

        context.roundRect(
          leftX,
          y,
          barWidth,
          barHeight,
          5
        );

        context.fill();

        context.beginPath();

        context.roundRect(
          rightX,
          y,
          barWidth,
          barHeight,
          5
        );

        context.fill();
      }

      let centerValue =
        dataArray[0] /
        255;

      if (
        gatedEnergy === 0
      ) {
        centerValue = 0;
      }

      const centerHeight =
        Math.max(
          8,
          Math.min(
            1,
            centerValue *
              1.3
          ) *
            maxHeight *
            1.15
        );

      context.shadowBlur = 20;

      context.beginPath();

      context.roundRect(
        centerX -
          (barWidth + gap),
        centerY -
          centerHeight / 2,
        barWidth,
        centerHeight,
        5
      );

      context.fill();

      context.beginPath();

      context.roundRect(
        centerX,
        centerY -
          centerHeight / 2,
        barWidth,
        centerHeight,
        5
      );

      context.fill();

      context.shadowBlur = 0;
    };

    draw();
  };

  const startMicrophoneAnalyser = (
    stream: MediaStream
  ) => {
    const audioContext =
      createAudioContext();

    if (!audioContext) {
      return;
    }

    const analyser =
      audioContext.createAnalyser();

    analyser.fftSize = 256;

    analyser.smoothingTimeConstant =
      0.9;

    analyserRef.current =
      analyser;

    const source =
      audioContext.createMediaStreamSource(
        stream
      );

    source.connect(
      analyser
    );

    if (
      audioContext.state ===
      'suspended'
    ) {
      audioContext.resume();
    }

    drawWaveform();
  };

  const startRecording =
    async () => {
      try {
        setError(null);

        const stream =
          await navigator.mediaDevices.getUserMedia(
            {
              audio: {
                echoCancellation:
                  true,

                noiseSuppression:
                  true,

                autoGainControl:
                  true,

                channelCount: 1,

                sampleRate: 48000,
              },
            }
          );

        streamRef.current =
          stream;

        startMicrophoneAnalyser(
          stream
        );

        let options: MediaRecorderOptions =
          {};

        if (
          MediaRecorder.isTypeSupported(
            'audio/webm;codecs=opus'
          )
        ) {
          options = {
            mimeType:
              'audio/webm;codecs=opus',
          };
        } else if (
          MediaRecorder.isTypeSupported(
            'audio/webm'
          )
        ) {
          options = {
            mimeType:
              'audio/webm',
          };
        }

        const recorder =
          new MediaRecorder(
            stream,
            options
          );

        mediaRecorderRef.current =
          recorder;

        audioChunksRef.current =
          [];

        recorder.ondataavailable =
          event => {
            if (
              event.data.size >
              0
            ) {
              audioChunksRef.current.push(
                event.data
              );
            }
          };

        recorder.onstop = () => {
          const blob =
            new Blob(
              audioChunksRef.current,
              {
                type:
                  recorder.mimeType ||
                  'audio/webm',
              }
            );

          const url =
            URL.createObjectURL(
              blob
            );

          setAudioBlob(
            blob
          );

          setAudioUrl(
            url
          );

          if (
            audioRef.current
          ) {
            audioRef.current.src =
              url;

            audioRef.current.load();
          }

          stream
            .getTracks()
            .forEach(
              track =>
                track.stop()
            );

          streamRef.current =
            null;

          stopWaveformAnimation();

          if (
            audioContextRef.current
          ) {
            audioContextRef.current
              .close()
              .catch(
                () => undefined
              );
          }

          audioContextRef.current =
            null;

          analyserRef.current =
            null;

          playbackSourceCreatedRef.current =
            false;

          setComplaintDraft(
            prev => ({
              ...prev,

              isRecording:
                false,

              isPaused:
                false,

              recordingTime:
                seconds,
            })
          );
        };

        recorder.onerror =
          () => {
            setError(
              'An error occurred while recording audio.'
            );

            stream
              .getTracks()
              .forEach(
                track =>
                  track.stop()
              );

            stopWaveformAnimation();

            setComplaintDraft(
              prev => ({
                ...prev,

                isRecording:
                  false,

                isPaused:
                  false,
              })
            );
          };

        recorder.start(250);

        setSeconds(0);

        setPlaybackSeconds(
          0
        );

        setAudioBlob(
          null
        );

        setAudioUrl(
          null
        );

        setRecordingStarted(
          true
        );

        setComplaintDraft(
          prev => ({
            ...prev,

            isRecording:
              true,

            isPaused:
              false,
          })
        );
      } catch (err) {
        console.error(err);

        setError(
          'Microphone access failed. Please allow microphone permission and try again.'
        );

        setComplaintDraft(
          prev => ({
            ...prev,

            isRecording:
              false,

            isPaused:
              false,
          })
        );
      }
    };

  useEffect(() => {
    if (
      !recordingStarted &&
      !audioBlob
    ) {
      startRecording();
    }

    return () => {
      streamRef.current
        ?.getTracks()
        .forEach(
          track =>
            track.stop()
        );
    };
  }, []);

  const setupPlaybackAnalyser =
    () => {
      if (
        !audioRef.current ||
        playbackSourceCreatedRef.current
      ) {
        return;
      }

      const audioContext =
        createAudioContext();

      if (!audioContext) {
        return;
      }

      const analyser =
        audioContext.createAnalyser();

      analyser.fftSize =
        256;

      analyser.smoothingTimeConstant =
        0.9;

      analyserRef.current =
        analyser;

      const source =
        audioContext.createMediaElementSource(
          audioRef.current
        );

      source.connect(
        analyser
      );

      analyser.connect(
        audioContext.destination
      );

      playbackSourceCreatedRef.current =
        true;
    };

  const handlePauseToggle =
    () => {
      const recorder =
        mediaRecorderRef.current;

      if (!recorder) {
        return;
      }

      if (
        recorder.state ===
        'recording'
      ) {
        recorder.pause();

        setComplaintDraft(
          prev => ({
            ...prev,
            isPaused:
              true,
          })
        );
      } else if (
        recorder.state ===
        'paused'
      ) {
        recorder.resume();

        setComplaintDraft(
          prev => ({
            ...prev,
            isPaused:
              false,
          })
        );
      }
    };

  const handleStop = () => {
    const recorder =
      mediaRecorderRef.current;

    if (
      recorder &&
      (
        recorder.state ===
          'recording' ||
        recorder.state ===
          'paused'
      )
    ) {
      recorder.stop();
    }
  };

  const handlePlayToggle =
    async () => {
      if (
        !audioUrl ||
        !audioRef.current
      ) {
        setError(
          'No recording available to play.'
        );

        return;
      }

      try {
        const audio =
          audioRef.current;

        setupPlaybackAnalyser();

        if (
          audioContextRef.current
            ?.state ===
          'suspended'
        ) {
          await audioContextRef.current.resume();
        }

        if (
          !audio.paused
        ) {
          audio.pause();

          setIsPlaying(
            false
          );

          stopWaveformAnimation();

          return;
        }

        audio.currentTime =
          0;

        setPlaybackSeconds(
          0
        );

        setIsPlaying(
          true
        );

        drawWaveform();

        await audio.play();
      } catch (err) {
        console.error(err);

        setIsPlaying(
          false
        );

        stopWaveformAnimation();

        setError(
          'Unable to play the recording. Please try again.'
        );
      }
    };

  const handleReRecord =
    async () => {
      try {
        if (
          mediaRecorderRef.current
            ?.state !==
          'inactive'
        ) {
          mediaRecorderRef.current?.stop();
        }

        streamRef.current
          ?.getTracks()
          .forEach(
            track =>
              track.stop()
          );

        audioRef.current?.pause();

        stopWaveformAnimation();

        if (
          audioContextRef.current
        ) {
          await audioContextRef.current
            .close()
            .catch(
              () => undefined
            );
        }

        audioContextRef.current =
          null;

        analyserRef.current =
          null;

        playbackSourceCreatedRef.current =
          false;

        if (audioUrl) {
          URL.revokeObjectURL(
            audioUrl
          );
        }

        setAudioBlob(
          null
        );

        setAudioUrl(
          null
        );

        setSeconds(
          0
        );

        setPlaybackSeconds(
          0
        );

        setIsPlaying(
          false
        );

        setRecordingStarted(
          false
        );

        setError(
          null
        );

        setComplaintDraft(
          prev => ({
            ...prev,

            recordingTime:
              0,

            isRecording:
              false,

            isPaused:
              false,
          })
        );

        await startRecording();
      } catch (err) {
        console.error(err);
      }
    };

  const handleBackToMethodSelection =
    () => {
      mediaRecorderRef.current?.stop();

      streamRef.current
        ?.getTracks()
        .forEach(
          track =>
            track.stop()
        );

      stopWaveformAnimation();

      setComplaintDraft(
        prev => ({
          ...prev,

          step:
            'method-selection',

          isRecording:
            false,

          isPaused:
            false,
        })
      );
    };

  const handleSwitchToText =
    () => {
      mediaRecorderRef.current?.stop();

      streamRef.current
        ?.getTracks()
        .forEach(
          track =>
            track.stop()
        );

      stopWaveformAnimation();

      setComplaintDraft(
        prev => ({
          ...prev,

          step:
            'text-description',

          mode:
            'text',

          isRecording:
            false,

          isPaused:
            false,
        })
      );
    };

  // ============================================================
  // REAL BACKEND INTEGRATION
  // Audio -> FastAPI -> Whisper -> AI -> Review
  // ============================================================

  const handleProceedToAI =
    async () => {
      if (!audioBlob) {
        setError(
          'Please record your complaint before processing it.'
        );

        return;
      }

      setError(null);
      setIsProcessing(true);

      try {
        audioRef.current?.pause();

        setIsPlaying(false);

        stopWaveformAnimation();

        setComplaintDraft(
          prev => ({
            ...prev,

            step:
              'ai-processing',

            mode:
              'voice',

            recordingTime:
              seconds,
          })
        );

        const formData =
          new FormData();

        formData.append(
          'file',
          audioBlob,
          'citizen-complaint.webm'
        );

        console.log(
          'Sending audio to:',
          `${API_BASE_URL}/process-complaint`
        );

        const response =
          await fetch(
            `${API_BASE_URL}/process-complaint`,
            {
              method:
                'POST',

              body:
                formData,
            }
          );

        const result =
          await response.json();

        // IMPORTANT:
        // Check the real backend response in DevTools.
        console.log(
          '========== FASTAPI RESPONSE =========='
        );

        console.log(
          result
        );

        console.log(
          '======================================='
        );

        if (
          !response.ok
        ) {
          throw new Error(
            result?.detail ||
              result?.message ||
              `Backend error: ${response.status}`
          );
        }

        /*
         * Support both:
         *
         * {
         *   transcript: "...",
         *   analysis: {...}
         * }
         *
         * and:
         *
         * {
         *   data: {
         *     transcript: "...",
         *     analysis: {...}
         *   }
         * }
         */

        const responseData =
          result?.data ||
          result?.result ||
          result;

        const transcript =
          String(
            responseData?.transcript ||
              result?.transcript ||
              responseData?.text ||
              result?.text ||
              ''
          ).trim();

        const analysis =
          responseData?.analysis ||
          result?.analysis ||
          responseData?.ai_analysis ||
          result?.ai_analysis ||
          {};

        /*
         * Extract AI fields.
         *
         * Different backend versions may use slightly
         * different names, so we support all of them.
         */

        const category =
          String(
            analysis?.category ||
              analysis?.complaint_category ||
              analysis?.type ||
              ''
          ).trim();

        const department =
          String(
            analysis?.department ||
              analysis?.recommended_department ||
              analysis?.assigned_department ||
              analysis?.responsible_department ||
              ''
          ).trim();

        const location =
          String(
            analysis?.location ||
              analysis?.landmark ||
              analysis?.place ||
              ''
          ).trim();

        const summary =
          String(
            analysis?.summary ||
              analysis?.description ||
              analysis?.complaint_summary ||
              ''
          ).trim();

        const issueTitle =
          String(
            analysis?.issueTitle ||
              analysis?.issue_title ||
              analysis?.title ||
              category ||
              ''
          ).trim();

        const rawPriority =
          String(
            analysis?.priority ||
              analysis?.priority_level ||
              'MEDIUM'
          ).toUpperCase();

        /*
         * Convert backend priority into the frontend
         * PriorityLevel type.
         */

        const priorityMap: Record<
          string,
          PriorityLevel
        > = {
          CRITICAL:
            'High',

          HIGH:
            'High',

          MEDIUM:
            'Medium',

          LOW:
            'Low',
        };

        const priority =
          priorityMap[
            rawPriority
          ] || 'Medium';

        /*
         * If Whisper did not return a transcript,
         * don't silently show a blank Review screen.
         */

        if (!transcript) {
          throw new Error(
            'Whisper returned an empty transcript. Please record again.'
          );
        }

        /*
         * IMPORTANT:
         *
         * No old hardcoded complaint values are inserted.
         *
         * Everything below comes from the backend.
         */

        setComplaintDraft(
          prev => ({
            ...prev,

            step:
              'review',

            mode:
              'voice',

            recordingTime:
              seconds,

            issueTitle:
              issueTitle ||
              'Citizen Complaint',

            category:
              category,

            department:
              department,

            priority:
              priority,

            location:
              location,

            description:
              transcript ||
              summary,
          })
        );

      } catch (err) {
        console.error(
          'AI processing failed:',
          err
        );

        setError(
          err instanceof Error
            ? err.message
            : 'Unable to process your complaint.'
        );

        setComplaintDraft(
          prev => ({
            ...prev,

            step:
              'voice-recording',
          })
        );
      } finally {
        setIsProcessing(
          false
        );
      }
    };

  useEffect(() => {
    return () => {
      stopWaveformAnimation();

      streamRef.current
        ?.getTracks()
        .forEach(
          track =>
            track.stop()
        );

      if (
        audioContextRef.current
      ) {
        audioContextRef.current
          .close()
          .catch(
            () => undefined
          );
      }

      if (audioUrl) {
        URL.revokeObjectURL(
          audioUrl
        );
      }
    };
  }, [audioUrl]);

  return (
    <div
      id="raise-complaint-flow"
      className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-150"
    >
      <audio
        ref={audioRef}
        className="hidden"
        preload="auto"
        onTimeUpdate={() => {
          if (
            audioRef.current
          ) {
            setPlaybackSeconds(
              audioRef.current
                .currentTime
            );
          }
        }}
        onEnded={() => {
          setIsPlaying(
            false
          );

          stopWaveformAnimation();

          setPlaybackSeconds(
            0
          );

          if (
            audioRef.current
          ) {
            audioRef.current.currentTime =
              0;
          }
        }}
      />

      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Raise Complaint
        </h1>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-10 relative">

        <button
          id="record-step-back-btn"
          onClick={
            handleBackToMethodSelection
          }
          disabled={
            isProcessing
          }
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-[#003B95] transition-colors mb-6 cursor-pointer disabled:opacity-50"
        >
          <ArrowLeft className="w-4 h-4" />

          <span>
            Back to Method Selection
          </span>
        </button>

        <div className="flex justify-center mb-8">
          <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200/60">

            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold bg-white text-[#003B95] shadow-xs cursor-default"
            >
              <Mic className="w-3.5 h-3.5" />

              <span>
                Voice Recording
              </span>
            </button>

            <button
              type="button"
              onClick={
                handleSwitchToText
              }
              disabled={
                isProcessing
              }
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all text-slate-600 hover:text-slate-900 cursor-pointer disabled:opacity-50"
            >
              <FileText className="w-3.5 h-3.5" />

              <span>
                Text Description
              </span>
            </button>

          </div>
        </div>

        <div className="flex flex-col items-center text-center space-y-8 py-4">

          <div>
            <h2 className="text-2xl font-extrabold text-[#001D4A] tracking-tight mb-2">
              Record Your Complaint
            </h2>

            <p className="text-sm text-slate-500 font-normal">
              Please describe your issue clearly.
            </p>
          </div>

          <div className="relative flex items-center justify-center my-4">

            {(
              complaintDraft.isRecording ||
              isPlaying
            ) && (
              <div className="absolute w-72 h-40 rounded-full bg-emerald-100/50 blur-2xl pointer-events-none" />
            )}

            <div className="relative w-80 h-48 rounded-3xl bg-[#EAFBF3] border-[6px] border-[#D1F7E4] flex items-center justify-center z-10 shadow-sm">

              <canvas
                ref={
                  canvasRef
                }
                width={320}
                height={160}
                className="absolute inset-0 w-full h-full"
              />

              <div className="relative z-20 flex items-center justify-center">

                <div className="w-20 h-20 rounded-full bg-[#10B981] flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.55)]">

                  <Mic className="w-9 h-9 text-white" />

                </div>

              </div>

            </div>

          </div>

          <div className="font-mono text-2xl font-extrabold text-[#0D9488] tracking-wider">

            {isPlaying
              ? `${formatTimer(
                  Math.floor(
                    playbackSeconds
                  )
                )} / ${formatTimer(
                  seconds
                )}`
              : formatTimer(
                  seconds
                )}

          </div>

          <div className="text-xs font-medium text-slate-400">

            {isProcessing ? (

              <span className="text-blue-600 font-semibold flex items-center gap-1.5 justify-center">

                <Sparkles className="w-4 h-4 animate-spin" />

                Processing your complaint with AI...

              </span>

            ) : isPlaying ? (

              <span className="text-blue-600 font-semibold flex items-center gap-1.5 justify-center">

                <Volume2 className="w-4 h-4 animate-bounce" />

                Playing recorded preview...

              </span>

            ) : complaintDraft.isPaused ? (

              <span className="text-amber-600 font-semibold">
                Recording paused
              </span>

            ) : !complaintDraft.isRecording ? (

              <span className="text-emerald-600 font-semibold">
                Recording completed
              </span>

            ) : (

              <span className="animate-pulse text-slate-400">
                Recording...
              </span>

            )}

          </div>

          {error && (
            <div className="text-sm font-semibold text-red-600 max-w-lg">
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">

            <button
              id="voice-pause-btn"
              onClick={
                handlePauseToggle
              }
              disabled={
                !complaintDraft.isRecording ||
                isProcessing
              }
              className="px-5 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-2 transition-all shadow-2xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Pause className="w-3.5 h-3.5 text-slate-600" />

              <span>
                {complaintDraft.isPaused
                  ? 'Resume'
                  : 'Pause'}
              </span>
            </button>

            <button
              id="voice-stop-btn"
              onClick={
                handleStop
              }
              disabled={
                !complaintDraft.isRecording ||
                isProcessing
              }
              className="px-5 py-2.5 rounded-lg border-2 border-rose-500 hover:bg-rose-50 text-rose-600 text-xs font-bold flex items-center gap-2 transition-all shadow-2xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Square className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />

              <span>
                Stop
              </span>
            </button>

            <button
              id="voice-play-btn"
              onClick={
                handlePlayToggle
              }
              disabled={
                !audioBlob ||
                isProcessing
              }
              className="px-5 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-2 transition-all shadow-2xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play
                className={`w-3.5 h-3.5 ${
                  isPlaying
                    ? 'fill-[#003B95] text-[#003B95]'
                    : 'text-slate-600'
                }`}
              />

              <span>
                {isPlaying
                  ? 'Stop Play'
                  : 'Play'}
              </span>
            </button>

            <button
              id="voice-rerecord-btn"
              onClick={
                handleReRecord
              }
              disabled={
                isProcessing
              }
              className="px-5 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-2 transition-all shadow-2xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-600" />

              <span>
                Re-record
              </span>
            </button>

          </div>

        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-end gap-4">

          <button
            id="proceed-ai-analysis-btn"
            onClick={
              handleProceedToAI
            }
            disabled={
              !audioBlob ||
              isProcessing
            }
            className="px-6 py-3 bg-[#003B95] hover:bg-[#002D72] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md flex items-center gap-2.5 transition-all transform hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >

            <Sparkles
              className={`w-4 h-4 text-blue-200 ${
                isProcessing
                  ? 'animate-spin'
                  : ''
              }`}
            />

            <span>
              {isProcessing
                ? 'Processing...'
                : 'Process with AI Assistant'}
            </span>

          </button>

        </div>

      </div>
    </div>
  );
};