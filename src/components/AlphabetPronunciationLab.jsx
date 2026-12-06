import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2,
  Headphones,
  Sparkles,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Trophy,
  Flame,
  HelpCircle,
  Keyboard,
  BookOpen,
  Play
} from 'lucide-react';
import {
  ALPHABET_DATA,
  TRICKY_LETTER_GROUPS,
  IPA_SOUNDS,
  SPELLING_NAMES_BANK
} from '../data/alphabetIpaData';
import { VOCABULARY_DATABASE } from '../data/lessonsData';

export default function AlphabetPronunciationLab() {
  const [activeMode, setActiveMode] = useState('alphabet'); // 'alphabet' | 'ipa' | 'name-spelling' | 'vocab-dictation'
  const [accent, setAccent] = useState('en-GB'); // 'en-GB' | 'en-US'
  const [speechRate, setSpeechRate] = useState(0.85);

  const timersRef = useRef([]);

  const clearScheduledSpeech = () => {
    timersRef.current.forEach(t => clearTimeout(t));
    timersRef.current = [];
    window.speechSynthesis?.cancel();
  };

  useEffect(() => {
    return () => clearScheduledSpeech();
  }, []);

  const speak = (text, rateOverride = null) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = rateOverride ?? speechRate;
    window.speechSynthesis.speak(utterance);
  };

  // Speak letter cleanly (avoid TTS reading "A" as "uh")
  const speakLetter = (letter) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(letter.toLowerCase());
    utterance.lang = accent;
    utterance.rate = Math.min(speechRate, 0.85);
    window.speechSynthesis.speak(utterance);
  };

  // --- TAB 1: ALPHABET & LETTER LISTENING GAME ---
  const [letterFilter, setLetterFilter] = useState('all');
  const [selectedLetterInfo, setSelectedLetterInfo] = useState(ALPHABET_DATA[6]); // Default G
  const [letterQuizActive, setLetterQuizActive] = useState(false);
  const [targetLetterObj, setTargetLetterObj] = useState(null);
  const [letterGuessResult, setLetterGuessResult] = useState(null); // { guessed, correct }
  const [letterScore, setLetterScore] = useState(0);
  const [letterStreak, setLetterStreak] = useState(0);

  const filteredLetters = letterFilter === 'all'
    ? ALPHABET_DATA
    : ALPHABET_DATA.filter(item => item.group === letterFilter);

  const startNextLetterQuiz = () => {
    const pool = filteredLetters.length > 1 ? filteredLetters : ALPHABET_DATA;
    const randomItem = pool[Math.floor(Math.random() * pool.length)];
    setTargetLetterObj(randomItem);
    setLetterGuessResult(null);
    setLetterQuizActive(true);
    speakLetter(randomItem.letter);
  };

  const handleLetterQuizPick = (letter) => {
    if (!letterQuizActive || !targetLetterObj || letterGuessResult) return;
    const isCorrect = letter === targetLetterObj.letter;
    setLetterGuessResult({ guessed: letter, isCorrect });
    if (isCorrect) {
      setLetterScore(s => s + 10);
      setLetterStreak(st => st + 1);
    } else {
      setLetterStreak(0);
    }
  };

  // --- TAB 2: IPA CHART ---
  const [selectedIpa, setSelectedIpa] = useState(IPA_SOUNDS.vowels[0]);

  // --- TAB 3: NAME SPELLING DICTATION (IELTS LISTENING PART 1) ---
  const [nameIndex, setNameIndex] = useState(0);
  const [nameInput, setNameInput] = useState('');
  const [nameFeedback, setNameFeedback] = useState(null); // { isCorrect, target, input }
  const [nameScore, setNameScore] = useState(0);
  const [nameStreak, setNameStreak] = useState(0);
  const [showNameHint, setShowNameHint] = useState(false);
  const [isSpellingNow, setIsSpellingNow] = useState(false);

  const currentNameItem = SPELLING_NAMES_BANK[nameIndex];

  const speakSpelledName = (nameStr) => {
    if (!('speechSynthesis' in window)) return;
    clearScheduledSpeech();
    setIsSpellingNow(true);

    // Build natural IELTS Part 1 sequence: ["My name is Catherine.", "C", "A", "T", ...] with "double L"
    const chars = nameStr.toUpperCase().split('');
    const chunks = [`The name is ${nameStr}.`];
    for (let i = 0; i < chars.length; i++) {
      if (i + 1 < chars.length && chars[i] === chars[i + 1]) {
        chunks.push(`double ${chars[i].toLowerCase()}`);
        i++; // skip paired duplicate
      } else {
        chunks.push(chars[i].toLowerCase());
      }
    }

    let delay = 0;
    chunks.forEach((chunk, idx) => {
      const t = setTimeout(() => {
        const u = new SpeechSynthesisUtterance(chunk);
        u.lang = accent;
        u.rate = idx === 0 ? speechRate : Math.min(speechRate, 0.85);
        if (idx === chunks.length - 1) {
          u.onend = () => setIsSpellingNow(false);
        }
        window.speechSynthesis.speak(u);
      }, delay);
      timersRef.current.push(t);
      delay += idx === 0 ? 1500 : 850;
    });
  };

  const checkNameSpelling = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    const cleanInput = nameInput.trim().toLowerCase();
    const cleanTarget = currentNameItem.name.trim().toLowerCase();
    const isCorrect = cleanInput === cleanTarget;

    setNameFeedback({
      isCorrect,
      target: currentNameItem.name,
      input: nameInput.trim()
    });

    if (isCorrect) {
      setNameScore(s => s + 15);
      setNameStreak(st => st + 1);
    } else {
      setNameStreak(0);
    }
  };

  const nextNameChallenge = () => {
    clearScheduledSpeech();
    setIsSpellingNow(false);
    setNameIndex(prev => (prev + 1) % SPELLING_NAMES_BANK.length);
    setNameInput('');
    setNameFeedback(null);
    setShowNameHint(false);
  };

  // --- TAB 4: VOCABULARY DICTATION (LESSONS 1-11) ---
  const [vocabIndex, setVocabIndex] = useState(0);
  const [vocabInput, setVocabInput] = useState('');
  const [vocabFeedback, setVocabFeedback] = useState(null);
  const [vocabScore, setVocabScore] = useState(0);
  const [vocabStreak, setVocabStreak] = useState(0);
  const [showVocabHint, setShowVocabHint] = useState(false);

  const currentVocabItem = VOCABULARY_DATABASE[vocabIndex];

  const checkVocabSpelling = (e) => {
    e.preventDefault();
    if (!vocabInput.trim()) return;
    const normalize = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ');
    const isCorrect = normalize(vocabInput) === normalize(currentVocabItem.term);

    setVocabFeedback({
      isCorrect,
      target: currentVocabItem.term,
      input: vocabInput.trim()
    });

    if (isCorrect) {
      setVocabScore(s => s + 15);
      setVocabStreak(st => st + 1);
    } else {
      setVocabStreak(0);
    }
  };

  const nextVocabChallenge = () => {
    const nextIdx = Math.floor(Math.random() * VOCABULARY_DATABASE.length);
    setVocabIndex(nextIdx);
    setVocabInput('');
    setVocabFeedback(null);
    setShowVocabHint(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Hero Banner */}
      <div className="bg-gradient-to-r from-cyan-700 via-blue-700 to-indigo-800 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-semibold uppercase tracking-wider mb-2">
              <Headphones className="w-4 h-4 text-cyan-200" />
              IELTS Foundation • Lesson 1 & Listening Part 1
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Phát Âm Chuẩn IPA & Luyện Nghe Chữ Cái / Đánh Vần
            </h2>
            <p className="text-cyan-100 text-sm mt-1 max-w-2xl">
              Luyện nghe bảng chữ cái A–Z, phát âm 44 âm IPA chuẩn, cùng 2 game nghe đánh vần tên riêng & viết lại từ vựng.
            </p>
          </div>

          {/* Accent & Speed Controls */}
          <div className="bg-white/10 backdrop-blur p-3 rounded-xl border border-white/20 space-y-2 text-xs self-start md:self-auto">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-cyan-100">Giọng đọc:</span>
              <button
                onClick={() => setAccent('en-GB')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  accent === 'en-GB' ? 'bg-white text-blue-900 shadow' : 'text-white/80 hover:text-white'
                }`}
              >
                🇬🇧 Anh-Anh
              </button>
              <button
                onClick={() => setAccent('en-US')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  accent === 'en-US' ? 'bg-white text-blue-900 shadow' : 'text-white/80 hover:text-white'
                }`}
              >
                🇺🇸 Anh-Mỹ
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-cyan-100">Tốc độ:</span>
              {[
                { label: 'Chậm', val: 0.7 },
                { label: 'Chuẩn', val: 0.85 },
                { label: 'Nhanh', val: 1.0 }
              ].map(sp => (
                <button
                  key={sp.val}
                  onClick={() => setSpeechRate(sp.val)}
                  className={`px-2 py-0.5 rounded font-bold transition-all ${
                    speechRate === sp.val ? 'bg-cyan-400 text-slate-900' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-2">
        {[
          { id: 'alphabet', label: '🔤 Bảng Chữ Cái A–Z & Nghe' },
          { id: 'ipa', label: '🗣️ Bảng IPA (44 Âm) & Nối Âm' },
          { id: 'name-spelling', label: '✍️ Game Nghe Đánh Vần Tên' },
          { id: 'vocab-dictation', label: '🎧 Game Nghe Viết Từ Vựng' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              clearScheduledSpeech();
              setActiveMode(tab.id);
            }}
            className={`flex-1 min-w-[160px] py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
              activeMode === tab.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ============================================================ */}
      {/* MODE 1: ALPHABET A-Z & LETTER LISTENING GAME */}
      {/* ============================================================ */}
      {activeMode === 'alphabet' && (
        <div className="space-y-6">
          {/* Tricky Pairs Filter + Quiz Launcher */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {TRICKY_LETTER_GROUPS.map(g => (
                <button
                  key={g.id}
                  onClick={() => {
                    setLetterFilter(g.id);
                    setLetterQuizActive(false);
                    setLetterGuessResult(null);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    letterFilter === g.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <button
              onClick={startNextLetterQuiz}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm flex items-center justify-center gap-1.5 shrink-0"
            >
              <Play className="w-3.5 h-3.5" />
              {letterQuizActive ? 'Nghe chữ tiếp theo' : 'Luyện nghe chọn chữ cái'}
            </button>
          </div>

          {/* Interactive Letter Listening Quiz Banner */}
          {letterQuizActive && targetLetterObj && (
            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => speakLetter(targetLetterObj.letter)}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                  >
                    <Volume2 className="w-4 h-4" /> Nghe lại chữ cái
                  </button>
                  <span className="text-xs font-semibold text-emerald-900">
                    Hãy bấm vào chữ cái bên dưới mà bạn vừa nghe được!
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="px-2.5 py-1 bg-white rounded-lg text-emerald-700 border border-emerald-200">
                    <Trophy className="w-3.5 h-3.5 inline mr-1" />{letterScore} đ
                  </span>
                  <span className="px-2.5 py-1 bg-white rounded-lg text-amber-600 border border-amber-200">
                    <Flame className="w-3.5 h-3.5 inline mr-1" />Chuỗi: {letterStreak}
                  </span>
                </div>
              </div>

              {letterGuessResult && (
                <div className={`p-3 rounded-xl text-xs font-bold flex items-center justify-between ${
                  letterGuessResult.isCorrect
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-100 text-rose-800 border border-rose-300'
                }`}>
                  <span>
                    {letterGuessResult.isCorrect
                      ? `✅ Chính xác! Đó là chữ "${targetLetterObj.letter}" (${targetLetterObj.ipa}).`
                      : `❌ Chưa đúng! Bạn chọn "${letterGuessResult.guessed}", đáp án đúng là "${targetLetterObj.letter}" (${targetLetterObj.ipa}).`}
                  </span>
                  <button
                    onClick={startNextLetterQuiz}
                    className="px-3 py-1 bg-white text-slate-900 rounded-lg text-xs font-bold shadow-sm hover:bg-slate-100"
                  >
                    Câu tiếp theo →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Selected Letter Tip Card */}
          {selectedLetterInfo && !letterQuizActive && (
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-black shadow">
                  {selectedLetterInfo.letter}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">Chữ {selectedLetterInfo.letter}</span>
                    <span className="font-mono text-sm font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-blue-200">
                      {selectedLetterInfo.ipa}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 mt-1">💡 {selectedLetterInfo.tip}</p>
                </div>
              </div>
              <button
                onClick={() => speakLetter(selectedLetterInfo.letter)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto"
              >
                <Volume2 className="w-4 h-4" /> Phát âm chuẩn
              </button>
            </div>
          )}

          {/* A-Z Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 gap-3">
            {filteredLetters.map(item => {
              const isSelected = !letterQuizActive && selectedLetterInfo?.letter === item.letter;
              const isCorrectHighlight = letterGuessResult && item.letter === targetLetterObj?.letter;
              const isWrongHighlight = letterGuessResult && !letterGuessResult.isCorrect && item.letter === letterGuessResult.guessed;

              let cardClass = 'bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50/40';
              if (isSelected) cardClass = 'bg-blue-600 text-white border-blue-600 shadow-md';
              if (isCorrectHighlight) cardClass = 'bg-emerald-500 text-white border-emerald-600 shadow-md';
              if (isWrongHighlight) cardClass = 'bg-rose-500 text-white border-rose-600';

              return (
                <button
                  key={item.letter}
                  onClick={() => {
                    if (letterQuizActive) {
                      handleLetterQuizPick(item.letter);
                    } else {
                      setSelectedLetterInfo(item);
                      speakLetter(item.letter);
                    }
                  }}
                  className={`p-3 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-1 ${cardClass}`}
                >
                  <span className="text-2xl font-black">{item.letter}</span>
                  {!letterQuizActive && (
                    <span className={`text-[11px] font-mono ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                      {item.ipa}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODE 2: IPA 44 SOUNDS & LINKING SOUNDS (LESSON 1) */}
      {/* ============================================================ */}
      {activeMode === 'ipa' && (
        <div className="space-y-6">
          {/* Active Sound Detail Card */}
          {selectedIpa && (
            <div className="bg-white rounded-2xl border-2 border-indigo-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-2xl font-mono font-bold shadow">
                  /{selectedIpa.symbol}/
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-extrabold text-slate-900 text-lg">{selectedIpa.word}</span>
                    <span className="font-mono text-xs text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                      {selectedIpa.ipa}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">🗣️ <strong>Khẩu hình:</strong> {selectedIpa.viTip}</p>
                </div>
              </div>
              <button
                onClick={() => speak(selectedIpa.word.split('|')[0].trim())}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0"
              >
                <Volume2 className="w-4 h-4" /> Nghe từ mẫu
              </button>
            </div>
          )}

          {/* IPA Groups */}
          {[
            { title: '12 Nguyên âm đơn (Monophthongs)', items: IPA_SOUNDS.vowels, color: 'border-emerald-200 hover:border-emerald-400' },
            { title: '8 Nguyên âm đôi (Diphthongs)', items: IPA_SOUNDS.diphthongs, color: 'border-amber-200 hover:border-amber-400' },
            { title: '24 Phụ âm (Consonants)', items: IPA_SOUNDS.consonants, color: 'border-blue-200 hover:border-blue-400' }
          ].map(group => (
            <div key={group.title} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-sm font-extrabold text-slate-800">{group.title}</h3>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {group.items.map(sound => {
                  const isActive = selectedIpa?.symbol === sound.symbol;
                  return (
                    <button
                      key={sound.symbol}
                      onClick={() => {
                        setSelectedIpa(sound);
                        speak(sound.word.split('|')[0].trim());
                      }}
                      className={`p-3 rounded-xl border-2 transition-all text-center space-y-1 ${
                        isActive
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow'
                          : `bg-slate-50 text-slate-800 ${group.color}`
                      }`}
                    >
                      <div className="text-lg font-mono font-bold">/{sound.symbol}/</div>
                      <div className={`text-[11px] truncate ${isActive ? 'text-indigo-100' : 'text-slate-500'}`}>
                        {sound.word.split('|')[0].trim()}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Lesson 1 Linking Sounds Summary */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 space-y-2 text-xs text-indigo-950">
            <div className="font-extrabold text-sm text-indigo-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              Quy tắc Nối Âm & Trọng Âm (Lesson 1)
            </div>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Nối phụ âm – nguyên âm:</strong> <em>spend a fortune</em> → <code>/spen-də/</code>, <em>get a sense</em> → <code>/ɡe-tə/</code>.</li>
              <li><strong>Nối hai phụ âm giống nhau:</strong> Đọc kéo dài 1 âm thay vì tách rời (<em>black coffee</em>, <em>good day</em>).</li>
              <li><strong>Nối âm biến đổi với âm /j/:</strong> <code>/t/ + /j/ → /tʃ/</code> (<em>meet you</em>), <code>/d/ + /j/ → /dʒ/</code> (<em>would you</em>).</li>
            </ul>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODE 3: NAME SPELLING DICTATION GAME */}
      {/* ============================================================ */}
      {activeMode === 'name-spelling' && (
        <div className="max-w-2xl mx-auto space-y-5">
          {/* Score bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-xl">
                <Trophy className="w-4 h-4 inline mr-1" /> {nameScore} điểm
              </span>
              <span className="px-3 py-1.5 bg-amber-50 text-amber-700 rounded-xl">
                <Flame className="w-4 h-4 inline mr-1" /> Chuỗi: {nameStreak}
              </span>
            </div>
            <span className="text-xs font-bold text-slate-400">
              Tên {nameIndex + 1} / {SPELLING_NAMES_BANK.length} ({currentNameItem.category})
            </span>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border-2 border-slate-200 shadow-md space-y-5">
            <div className="text-center space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase">
                IELTS Listening Part 1 • Nghe Đánh Vần Tên
              </span>
              <p className="text-sm text-slate-600">
                Bấm nút nghe bên dưới: máy sẽ đọc tên và đánh vần từng chữ cái (có cả <em>"double"</em> khi có 2 chữ giống nhau). Hãy gõ chính xác tên bạn nghe được!
              </p>

              <button
                onClick={() => speakSpelledName(currentNameItem.name)}
                disabled={isSpellingNow}
                className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg inline-flex items-center gap-2 transition-all disabled:opacity-60"
              >
                <Volume2 className="w-5 h-5" />
                {isSpellingNow ? 'Đang đánh vần...' : 'Nghe đọc & đánh vần tên'}
              </button>
            </div>

            {showNameHint && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 text-center">
                💡 <strong>Gợi ý:</strong> {currentNameItem.hint} ({currentNameItem.name.length} chữ cái, bắt đầu bằng <strong>{currentNameItem.name[0]}</strong>)
              </div>
            )}

            <form onSubmit={checkNameSpelling} className="space-y-3">
              <div className="relative">
                <Keyboard className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Gõ tên bạn vừa nghe được (ví dụ: Catherine)..."
                  disabled={Boolean(nameFeedback)}
                  className="w-full pl-10 pr-4 py-3.5 text-base font-semibold border-2 border-slate-300 rounded-xl focus:outline-none focus:border-blue-500"
                />
              </div>

              {!nameFeedback && (
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setShowNameHint(true)}
                    className="px-3 py-2 text-xs font-bold text-slate-500 hover:text-amber-700 flex items-center gap-1"
                  >
                    <HelpCircle className="w-4 h-4" /> Xem gợi ý
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow"
                  >
                    Kiểm tra đáp án
                  </button>
                </div>
              )}
            </form>

            {nameFeedback && (
              <div className={`p-4 rounded-2xl border-2 space-y-3 ${
                nameFeedback.isCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-rose-50 border-rose-300 text-rose-900'
              }`}>
                <div className="flex items-center gap-2 font-bold text-sm">
                  {nameFeedback.isCorrect ? (
                    <><CheckCircle className="w-5 h-5 text-emerald-600" /> Chính xác tuyệt đối!</>
                  ) : (
                    <><AlertCircle className="w-5 h-5 text-rose-600" /> Chưa đúng chính tả rồi!</>
                  )}
                </div>

                {/* Letter-by-letter comparison */}
                <div className="flex flex-wrap gap-1.5 items-center">
                  <span className="text-xs font-bold mr-1">Đáp án chuẩn:</span>
                  {nameFeedback.target.split('').map((ch, idx) => {
                    const userCh = nameFeedback.input[idx] || '';
                    const match = ch.toLowerCase() === userCh.toLowerCase();
                    return (
                      <span
                        key={idx}
                        className={`w-7 h-8 rounded-lg flex items-center justify-center font-mono font-black text-sm border ${
                          match
                            ? 'bg-emerald-600 text-white border-emerald-700'
                            : 'bg-rose-600 text-white border-rose-700'
                        }`}
                      >
                        {ch}
                      </span>
                    );
                  })}
                </div>

                <button
                  onClick={nextNameChallenge}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  Tên tiếp theo →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODE 4: VOCABULARY DICTATION (LESSONS 1-11) */}
      {/* ============================================================ */}
      {activeMode === 'vocab-dictation' && currentVocabItem && (
        <div className="max-w-2xl mx-auto space-y-5">
          {/* Score bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-xl">
                <Trophy className="w-4 h-4 inline mr-1" /> {vocabScore} điểm
              </span>
              <span className="px-3 py-1.5 bg-amber-50 text-amber-700 rounded-xl">
                <Flame className="w-4 h-4 inline mr-1" /> Chuỗi: {vocabStreak}
              </span>
            </div>
            <span className="text-xs font-bold text-slate-400">
              Lesson {currentVocabItem.lesson} • {currentVocabItem.partOfSpeech}
            </span>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border-2 border-slate-200 shadow-md space-y-5">
            <div className="text-center space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase">
                Nghe & Viết Lại Từ Vựng (Lessons 1–11)
              </span>
              <p className="text-sm text-slate-600">
                Nghe phát âm từ vựng hoặc cụm từ trong chương trình học và viết lại đúng chính tả.
              </p>

              <div className="flex items-center justify-center gap-3 flex-wrap">
                <button
                  onClick={() => speak(currentVocabItem.term)}
                  className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow inline-flex items-center gap-2"
                >
                  <Volume2 className="w-5 h-5" /> Nghe từ vựng
                </button>
                <button
                  onClick={() => speak(currentVocabItem.example)}
                  className="px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs inline-flex items-center gap-1.5"
                >
                  <BookOpen className="w-4 h-4" /> Nghe câu ví dụ
                </button>
              </div>
            </div>

            {showVocabHint && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 text-center space-y-1">
                <div>💡 <strong>Nghĩa tiếng Việt:</strong> {currentVocabItem.vietnamese}</div>
                <div><strong>Gợi ý chữ cái đầu:</strong> <code>{currentVocabItem.term.slice(0, 3)}...</code> ({currentVocabItem.term.length} ký tự)</div>
              </div>
            )}

            <form onSubmit={checkVocabSpelling} className="space-y-3">
              <input
                type="text"
                value={vocabInput}
                onChange={(e) => setVocabInput(e.target.value)}
                placeholder="Gõ từ hoặc cụm từ tiếng Anh bạn nghe được..."
                disabled={Boolean(vocabFeedback)}
                className="w-full px-4 py-3.5 text-base font-semibold border-2 border-slate-300 rounded-xl focus:outline-none focus:border-emerald-500"
              />

              {!vocabFeedback && (
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setShowVocabHint(true)}
                    className="px-3 py-2 text-xs font-bold text-slate-500 hover:text-amber-700 flex items-center gap-1"
                  >
                    <HelpCircle className="w-4 h-4" /> Gợi ý nghĩa & chữ đầu
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow"
                  >
                    Kiểm tra chính tả
                  </button>
                </div>
              )}
            </form>

            {vocabFeedback && (
              <div className={`p-4 rounded-2xl border-2 space-y-2.5 ${
                vocabFeedback.isCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm flex items-center gap-1.5">
                    {vocabFeedback.isCorrect ? (
                      <><CheckCircle className="w-5 h-5 text-emerald-600" /> Chính xác!</>
                    ) : (
                      <><AlertCircle className="w-5 h-5 text-rose-600" /> Chưa đúng chính tả!</>
                    )}
                  </span>
                  <span className="font-mono text-xs bg-white px-2 py-0.5 rounded border border-slate-200">
                    {currentVocabItem.ipa}
                  </span>
                </div>

                <div className="text-sm">
                  <strong>Đáp án:</strong> <span className="font-bold">{currentVocabItem.term}</span> — {currentVocabItem.vietnamese}
                </div>
                <div className="text-xs italic text-slate-700 bg-white/80 p-2.5 rounded-lg border border-slate-200">
                  "{currentVocabItem.example}"
                </div>

                <button
                  onClick={nextVocabChallenge}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  Từ vựng tiếp theo →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

