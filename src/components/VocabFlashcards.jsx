import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Volume2, 
  RotateCw, 
  Check, 
  X, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft,
  GraduationCap,
  Zap,
  Trophy,
  Flame,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { LESSON_CURRICULUM, VOCABULARY_DATABASE, IRREGULAR_VERBS_LIST } from '../data/lessonsData';

export default function VocabFlashcards() {
  const [subTab, setSubTab] = useState('flashcards'); // 'flashcards' | 'irregular'
  const [selectedLesson, setSelectedLesson] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [srsBoxes, setSrsBoxes] = useState({
    box1: [],
    box2: [],
    box3: [],
    box4: [],
    box5: []
  });

  // Irregular Verbs Quiz State
  const [irrIndex, setIrrIndex] = useState(0);
  const [v2Input, setV2Input] = useState('');
  const [v3Input, setV3Input] = useState('');
  const [irrResult, setIrrResult] = useState(null);
  const [irrScore, setIrrScore] = useState(0);
  const [irrStreak, setIrrStreak] = useState(0);

  // Load SRS Boxes from LocalStorage & auto-sync newly added vocab IDs into box1
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ielts-srs-boxes');
      if (saved) {
        const parsed = JSON.parse(saved);
        const existingIds = new Set([
          ...(parsed.box1 || []),
          ...(parsed.box2 || []),
          ...(parsed.box3 || []),
          ...(parsed.box4 || []),
          ...(parsed.box5 || [])
        ]);
        const newIds = VOCABULARY_DATABASE.map(v => v.id).filter(id => !existingIds.has(id));
        if (newIds.length > 0) {
          const merged = {
            ...parsed,
            box1: [...(parsed.box1 || []), ...newIds]
          };
          setSrsBoxes(merged);
          localStorage.setItem('ielts-srs-boxes', JSON.stringify(merged));
        } else {
          setSrsBoxes(parsed);
        }
      } else {
        setSrsBoxes({
          box1: VOCABULARY_DATABASE.map(v => v.id),
          box2: [],
          box3: [],
          box4: [],
          box5: []
        });
      }
    } catch (e) {
      console.error("SRS load failed", e);
    }
  }, []);

  const saveBoxes = (newBoxes) => {
    setSrsBoxes(newBoxes);
    localStorage.setItem('ielts-srs-boxes', JSON.stringify(newBoxes));
  };

  // Filtered vocabulary list
  const filteredVocab = VOCABULARY_DATABASE.filter(v => {
    if (selectedLesson === 'All') return true;
    return v.lesson === Number(selectedLesson);
  });

  const currentCard = filteredVocab[currentIndex] || VOCABULARY_DATABASE[0];

  const getCardBox = (cardId) => {
    for (let i = 1; i <= 5; i++) {
      if (srsBoxes[`box${i}`]?.includes(cardId)) return i;
    }
    return 1;
  };

  // Audio pronunciation
  const speakWord = (word) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredVocab.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredVocab.length) % filteredVocab.length);
  };

  const handleCardResult = (mastered) => {
    if (!currentCard) return;
    const cardId = currentCard.id;
    const currentBox = getCardBox(cardId);

    const newBoxes = { ...srsBoxes };
    for (let i = 1; i <= 5; i++) {
      newBoxes[`box${i}`] = newBoxes[`box${i}`].filter(id => id !== cardId);
    }

    if (mastered) {
      const nextBox = Math.min(currentBox + 1, 5);
      newBoxes[`box${nextBox}`].push(cardId);
    } else {
      newBoxes.box1.push(cardId);
    }

    saveBoxes(newBoxes);
    handleNext();
  };

  // Irregular verbs quiz handlers
  const currentIrr = IRREGULAR_VERBS_LIST[irrIndex];

  const checkIrregularVerb = (e) => {
    e.preventDefault();
    if (!v2Input.trim() || !v3Input.trim()) return;

    const clean = (s) => s.trim().toLowerCase();
    const validV2 = currentIrr.v2.toLowerCase().split('/').map(s => s.trim());
    const validV3 = currentIrr.v3.toLowerCase().split('/').map(s => s.trim());

    const v2Ok = validV2.includes(clean(v2Input));
    const v3Ok = validV3.includes(clean(v3Input));
    const isCorrect = v2Ok && v3Ok;

    setIrrResult({ isCorrect, v2Ok, v3Ok });
    if (isCorrect) {
      setIrrScore(s => s + 10);
      setIrrStreak(st => st + 1);
    } else {
      setIrrStreak(0);
    }
  };

  const nextIrregularVerb = () => {
    setIrrIndex(prev => (prev + 1) % IRREGULAR_VERBS_LIST.length);
    setV2Input('');
    setV3Input('');
    setIrrResult(null);
  };

  const activeCurriculum = LESSON_CURRICULUM.find(c => c.id === Number(selectedLesson));

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-800 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-semibold uppercase tracking-wider mb-2">
              <GraduationCap className="w-4 h-4 text-emerald-300" />
              Tổng Hợp Từ Vựng, Mở Rộng & Động Từ Bất Quy Tắc (L1 – 11)
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Kho Từ Vựng & Flashcard SRS ({VOCABULARY_DATABASE.length} Cụm Từ)
            </h2>
            <p className="text-emerald-100 text-sm mt-1 max-w-xl">
              Đầy đủ phiên âm IPA, dạng chia động từ V1–V2–V3, từ mở rộng và bảng ôn tập động từ bất quy tắc.
            </p>
          </div>

          {/* Leitner Box Counters */}
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur p-3 rounded-xl border border-white/20">
            {[1, 2, 3, 4, 5].map((boxNum) => (
              <div key={boxNum} className="text-center px-2">
                <div className="text-xs text-emerald-200 font-medium">Hộp {boxNum}</div>
                <div className="text-lg font-black text-white">
                  {srsBoxes[`box${boxNum}`]?.length || 0}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sub-tab Switcher */}
      <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm flex gap-2">
        <button
          onClick={() => setSubTab('flashcards')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            subTab === 'flashcards'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Flashcards SRS ({VOCABULARY_DATABASE.length} cụm từ)
        </button>
        <button
          onClick={() => setSubTab('irregular')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            subTab === 'irregular'
              ? 'bg-amber-500 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Zap className="w-4 h-4" />
          Động Từ Bất Quy Tắc V1–V2–V3 ({IRREGULAR_VERBS_LIST.length} từ)
        </button>
      </div>

      {/* ============================================================ */}
      {/* SUB-TAB 1: SRS FLASHCARDS */}
      {/* ============================================================ */}
      {subTab === 'flashcards' && (
        <>
          {/* Lesson Navigation Selector */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <span>Chọn bài học ôn tập:</span>
              <span>{filteredVocab.length} cụm từ</span>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
              <button
                onClick={() => { setSelectedLesson('All'); setCurrentIndex(0); setIsFlipped(false); }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedLesson === 'All'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Tất cả 11 bài ({VOCABULARY_DATABASE.length})
              </button>
              {LESSON_CURRICULUM.map((lesson) => (
                <button
                  key={lesson.id}
                  onClick={() => { setSelectedLesson(String(lesson.id)); setCurrentIndex(0); setIsFlipped(false); }}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                    selectedLesson === String(lesson.id)
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Bài {lesson.id}: {lesson.title.split(':')[1]?.trim() || lesson.title}
                </button>
              ))}
            </div>

            {activeCurriculum && (
              <div className="mt-2 p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-xs text-emerald-900 space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-emerald-800">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  {activeCurriculum.title} - {activeCurriculum.subtitle}
                </div>
                <div><strong>Ngữ pháp trọng tâm:</strong> {activeCurriculum.grammarFocus}</div>
                <div className="text-emerald-700">💡 {activeCurriculum.keyRuleSummary}</div>
              </div>
            )}
          </div>

          {/* Flashcard Area */}
          {currentCard && (
            <div className="max-w-xl mx-auto space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500 px-2">
                <span>Thẻ {currentIndex + 1} / {filteredVocab.length}</span>
                <span className="font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  Đang ở Hộp {getCardBox(currentCard.id)}
                </span>
              </div>

              <div 
                onClick={() => setIsFlipped(!isFlipped)}
                className="cursor-pointer select-none min-h-[320px] bg-white rounded-2xl border-2 border-slate-200 hover:border-emerald-400 p-8 shadow-lg flex flex-col justify-between transition-all transform hover:-translate-y-1 relative"
              >
                {/* Top row */}
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold uppercase tracking-wider text-emerald-600">
                      Lesson {currentCard.lesson} • {currentCard.partOfSpeech}
                    </span>
                    {currentCard.isExtended && (
                      <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-bold text-[10px]">
                        Mở rộng
                      </span>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakWord(currentCard.term.replace('><', ' '));
                    }}
                    className="p-2 rounded-full hover:bg-emerald-50 text-slate-500 hover:text-emerald-600 transition-colors"
                    title="Phát âm từ"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Main Center */}
                <div className="text-center py-5 space-y-3">
                  {!isFlipped ? (
                    <>
                      <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
                        {currentCard.term}
                      </div>
                      <div className="text-lg text-emerald-600 font-mono">
                        {currentCard.ipa}
                      </div>
                      {currentCard.verbForms && (
                        <div className="inline-block px-3 py-1 bg-indigo-50 border border-indigo-200 rounded-lg text-xs font-bold text-indigo-800">
                          V1–V2–V3: {currentCard.verbForms}
                        </div>
                      )}
                      <div className="text-xs text-slate-400 pt-2 flex items-center justify-center gap-1">
                        <RotateCw className="w-3.5 h-3.5" /> Chạm vào thẻ để xem nghĩa & ví dụ
                      </div>
                    </>
                  ) : (
                    <div className="space-y-3 animate-fadeIn">
                      <div className="text-2xl font-bold text-emerald-800">
                        {currentCard.vietnamese}
                      </div>
                      {currentCard.verbForms && (
                        <div className="inline-block px-3 py-1 bg-indigo-50 border border-indigo-200 rounded-lg text-xs font-bold text-indigo-800 mr-2">
                          {currentCard.verbForms}
                        </div>
                      )}
                      {currentCard.collocation && (
                        <div className="inline-block px-3 py-1 bg-amber-50 border border-amber-200 rounded-lg text-xs font-semibold text-amber-800">
                          Collocation: {currentCard.collocation}
                        </div>
                      )}
                      <div className="text-sm text-slate-700 italic bg-slate-50 p-3 rounded-lg border border-slate-200 text-left">
                        "{currentCard.example}"
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom row */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-400">
                  <button
                    onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                    className="hover:text-slate-800 flex items-center gap-1 font-semibold"
                  >
                    <ChevronLeft className="w-4 h-4" /> Câu trước
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setIsFlipped(!isFlipped); }}
                    className="text-emerald-600 hover:text-emerald-700 font-semibold"
                  >
                    {isFlipped ? "Xem mặt trước" : "Lật thẻ"}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleNext(); }}
                    className="hover:text-slate-800 flex items-center gap-1 font-semibold"
                  >
                    Câu sau <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* SRS Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleCardResult(false)}
                  className="py-3 px-4 rounded-xl font-bold text-sm bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <X className="w-5 h-5 text-rose-600" />
                  Chưa thuộc (Về Hộp 1)
                </button>
                <button
                  onClick={() => handleCardResult(true)}
                  className="py-3 px-4 rounded-xl font-bold text-sm bg-emerald-600 text-white hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Check className="w-5 h-5" />
                  Đã thuộc (+1 Hộp)
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* ============================================================ */}
      {/* SUB-TAB 2: IRREGULAR VERBS DRILL & REFERENCE TABLE */}
      {/* ============================================================ */}
      {subTab === 'irregular' && (
        <div className="space-y-6">
          {/* Interactive V1 -> V2 -> V3 Drill */}
          <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl border-2 border-amber-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full">
                Luyện Chia Động Từ Bất Quy Tắc ({irrIndex + 1}/{IRREGULAR_VERBS_LIST.length})
              </span>
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="px-2.5 py-1 bg-amber-50 text-amber-700 rounded-lg">
                  <Trophy className="w-3.5 h-3.5 inline mr-1" />{irrScore} đ
                </span>
                <span className="px-2.5 py-1 bg-orange-50 text-orange-700 rounded-lg">
                  <Flame className="w-3.5 h-3.5 inline mr-1" />Chuỗi: {irrStreak}
                </span>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-1">
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl font-black text-slate-900">{currentIrr.v1}</span>
                <button
                  onClick={() => speakWord(`${currentIrr.v1}, ${currentIrr.v2}, ${currentIrr.v3}`)}
                  className="p-1.5 rounded-full hover:bg-amber-100 text-amber-600"
                  title="Nghe V1 - V2 - V3"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <div className="text-xs text-slate-600 font-semibold">{currentIrr.meaning}</div>
              <div className="text-xs text-indigo-700 italic">Cụm bài học: {currentIrr.phrase}</div>
            </div>

            <form onSubmit={checkIrregularVerb} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">Quá khứ đơn (V2)</label>
                  <input
                    type="text"
                    value={v2Input}
                    onChange={(e) => setV2Input(e.target.value)}
                    disabled={Boolean(irrResult)}
                    placeholder="Nhập V2..."
                    className="w-full px-3.5 py-2.5 text-sm font-bold border-2 border-slate-300 rounded-xl focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">Quá khứ phân từ (V3)</label>
                  <input
                    type="text"
                    value={v3Input}
                    onChange={(e) => setV3Input(e.target.value)}
                    disabled={Boolean(irrResult)}
                    placeholder="Nhập V3..."
                    className="w-full px-3.5 py-2.5 text-sm font-bold border-2 border-slate-300 rounded-xl focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {!irrResult ? (
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow"
                >
                  Kiểm tra V2 – V3
                </button>
              ) : (
                <div className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                  irrResult.isCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'
                }`}>
                  <div className="font-bold flex items-center gap-1.5">
                    {irrResult.isCorrect ? (
                      <><CheckCircle className="w-4 h-4 text-emerald-600" /> Chính xác! {currentIrr.v1} – {currentIrr.v2} – {currentIrr.v3}</>
                    ) : (
                      <><AlertCircle className="w-4 h-4 text-rose-600" /> Đáp án đúng: <strong>{currentIrr.v1} – {currentIrr.v2} – {currentIrr.v3}</strong> ({currentIrr.ipa})</>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={nextIrregularVerb}
                    className="w-full py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold"
                  >
                    Động từ tiếp theo →
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Complete Reference Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-800">
                Bảng Tổng Hợp {IRREGULAR_VERBS_LIST.length} Động Từ Bất Quy Tắc Trong 11 Bài (V1 – V2 – V3)
              </h3>
              <span className="text-xs text-slate-500">Bấm biểu tượng loa để nghe phát âm</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-600 uppercase font-bold">
                  <tr>
                    <th className="p-3">Nghe</th>
                    <th className="p-3">V1 (Nguyên thể)</th>
                    <th className="p-3">V2 (Quá khứ)</th>
                    <th className="p-3">V3 (Phân từ)</th>
                    <th className="p-3">Cụm từ trong bài</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {IRREGULAR_VERBS_LIST.map((item) => (
                    <tr key={item.id} className="hover:bg-amber-50/40 transition-colors">
                      <td className="p-3">
                        <button
                          onClick={() => speakWord(`${item.v1}, ${item.v2}, ${item.v3}`)}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-700"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                      <td className="p-3 font-extrabold text-slate-900">{item.v1}</td>
                      <td className="p-3 font-bold text-blue-700">{item.v2}</td>
                      <td className="p-3 font-bold text-emerald-700">{item.v3}</td>
                      <td className="p-3 text-slate-600">{item.phrase}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
