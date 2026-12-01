import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Trophy, 
  Clock, 
  RotateCcw, 
  CheckCircle, 
  AlertCircle, 
  Sparkles, 
  Play, 
  Flame,
  Award
} from 'lucide-react';
import { GRAMMAR_ARENA_QUESTIONS, COLLOCATION_PAIRS } from '../data/lessonsData';

export default function GrammarArena() {
  const [activeGame, setActiveGame] = useState('tense-duel'); // 'tense-duel' or 'collocation-match'

  // --- TENSE DUEL STATE ---
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentQ = GRAMMAR_ARENA_QUESTIONS[qIndex] || GRAMMAR_ARENA_QUESTIONS[0];

  // Timer effect for Tense Duel
  useEffect(() => {
    if (activeGame !== 'tense-duel' || isAnswered || isGameOver) return;

    if (timeLeft <= 0) {
      handleOptionSelect(null, true); // Timed out
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isAnswered, isGameOver, activeGame]);

  const handleOptionSelect = (option, timedOut = false) => {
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

  // --- COLLOCATION MATCHER STATE ---
  const [verbs, setVerbs] = useState([]);
  const [nouns, setNouns] = useState([]);
  const [selectedVerb, setSelectedVerb] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [matchError, setMatchError] = useState(null);
  const [matchScore, setMatchScore] = useState(0);

  // Initialize Collocation Matcher
  const initCollocationGame = () => {
    const shuffledPairs = [...COLLOCATION_PAIRS].sort(() => 0.5 - Math.random()).slice(0, 8);
    const vList = shuffledPairs.map(p => ({ id: p.id, text: p.verb })).sort(() => 0.5 - Math.random());
    const nList = shuffledPairs.map(p => ({ id: p.id, text: p.noun, meaning: p.meaning })).sort(() => 0.5 - Math.random());
    setVerbs(vList);
    setNouns(nList);
    setSelectedVerb(null);
    setMatchedIds([]);
    setMatchError(null);
    setMatchScore(0);
  };

  useEffect(() => {
    if (activeGame === 'collocation-match') {
      initCollocationGame();
    }
  }, [activeGame]);

  const handleVerbClick = (verbObj) => {
    if (matchedIds.includes(verbObj.id)) return;
    setSelectedVerb(verbObj);
    setMatchError(null);
  };

  const handleNounClick = (nounObj) => {
    if (matchedIds.includes(nounObj.id) || !selectedVerb) return;

    if (selectedVerb.id === nounObj.id) {
      // Match!
      setMatchedIds(prev => [...prev, nounObj.id]);
      setMatchScore(prev => prev + 15);
      setSelectedVerb(null);
      setMatchError(null);
    } else {
      // Wrong match
      setMatchError("Chưa chính xác! Thử lại xem nào.");
      setTimeout(() => setMatchError(null), 1500);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-pink-700 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-semibold uppercase tracking-wider mb-2">
              <Zap className="w-4 h-4 text-yellow-300" />
              Đấu Trường Ngữ Pháp & Collocations
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Grammar & Collocation Arcade
            </h2>
            <p className="text-purple-100 text-sm mt-1 max-w-xl">
              Rèn luyện phản xạ thì ngữ pháp và cụm từ cố định trong 10 giây. Tự tin làm chủ tiêu chí Grammatical Range & Lexical Resource.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/10 backdrop-blur p-2 rounded-xl">
            <button
              onClick={() => setActiveGame('tense-duel')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeGame === 'tense-duel'
                  ? 'bg-white text-purple-900 shadow-md'
                  : 'text-purple-100 hover:text-white'
              }`}
            >
              ⏱️ Đấu Trí Các Thì
            </button>
            <button
              onClick={() => setActiveGame('collocation-match')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeGame === 'collocation-match'
                  ? 'bg-white text-purple-900 shadow-md'
                  : 'text-purple-100 hover:text-white'
              }`}
            >
              🧩 Ghép Cặp Collocation
            </button>
          </div>
        </div>
      </div>

      {/* GAME 1: TENSE DUEL */}
      {activeGame === 'tense-duel' && (
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Game Stats Bar */}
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

          {/* Game Body */}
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

              {/* Prompt sentence */}
              <div className="text-lg md:text-xl font-bold text-slate-800 leading-relaxed text-center py-4 bg-slate-50 rounded-xl px-4 border border-slate-200">
                "{currentQ.prompt}"
              </div>

              {/* Options Grid */}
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

              {/* Explanation & Next Button */}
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
            /* Game Over Screen */
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-lg">
              <Trophy className="w-16 h-16 text-yellow-500 mx-auto" />
              <h3 className="text-2xl font-black text-slate-900">Hoàn Thành Thử Thách!</h3>
              <p className="text-sm text-slate-600">
                Bạn đã trả lời hết các câu hỏi ngữ pháp với tổng điểm:
              </p>
              <div className="text-4xl font-black text-purple-700 font-mono">
                {score} Điểm
              </div>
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

      {/* GAME 2: COLLOCATION MATCHER */}
      {activeGame === 'collocation-match' && (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="bg-white rounded-xl p-4 border border-slate-200 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg">
              <Award className="w-4 h-4" /> Điểm ghép: {matchScore}
            </div>
            <div className="text-xs text-slate-500 font-semibold">
              Đã ghép: {matchedIds.length} / {verbs.length} cặp
            </div>
            <button
              onClick={initCollocationGame}
              className="p-1.5 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 text-xs font-semibold flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Đổi bộ thẻ
            </button>
          </div>

          {matchError && (
            <div className="p-3 bg-rose-50 text-rose-700 text-xs font-semibold rounded-lg text-center border border-rose-200 animate-shake">
              {matchError}
            </div>
          )}

          {matchedIds.length === verbs.length && verbs.length > 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center space-y-3 border border-slate-200 shadow-lg">
              <Sparkles className="w-12 h-12 text-yellow-500 mx-auto" />
              <h3 className="text-xl font-bold text-slate-900">Tuyệt vời! Bạn đã ghép đúng toàn bộ Collocations!</h3>
              <p className="text-xs text-slate-500">Kỹ năng kết hợp từ vựng tự nhiên của bạn đang tiến bộ rất nhanh.</p>
              <button
                onClick={initCollocationGame}
                className="px-6 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-sm"
              >
                Chơi tiếp ván mới
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              {/* Column 1: Verbs */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center pb-1">
                  Động từ / Cụm từ đầu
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
                      className={`w-full p-3 rounded-xl border-2 text-sm font-semibold transition-all text-center ${style}`}
                    >
                      {v.text}
                    </button>
                  );
                })}
              </div>

              {/* Column 2: Nouns */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center pb-1">
                  Danh từ đi kèm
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
    </div>
  );
}

