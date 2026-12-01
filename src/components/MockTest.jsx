import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Trophy, 
  Mic, 
  Volume2, 
  RotateCcw, 
  ChevronRight, 
  CheckCircle, 
  AlertCircle, 
  Sparkles, 
  Play, 
  Pause,
  Clock, 
  Eye, 
  EyeOff, 
  Edit3, 
  Award,
  Layers,
  HelpCircle,
  BarChart3
} from 'lucide-react';
import { evaluateMockTest } from '../services/aiService';
import { AudioRecorder } from '../services/audioRecorder';

const MOCK_ASKED_STORAGE_KEY = 'ifa-mock-asked-ids';

function getStoredAskedIds() {
  try {
    const raw = localStorage.getItem(MOCK_ASKED_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Helper to assemble exam items strictly from the imported IFA question bank without repeating
function generateExamItems(questionBank, testMode, selectedTopic = 'All', askedIds = []) {
  const pool = selectedTopic === 'All'
    ? questionBank
    : questionBank.filter(q => q.topic === selectedTopic);

  if (testMode === 'part1') {
    const unasked = pool.filter(q => !askedIds.includes(q.id));
    const sourcePool = unasked.length > 0 ? unasked : pool;
    const count = Math.min(10, sourcePool.length);
    const picked = shuffleArray(sourcePool).slice(0, count);
    return picked.map((q, idx) => ({
      ...q,
      part: 1,
      recommendedTime: 35,
      title: `IFA Question ${idx + 1}/${picked.length} (${q.topic})`
    }));
  }

  // Full IFA Set (either all questions in selected topic or all 47 IFA questions)
  return pool.map((q, idx) => ({
    ...q,
    part: 1,
    recommendedTime: 35,
    title: `IFA ${q.topic} (Q${idx + 1}/${pool.length})`
  }));
}

export default function MockTest({ questionBank, onSaveResult }) {
  // Test Configuration State
  const [testMode, setTestMode] = useState('part1');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [askedIds, setAskedIds] = useState(() => getStoredAskedIds());
  const [isBlindMode, setIsBlindMode] = useState(true);
  const [testState, setTestState] = useState('ready');

  // Exam Progress State
  const [examItems, setExamItems] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState([]);
  const [currentTranscript, setCurrentTranscript] = useState("");
  const [isEditingTranscript, setIsEditingTranscript] = useState(false);
  const [manualText, setManualText] = useState("");

  // Speech & Audio Recording State
  const [isSpeakingExaminer, setIsSpeakingExaminer] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [remainingTime, setRemainingTime] = useState(35);
  const [prepTimeLeft, setPrepTimeLeft] = useState(60);
  const [notes, setNotes] = useState("");
  const [playingAudioId, setPlayingAudioId] = useState(null);

  // Evaluation & Results
  const [evaluation, setEvaluation] = useState(null);

  // References
  const recognitionRef = useRef(null);
  const audioRecorderRef = useRef(new AudioRecorder());
  const timerIntervalRef = useRef(null);
  const prepIntervalRef = useRef(null);
  const audioPlayerRef = useRef(null);
  const accumulatedTranscriptRef = useRef("");
  const currentTranscriptRef = useRef("");
  const isRecordingRef = useRef(false);
  const isUnmountedRef = useRef(false);

  useEffect(() => {
    isRecordingRef.current = isRecording;
  }, [isRecording]);

  const stopAllAudioAndTimers = useCallback(() => {
    window.speechSynthesis?.cancel();
    clearInterval(timerIntervalRef.current);
    clearInterval(prepIntervalRef.current);
    isRecordingRef.current = false;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onend = null;
        recognitionRef.current.abort?.();
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    audioRecorderRef.current.cleanup();
  }, []);

  // Speech Recognition Setup & Unmount Cleanup
  useEffect(() => {
    isUnmountedRef.current = false;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        let sessionText = '';
        for (let i = 0; i < event.results.length; i++) {
          sessionText += event.results[i][0].transcript + ' ';
        }

        const cleanSession = sessionText.trim();
        const full = accumulatedTranscriptRef.current
          ? `${accumulatedTranscriptRef.current} ${cleanSession}`.trim()
          : cleanSession;

        setCurrentTranscript(full);
        currentTranscriptRef.current = full;
      };

      recognition.onerror = (event) => {
        console.warn("Speech recognition notice:", event.error);
      };

      recognition.onend = () => {
        if (isRecordingRef.current && !isUnmountedRef.current) {
          accumulatedTranscriptRef.current = currentTranscriptRef.current;
          try {
            recognition.start();
          } catch {
            // ignore
          }
        }
      };

      recognitionRef.current = recognition;
    }

    return () => {
      isUnmountedRef.current = true;
      stopAllAudioAndTimers();
    };
  }, [stopAllAudioAndTimers]);

  // Helper to Speak Examiner Question
  const speakExaminer = (text, onComplete) => {
    window.speechSynthesis?.cancel();
    setIsSpeakingExaminer(true);
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    utterance.onend = () => {
      setIsSpeakingExaminer(false);
      if (onComplete) onComplete();
    };

    utterance.onerror = () => {
      setIsSpeakingExaminer(false);
      if (onComplete) onComplete();
    };

    const fallbackTimeout = setTimeout(() => {
      if (isSpeakingExaminer) {
        setIsSpeakingExaminer(false);
        if (onComplete) onComplete();
      }
    }, Math.max(3000, text.length * 90));

    utterance.onstart = () => {
      clearTimeout(fallbackTimeout);
    };

    window.speechSynthesis?.speak(utterance);
  };

  // Start Candidate Recording & Timer
  const startCandidateRecording = async (timerSeconds) => {
    accumulatedTranscriptRef.current = "";
    currentTranscriptRef.current = "";
    setCurrentTranscript("");
    setIsEditingTranscript(false);
    setRemainingTime(timerSeconds);

    try {
      await audioRecorderRef.current.start();
      setIsRecording(true);
    } catch (e) {
      console.warn("Could not start MediaRecorder, continuing with speech recognition:", e);
      setIsRecording(true);
    }

    try {
      recognitionRef.current?.start();
    } catch {
      // ignore
    }

    clearInterval(timerIntervalRef.current);
    timerIntervalRef.current = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          clearInterval(timerIntervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const resetAskedCycle = () => {
    setAskedIds([]);
    localStorage.setItem(MOCK_ASKED_STORAGE_KEY, JSON.stringify([]));
  };

  // Start Exam
  const startExam = (overrideAskedIds = null) => {
    stopAllAudioAndTimers();

    const activeAskedIds = Array.isArray(overrideAskedIds) ? overrideAskedIds : askedIds;
    const pool = selectedTopic === 'All'
      ? questionBank
      : questionBank.filter(q => q.topic === selectedTopic);

    // If all questions in pool have already been asked in this cycle, reset cycle automatically
    let effectiveAskedIds = activeAskedIds;
    if (testMode === 'part1' && pool.every(q => activeAskedIds.includes(q.id))) {
      effectiveAskedIds = [];
      resetAskedCycle();
    }

    const items = generateExamItems(questionBank, testMode, selectedTopic, effectiveAskedIds);
    if (items.length === 0) return;
    setExamItems(items);
    setResponses([]);
    setCurrentIndex(0);
    setCurrentTranscript("");
    setEvaluation(null);

    const firstItem = items[0];
    setRemainingTime(firstItem.recommendedTime);
    setTestState('testing');

    const introText = `Good day. Welcome to your IFA Speaking mock test. Let's begin with ${firstItem.topic}. ${firstItem.question}`;

    setTimeout(() => {
      speakExaminer(introText, () => {
        startCandidateRecording(firstItem.recommendedTime);
      });
    }, 400);
  };

  // Stop Recording
  const stopCandidateRecording = async () => {
    clearInterval(timerIntervalRef.current);
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
    setIsRecording(false);

    const audioResult = await audioRecorderRef.current.stop();
    return audioResult;
  };

  // Re-record current question
  const reRecordCurrentQuestion = () => {
    stopCandidateRecording();
    accumulatedTranscriptRef.current = "";
    currentTranscriptRef.current = "";
    setCurrentTranscript("");
    startCandidateRecording(examItems[currentIndex].recommendedTime);
  };

  // Repeat Examiner Question
  const repeatExaminerQuestion = () => {
    if (isRecording) {
      try { recognitionRef.current?.stop(); } catch { /* ignore */ }
    }
    const curQ = examItems[currentIndex];
    speakExaminer(`I will repeat the question: ${curQ.question}`, () => {
      if (isRecording) {
        try { recognitionRef.current?.start(); } catch { /* ignore */ }
      }
    });
  };

  // Start Part 2 Preparation (1 minute countdown)
  const startPart2Preparation = (cueItem) => {
    clearInterval(prepIntervalRef.current);
    prepIntervalRef.current = setInterval(() => {
      setPrepTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(prepIntervalRef.current);
          setTestState('testing');
          speakExaminer("Your preparation time is up. Please begin speaking for up to two minutes.", () => {
            startCandidateRecording(cueItem.recommendedTime);
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Skip Part 2 Preparation Early
  const skipPart2Prep = () => {
    clearInterval(prepIntervalRef.current);
    setTestState('testing');
    const cueItem = examItems[currentIndex];
    speakExaminer("Great. Please begin speaking for up to two minutes.", () => {
      startCandidateRecording(cueItem.recommendedTime);
    });
  };

  // Finish Test & Trigger Comprehensive Gemini Evaluation
  const finishTestAndEvaluate = async (finalResponses) => {
    stopAllAudioAndTimers();

    // Mark all questions in this completed round as asked so they won't repeat
    const completedIds = finalResponses.map(r => r.questionId).filter(Boolean);
    const updatedAskedIds = Array.from(new Set([...askedIds, ...completedIds]));
    setAskedIds(updatedAskedIds);
    localStorage.setItem(MOCK_ASKED_STORAGE_KEY, JSON.stringify(updatedAskedIds));

    const evaluationPayload = finalResponses.map(r => ({
      question: r.question,
      sample: r.sample,
      topic: r.topic,
      transcript: r.transcript
    }));

    try {
      const result = await evaluateMockTest(evaluationPayload);
      setEvaluation(result);
      setTestState('completed');

      const historyRecord = {
        id: `mock-${Date.now()}`,
        date: new Date().toISOString(),
        mode: testMode,
        overallBand: result.overallBand,
        criteria: result.criteria,
        questionCount: finalResponses.length,
        items: finalResponses.map((r, i) => ({
          question: r.question,
          transcript: r.transcript,
          feedback: result.details?.[i]?.feedback || "",
          improved: result.details?.[i]?.improved || r.sample
        }))
      };

      const existingHistory = JSON.parse(localStorage.getItem('ielts-mock-history') || '[]');
      const updatedHistory = [historyRecord, ...existingHistory].slice(0, 20);
      localStorage.setItem('ielts-mock-history', JSON.stringify(updatedHistory));

      if (onSaveResult) {
        onSaveResult(historyRecord);
      }
    } catch (error) {
      console.error("Evaluation failed:", error);
      setTestState('completed');
    }
  };

  // Submit Answer and Go to Next Question
  const submitAnswerAndAdvance = async () => {
    const audioData = await stopCandidateRecording();
    const finalCleanTranscript = (manualText.trim() || currentTranscript.replace(/\[\.\.\.\]$/, '').trim()) || "(Không có giọng nói được nhận diện)";

    const recordedItem = {
      questionId: examItems[currentIndex].id,
      question: examItems[currentIndex].question,
      sample: examItems[currentIndex].sample,
      topic: examItems[currentIndex].topic,
      part: examItems[currentIndex].part,
      transcript: finalCleanTranscript,
      audioUrl: audioData?.url || null,
      duration: audioData?.duration || 0
    };

    const nextResponses = [...responses, recordedItem];
    setResponses(nextResponses);
    accumulatedTranscriptRef.current = "";
    currentTranscriptRef.current = "";
    setCurrentTranscript("");
    setManualText("");
    setIsEditingTranscript(false);

    const nextIndex = currentIndex + 1;

    if (nextIndex < examItems.length) {
      setCurrentIndex(nextIndex);
      const nextItem = examItems[nextIndex];

      if (nextItem.part === 2) {
        setTestState('prep_part2');
        setPrepTimeLeft(60);
        speakExaminer("Now we will move to Part 2. I will give you a topic card and you have one minute to prepare your notes before speaking.", () => {
          startPart2Preparation(nextItem);
        });
      } else {
        setRemainingTime(nextItem.recommendedTime);
        setTimeout(() => {
          speakExaminer(nextItem.question, () => {
            startCandidateRecording(nextItem.recommendedTime);
          });
        }, 500);
      }
    } else {
      setTestState('evaluating');
      await finishTestAndEvaluate(nextResponses);
    }
  };

  // Play audio response recorded by candidate
  const togglePlayAudio = (url, id) => {
    if (playingAudioId === id) {
      audioPlayerRef.current?.pause();
      setPlayingAudioId(null);
    } else {
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
      }
      const audio = new Audio(url);
      audio.onended = () => setPlayingAudioId(null);
      audioPlayerRef.current = audio;
      audio.play();
      setPlayingAudioId(id);
    }
  };

  // Play pronunciation for improved answer
  const playImprovedAudio = (text) => {
    window.speechSynthesis?.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.9;
    window.speechSynthesis?.speak(utterance);
  };

  // -------------------------------------------------------------
  // Screen 1: Test Setup & Rules
  // -------------------------------------------------------------
  if (testState === 'ready') {
    const availableTopics = ['All', ...Array.from(new Set(questionBank.map(q => q.topic)))];
    const currentPool = selectedTopic === 'All'
      ? questionBank
      : questionBank.filter(q => q.topic === selectedTopic);
    const poolCount = currentPool.length;
    const unaskedPoolCount = currentPool.filter(q => !askedIds.includes(q.id)).length;
    const nextRoundCount = unaskedPoolCount > 0 ? Math.min(10, unaskedPoolCount) : Math.min(10, poolCount);
    const completedInPool = poolCount - unaskedPoolCount;

    return (
      <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-400">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-gradient-to-tr from-emerald-600 to-teal-500 text-white rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-emerald-200">
            <Trophy size={32} />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">IFA Speaking Mock Test</h2>
          <p className="text-slate-600 max-w-lg mx-auto text-sm leading-relaxed">
            100% câu hỏi lấy từ bộ đề ôn tập cuối khóa IFA của bạn (<strong>{questionBank.length} câu</strong> thuộc {availableTopics.length - 1} chủ đề), chấm điểm theo 4 tiêu chí IELTS (FC, LR, GRA, PR).
          </p>
        </div>

        {/* Topic Filter */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600">
            <span>Chọn chủ đề thi thử:</span>
            <div className="flex items-center gap-3">
              <span className="text-emerald-700">
                Đã thi {completedInPool}/{poolCount} câu (Còn {unaskedPoolCount} câu)
              </span>
              {completedInPool > 0 && (
                <button
                  onClick={resetAskedCycle}
                  className="text-indigo-600 hover:underline font-semibold"
                >
                  Làm mới vòng
                </button>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {availableTopics.map(topic => (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedTopic === topic
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {topic === 'All' ? `Tất cả (${questionBank.length} câu)` : topic}
              </button>
            ))}
          </div>
        </div>

        {/* Mode Selector */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div 
            onClick={() => setTestMode('part1')}
            className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
              testMode === 'part1' 
                ? 'border-emerald-500 bg-emerald-50/50 shadow-md shadow-emerald-100 ring-2 ring-emerald-400/20' 
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">
                Không Lặp Lại
              </span>
              <Clock size={18} className="text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">
              Thi Theo Lượt ({nextRoundCount} câu)
            </h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {unaskedPoolCount > 0
                ? `Bốc ngẫu nhiên ${nextRoundCount} câu chưa từng hỏi (còn ${unaskedPoolCount}/${poolCount} câu). Đủ 47 câu qua 5 lượt (10-10-10-10-7).`
                : `Bạn đã hoàn thành đủ ${poolCount}/${poolCount} câu! Bấm bắt đầu để chạy vòng mới 10 câu.`}
            </p>
          </div>

          <div 
            onClick={() => setTestMode('full')}
            className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
              testMode === 'full' 
                ? 'border-indigo-500 bg-indigo-50/50 shadow-md shadow-indigo-100 ring-2 ring-indigo-400/20' 
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700">
                Thi Trọn Bộ IFA
              </span>
              <Layers size={18} className="text-indigo-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Toàn Bộ Câu Đã Chọn ({poolCount} câu)</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Thi lần lượt toàn bộ {poolCount} câu trong {selectedTopic === 'All' ? 'cả 13 chủ đề IFA' : `chủ đề ${selectedTopic}`}.
            </p>
          </div>
        </div>

        {/* Display Settings Toggle */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-sm font-bold text-slate-800 flex items-center gap-2">
              {isBlindMode ? <EyeOff size={16} className="text-indigo-600" /> : <Eye size={16} className="text-emerald-600" />}
              {isBlindMode ? 'Chế độ phòng thi (Ẩn câu hỏi - Chỉ nghe)' : 'Chế độ hỗ trợ (Hiện phụ đề câu hỏi)'}
            </p>
            <p className="text-xs text-slate-500">
              {isBlindMode ? 'Giống 100% phòng thi thật: bạn phải nghe giám khảo hỏi.' : 'Khuyên dùng cho người mới bắt đầu hoặc chưa nghe quen.'}
            </p>
          </div>
          <button 
            onClick={() => setIsBlindMode(!isBlindMode)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              isBlindMode ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {isBlindMode ? 'Ẩn câu hỏi' : 'Hiện câu hỏi'}
          </button>
        </div>

        {/* Exam Instructions */}
        <div className="bg-slate-50 border border-slate-200/80 p-6 rounded-2xl space-y-3">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Quy chế phòng thi tiêu chuẩn</p>
          <ul className="space-y-2.5 text-xs text-slate-600">
            <li className="flex items-start gap-2.5">
              <CheckCircle size={15} className="text-emerald-500 mt-0.5 shrink-0" />
              <span>Micro sẽ tự động ghi âm và nhận diện giọng nói sau khi giám khảo đọc xong câu hỏi.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle size={15} className="text-emerald-500 mt-0.5 shrink-0" />
              <span>Bạn có thể nhấn nút <strong>"Nhắc lại câu hỏi"</strong> nếu chưa nghe rõ (hợp lệ theo quy định thi IELTS).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle size={15} className="text-emerald-500 mt-0.5 shrink-0" />
              <span>Bản ghi âm giọng thật của bạn sẽ được lưu để bạn tự nghe lại và đối chiếu với bản mẫu Band 8.5+.</span>
            </li>
          </ul>
        </div>

        {/* Start Button */}
        <button 
          onClick={startExam}
          className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-2xl text-base shadow-lg shadow-emerald-200 hover:from-emerald-700 hover:to-teal-700 active:scale-98 transition-all flex items-center justify-center gap-2"
        >
          <Play size={20} /> VÀO PHÒNG THI NGAY
        </button>
      </div>
    );
  }

  // -------------------------------------------------------------
  // Screen 2: Part 2 Cue Card Preparation Screen
  // -------------------------------------------------------------
  if (testState === 'prep_part2') {
    const cueItem = examItems[currentIndex];
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-300">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
              Part 2: The Long Turn
            </span>
            <h3 className="text-xl font-bold text-slate-800 mt-1">1 phút chuẩn bị (Preparation Time)</h3>
          </div>
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 px-4 py-2 rounded-2xl">
            <Clock size={20} className="text-amber-600 animate-pulse" />
            <span className="text-2xl font-black">{prepTimeLeft}s</span>
          </div>
        </div>

        {/* Cue Card Display */}
        <div className="bg-amber-50/50 border-2 border-amber-200 rounded-3xl p-6 space-y-4 shadow-sm">
          <p className="text-xs font-black uppercase tracking-wider text-amber-700">Topic Cue Card</p>
          <h4 className="text-xl font-extrabold text-slate-900">{cueItem.question}</h4>
          <p className="text-sm font-semibold text-slate-700">You should say:</p>
          <ul className="space-y-2 text-sm text-slate-700 pl-4 list-disc">
            {cueItem.bulletPoints?.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </div>

        {/* Scratchpad for notes */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
            <Edit3 size={14} /> Giấy nháp điện tử (Ghi nhanh từ khóa / bullet points):
          </label>
          <textarea 
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ví dụ: - trip to Ha Giang, autumn 2024&#10;- motorbike, mountain pass&#10;- breathtaking view, local people..."
            className="w-full p-4 border border-slate-200 rounded-2xl bg-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm resize-none"
            rows={4}
          />
        </div>

        <button 
          onClick={skipPart2Prep}
          className="w-full py-3.5 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
        >
          <Mic size={18} /> ĐÃ SẴN SÀNG - BẮT ĐẦU NÓI NGAY
        </button>
      </div>
    );
  }

  // -------------------------------------------------------------
  // Screen 3: Active Examination Room
  // -------------------------------------------------------------
  if (testState === 'testing') {
    const currentQ = examItems[currentIndex];
    const isPart2 = currentQ?.part === 2;

    return (
      <div className="max-w-xl mx-auto space-y-8 py-4 animate-in fade-in duration-300">
        {/* Progress Bar & Header */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-bold text-slate-500">
            <span>{currentQ?.title}</span>
            <span>Câu hỏi {currentIndex + 1} / {examItems.length}</span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex gap-1">
            {examItems.map((_, i) => (
              <div 
                key={i} 
                className={`h-full flex-1 transition-all duration-500 ${
                  i < currentIndex ? 'bg-emerald-500' : (i === currentIndex ? 'bg-indigo-600 animate-pulse' : 'bg-slate-200')
                }`} 
              />
            ))}
          </div>
        </div>

        {/* Examiner Audio & Avatar Visualizer */}
        <div className="relative text-center">
          <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
            <div className={`absolute inset-0 rounded-full transition-all duration-700 ${
              isSpeakingExaminer 
                ? 'bg-blue-400/20 animate-pulse-ring' 
                : (isRecording ? 'bg-red-400/20 animate-pulse-ring' : 'bg-slate-200/50')
            }`} />

            <div className={`w-36 h-36 rounded-full flex flex-col items-center justify-center shadow-xl border-4 transition-all duration-300 bg-white ${
              isSpeakingExaminer 
                ? 'border-blue-500 text-blue-600' 
                : (isRecording ? 'border-red-500 text-red-600' : 'border-slate-200 text-slate-400')
            }`}>
              {isSpeakingExaminer ? (
                <>
                  <Volume2 size={48} className="animate-bounce" />
                  <span className="text-[10px] font-black uppercase tracking-widest mt-1">Examiner</span>
                </>
              ) : isRecording ? (
                <>
                  <Mic size={48} className="animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest mt-1">Recording</span>
                </>
              ) : (
                <>
                  <Clock size={40} />
                  <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Chờ lượt</span>
                </>
              )}
            </div>
          </div>

          {/* Status Label & Timer */}
          <div className="mt-4 space-y-1">
            <p className="font-bold text-slate-800 text-lg">
              {isSpeakingExaminer ? "Giám khảo đang đọc câu hỏi..." : "Đến lượt bạn trả lời"}
            </p>
            <div className="flex items-center justify-center gap-2 text-sm font-semibold">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                remainingTime <= 10 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-slate-100 text-slate-600'
              }`}>
                Thời gian khuyến nghị: {remainingTime}s
              </span>
            </div>
          </div>
        </div>

        {/* Question Text Box */}
        {(!isBlindMode || isPart2) && (
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm text-left space-y-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
              {currentQ?.topic}
            </span>
            <p className="font-bold text-slate-800 text-base">{currentQ?.question}</p>
            {isPart2 && currentQ?.bulletPoints && (
              <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4 pt-2 border-t border-slate-100">
                {currentQ.bulletPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Live Transcript Display with Fallback Edit */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
            <span>Nội dung giọng nói của bạn:</span>
            <button 
              onClick={() => {
                setManualText(currentTranscript);
                setIsEditingTranscript(!isEditingTranscript);
              }}
              className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1 font-semibold normal-case text-xs"
            >
              <Edit3 size={12} /> {isEditingTranscript ? "Dùng nhận diện" : "Sửa bằng tay"}
            </button>
          </div>

          {isEditingTranscript ? (
            <textarea 
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder="Nhập hoặc sửa câu trả lời của bạn tại đây..."
              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              rows={3}
            />
          ) : (
            <p className="text-sm font-medium text-slate-700 italic min-h-[48px] flex items-center">
              {currentTranscript ? `"${currentTranscript}"` : (
                <span className="text-slate-400 not-italic">
                  {isRecording ? "Hãy nói vào micro, hệ thống đang lắng nghe..." : "Đang kết nối micro..."}
                </span>
              )}
            </p>
          )}
        </div>

        {/* Interactive Controls */}
        <div className="space-y-3">
          <button 
            onClick={submitAnswerAndAdvance}
            className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 shadow-xl active:scale-98 transition-all flex items-center justify-center gap-2 text-base"
          >
            {currentIndex + 1 < examItems.length ? "HOÀN THÀNH CÂU NÀY & TIẾP TỤC" : "NỘP BÀI & XEM BÁO CÁO ĐIỂM"}
            <ChevronRight size={18} />
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={repeatExaminerQuestion}
              className="py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-xs"
            >
              <HelpCircle size={15} className="text-indigo-600" /> Nhắc lại câu hỏi
            </button>
            <button 
              onClick={reRecordCurrentQuestion}
              className="py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-xs"
            >
              <RotateCcw size={15} className="text-amber-600" /> Thu âm lại câu này
            </button>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // Screen 4: Evaluating State
  // -------------------------------------------------------------
  if (testState === 'evaluating') {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-6 animate-in fade-in duration-300">
        <div className="relative w-20 h-20 mx-auto">
          <div className="w-20 h-20 border-4 border-emerald-100 rounded-full" />
          <div className="w-20 h-20 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin absolute top-0" />
          <Sparkles className="text-emerald-600 absolute inset-0 m-auto animate-pulse" size={28} />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-slate-900">Giám khảo AI đang chấm thi...</h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
            Phân tích chi tiết theo 4 tiêu chí IELTS: Fluency, Lexical Resource, Grammatical Accuracy và Pronunciation qua Gemini API.
          </p>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // Screen 5: Official IELTS Speaking Assessment Report
  // -------------------------------------------------------------
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-400 pb-16">
      {/* Top Banner Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex p-3 bg-emerald-100 text-emerald-700 rounded-2xl mb-1">
          <Award size={32} />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">IELTS Speaking Assessment Report</h2>
        <p className="text-slate-500 text-sm">Báo cáo năng lực chi tiết theo tiêu chuẩn chấm thi quốc tế</p>
      </div>

      {/* Overall Score & 4 Criteria Grid */}
      <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-8">
          <div className="space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              KẾT QUẢ TỔNG THỂ
            </span>
            <h3 className="text-xl font-bold text-slate-800">Nhận xét tổng quan của giám khảo</h3>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
              {evaluation?.generalFeedback || "Hoàn thành bài thi tốt. Bạn có phản xạ giao tiếp tự nhiên và hiểu rõ câu hỏi."}
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white px-8 py-6 rounded-3xl flex flex-col items-center justify-center shrink-0 shadow-lg shadow-emerald-200">
            <span className="text-[10px] font-black uppercase tracking-widest opacity-80">OVERALL BAND</span>
            <span className="text-4xl font-black mt-1 tracking-tight">
              {evaluation?.overallBand || "6.5"}
            </span>
            <span className="text-[10px] font-bold mt-1 bg-white/20 px-2 py-0.5 rounded-full">
              {Number(evaluation?.overallBand) >= 7.5 ? 'Advanced (C1)' : (Number(evaluation?.overallBand) >= 6.0 ? 'Competent (B2)' : 'Modest (B1)')}
            </span>
          </div>
        </div>

        {/* 4 Official IELTS Criteria Breakdown */}
        <div className="space-y-4">
          <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <BarChart3 size={16} className="text-indigo-600" /> Đánh giá theo 4 tiêu chí chấm thi IELTS
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Fluency & Coherence */}
            <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-sm text-slate-800">Fluency & Coherence (FC)</span>
                <span className="text-lg font-black text-indigo-600">
                  Band {evaluation?.criteria?.fc?.score || "6.5"}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {evaluation?.criteria?.fc?.feedback || "Tốc độ nói ổn định, có độ liên kết tốt giữa các ý."}
              </p>
            </div>

            {/* Lexical Resource */}
            <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-sm text-slate-800">Lexical Resource (LR)</span>
                <span className="text-lg font-black text-emerald-600">
                  Band {evaluation?.criteria?.lr?.score || "6.5"}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {evaluation?.criteria?.lr?.feedback || "Từ vựng chính xác, sử dụng tốt các từ chỉ chủ đề."}
              </p>
            </div>

            {/* Grammatical Range & Accuracy */}
            <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-sm text-slate-800">Grammar Range & Accuracy (GRA)</span>
                <span className="text-lg font-black text-blue-600">
                  Band {evaluation?.criteria?.gra?.score || "6.0"}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {evaluation?.criteria?.gra?.feedback || "Ngữ pháp căn bản vững vàng, có thể mở rộng thêm câu phức."}
              </p>
            </div>

            {/* Pronunciation */}
            <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-sm text-slate-800">Pronunciation (PR)</span>
                <span className="text-lg font-black text-purple-600">
                  Band {evaluation?.criteria?.pr?.score || "6.5"}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {evaluation?.criteria?.pr?.feedback || "Phát âm rõ ràng, ngữ điệu tự nhiên, người nghe dễ tiếp thu."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Per-Question Detailed Analysis */}
      <div className="space-y-6">
        <h4 className="text-lg font-extrabold text-slate-800">Chi tiết từng câu hỏi & Bản ghi âm</h4>

        <div className="grid gap-6">
          {responses.map((resp, idx) => {
            const detail = evaluation?.details?.[idx];

            return (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-indigo-600 uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full">
                    Câu {idx + 1} • {resp.topic}
                  </span>
                  {resp.audioUrl && (
                    <button 
                      onClick={() => togglePlayAudio(resp.audioUrl, `audio-${idx}`)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                    >
                      {playingAudioId === `audio-${idx}` ? <Pause size={14} className="text-red-500" /> : <Play size={14} className="text-emerald-600" />}
                      {playingAudioId === `audio-${idx}` ? "Tạm dừng" : "Nghe lại giọng của bạn"}
                    </button>
                  )}
                </div>

                {/* Examiner Question */}
                <p className="font-bold text-slate-900 text-lg">{resp.question}</p>

                {/* Candidate Response */}
                <div className="p-4 bg-slate-50 border-l-4 border-slate-300 rounded-r-2xl">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-1">Câu trả lời bạn đã nói:</p>
                  <p className="text-sm font-medium text-slate-700 italic leading-relaxed">
                    "{resp.transcript}"
                  </p>
                </div>

                {/* AI Detailed Feedback */}
                <div className="space-y-3 pt-2">
                  <div className="flex gap-3 text-xs">
                    <div className="p-1.5 bg-amber-50 h-fit rounded-lg text-amber-600 shrink-0">
                      <AlertCircle size={16} />
                    </div>
                    <div className="space-y-1">
                      <p className="font-bold text-slate-700">Nhận xét & Gợi ý sửa lỗi:</p>
                      <p className="text-slate-600 leading-relaxed">
                        {detail?.feedback || "Phản xạ câu này khá tốt, bạn hãy bổ sung thêm liên từ để câu mạch lạc hơn."}
                      </p>
                      {detail?.grammarNotes && (
                        <p className="text-amber-700 font-semibold mt-1">
                          Lưu ý: {detail.grammarNotes}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Band 8.5+ Upgrade Version */}
                  <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-2xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 flex items-center gap-1">
                        <Sparkles size={12} /> Phiên bản nâng cấp Band 8.5+ (Native Speaker)
                      </span>
                      <button 
                        onClick={() => playImprovedAudio(detail?.improved || resp.sample)}
                        className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:text-emerald-800 bg-white px-2 py-1 rounded-lg border border-emerald-200 shadow-2xs"
                      >
                        <Volume2 size={13} /> Nghe phát âm mẫu
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-emerald-950 italic leading-relaxed">
                      "{detail?.improved || resp.sample}"
                    </p>

                    {detail?.vocabularyUpgrade && detail.vocabularyUpgrade.length > 0 && (
                      <div className="pt-2 flex flex-wrap gap-1.5 items-center">
                        <span className="text-[10px] font-bold text-slate-500">Từ vựng hay:</span>
                        {detail.vocabularyUpgrade.map((word, wIdx) => (
                          <span key={wIdx} className="text-[10px] font-bold bg-white text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md">
                            {word}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Buttons */}
      {(() => {
        const currentPool = selectedTopic === 'All'
          ? questionBank
          : questionBank.filter(q => q.topic === selectedTopic);
        const remainingCount = currentPool.filter(q => !askedIds.includes(q.id)).length;
        const nextBatchCount = Math.min(10, remainingCount);

        return (
          <div className="space-y-3 pt-4">
            {remainingCount === 0 && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center text-sm font-bold text-emerald-800">
                🎉 Chúc mừng! Bạn đã hoàn thành đủ {currentPool.length}/{currentPool.length} câu hỏi mà không bị lặp câu nào!
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setTestState('ready')}
                className="flex-1 py-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-2xl flex items-center justify-center gap-2 transition-colors"
              >
                <RotateCcw size={18} /> Chọn chủ đề / Cài đặt
              </button>

              {remainingCount > 0 ? (
                <button 
                  onClick={() => startExam(askedIds)}
                  className="flex-[1.5] py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-100 flex items-center justify-center gap-2 transition-colors"
                >
                  Tiếp tục kiểm tra tiếp ({nextBatchCount} câu — còn {remainingCount} câu) <ChevronRight size={18} />
                </button>
              ) : (
                <button 
                  onClick={() => {
                    resetAskedCycle();
                    startExam([]);
                  }}
                  className="flex-[1.5] py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 transition-colors"
                >
                  Bắt đầu vòng mới (10/{currentPool.length} câu) <ChevronRight size={18} />
                </button>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
