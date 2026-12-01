import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Volume2, 
  RotateCw, 
  Check, 
  X, 
  Layers, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft,
  GraduationCap,
  Award
} from 'lucide-react';
import { LESSON_CURRICULUM, VOCABULARY_DATABASE } from '../data/lessonsData';

export default function VocabFlashcards() {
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

  // Load SRS Boxes from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ielts-srs-boxes');
      if (saved) {
        setSrsBoxes(JSON.parse(saved));
      } else {
        // Initialize all into box 1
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

  // Find which box this card belongs to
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
    // Remove from current box
    for (let i = 1; i <= 5; i++) {
      newBoxes[`box${i}`] = newBoxes[`box${i}`].filter(id => id !== cardId);
    }

    if (mastered) {
      // Promote to next box up to 5
      const nextBox = Math.min(currentBox + 1, 5);
      newBoxes[`box${nextBox}`].push(cardId);
    } else {
      // Demote to box 1
      newBoxes.box1.push(cardId);
    }

    saveBoxes(newBoxes);
    handleNext();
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
              Tổng Hợp Từ Vựng & Cấu Trúc (Lesson 1 – 11)
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Hệ Thống Flashcard Leitner (SRS 5 Hộp)
            </h2>
            <p className="text-emerald-100 text-sm mt-1 max-w-xl">
              Ghi nhớ vĩnh viễn hơn 120 Collocations và quy tắc ngữ pháp nòng cốt theo chu kỳ lặp lại ngắt quãng khoa học.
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

      {/* Lesson Navigation Selector */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <span>Chọn bài học ôn tập:</span>
          <span>{filteredVocab.length} từ vựng</span>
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
            Tất cả 11 bài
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

        {/* Selected Lesson Focus Card */}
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
      {currentCard ? (
        <div className="max-w-xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 px-2">
            <span>Thẻ {currentIndex + 1} / {filteredVocab.length}</span>
            <span className="font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
              Đang ở Hộp {getCardBox(currentCard.id)}
            </span>
          </div>

          {/* 3D Flip Flashcard */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className="cursor-pointer select-none min-h-[300px] bg-white rounded-2xl border-2 border-slate-200 hover:border-emerald-400 p-8 shadow-lg flex flex-col justify-between transition-all transform hover:-translate-y-1 relative"
          >
            {/* Top row */}
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold uppercase tracking-wider text-emerald-600">
                Lesson {currentCard.lesson} • {currentCard.partOfSpeech}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  speakWord(currentCard.term);
                }}
                className="p-2 rounded-full hover:bg-emerald-50 text-slate-500 hover:text-emerald-600 transition-colors"
                title="Phát âm từ"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            {/* Main Center */}
            <div className="text-center py-6 space-y-3">
              {!isFlipped ? (
                <>
                  <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
                    {currentCard.term}
                  </div>
                  <div className="text-lg text-emerald-600 font-mono">
                    {currentCard.ipa}
                  </div>
                  <div className="text-xs text-slate-400 pt-3 flex items-center justify-center gap-1">
                    <RotateCw className="w-3.5 h-3.5" /> Chạm vào thẻ để xem nghĩa & ví dụ
                  </div>
                </>
              ) : (
                <div className="space-y-4 animate-fadeIn">
                  <div className="text-2xl font-bold text-emerald-800">
                    {currentCard.vietnamese}
                  </div>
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
      ) : null}
    </div>
  );
}

