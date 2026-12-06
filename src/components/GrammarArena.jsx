import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Trophy, 
  Clock, 
  RotateCcw, 
  CheckCircle, 
  AlertCircle, 
  Sparkles, 
  Flame,
  Award,
  Volume2,
  HelpCircle,
  Keyboard
} from 'lucide-react';
import { GRAMMAR_ARENA_QUESTIONS, COLLOCATION_PAIRS, VOCABULARY_DATABASE } from '../data/lessonsData';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function GrammarArena() {
  const [activeGame, setActiveGame] = useState('tense-duel'); // 'tense-duel' | 'collocation-match' | 'writing-recall'

  // --- TENSE DUEL STATE ---
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentQ = GRAMMAR_ARENA_QUESTIONS[qIndex] || GRAMMAR_ARENA_QUESTIONS[0];

  useEffect(() => {
    if (activeGame !== 'tense-duel' || isAnswered || isGameOver) return;

    if (timeLeft <= 0) {
      handleOptionSelect(null);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isAnswered, isGameOver, activeGame]);

  const handleOptionSelect = (option) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    const isCorrect = option === currentQ.correctAnswer;
    if (isCorrect) {
      const bonus = streak >= 3 ? 20 : 10;
      setScore((prev) => prev + bonus);
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    if (qIndex + 1 >= GRAMMAR_ARENA_QUESTIONS.length) {
      setIsGameOver(true);
    } else {
      setQIndex((prev) => prev + 1);
      setTimeLeft(10);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  };

  const restartTenseDuel = () => {
    setQIndex(0);
    setScore(0);
    setStreak(0);
    setTimeLeft(10);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsGameOver(false);
  };

  // --- COLLOCATION MATCHER STATE (Non-repeating across all 44 pairs / 8 topics) ---
  const [collocTopic, setCollocTopic] = useState('Mix');
  const [usedPairIds, setUsedPairIds] = useState([]);
  const [verbs, setVerbs] = useState([]);
  const [nouns, setNouns] = useState([]);
  const [selectedVerb, setSelectedVerb] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [matchError, setMatchError] = useState(null);
  const [matchScore, setMatchScore] = useState(0);

  const collocTopics = ['Mix', ...Array.from(new Set(COLLOCATION_PAIRS.map(p => p.topic)))];

  const initCollocationGame = (topicOverride = collocTopic, resetHistory = false) => {
    const pool = topicOverride === 'Mix'
      ? COLLOCATION_PAIRS
      : COLLOCATION_PAIRS.filter(p => p.topic === topicOverride);

    const currentUsed = resetHistory ? [] : usedPairIds;
    const unused = pool.filter(p => !currentUsed.includes(p.id));

    // If fewer than 4 unused remain, reset cycle for fresh mix
    const source = unused.length >= 4 ? unused : pool;
    const roundSize = Math.min(8, source.length);
    const chosen = shuffleArray(source).slice(0, roundSize);

    const nextUsed = unused.length >= 4
      ? [...currentUsed, ...chosen.map(c => c.id)]
      : chosen.map(c => c.id);

    setUsedPairIds(nextUsed);
    setVerbs(shuffleArray(chosen.map(p => ({ id: p.id, text: p.verb, topic: p.topic }))));
    setNouns(shuffleArray(chosen.map(p => ({ id: p.id, text: p.noun, meaning: p.meaning, topic: p.topic }))));
    setSelectedVerb(null);
    setMatchedIds([]);
    setMatchError(null);
  };

  useEffect(() => {
    if (activeGame === 'collocation-match' && verbs.length === 0) {
      initCollocationGame('Mix', true);
    }
  }, [activeGame]);

  const speakPhrase = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  };

  const handleVerbClick = (verbObj) => {
    if (matchedIds.includes(verbObj.id)) return;
    setSelectedVerb(verbObj);
    setMatchError(null);
  };

  const handleNounClick = (nounObj) => {
    if (matchedIds.includes(nounObj.id) || !selectedVerb) return;

    if (selectedVerb.id === nounObj.id) {
      setMatchedIds(prev => [...prev, nounObj.id]);
      setMatchScore(prev => prev + 15);
      speakPhrase(`${selectedVerb.text} ${nounObj.text}`);
      setSelectedVerb(null);
      setMatchError(null);
    } else {
      setMatchError("Chưa khớp nghĩa! Hãy thử ghép lại.");
      setTimeout(() => setMatchError(null), 1500);
    }
  };

  // --- WRITING & SPELLING RECALL GAME STATE ---
  const [writeLessonFilter, setWriteLessonFilter] = useState('All');
  const [writeDeck, setWriteDeck] = useState(() => shuffleArray(VOCABULARY_DATABASE));
  const [writeIndex, setWriteIndex] = useState(0);
  const [writeInput, setWriteInput] = useState('');
  const [writeFeedback, setWriteFeedback] = useState(null);
  const [writeScore, setWriteScore] = useState(0);
  const [writeStreak, setWriteStreak] = useState(0);
  const [showLetterHint, setShowLetterHint] = useState(false);

  const currentWriteCard = writeDeck[writeIndex] || VOCABULARY_DATABASE[0];

  const resetWriteDeck = (lessonVal) => {
    setWriteLessonFilter(lessonVal);
    const pool = lessonVal === 'All'
      ? VOCABULARY_DATABASE
      : VOCABULARY_DATABASE.filter(v => v.lesson === Number(lessonVal));
    setWriteDeck(shuffleArray(pool));
    setWriteIndex(0);
    setWriteInput('');
    setWriteFeedback(null);
    setShowLetterHint(false);
  };

  const getMaskedExample = (card) => {
    if (!card?.example) return '';
    // Mask the clean term or its root inside example sentence
    const cleanTerm = card.term.split('><')[0].trim();
    const regex = new RegExp(cleanTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    if (regex.test(card.example)) {
      return card.example.replace(regex, '__________');
    }
    return card.example;
  };

  const getWordPatternHint = (term) => {
    return term
      .split(' ')
      .map(w => (w.length <= 2 ? w : `${w[0]}${'_'.repeat(w.length - 1)}`))
      .join(' ');
  };

  const checkWritingRecall = (e) => {
    e.preventDefault();
    if (!writeInput.trim() || writeFeedback) return;

    const normalize = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ');
    const targetOptions = currentWriteCard.term.split('><').map(t => normalize(t));
    const userVal = normalize(writeInput);
    const isCorrect = targetOptions.includes(userVal) || userVal === normalize(currentWriteCard.term);

    setWriteFeedback({
      isCorrect,
      target: currentWriteCard.term,
      userVal: writeInput.trim()
    });

    if (isCorrect) {
      setWriteScore(s => s + 15);
      setWriteStreak(st => st + 1);
      speakPhrase(currentWriteCard.term.split('><')[0].trim());
    } else {
      setWriteStreak(0);
    }
  };

  const nextWriteCard = () => {
    if (writeIndex + 1 >= writeDeck.length) {
      setWriteDeck(shuffleArray(writeDeck));
      setWriteIndex(0);
    } else {
      setWriteIndex(prev => prev + 1);
    }
    setWriteInput('');
    setWriteFeedback(null);
    setShowLetterHint(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-pink-700 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-semibold uppercase tracking-wider mb-2">
              <Zap className="w-4 h-4 text-yellow-300" />
              Đấu Trường Ngữ Pháp, Collocations & Nhớ Mặt Chữ Writing
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Grammar, Collocation & Writing Arcade
            </h2>
            <p className="text-purple-100 text-sm mt-1 max-w-xl">
              Trộn ngẫu nhiên 44 cặp Collocations đủ 11 bài không lặp lại, thi chia thì 10s và gõ từ vựng theo ngữ cảnh để viết Writing chuẩn xác.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-white/10 backdrop-blur p-2 rounded-xl self-start lg:self-auto">
            <button
              onClick={() => setActiveGame('tense-duel')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeGame === 'tense-duel'
                  ? 'bg-white text-purple-900 shadow-md'
                  : 'text-purple-100 hover:text-white'
              }`}
            >
              ⏱️ Đấu Trí Các Thì
            </button>
            <button
              onClick={() => setActiveGame('collocation-match')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeGame === 'collocation-match'
                  ? 'bg-white text-purple-900 shadow-md'
                  : 'text-purple-100 hover:text-white'
              }`}
            >
              🧩 Ghép Cặp (44 Cặp)
            </button>
            <button
              onClick={() => setActiveGame('writing-recall')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeGame === 'writing-recall'
                  ? 'bg-white text-purple-900 shadow-md'
                  : 'text-purple-100 hover:text-white'
              }`}
            >
              ✍️ Gõ Từ Writing
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* GAME 1: TENSE DUEL */}
      {/* ============================================================ */}
      {activeGame === 'tense-duel' && (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="bg-white rounded-xl p-4 border border-slate-200 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-sm font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-lg">
                <Trophy className="w-4 h-4" /> {score} Điểm
              </div>
              <div className="flex items-center gap-1 text-sm font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-lg">
                <Flame className="w-4 h-4" /> Chuỗi: {streak}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-semibold">
                Câu {qIndex + 1}/{GRAMMAR_ARENA_QUESTIONS.length}
              </span>
              <div className={`flex items-center gap-1 font-mono font-bold text-sm px-3 py-1 rounded-lg ${
                timeLeft <= 3 ? 'bg-rose-100 text-rose-700 animate-pulse' : 'bg-slate-100 text-slate-700'
              }`}>
                <Clock className="w-4 h-4" /> {timeLeft}s
              </div>
            </div>
          </div>

          {!isGameOver ? (
            <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 md:p-8 shadow-md space-y-6">
              <div className="flex items-center justify-between text-xs">
                <span className="px-2.5 py-1 rounded-md bg-purple-50 text-purple-700 font-bold uppercase">
                  Lesson {currentQ.lesson} • {currentQ.tenseName}
                </span>
                {streak >= 3 && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-xs flex items-center gap-1">
                    🔥 COMBO x2 ĐIỂM
                  </span>
                )}
              </div>

              <div className="text-lg md:text-xl font-bold text-slate-800 leading-relaxed text-center py-4 bg-slate-50 rounded-xl px-4 border border-slate-200">
                "{currentQ.prompt}"
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQ.options.map((opt, oIdx) => {
                  let btnStyle = "border-slate-200 hover:border-purple-400 hover:bg-purple-50 text-slate-800";
                  if (isAnswered) {
                    if (opt === currentQ.correctAnswer) {
                      btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-800 font-bold";
                    } else if (opt === selectedOption) {
                      btnStyle = "border-rose-400 bg-rose-50 text-rose-800";
                    } else {
                      btnStyle = "border-slate-100 text-slate-400 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={isAnswered}
                      onClick={() => handleOptionSelect(opt)}
                      className={`p-4 rounded-xl border-2 text-sm font-semibold transition-all text-left flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && opt === currentQ.correctAnswer && (
                        <CheckCircle className="w-5 h-5 text-emerald-600" />
                      )}
                      {isAnswered && opt === selectedOption && opt !== currentQ.correctAnswer && (
                        <AlertCircle className="w-5 h-5 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="pt-4 border-t border-slate-100 space-y-4 animate-fadeIn">
                  <div className="p-3.5 bg-blue-50 text-blue-900 rounded-xl text-xs space-y-1 border border-blue-200">
                    <div className="font-bold">💡 Giải thích ngữ pháp:</div>
                    <div>{currentQ.explanation}</div>
                  </div>

                  <button
                    onClick={nextQuestion}
                    className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm transition-colors shadow-md flex items-center justify-center gap-2"
                  >
                    <span>Câu tiếp theo</span>
                    <Sparkles className="w-4 h-4 text-yellow-300" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-lg">
              <Trophy className="w-16 h-16 text-yellow-500 mx-auto" />
              <h3 className="text-2xl font-black text-slate-900">Hoàn Thành Thử Thách!</h3>
              <p className="text-sm text-slate-600">Tổng điểm đạt được:</p>
              <div className="text-4xl font-black text-purple-700 font-mono">{score} Điểm</div>
              <button
                onClick={restartTenseDuel}
                className="mt-4 px-6 py-2.5 rounded-xl bg-purple-600 text-white font-bold text-sm hover:bg-purple-700 shadow-md inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Chơi Lại Lượt Mới
              </button>
            </div>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* GAME 2: COLLOCATION MATCHER (MIXED 11 LESSONS, NON-REPEATING) */}
      {/* ============================================================ */}
      {activeGame === 'collocation-match' && (
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Topic Selector */}
          <div className="bg-white rounded-xl p-4 border border-slate-200 space-y-3 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg">
                <Award className="w-4 h-4" /> Điểm ghép: {matchScore}
              </div>
              <div className="text-xs text-slate-500 font-semibold">
                Đã ghép ván này: {matchedIds.length} / {verbs.length} cặp • Kho: {COLLOCATION_PAIRS.length} cặp
              </div>
              <button
                onClick={() => initCollocationGame(collocTopic, false)}
                className="px-3 py-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg text-xs font-bold flex items-center gap-1 border border-indigo-200"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Trộn bộ mới (không lặp)
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {collocTopics.map(topic => (
                <button
                  key={topic}
                  onClick={() => {
                    setCollocTopic(topic);
                    initCollocationGame(topic, true);
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                    collocTopic === topic
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {topic === 'Mix' ? '🔀 Trộn tất cả chủ đề (L1–11)' : topic}
                </button>
              ))}
            </div>
          </div>

          {matchError && (
            <div className="p-3 bg-rose-50 text-rose-700 text-xs font-semibold rounded-lg text-center border border-rose-200">
              {matchError}
            </div>
          )}

          {matchedIds.length === verbs.length && verbs.length > 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center space-y-3 border border-slate-200 shadow-lg">
              <Sparkles className="w-12 h-12 text-yellow-500 mx-auto" />
              <h3 className="text-xl font-bold text-slate-900">Tuyệt vời! Bạn đã ghép đúng toàn bộ ván này!</h3>
              <p className="text-xs text-slate-500">Bấm nút bên dưới để trộn 8 cặp mới tinh từ các chủ đề khác (không lặp lại).</p>
              <button
                onClick={() => initCollocationGame(collocTopic, false)}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-sm"
              >
                Chơi tiếp 8 cặp mới →
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center pb-1">
                  Động từ / Cụm đầu
                </div>
                {verbs.map((v) => {
                  const isMatched = matchedIds.includes(v.id);
                  const isSelected = selectedVerb?.id === v.id;

                  let style = "bg-slate-50 border-slate-200 text-slate-800 hover:border-purple-400 hover:bg-purple-50";
                  if (isMatched) {
                    style = "bg-emerald-50 border-emerald-300 text-emerald-800 line-through opacity-50";
                  } else if (isSelected) {
                    style = "bg-purple-600 border-purple-600 text-white shadow-md font-bold";
                  }

                  return (
                    <button
                      key={v.id}
                      disabled={isMatched}
                      onClick={() => handleVerbClick(v)}
                      className={`w-full p-3 rounded-xl border-2 text-sm font-semibold transition-all flex items-center justify-between ${style}`}
                    >
                      <span>{v.text}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${isSelected ? 'bg-white/20 text-white' : 'bg-white text-slate-500 border border-slate-200'}`}>
                        {v.topic}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center pb-1">
                  Danh từ / Cụm sau đi kèm
                </div>
                {nouns.map((n) => {
                  const isMatched = matchedIds.includes(n.id);
                  let style = "bg-slate-50 border-slate-200 text-slate-800 hover:border-emerald-400 hover:bg-emerald-50";
                  if (isMatched) {
                    style = "bg-emerald-50 border-emerald-300 text-emerald-800 line-through opacity-50";
                  }

                  return (
                    <button
                      key={n.id}
                      disabled={isMatched}
                      onClick={() => handleNounClick(n)}
                      className={`w-full p-3 rounded-xl border-2 text-sm font-semibold transition-all text-center ${style}`}
                    >
                      <div>{n.text}</div>
                      {isMatched && (
                        <div className="text-[10px] text-emerald-700 italic mt-0.5">({n.meaning})</div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* GAME 3: WRITING & SPELLING RECALL (NHỚ MẶT CHỮ CHO WRITING) */}
      {/* ============================================================ */}
      {activeGame === 'writing-recall' && currentWriteCard && (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="bg-white rounded-xl p-4 border border-slate-200 space-y-3 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg">
                  <Trophy className="w-3.5 h-3.5 inline mr-1" /> {writeScore} điểm
                </span>
                <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-lg">
                  <Flame className="w-3.5 h-3.5 inline mr-1" /> Chuỗi: {writeStreak}
                </span>
              </div>
              <span className="text-xs text-slate-500 font-semibold">
                Câu {writeIndex + 1}/{writeDeck.length} • Lesson {currentWriteCard.lesson}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => resetWriteDeck('All')}
                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  writeLessonFilter === 'All' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                🔀 Trộn cả 11 bài
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 11].map(num => (
                <button
                  key={num}
                  onClick={() => resetWriteDeck(String(num))}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    writeLessonFilter === String(num) ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  Bài {num}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 md:p-8 shadow-md space-y-5">
            <div className="text-center space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold uppercase">
                Luyện Nhớ Mặt Chữ Cho Writing • {currentWriteCard.partOfSpeech}
              </span>
              <div className="text-2xl font-black text-slate-900">
                "{currentWriteCard.vietnamese}"
              </div>
              <div className="text-xs text-slate-600 italic bg-slate-50 p-3 rounded-xl border border-slate-200">
                Ngữ cảnh: "{getMaskedExample(currentWriteCard)}"
              </div>
            </div>

            {showLetterHint && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 text-center font-mono">
                💡 Gợi ý mặt chữ: <strong>{getWordPatternHint(currentWriteCard.term)}</strong>
              </div>
            )}

            <form onSubmit={checkWritingRecall} className="space-y-3">
              <div className="relative">
                <Keyboard className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={writeInput}
                  onChange={(e) => setWriteInput(e.target.value)}
                  disabled={Boolean(writeFeedback)}
                  placeholder="Gõ chính xác từ / cụm từ tiếng Anh tương ứng..."
                  className="w-full pl-10 pr-4 py-3.5 text-base font-semibold border-2 border-slate-300 rounded-xl focus:outline-none focus:border-purple-500"
                />
              </div>

              {!writeFeedback && (
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowLetterHint(true)}
                      className="px-3 py-2 text-xs font-bold text-slate-500 hover:text-amber-700 flex items-center gap-1"
                    >
                      <HelpCircle className="w-4 h-4" /> Gợi ý chữ đầu
                    </button>
                    <button
                      type="button"
                      onClick={() => speakPhrase(currentWriteCard.term.split('><')[0].trim())}
                      className="px-3 py-2 text-xs font-bold text-blue-600 hover:bg-blue-50 rounded-lg flex items-center gap-1"
                    >
                      <Volume2 className="w-4 h-4" /> Nghe phát âm
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow"
                  >
                    Kiểm tra mặt chữ
                  </button>
                </div>
              )}
            </form>

            {writeFeedback && (
              <div className={`p-4 rounded-2xl border-2 space-y-2.5 ${
                writeFeedback.isCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm flex items-center gap-1.5">
                    {writeFeedback.isCorrect ? (
                      <><CheckCircle className="w-5 h-5 text-emerald-600" /> Chính xác tuyệt đối!</>
                    ) : (
                      <><AlertCircle className="w-5 h-5 text-rose-600" /> Chưa đúng chính tả!</>
                    )}
                  </span>
                  <button
                    onClick={() => speakPhrase(currentWriteCard.term.split('><')[0].trim())}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-blue-600"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-sm">
                  <strong>Đáp án chuẩn:</strong> <span className="font-black">{currentWriteCard.term}</span>{' '}
                  <span className="font-mono text-xs text-slate-600">{currentWriteCard.ipa}</span>
                </div>

                {currentWriteCard.verbForms && (
                  <div className="text-xs font-bold text-indigo-800">
                    Chia động từ (V1–V2–V3): {currentWriteCard.verbForms}
                  </div>
                )}

                <div className="text-xs italic text-slate-700 bg-white/80 p-2.5 rounded-lg border border-slate-200">
                  "{currentWriteCard.example}"
                </div>

                <button
                  onClick={nextWriteCard}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  Từ tiếp theo →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
