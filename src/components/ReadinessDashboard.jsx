import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Flame, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp, 
  BookOpen, 
  Sparkles,
  Zap,
  BarChart3,
  Calendar
} from 'lucide-react';
import { IFA_SPEAKING_TOPICS, IFA_QUESTIONS } from '../data/ifaSpeakingData';
import { LESSON_CURRICULUM, VOCABULARY_DATABASE } from '../data/lessonsData';

export default function ReadinessDashboard({ onNavigateTab }) {
  const [customAnswers, setCustomAnswers] = useState({});
  const [srsBoxes, setSrsBoxes] = useState({ box1: [], box2: [], box3: [], box4: [], box5: [] });
  const [studyStreak, setStudyStreak] = useState(1);

  useEffect(() => {
    try {
      const savedAnswers = localStorage.getItem('ifa-custom-answers');
      if (savedAnswers) setCustomAnswers(JSON.parse(savedAnswers));

      const savedBoxes = localStorage.getItem('ielts-srs-boxes');
      if (savedBoxes) setSrsBoxes(JSON.parse(savedBoxes));

      const progress = localStorage.getItem('ielts-study-progress');
      if (progress) {
        const parsed = JSON.parse(progress);
        if (parsed.streak) setStudyStreak(parsed.streak);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Compute stats
  const hasAnswer = (q) => {
    const ans = customAnswers[q.id] !== undefined ? customAnswers[q.id] : q.studentSample;
    return Boolean(ans && ans.trim().length > 0);
  };

  const totalQuestions = IFA_QUESTIONS.length;
  const unansweredCount = IFA_QUESTIONS.filter(q => !hasAnswer(q)).length;
  const answeredCount = totalQuestions - unansweredCount;
  const questionReadinessPercent = Math.round((answeredCount / totalQuestions) * 100);

  // Vocabulary stats
  const totalVocab = VOCABULARY_DATABASE.length;
  const masteredVocabCount = (srsBoxes.box4?.length || 0) + (srsBoxes.box5?.length || 0);
  const vocabReadinessPercent = Math.round((masteredVocabCount / totalVocab) * 100);

  // Overall IFA Readiness Index
  const overallReadiness = Math.round((questionReadinessPercent * 0.7) + (vocabReadinessPercent * 0.3));

  // Topics breakdown
  const topicStats = IFA_SPEAKING_TOPICS.filter(t => t !== 'All').map(topic => {
    const qList = IFA_QUESTIONS.filter(q => q.topic === topic);
    const readyCount = qList.filter(q => hasAnswer(q)).length;
    return {
      topic,
      total: qList.length,
      ready: readyCount,
      percent: qList.length > 0 ? Math.round((readyCount / qList.length) * 100) : 0
    };
  });

  return (
    <div className="space-y-6">
      {/* Top Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="w-4 h-4" /> Báo Cáo Tiến Độ Luyện Thi Cuối Khóa IFA
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              IFA Exam Readiness Dashboard
            </h2>
            <p className="text-slate-300 text-xs md:text-sm max-w-lg">
              Theo dõi mức độ sẵn sàng cho bài thi Speaking cuối khóa và mức độ ghi nhớ 11 bài học ngữ pháp / từ vựng.
            </p>
          </div>

          {/* Readiness Circle Index */}
          <div className="flex items-center gap-4 bg-white/5 backdrop-blur p-4 rounded-2xl border border-white/10">
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="6" className="text-white/10" fill="transparent" />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeDasharray={213}
                  strokeDashoffset={213 - (213 * overallReadiness) / 100}
                  className="text-emerald-400 transition-all duration-1000"
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <span className="absolute text-xl font-black text-white">{overallReadiness}%</span>
            </div>
            <div>
              <div className="text-xs text-slate-300 font-medium">Chỉ số sẵn sàng thi:</div>
              <div className="text-sm font-bold text-emerald-300">
                {overallReadiness >= 80 ? "Sẵn sàng đạt Band 5.0+" : overallReadiness >= 50 ? "Đang tiến bộ tốt" : "Cần hoàn thiện thêm câu hỏi"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Stat Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Streak */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
            <span>CHUỖI HỌC LIÊN TỤC</span>
            <Flame className="w-4 h-4 text-orange-500 fill-current" />
          </div>
          <div className="text-2xl font-black text-slate-900">{studyStreak} Ngày</div>
          <div className="text-xs text-emerald-600 font-semibold">Duy trì phản xạ hàng ngày</div>
        </div>

        {/* Questions Answered */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
            <span>CÂU HỎI IFA ĐÃ LÀM</span>
            <CheckCircle className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">{answeredCount}/{totalQuestions}</div>
          <div className="text-xs text-blue-600 font-semibold">{questionReadinessPercent}% đề cương</div>
        </div>

        {/* Questions Missing */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
            <span>CÂU CHƯA CÓ LỜI GIẢI</span>
            <AlertCircle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600">{unansweredCount} Câu</div>
          <div className="text-xs text-amber-700 font-semibold">Cần chuẩn bị bổ sung</div>
        </div>

        {/* Vocabulary in SRS */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
            <span>TỪ VỰNG THUỘC LÒNG</span>
            <BookOpen className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">{masteredVocabCount}/{totalVocab}</div>
          <div className="text-xs text-indigo-600 font-semibold">Hộp SRS cấp cao 4 & 5</div>
        </div>
      </div>

      {/* 13 Topics Progress Breakdown */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Mức Độ Hoàn Thiện 13 Chủ Đề Speaking IFA
          </h3>
          <button
            onClick={() => onNavigateTab && onNavigateTab('ifa-hub')}
            className="text-xs text-blue-600 hover:text-blue-800 font-bold"
          >
            Mở kho câu hỏi →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {topicStats.map((t) => (
            <div key={t.topic} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span>{t.topic}</span>
                <span className={t.percent === 100 ? "text-emerald-600" : "text-amber-600"}>
                  {t.ready}/{t.total} ({t.percent}%)
                </span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    t.percent === 100 ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${t.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

