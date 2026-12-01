import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  Square, 
  Volume2, 
  EyeOff, 
  Clock, 
  Sparkles, 
  Award, 
  AlertCircle, 
  Activity,
  Gauge,
  PauseCircle,
  MessageSquareText
} from 'lucide-react';
import { IFA_QUESTIONS } from '../data/ifaSpeakingData';
import { evaluateSingleAnswer } from '../services/aiService';

const FILLER_REGEX = /\b(um|uh|er|ah|hmm)\b/gi;

export default function ShadowingStudio({ initialQuestion }) {
  const [selectedQuestion, setSelectedQuestion] = useState(initialQuestion || IFA_QUESTIONS[0]);
  const [shadowingMode, setShadowingMode] = useState('full'); // 'full', 'masked', 'blind'
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState(null);
  const [recordingSeconds, setRecordingSeconds] = useState(30);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Live speech-to-text & fluency metrics
  const [userTranscript, setUserTranscript] = useState('');
  const [speechMetrics, setSpeechMetrics] = useState(null);
  const [speechSupported, setSpeechSupported] = useState(true);

  // AI Evaluation state
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState(null);
  const [evalError, setEvalError] = useState(null);

  const mediaRecorderRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recognitionRef = useRef(null);
  const isRecordingRef = useRef(false);
  const accumulatedTranscriptRef = useRef('');
  const currentTranscriptRef = useRef('');
  const startTimeRef = useRef(null);
  const lastSpeechTimestampRef = useRef(null);
  const longPausesRef = useRef(0);

  // Sync if initialQuestion prop changes
  useEffect(() => {
    if (initialQuestion) {
      setSelectedQuestion(initialQuestion);
      setRecordedAudioUrl(null);
      setUserTranscript('');
      setSpeechMetrics(null);
      setEvaluationResult(null);
      setEvalError(null);
    }
  }, [initialQuestion]);

  // Fetch effective answer (custom answer if saved in localStorage)
  const getAnswerText = (q) => {
    try {
      const saved = localStorage.getItem('ifa-custom-answers');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed[q.id]) return parsed[q.id];
      }
    } catch (e) {
      console.error(e);
    }
    return q.studentSample || q.suggestedSample || "";
  };

  const currentAnswer = getAnswerText(selectedQuestion);

  // Masking words for 'masked' mode
  const getMaskedText = (text) => {
    if (!text) return "";
    const words = text.split(" ");
    return words.map((w, idx) => (idx % 3 === 0 ? "_____" : w)).join(" ");
  };

  // TTS speak question
  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Setup SpeechRecognition support check & full unmount cleanup
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
    }
    return () => {
      isRecordingRef.current = false;
      window.speechSynthesis?.cancel();

      if (recognitionRef.current) {
        try {
          recognitionRef.current.onend = null;
          recognitionRef.current.abort?.();
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
        recognitionRef.current = null;
      }

      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.onstop = null;
          mediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }

      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
        mediaStreamRef.current = null;
      }
    };
  }, []);

  // Countdown timer
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && recordingSeconds > 0) {
      interval = setInterval(() => {
        setRecordingSeconds(prev => prev - 1);
      }, 1000);
    } else if (recordingSeconds === 0 && isRecording) {
      stopRecording();
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, recordingSeconds, isRecording]);

  const computeFluencyMetrics = (transcriptText, startMs) => {
    const durationSec = Math.max(1, Math.round((Date.now() - startMs) / 1000));
    const words = transcriptText.trim() ? transcriptText.trim().split(/\s+/) : [];
    const wordCount = words.length;
    const wpm = Math.round((wordCount / durationSec) * 60);
    const fillerMatches = transcriptText.match(FILLER_REGEX) || [];

    return {
      durationSec,
      wordCount,
      wpm,
      longPauses: longPausesRef.current,
      fillerWords: fillerMatches
    };
  };

  // Audio Recording + Live Speech Recognition handlers
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
      mediaStreamRef.current = stream;
      audioChunksRef.current = [];
      const recorder = new MediaRecorder(stream);

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudioUrl(audioUrl);
        stream.getTracks().forEach(track => track.stop());
        if (mediaStreamRef.current === stream) {
          mediaStreamRef.current = null;
        }
      };

      // Reset speech tracking
      accumulatedTranscriptRef.current = '';
      currentTranscriptRef.current = '';
      setUserTranscript('');
      setSpeechMetrics(null);
      setEvaluationResult(null);
      setEvalError(null);
      startTimeRef.current = Date.now();
      lastSpeechTimestampRef.current = Date.now();
      longPausesRef.current = 0;

      // Start SpeechRecognition if supported
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event) => {
          const now = Date.now();
          if (lastSpeechTimestampRef.current && now - lastSpeechTimestampRef.current > 1500) {
            longPausesRef.current += 1;
          }
          lastSpeechTimestampRef.current = now;

          let sessionText = '';
          for (let i = 0; i < event.results.length; i++) {
            sessionText += event.results[i][0].transcript + ' ';
          }
          const cleanSession = sessionText.trim();
          const full = accumulatedTranscriptRef.current
            ? `${accumulatedTranscriptRef.current} ${cleanSession}`.trim()
            : cleanSession;

          currentTranscriptRef.current = full;
          setUserTranscript(full);
        };

        recognition.onerror = (event) => {
          console.warn("Speech recognition notice:", event.error);
        };

        recognition.onend = () => {
          if (isRecordingRef.current) {
            accumulatedTranscriptRef.current = currentTranscriptRef.current;
            try {
              recognition.start();
            } catch {
              // ignore restart errors
            }
          }
        };

        recognitionRef.current = recognition;
        try {
          recognition.start();
        } catch {
          // ignore
        }
      }

      mediaRecorderRef.current = recorder;
      recorder.start();
      isRecordingRef.current = true;
      setIsRecording(true);
      setRecordingSeconds(30);
      setIsTimerRunning(true);
    } catch {
      alert("Không thể truy cập microphone. Vui lòng cấp quyền micro trong trình duyệt!");
    }
  };

  const stopRecording = () => {
    isRecordingRef.current = false;
    setIsRecording(false);
    setIsTimerRunning(false);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }

    if (startTimeRef.current) {
      const metrics = computeFluencyMetrics(currentTranscriptRef.current, startTimeRef.current);
      setSpeechMetrics(metrics);
    }
  };

  // Trigger AI evaluation on user's actual spoken transcript + fluency metrics
  const handleEvaluate = async () => {
    const textToEvaluate = userTranscript.trim();
    if (!textToEvaluate) {
      setEvalError("Chưa ghi nhận được giọng nói hoặc văn bản trả lời. Hãy nói rõ vào micro hoặc nhập câu trả lời của bạn vào ô bên dưới rồi bấm chấm điểm.");
      return;
    }

    const finalMetrics = speechMetrics || {
      durationSec: Math.max(1, 30 - recordingSeconds),
      wordCount: textToEvaluate.split(/\s+/).length,
      wpm: Math.round((textToEvaluate.split(/\s+/).length / Math.max(1, 30 - recordingSeconds)) * 60),
      longPauses: longPausesRef.current,
      fillerWords: textToEvaluate.match(FILLER_REGEX) || []
    };

    setIsEvaluating(true);
    setEvalError(null);
    try {
      const result = await evaluateSingleAnswer(
        selectedQuestion.question,
        currentAnswer,
        textToEvaluate,
        finalMetrics
      );
      setEvaluationResult(result);
    } catch (err) {
      setEvalError(err.message || "Lỗi khi gọi AI chấm điểm. Vui lòng kiểm tra API Key.");
    } finally {
      setIsEvaluating(false);
    }
  };

  const getPaceBadge = (wpm) => {
    if (!wpm) return { label: "Chưa có dữ liệu", color: "bg-slate-100 text-slate-600" };
    if (wpm < 95) return { label: "Hơi chậm (Cần nối ý mượt hơn)", color: "bg-amber-100 text-amber-800" };
    if (wpm <= 155) return { label: "Nhịp độ tự nhiên (Chuẩn IELTS)", color: "bg-emerald-100 text-emerald-800" };
    return { label: "Hơi nhanh (Chú ý ngắt nghỉ rõ)", color: "bg-blue-100 text-blue-800" };
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-700 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-semibold uppercase tracking-wider mb-2">
              <Mic className="w-3.5 h-3.5 text-cyan-300" />
              IFA Shadowing Room & 4-Skill AI Evaluator
            </div>
            <h2 className="text-2xl font-black">Phòng Luyện Phản Xạ Speaking</h2>
            <p className="text-blue-100 text-xs mt-1">
              Ghi âm giọng nói, đo tốc độ (WPM), phát hiện ngắt nghỉ ngập ngừng và chấm điểm 4 kỹ năng IELTS.
            </p>
          </div>

          {/* Shadowing Mode Selector */}
          <div className="bg-white/10 p-1.5 rounded-xl flex items-center gap-1 border border-white/20 self-start sm:self-auto">
            <button
              onClick={() => setShadowingMode('full')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                shadowingMode === 'full' ? 'bg-white text-blue-900 shadow' : 'text-blue-100 hover:text-white'
              }`}
            >
              Hiện chữ
            </button>
            <button
              onClick={() => setShadowingMode('masked')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                shadowingMode === 'masked' ? 'bg-white text-blue-900 shadow' : 'text-blue-100 hover:text-white'
              }`}
            >
              Ẩn 40% từ
            </button>
            <button
              onClick={() => setShadowingMode('blind')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                shadowingMode === 'blind' ? 'bg-white text-blue-900 shadow' : 'text-blue-100 hover:text-white'
              }`}
            >
              Ẩn toàn bộ (Thi thử)
            </button>
          </div>
        </div>
      </div>

      {/* Question Selector & Details */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-100">
          <span className="font-bold text-slate-700 uppercase">Chọn câu hỏi luyện thi:</span>
          <select
            value={selectedQuestion.id}
            onChange={(e) => {
              const q = IFA_QUESTIONS.find(item => item.id === e.target.value);
              if (q) {
                setSelectedQuestion(q);
                setRecordedAudioUrl(null);
                setUserTranscript('');
                setSpeechMetrics(null);
                setEvaluationResult(null);
                setEvalError(null);
              }
            }}
            className="p-1.5 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg max-w-xs focus:ring-2 focus:ring-blue-500"
          >
            {IFA_QUESTIONS.map(q => (
              <option key={q.id} value={q.id}>
                [{q.topic}] {q.question.slice(0, 50)}...
              </option>
            ))}
          </select>
        </div>

        {/* Question Prompt */}
        <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-blue-700 uppercase">
              Chủ đề: {selectedQuestion.topic} • Thì: {selectedQuestion.targetTense}
            </span>
            <button
              onClick={() => speakText(selectedQuestion.question)}
              className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-100 transition-colors flex items-center gap-1 text-xs font-semibold"
            >
              <Volume2 className="w-4 h-4" /> Nghe giám khảo
            </button>
          </div>
          <div className="text-base font-bold text-slate-900">
            "{selectedQuestion.question}"
          </div>
        </div>

        {/* Shadowing Text Display */}
        <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 min-h-[100px] flex flex-col justify-center">
          {shadowingMode === 'full' && (
            <div className="text-sm text-slate-800 leading-relaxed">
              {currentAnswer}
            </div>
          )}

          {shadowingMode === 'masked' && (
            <div className="text-sm text-slate-800 leading-relaxed font-mono">
              {getMaskedText(currentAnswer)}
            </div>
          )}

          {shadowingMode === 'blind' && (
            <div className="text-center py-3 text-slate-400 space-y-1">
              <EyeOff className="w-6 h-6 mx-auto text-slate-400" />
              <div className="text-xs font-medium">Chế độ thi thử: Câu trả lời đang được ẩn. Hãy nói tự nhiên!</div>
            </div>
          )}
        </div>

        {/* Recording Controls & Timer */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {!isRecording ? (
              <button
                onClick={startRecording}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-md flex items-center gap-2 transition-all"
              >
                <Mic className="w-4 h-4" /> Bắt đầu ghi âm bài nói
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm shadow-md flex items-center gap-2 animate-pulse transition-all"
              >
                <Square className="w-4 h-4 text-rose-400 fill-current" /> Dừng ghi âm
              </button>
            )}

            <div className={`font-mono text-sm font-black px-3 py-2 rounded-xl flex items-center gap-1.5 ${
              recordingSeconds <= 5 ? 'bg-rose-100 text-rose-700 animate-pulse' : 'bg-slate-100 text-slate-700'
            }`}>
              <Clock className="w-4 h-4" /> 00:{recordingSeconds < 10 ? `0${recordingSeconds}` : recordingSeconds}
            </div>
          </div>

          {recordedAudioUrl && (
            <audio src={recordedAudioUrl} controls className="h-9 w-full sm:w-52" />
          )}
        </div>

        {/* Live Transcript & Fluency Metrics */}
        {(isRecording || userTranscript || recordedAudioUrl) && (
          <div className="pt-3 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1.5">
                <MessageSquareText className="w-4 h-4 text-indigo-600" />
                Nội dung bạn đã nói (Speech-to-Text):
              </span>
              {!speechSupported && (
                <span className="text-amber-600 font-medium">
                  Trình duyệt không hỗ trợ nhận diện giọng nói tự động — bạn có thể gõ lại câu vừa nói
                </span>
              )}
            </div>

            <textarea
              value={userTranscript}
              onChange={(e) => setUserTranscript(e.target.value)}
              rows={3}
              placeholder={isRecording ? "Đang lắng nghe giọng nói của bạn..." : "Nội dung giọng nói sẽ hiện ở đây (bạn cũng có thể chỉnh sửa trước khi chấm)..."}
              className="w-full p-3 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Real-time Fluency & Pause Metrics Bar */}
            {speechMetrics && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-indigo-50/60 p-3 rounded-xl border border-indigo-100">
                <div className="bg-white p-2.5 rounded-lg border border-indigo-100">
                  <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                    <Clock className="w-3 h-3 text-blue-500" /> Thời lượng
                  </div>
                  <div className="text-sm font-black text-slate-800">{speechMetrics.durationSec}s ({speechMetrics.wordCount} từ)</div>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-indigo-100">
                  <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                    <Gauge className="w-3 h-3 text-emerald-500" /> Tốc độ nói
                  </div>
                  <div className="text-sm font-black text-slate-800">{speechMetrics.wpm} WPM</div>
                  <span className={`inline-block mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold ${getPaceBadge(speechMetrics.wpm).color}`}>
                    {getPaceBadge(speechMetrics.wpm).label}
                  </span>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-indigo-100">
                  <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                    <PauseCircle className="w-3 h-3 text-amber-500" /> Ngắt nghỉ dài
                  </div>
                  <div className="text-sm font-black text-slate-800">{speechMetrics.longPauses} lần (&gt;1.5s)</div>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-indigo-100">
                  <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                    <Activity className="w-3 h-3 text-rose-500" /> Từ đệm (um/uh)
                  </div>
                  <div className="text-sm font-black text-slate-800">{speechMetrics.fillerWords.length} lần</div>
                </div>
              </div>
            )}

            <div className="flex justify-end">
              <button
                onClick={handleEvaluate}
                disabled={isEvaluating || isRecording}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md flex items-center gap-2 transition-all disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 text-yellow-300" />
                {isEvaluating ? "AI Giám khảo đang chấm 4 kỹ năng..." : "Chấm điểm 4 kỹ năng & Độ trôi chảy"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* AI 4-Skill Evaluation Result Card */}
      {evaluationResult && (
        <div className="bg-white rounded-2xl border-2 border-emerald-300 p-6 shadow-md space-y-5 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <Award className="w-7 h-7 text-emerald-600" />
              <div>
                <h4 className="font-extrabold text-slate-900 text-base">Đánh Giá 4 Kỹ Năng IELTS Speaking</h4>
                <div className="text-xs text-slate-500">Fluency • Lexical Resource • Grammar • Pronunciation</div>
              </div>
            </div>
            <div className="px-4 py-1.5 bg-emerald-600 text-white rounded-xl text-center shadow-sm">
              <div className="text-[10px] font-bold uppercase opacity-90">Overall Band</div>
              <div className="text-xl font-black">{evaluationResult.band || "5.5"}</div>
            </div>
          </div>

          {/* 4 IELTS Criteria Cards */}
          {evaluationResult.criteria && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { key: 'fc', title: 'Fluency & Coherence (Độ trôi chảy & Ngắt nghỉ)', color: 'border-blue-200 bg-blue-50/40 text-blue-800' },
                { key: 'lr', title: 'Lexical Resource (Từ vựng & Collocations)', color: 'border-purple-200 bg-purple-50/40 text-purple-800' },
                { key: 'gra', title: 'Grammatical Range (Ngữ pháp & Chia thì)', color: 'border-amber-200 bg-amber-50/40 text-amber-800' },
                { key: 'pr', title: 'Pronunciation (Phát âm & Ngữ điệu)', color: 'border-emerald-200 bg-emerald-50/40 text-emerald-800' }
              ].map((item) => {
                const score = evaluationResult.criteria?.[item.key] ?? "-";
                const fb = evaluationResult.criteriaFeedback?.[item.key];
                return (
                  <div key={item.key} className={`p-3.5 rounded-xl border ${item.color} space-y-1.5`}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">{item.title}</span>
                      <span className="px-2 py-0.5 bg-white rounded-md font-black text-xs shadow-sm">
                        {score}
                      </span>
                    </div>
                    {fb && <p className="text-xs text-slate-700 leading-relaxed">{fb}</p>}
                  </div>
                );
              })}
            </div>
          )}

          {/* Fluency & Pause Analysis */}
          {evaluationResult.fluencyAnalysis && (
            <div className="p-3.5 bg-indigo-50 rounded-xl border border-indigo-200 text-xs text-indigo-950 space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-indigo-800">
                <Activity className="w-4 h-4" /> Phân tích nhịp độ & Ngắt nghỉ:
              </div>
              <p className="leading-relaxed">{evaluationResult.fluencyAnalysis}</p>
            </div>
          )}

          {/* General Feedback & Improved Version */}
          <div className="text-sm text-slate-700 space-y-3">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs leading-relaxed">
              <strong>Nhận xét tổng quan:</strong> {evaluationResult.feedback}
            </div>

            {evaluationResult.improved && (
              <div className="p-4 bg-emerald-50 text-emerald-950 rounded-xl border border-emerald-200 text-xs space-y-1.5">
                <strong className="text-emerald-800 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Gợi ý nâng cấp câu trả lời tự nhiên hơn:
                </strong>
                <p className="italic text-sm leading-relaxed">"{evaluationResult.improved}"</p>
              </div>
            )}

            {evaluationResult.keyVocabulary?.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-bold text-slate-600">Từ vựng ăn điểm nên dùng:</span>
                {evaluationResult.keyVocabulary.map((v, idx) => (
                  <span key={idx} className="px-2.5 py-1 bg-amber-50 border border-amber-200 text-amber-900 rounded-lg font-semibold">
                    {v}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {evalError && (
        <div className="p-4 bg-rose-50 text-rose-700 text-xs font-semibold rounded-xl border border-rose-200 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {evalError}
        </div>
      )}
    </div>
  );
}
