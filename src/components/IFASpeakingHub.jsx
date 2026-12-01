import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  Edit3, 
  Volume2, 
  Play, 
  Bookmark, 
  RotateCcw, 
  Filter, 
  Search,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { IFA_SPEAKING_TOPICS, IFA_QUESTIONS } from '../data/ifaSpeakingData';

export default function IFASpeakingHub({ onStartPractice, onAnswersChange }) {
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [filterMode, setFilterMode] = useState('all'); // 'all', 'unanswered', 'answered'
  const [searchQuery, setSearchQuery] = useState('');
  const [customAnswers, setCustomAnswers] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  // Load custom answers from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ifa-custom-answers');
      if (saved) {
        setCustomAnswers(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load custom answers", e);
    }
  }, []);

  const saveCustomAnswer = (id, text) => {
    const updated = { ...customAnswers, [id]: text };
    setCustomAnswers(updated);
    localStorage.setItem('ifa-custom-answers', JSON.stringify(updated));
    setEditingId(null);
    if (onAnswersChange) onAnswersChange(updated);
  };

  const adoptSuggestedAnswer = (q) => {
    saveCustomAnswer(q.id, q.suggestedSample);
  };

  const getEffectiveAnswer = (q) => {
    if (customAnswers[q.id] !== undefined) {
      return customAnswers[q.id];
    }
    return q.studentSample;
  };

  const hasAnswer = (q) => {
    const ans = getEffectiveAnswer(q);
    return Boolean(ans && ans.trim().length > 0);
  };

  // TTS audio for examiner
  const speakQuestion = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Filter questions
  const filteredQuestions = IFA_QUESTIONS.filter((q) => {
    const matchesTopic = selectedTopic === 'All' || q.topic === selectedTopic;
    const answered = hasAnswer(q);
    
    let matchesFilter = true;
    if (filterMode === 'unanswered') {
      matchesFilter = !answered;
    } else if (filterMode === 'answered') {
      matchesFilter = answered;
    }

    const matchesSearch = 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.topic.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTopic && matchesFilter && matchesSearch;
  });

  const totalQuestions = IFA_QUESTIONS.length;
  const unansweredCount = IFA_QUESTIONS.filter(q => !hasAnswer(q)).length;
  const answeredCount = totalQuestions - unansweredCount;

  return (
    <div className="space-y-6">
      {/* Top Banner & Statistics */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              Đề cương Speaking Cuối Khóa IFA (Foundation)
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Kho Câu Hỏi Thi & Quản Lý Lời Giải
            </h2>
            <p className="text-blue-100 text-sm mt-1 max-w-xl">
              Theo dõi toàn bộ 13 chủ đề thi Speaking. Các câu chưa có đáp án được cung cấp bản mẫu chuẩn từ vựng Lessons 1–11 để bạn tùy chỉnh.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur p-4 rounded-xl border border-white/20">
            <div className="text-center px-3 border-r border-white/20">
              <div className="text-2xl font-black text-white">{totalQuestions}</div>
              <div className="text-xs text-blue-200">Tổng số câu</div>
            </div>
            <div className="text-center px-3 border-r border-white/20">
              <div className="text-2xl font-black text-amber-300">{unansweredCount}</div>
              <div className="text-xs text-amber-100">Cần chuẩn bị</div>
            </div>
            <div className="text-center px-3">
              <div className="text-2xl font-black text-emerald-300">{answeredCount}</div>
              <div className="text-xs text-emerald-100">Đã sẵn sàng</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Topic Selection Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 space-y-4">
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex p-1 bg-slate-100 rounded-lg text-sm font-medium">
            <button
              onClick={() => setFilterMode('unanswered')}
              className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 ${
                filterMode === 'unanswered'
                  ? 'bg-amber-500 text-white shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <AlertCircle className="w-4 h-4" />
              Cần soạn câu trả lời ({unansweredCount})
            </button>
            <button
              onClick={() => setFilterMode('all')}
              className={`px-4 py-2 rounded-md transition-all ${
                filterMode === 'all'
                  ? 'bg-blue-600 text-white shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tất cả câu hỏi ({totalQuestions})
            </button>
            <button
              onClick={() => setFilterMode('answered')}
              className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 ${
                filterMode === 'answered'
                  ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              Đã có lời giải ({totalQuestions - unansweredCount})
            </button>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm câu hỏi, chủ đề..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Topic Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
          {IFA_SPEAKING_TOPICS.map((topic) => (
            <button
              key={topic}
              onClick={() => setSelectedTopic(topic)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedTopic === topic
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {topic === 'All' ? 'Tất cả chủ đề' : topic}
            </button>
          ))}
        </div>
      </div>

      {/* Question Cards List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-slate-200">
            <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">Không tìm thấy câu hỏi phù hợp</h3>
            <p className="text-sm text-slate-500 mt-1">
              Bạn đã hoàn thành các câu hỏi trong bộ lọc này hoặc tìm kiếm không khớp.
            </p>
          </div>
        ) : (
          filteredQuestions.map((q, idx) => {
            const currentAnswer = getEffectiveAnswer(q);
            const isUnanswered = !currentAnswer || (q.isUnansweredInDoc && !customAnswers[q.id]);
            const isEditing = editingId === q.id;
            const isExpanded = expandedId === q.id;

            return (
              <div 
                key={q.id}
                className={`bg-white rounded-xl border transition-all ${
                  isUnanswered 
                    ? 'border-amber-300 bg-amber-50/20 shadow-sm' 
                    : 'border-slate-200 hover:border-slate-300'
                } p-5 space-y-4`}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
                      {q.topic}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                      🎯 Thì: {q.targetTense}
                    </span>
                    {isUnanswered ? (
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Chưa có lời giải trong docx
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Đã có lời giải
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <button
                      onClick={() => speakQuestion(q.question)}
                      title="Nghe giám khảo đọc câu hỏi"
                      className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onStartPractice && onStartPractice(q)}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-1.5 shadow-sm"
                    >
                      <Play className="w-3.5 h-3.5" /> Luyện nói
                    </button>
                  </div>
                </div>

                {/* Question Text */}
                <div className="text-base font-semibold text-slate-900 flex items-start gap-2">
                  <span className="text-slate-400 font-normal">#{idx + 1}.</span>
                  <span>{q.question}</span>
                </div>

                {/* Lesson Tags / Collocation Recommendations */}
                {q.lessonTags && q.lessonTags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <span className="font-semibold text-slate-700">Gợi ý từ Lesson 1-11:</span>
                    {q.lessonTags.map((tag, tIdx) => (
                      <span key={tIdx} className="bg-white px-2 py-0.5 rounded border border-slate-200 text-indigo-700 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Answer Area */}
                <div className="pt-1">
                  {isEditing ? (
                    <div className="space-y-3">
                      <textarea
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        rows={4}
                        placeholder="Nhập câu trả lời của bạn..."
                        className="w-full p-3 text-sm border border-blue-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => setEditText(q.suggestedSample)}
                          className="text-xs text-indigo-600 hover:underline font-medium"
                        >
                          Điền câu trả lời mẫu chuẩn Lesson 1-11
                        </button>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setEditingId(null)}
                            className="px-3 py-1.5 text-xs rounded-lg text-slate-600 hover:bg-slate-100 font-medium"
                          >
                            Hủy
                          </button>
                          <button
                            onClick={() => saveCustomAnswer(q.id, editText)}
                            className="px-4 py-1.5 text-xs rounded-lg bg-blue-600 text-white hover:bg-blue-700 font-bold shadow-sm"
                          >
                            Lưu câu trả lời
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                        <span>Lời giải hiện tại:</span>
                        <div className="flex items-center gap-3">
                          {isUnanswered && (
                            <button
                              onClick={() => adoptSuggestedAnswer(q)}
                              className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1"
                            >
                              <Sparkles className="w-3.5 h-3.5" /> Dùng câu mẫu gợi ý
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setEditingId(q.id);
                              setEditText(currentAnswer || q.suggestedSample || '');
                            }}
                            className="text-slate-600 hover:text-blue-600 flex items-center gap-1 font-semibold"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Chỉnh sửa
                          </button>
                        </div>
                      </div>

                      {currentAnswer ? (
                        <div className="p-3.5 bg-slate-50 rounded-lg text-sm text-slate-800 leading-relaxed border border-slate-200">
                          {currentAnswer}
                        </div>
                      ) : (
                        <div className="p-4 bg-amber-50/60 rounded-lg border border-dashed border-amber-300 text-sm space-y-2">
                          <div className="text-amber-800 font-medium flex items-center gap-1.5">
                            <AlertCircle className="w-4 h-4 text-amber-600" />
                            Câu hỏi này bạn chưa soạn trong file docx.
                          </div>
                          <div className="text-slate-700 text-xs italic bg-white/80 p-2.5 rounded border border-amber-200">
                            <strong>Gợi ý mẫu:</strong> "{q.suggestedSample}"
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

