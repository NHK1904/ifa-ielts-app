import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Mic, 
  List, 
  Trophy, 
  ChevronRight, 
  ChevronLeft, 
  Volume2, 
  Play, 
  Search,
  CheckCircle, 
  AlertCircle, 
  Sparkles, 
  EyeOff, 
  Eye, 
  Settings, 
  TrendingUp, 
  Zap, 
  Star,
  BarChart3,
  GraduationCap,
  Headphones
} from 'lucide-react';
import MockTest from './components/MockTest';
import { evaluateSingleAnswer } from './services/aiService';
import IFASpeakingHub from './components/IFASpeakingHub';
import VocabFlashcards from './components/VocabFlashcards';
import GrammarArena from './components/GrammarArena';
import ShadowingStudio from './components/ShadowingStudio';
import ReadinessDashboard from './components/ReadinessDashboard';
import AlphabetPronunciationLab from './components/AlphabetPronunciationLab';
import { IFA_QUESTIONS } from './data/ifaSpeakingData';

// --- Sample Question Bank ---
const QUESTION_BANK = [
  { id: 1, topic: "Study", question: "Where are you studying?", sample: "I am studying English at IELTS Lang Go because I want to improve myself and pursue a career." },
  { id: 2, topic: "Study", question: "What is your major?", sample: "I majored in Information Technology because I'm very good with computers and I love solving technical problems." },
  { id: 3, topic: "Study", question: "Do you think that you're a good student?", sample: "Yes I'm a good student because I go to school on time and pay attention to lessons in class. I also complete assignments on time." },
  { id: 4, topic: "Study", question: "Do you prefer to study alone or with others? Why?", sample: "I prefer to study alone because I can quickly learn more and concentrate more. However, sometimes I study with others when I need to discuss difficult topics." },
  { id: 5, topic: "Study", question: "Are you a quick learner?", sample: "Yes, I am. I can understand new ideas quickly, but I also forget them easily, so I need more practice to remember well." },
  { id: 6, topic: "Work", question: "What is your job?", sample: "I'm working full-time as a software engineer at Dam may xanh. It's a small business focusing on Proxy and VPN. I'm working eight hours a day." },
  { id: 7, topic: "Work", question: "Is there anything you don't like about that job?", sample: "The only thing that I don't like is that I have to work under a lot of pressure and work overtime. Another thing I don't like about my job is that I don't feel recognised and respected." },
  { id: 8, topic: "Work", question: "Do you think you can work well under pressure?", sample: "Yes, I think I can work well under pressure. It helps me to stay focused and finish my work on time." },
  { id: 9, topic: "Hometown", question: "Where do you come from?", sample: "I was born and raised in Thanh Hóa. It's in Central Vietnam. It's a beautiful place and very crowded." },
  { id: 10, topic: "Hometown", question: "What do you like the most about your hometown?", sample: "What I like most about my hometown is that there are many great things to do, like fishing, climbing, and camping." },
  { id: 11, topic: "Hometown", question: "Is there anything you don't like about your hometown?", sample: "The problem is it's getting polluted. The streets are sometimes full of rubbish, so the town doesn't look nice anymore." },
  { id: 12, topic: "Hometown", question: "Where do young people in your town meet their friends?", sample: "Young people in my town usually meet their friends in coffee shops. They also like going to the shopping mall on weekends." },
  { id: 13, topic: "Transport", question: "What is the traffic like in your city/ hometown?", sample: "The traffic in my city is very congested. It's bumper to bumper during rush hours. It makes me very tired when I go to work." },
  { id: 14, topic: "Transport", question: "What is your favourite mode of transport?", sample: "My favourite mode of transport is the motorbike because I can take shortcuts and move more easily during rush hour." },
  { id: 15, topic: "Transport", question: "Do you ever use public transport?", sample: "I hardly ever take the bus because during rush hour it's always full and the schedule isn't very reliable." },
  { id: 16, topic: "Transport", question: "Do you prefer public transport or private transport?", sample: "I prefer private transport because it's convenient and flexible. But I know it causes pollution because of the exhaust fumes." },
  { id: 17, topic: "Transport", question: "How often do you get stuck in traffic jams?", sample: "I often get stuck in traffic jams. It drives me crazy and causes me to be late for work." },
  { id: 18, topic: "Transport", question: "What kind of transport do most people use in your city/ hometown?", sample: "The main types of transport people use in my city are public ones like buses and the sky train. The public transport system here is very good, so people use it a lot." },
  { id: 19, topic: "Transport", question: "What means of transport do you think will be the most popular in the future?", sample: "I think electric cars will be the most popular in the future because they're eco-friendly and don't cause air pollution." },
  { id: 20, topic: "Shopping", question: "Do you like shopping?", sample: "Yes, I do. I enjoy shopping, but big crowds drive me crazy, so I usually avoid going during sales." },
  { id: 21, topic: "Shopping", question: "Do you prefer shopping online or going to the mall?", sample: "I prefer shopping online because it's more convenient. I can compare prices, avoid the crowds, and shop anytime, even late at night." },
  { id: 22, topic: "Shopping", question: "Do you compare prices when you shop?", sample: "Yes, I usually compare prices when I shop, especially online. It helps me save money and choose better products." },
  { id: 23, topic: "Shopping", question: "Do you prefer shopping alone or with others?", sample: "I prefer shopping alone because it saves time and lets me choose what I really like." },
  { id: 24, topic: "Shopping", question: "Do you have any favourite stores?", sample: "Yes, definitely. I like the Nike store because its products are high-quality and very stylish." },
  { id: 25, topic: "Sports", question: "Do you like playing sports?", sample: "I'm a big fan of football because it helps me stay healthy. It also gives me a chance to socialize and make new friends." },
  { id: 26, topic: "Sports", question: "How often do you play sports?", sample: "I really like playing sports because I want to stay healthy. I play football twice a week and go to the gym every day." },
  { id: 27, topic: "Sports", question: "Why do people play sports?", sample: "People play sports for many reasons. It helps them stay healthy and also gives them a chance to meet new people." },
  { id: 28, topic: "Sports", question: "Do you prefer individual sports or team sports?", sample: "I prefer team sports because I can make new friends and have a chance to socialize, promote team spirit. However, sometime I like individual sport because I can play sports at my own pace." },
  { id: 29, topic: "Sports", question: "What sports are popular in your country?", sample: "The popular sport in my country is football because they have simple rules and can be played with a ball anywhere. It's creates a really fun and exciting atmosphere for everyone." },
  { id: 30, topic: "Health", question: "Do you think that you have a healthy lifestyle?", sample: "It's hard for me to maintain a healthy lifestyle because I don't have enough money to join a gym or eat a healthy diet." },
  { id: 31, topic: "Health", question: "Is there any bad habit that you want to break?", sample: "Yes, I want to stop staying up late and eating too much sugary food. I also want to exercise more because I look at my phone a lot." },
  { id: 32, topic: "Health", question: "Is it important to you to eat healthy food?", sample: "Yes, of course. Eating healthy food is important because it keeps me fit and healthier." },
  { id: 33, topic: "Health", question: "If you catch a cold, what do you do to help you feel better?", sample: "When I have a cold, I drink orange juice because it has Vitamin C to improve my health. Sometimes I take medicine and rest." },
  { id: 34, topic: "Health", question: "Do you do any exercise?", sample: "Yes, I do exercise. I often play football with my friends on the weekend, and it helps me stay healthy." },
  { id: 35, topic: "Health", question: "What can you do to stay healthy?", sample: "I stay healthy by reducing stress, doing regular exercise, and having health check-ups. I also eat a lot of fresh fruits and vegetables." },
  { id: 36, topic: "Family", question: "Do you have a large or small family?", sample: "I live in a small family with my parents and one sister. We've got such similar personalities and so much in common." },
  { id: 37, topic: "Family", question: "How much time do you spend with your family?", sample: "I spend time with my family in the evenings. We often have dinner together and sometimes watch TV or talk after that." },
  { id: 38, topic: "Family", question: "What do you like to do together as a family?", sample: "We usually cook and enjoy a nice meal, travel to new places, or go to the cinema." },
  { id: 39, topic: "Family", question: "How often do you go out with your family?", sample: "It really depends. If we have free time, we often eat out or go on a picnic. But when we're busy, we rarely go out, except on special occasions." },
  { id: 40, topic: "Family", question: "Do you get along well with your family members?", sample: "Yes, we get along well. We sometimes argue, but we always make up quickly. We trust and respect each other." },
  { id: 41, topic: "Family", question: "Who are you closest to in your family?", sample: "Actually, I'm close to all members of my family. We usually eat together, talk a lot, and support each other, so I don't feel closer to just one person." },
  { id: 42, topic: "Family", question: "Do you prefer spending time with your family or your friends?", sample: "I prefer spending time with my family because friends come and go, but family always stays by my side. They make me feel loved and supported." },
  { id: 43, topic: "Friends", question: "Do you have close friends?", sample: "Yes, I do. I have a few close friends, and I feel comfortable spending time with them. They always support me when I have problems." },
  { id: 44, topic: "Friends", question: "Who is your best friend? What do you like the most about her/him?", sample: "My best friend is Quảng. We've been friends since high school. He's really kind and great at playing games." },
  { id: 45, topic: "Friends", question: "How often do you hang out with your friends?", sample: "I usually hang out with my friends on the weekend. We often go to cafes or watch movies together." },
  { id: 46, topic: "Friends", question: "How do you keep in touch with your friends?", sample: "I keep in touch with them through phone calls and social media like Facebook or Zalo." },
  { id: 47, topic: "Friends", question: "Have you ever had a fight with your friends?", sample: "Yes, I have. Sometimes we argue about small things, but we always make up quickly." },
  { id: 48, topic: "Friends", question: "Do you have any online friends?", sample: "Yes, I do. I've made a few online friends through games and social networks, and some of them have become very close to me." },
  { id: 49, topic: "Friends", question: "Do you find it difficult to make new friends?", sample: "Not really. I enjoy talking to new people, and I think making friends is quite easy if you are open and friendly." },
  { id: 50, topic: "Hobbies", question: "What do you do in your free time?", sample: "I really like to watch films in my free time. It helps me relax after a long day, and sometimes I can also learn new things from them." },
  { id: 51, topic: "Hobbies", question: "Do you think hobbies are important?", sample: "Yes, of course. Hobbies are important because they help people relax and enjoy their free time." },
  { id: 52, topic: "Hobbies", question: "Which hobby would you like to try in the future?", sample: "I'd like to try playing the guitar in the future because I love music and I want to play my favorite songs." },
  { id: 53, topic: "Languages", question: "What languages can you speak?", sample: "I can speak Vietnamese because it's my mother tongue. However, I can speak a little English because I have studied it for some months." },
  { id: 54, topic: "Languages", question: "Do you think it's difficult to learn a new language?", sample: "Yes, of course. I think learning a new language is difficult because I have to master grammar, vocabulary, and pronunciation." },
  { id: 55, topic: "Languages", question: "Will you learn other languages in the future?", sample: "In the future I will learn Japanese because I want to pursue a career in Information Technology and I am a little passionate about languages." },
  { id: 56, topic: "Tea/Coffee", question: "Do Vietnamese people like to drink tea or coffee?", sample: "I think Vietnamese people like coffee because it helps people quickly boost energy and enhance productivity. I think coffee in Vietnam is very very yummy." },
  { id: 57, topic: "Tea/Coffee", question: "Do you prepare tea or coffee for the guests at home?", sample: "Yes, I often make tea for guests at home because it's a family tradition. I also think preparing tea is a great conversation starter." },
  { id: 58, topic: "Tea/Coffee", question: "When was the last time you drank tea or coffee?", sample: "The last time I drank tea was just yesterday. I got into the habit of having one cup of tea a day and drinking tea to improve my mental health." },
  { id: 59, topic: "Music", question: "Do you like listening to music?", sample: "Of course, I love listening to music because it is a big part of my life and it helps me relax and enjoy it." },
  { id: 60, topic: "Music", question: "What kind of music do you like to listen to?", sample: "I enjoy different types of music, especially pop, R&B, and classical. I listen to pop and classical when I'm stressed, and R&B when I'm in a good mood." },
  { id: 61, topic: "Music", question: "Have you ever been interested in singing?", sample: "Yes, it's one of my passions. I often go to a karaoke place twice a week. Singing makes me happy and helps me relax." }
];

// --- Progress & Storage Utilities ---
const getStudyProgress = () => {
  const stored = localStorage.getItem('ielts-study-progress');
  return stored ? JSON.parse(stored) : { 
    learned: {}, mastered: {}, studied: {}, lastStudyDate: null,
    streak: 0, totalSessions: 0, performanceHistory: []
  };
};

const saveStudyProgress = (progress) => {
  localStorage.setItem('ielts-study-progress', JSON.stringify(progress));
};

const updateQuestionProgress = (questionId, status) => {
  const progress = getStudyProgress();
  const today = new Date().toISOString().split('T')[0];
  
  progress[status] = progress[status] || {};
  progress[status][questionId] = {
    date: today,
    count: (progress[status][questionId]?.count || 0) + 1
  };
  
  if (progress.lastStudyDate !== today) {
    if (progress.lastStudyDate === new Date(Date.now() - 86400000).toISOString().split('T')[0]) {
      progress.streak += 1;
    } else {
      progress.streak = 1;
    }
    progress.lastStudyDate = today;
  }
  progress.totalSessions += 1;
  saveStudyProgress(progress);
};

const toggleQuestionMastered = (questionId) => {
  const progress = getStudyProgress();
  const qId = String(questionId);
  if (!progress.mastered) progress.mastered = {};
  
  if (progress.mastered[qId]) {
    delete progress.mastered[qId];
  } else {
    progress.mastered[qId] = {
      date: new Date().toISOString().split('T')[0],
      count: 1
    };
  }
  saveStudyProgress(progress);
  return progress;
};

const getSpacedRepetitionQuestions = (count = 5) => {
  const progress = getStudyProgress();
  const today = new Date();
  
  const shouldReview = (questionId, type) => {
    if (!progress[type] || !progress[type][questionId]) return false;
    const lastReviewDate = new Date(progress[type][questionId].date);
    const daysSince = (today - lastReviewDate) / (1000 * 60 * 60 * 24);
    
    if (type === 'mastered') return daysSince > 14;
    if (type === 'learned') return daysSince > 3;
    if (type === 'studied') return daysSince > 1;
    return true;
  };

  const candidates = QUESTION_BANK.filter(q => 
    !progress.mastered || !progress.mastered[q.id] || shouldReview(q.id, 'mastered')
  ).sort(() => Math.random() - 0.5);

  return candidates.slice(0, count);
};

// --- Main App Component ---
export default function App() {
  const [activeTab, setActiveTab] = useState('ifa-speaking');
  const [progress, setProgress] = useState(getStudyProgress());
  const [selectedSpeakingQ, setSelectedSpeakingQ] = useState(null);
  const [answersVersion, setAnswersVersion] = useState(0);

  const getPendingIFACount = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('ifa-custom-answers') || '{}');
      return IFA_QUESTIONS.filter(q => {
        const ans = saved[q.id] !== undefined ? saved[q.id] : q.studentSample;
        return !ans || !ans.trim();
      }).length;
    } catch {
      return IFA_QUESTIONS.filter(q => !q.studentSample).length;
    }
  };

  // eslint-disable-next-line no-unused-vars
  const _v = answersVersion;
  const pendingIFAQuestionsCount = getPendingIFACount();

  const renderContent = () => {
    switch (activeTab) {
      case 'ifa-speaking':
        return (
          <IFASpeakingHub
            onAnswersChange={() => setAnswersVersion(v => v + 1)}
            onStartPractice={(q) => {
              setSelectedSpeakingQ(q);
              setActiveTab('shadowing');
            }}
          />
        );
      case 'vocab-srs':
        return <VocabFlashcards />;
      case 'grammar-arena':
        return <GrammarArena />;
      case 'alphabet-ipa':
        return <AlphabetPronunciationLab />;
      case 'shadowing':
        return (
          <ShadowingStudio
            initialQuestion={selectedSpeakingQ}
            onBack={() => setActiveTab('ifa-speaking')}
          />
        );
      case 'readiness':
        return <ReadinessDashboard onNavigateTab={setActiveTab} />;
      case 'flashcards': 
        return <Flashcards progress={progress} setProgress={setProgress} />;
      case 'studylist': 
        return <StudyList progress={progress} setProgress={setProgress} />;
      case 'aiexam': 
        return <AIOralExam setProgress={setProgress} />;
      case 'mocktest': {
        let savedCustom = {};
        try {
          savedCustom = JSON.parse(localStorage.getItem('ifa-custom-answers') || '{}');
        } catch { /* ignore */ }
        const ifaMockBank = IFA_QUESTIONS.map(q => ({
          ...q,
          sample: savedCustom[q.id] || q.studentSample || q.suggestedSample
        }));
        return <MockTest questionBank={ifaMockBank} onSaveResult={() => setProgress(getStudyProgress())} />;
      }
      case 'answercomp': 
        return <AnswerComparison progress={progress} setProgress={setProgress} />;
      case 'progress': 
        return <ProgressDashboard progress={progress} onNavigate={setActiveTab} />;
      default: 
        return <Home onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-24 md:pb-8">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab('ifa-speaking')}>
            <div className="bg-gradient-to-tr from-indigo-600 to-blue-600 p-2 rounded-xl text-white shadow-sm shadow-indigo-100">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-600 leading-tight">
                IFA Speaking & Grammar
              </h1>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Foundation Master (L1–11)</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1 text-xs font-semibold">
            <button 
              onClick={() => setActiveTab('ifa-speaking')} 
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 ${activeTab === 'ifa-speaking' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              <Mic size={15} /> Đề Thi IFA
              {pendingIFAQuestionsCount > 0 ? (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-400 text-slate-900">{pendingIFAQuestionsCount} câu</span>
              ) : (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-emerald-400 text-slate-900">100%</span>
              )}
            </button>
            <button 
              onClick={() => setActiveTab('vocab-srs')} 
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 ${activeTab === 'vocab-srs' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              <GraduationCap size={15} /> Từ Vựng 1-11
            </button>
            <button 
              onClick={() => setActiveTab('grammar-arena')} 
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 ${activeTab === 'grammar-arena' ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              <Zap size={15} /> Đấu Trường Game
            </button>
            <button 
              onClick={() => setActiveTab('alphabet-ipa')} 
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 ${activeTab === 'alphabet-ipa' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              <Headphones size={15} /> Phát Âm & Nghe
            </button>
            <button 
              onClick={() => setActiveTab('shadowing')} 
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 ${activeTab === 'shadowing' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              <Volume2 size={15} /> Shadowing
            </button>
            <button 
              onClick={() => setActiveTab('readiness')} 
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 ${activeTab === 'readiness' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              <BarChart3 size={15} /> Sẵn Sàng Thi
            </button>
            <button 
              onClick={() => setActiveTab('mocktest')} 
              className={`px-3 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'mocktest' 
                  ? 'bg-rose-600 text-white shadow-sm shadow-rose-200' 
                  : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
              }`}
            >
              <Trophy size={15} /> Mock Test
            </button>
          </nav>
        </div>
      </header>

      {/* Main Screen Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {renderContent()}
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-2 flex justify-around items-center z-50 shadow-xl">
        <button onClick={() => setActiveTab('ifa-speaking')} className={`flex flex-col items-center gap-1 px-2 py-1 rounded-lg ${activeTab === 'ifa-speaking' ? 'text-indigo-600 font-bold' : 'text-slate-400'}`}>
          <Mic size={18} />
          <span className="text-[10px]">Đề IFA</span>
        </button>
        <button onClick={() => setActiveTab('vocab-srs')} className={`flex flex-col items-center gap-1 px-2 py-1 rounded-lg ${activeTab === 'vocab-srs' ? 'text-emerald-600 font-bold' : 'text-slate-400'}`}>
          <BookOpen size={18} />
          <span className="text-[10px]">Từ Vựng</span>
        </button>
        <button onClick={() => setActiveTab('grammar-arena')} className={`flex flex-col items-center gap-1 px-2 py-1 rounded-lg ${activeTab === 'grammar-arena' ? 'text-purple-600 font-bold' : 'text-slate-400'}`}>
          <Zap size={18} />
          <span className="text-[10px]">Game</span>
        </button>
        <button onClick={() => setActiveTab('alphabet-ipa')} className={`flex flex-col items-center gap-1 px-2 py-1 rounded-lg ${activeTab === 'alphabet-ipa' ? 'text-cyan-600 font-bold' : 'text-slate-400'}`}>
          <Headphones size={18} />
          <span className="text-[10px]">Phát Âm</span>
        </button>
        <button onClick={() => setActiveTab('shadowing')} className={`flex flex-col items-center gap-1 px-2 py-1 rounded-lg ${activeTab === 'shadowing' ? 'text-blue-600 font-bold' : 'text-slate-400'}`}>
          <Volume2 size={18} />
          <span className="text-[10px]">Luyện Nói</span>
        </button>
        <button onClick={() => setActiveTab('readiness')} className={`flex flex-col items-center gap-1 px-2 py-1 rounded-lg ${activeTab === 'readiness' ? 'text-slate-800 font-bold' : 'text-slate-400'}`}>
          <BarChart3 size={18} />
          <span className="text-[10px]">Tiến Độ</span>
        </button>
      </div>
    </div>
  );
}

// --- Home / Dashboard Component ---
function Home({ onNavigate }) {
  const pendingCount = IFA_QUESTIONS.filter(q => q.isUnansweredInDoc).length;
  const cards = [
    { id: 'ifa-speaking', title: 'Đề Cương Speaking Cuối Khóa IFA', desc: `Toàn bộ các chủ đề thi IFA dành cho người đi làm. Quản lý và hoàn thiện ${pendingCount} câu hỏi còn thiếu với câu mẫu chuẩn Lesson 1-11.`, icon: <Mic />, color: 'bg-indigo-100 text-indigo-700', badge: 'Trọng tâm' },
    { id: 'vocab-srs', title: 'Hệ Thống Flashcard SRS (Lesson 1 – 11)', desc: '120+ Collocations và phiên âm IPA theo thuật toán Leitner 5 hộp ghi nhớ khoa học.', icon: <BookOpen />, color: 'bg-emerald-100 text-emerald-700', badge: 'Kho Từ Vựng' },
    { id: 'grammar-arena', title: 'Đấu Trường Ngữ Pháp & Collocations', desc: 'Mini-game đấu trí các thì 10 giây (Tense Master) & trò chơi ghép cặp từ cố định.', icon: <Zap />, color: 'bg-purple-100 text-purple-700', badge: 'Game Mini' },
    { id: 'alphabet-ipa', title: 'Phát Âm IPA & Nghe Chữ Cái / Tên', desc: 'Bảng 44 âm IPA, bảng chữ cái A-Z và game nghe đánh vần tên riêng, viết lại từ vựng.', icon: <Headphones />, color: 'bg-cyan-100 text-cyan-700', badge: 'Nghe & Phát Âm' },
    { id: 'shadowing', title: 'Phòng Luyện Phản Xạ Shadowing', desc: 'Luyện nói câu trả lời mẫu với 3 cấp độ (hiện chữ, ẩn từ khóa, thi thử ẩn toàn bộ) và đếm ngược 30 giây.', icon: <Volume2 />, color: 'bg-blue-100 text-blue-700', badge: 'Thực chiến' },
    { id: 'readiness', title: 'Báo Cáo Sẵn Sàng Thi IFA', desc: 'Chỉ số % sẵn sàng đi thi, chuỗi ngày học liên tục và mức độ hoàn thiện 13 chủ đề.', icon: <BarChart3 />, color: 'bg-slate-100 text-slate-800', badge: 'Dashboard' },
    { id: 'mocktest', title: 'IELTS Speaking Mock Test', desc: 'Thi thử áp lực thời gian với giám khảo AI chấm theo 4 tiêu chí chuẩn quốc tế.', icon: <Trophy />, color: 'bg-rose-100 text-rose-700', badge: 'Mô Phỏng Thi' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Chào mừng bạn trở lại!</h2>
        <p className="text-slate-600 text-sm">Hôm nay bạn muốn rèn luyện kỹ năng IFA Speaking & Grammar nào?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map(card => (
          <button 
            key={card.id}
            onClick={() => onNavigate(card.id)}
            className="flex items-start gap-4 p-6 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all text-left group relative"
          >
            {card.badge && (
              <span className="absolute top-4 right-4 text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full">
                {card.badge}
              </span>
            )}
            <div className={`p-4 rounded-2xl transition-colors shrink-0 ${card.color}`}>
              {React.cloneElement(card.icon, { size: 28 })}
            </div>
            <div className="flex-1 pr-6">
              <h3 className="font-bold text-base text-slate-800 group-hover:text-indigo-600 transition-colors">
                {card.title}
              </h3>
              <p className="text-slate-500 text-xs mt-1 leading-relaxed">{card.desc}</p>
            </div>
            <ChevronRight className="self-center text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all shrink-0" size={20} />
          </button>
        ))}
      </div>
    </div>
  );
}

// --- Flashcards Component ---
function Flashcards({ progress, setProgress }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const currentQ = QUESTION_BANK[index];
  const isMastered = !!progress.mastered?.[currentQ.id];

  const next = () => { 
    setIndex((prev) => (prev + 1) % QUESTION_BANK.length); 
    setFlipped(false);
    updateQuestionProgress(QUESTION_BANK[index].id, 'studied');
    setProgress(getStudyProgress());
  };
  
  const prev = () => { 
    setIndex((prev) => (prev - 1 + QUESTION_BANK.length) % QUESTION_BANK.length); 
    setFlipped(false);
  };

  const handleToggleMastered = () => {
    const updated = toggleQuestionMastered(currentQ.id);
    setProgress(updated);
  };

  const speak = (text) => {
    window.speechSynthesis?.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.9;
    window.speechSynthesis?.speak(utterance);
  };

  return (
    <div className="space-y-6 max-w-md mx-auto py-2">
      <div className="flex justify-between items-center px-1">
        <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
          <BookOpen className="text-orange-500" size={22} /> Flashcards
        </h2>
        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
          {index + 1} / {QUESTION_BANK.length}
        </span>
      </div>

      <div className="relative h-96 w-full [perspective:1000px] cursor-pointer" onClick={() => setFlipped(!flipped)}>
        <div className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${flipped ? '[transform:rotateY(180deg)]' : ''}`}>
          {/* Front */}
          <div className={`absolute inset-0 [backface-visibility:hidden] shadow-lg rounded-3xl flex flex-col items-center justify-center p-8 text-center border-2 transition-all ${
            isMastered ? 'bg-emerald-50/70 border-emerald-300' : 'bg-white border-slate-200'
          }`}>
            <span className={`text-[10px] font-black uppercase tracking-widest mb-4 px-3 py-1 rounded-full ${
              isMastered ? 'text-emerald-700 bg-emerald-100' : 'text-orange-600 bg-orange-100'
            }`}>
              {isMastered ? '✓ Đã Nắm Vững' : currentQ.topic}
            </span>
            <p className="text-2xl font-bold text-slate-800 leading-snug">{currentQ.question}</p>
            <div className="absolute bottom-6 flex items-center gap-3">
              <button 
                onClick={(e) => { e.stopPropagation(); speak(currentQ.question); }}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                title="Nghe câu hỏi"
              >
                <Volume2 size={16} />
              </button>
              <span className="text-[11px] font-bold text-slate-400">Chạm thẻ để lật câu trả lời mẫu</span>
            </div>
          </div>

          {/* Back */}
          <div className="absolute inset-0 [backface-visibility:hidden] bg-orange-50/80 border-2 border-orange-200 shadow-lg rounded-3xl flex flex-col items-center justify-center p-8 text-center [transform:rotateY(180deg)]">
            <span className="text-[10px] font-black uppercase tracking-widest text-orange-600 mb-4 px-3 py-1 bg-orange-100 rounded-full">
              Sample Answer (Band 8.5+)
            </span>
            <p className="text-base font-medium text-slate-800 leading-relaxed italic">
              "{currentQ.sample}"
            </p>
            <button 
              onClick={(e) => { e.stopPropagation(); speak(currentQ.sample); }}
              className="mt-6 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-200/70 hover:bg-orange-200 text-orange-900 text-xs font-bold transition-colors"
            >
              <Volume2 size={14} /> Nghe phát âm mẫu
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-3 flex-col">
        <div className="flex gap-3">
          <button 
            onClick={prev} 
            className="flex-1 py-3.5 bg-white border border-slate-200 rounded-2xl flex justify-center items-center hover:bg-slate-50 transition-all font-bold text-slate-700"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={next} 
            className="flex-2 py-3.5 bg-orange-500 text-white rounded-2xl font-bold flex justify-center items-center gap-1 hover:bg-orange-600 transition-all shadow-md shadow-orange-100"
          >
            Câu tiếp theo <ChevronRight size={18} />
          </button>
        </div>
        <button 
          onClick={handleToggleMastered}
          className={`w-full py-3 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 text-sm ${
            isMastered 
              ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' 
              : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
          }`}
        >
          <Star size={16} fill={isMastered ? "currentColor" : "none"} /> 
          {isMastered ? 'Đã thành thạo câu này (Bấm để hủy)' : 'Đánh dấu thành thạo'}
        </button>
      </div>
    </div>
  );
}

// --- Study List Component ---
function StudyList({ progress, setProgress }) {
  const [searchTerm, setSearchTerm] = useState("");

  const speak = (text) => {
    window.speechSynthesis?.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.9;
    window.speechSynthesis?.speak(utterance);
  };

  const handleToggle = (qId) => {
    const updated = toggleQuestionMastered(qId);
    setProgress(updated);
  };

  const filtered = QUESTION_BANK.filter(q => 
    q.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
    q.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.sample.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <List className="text-blue-600" size={24} /> Kho Câu Hỏi Speaking Part 1
          </h2>
          <p className="text-xs text-slate-500 mt-1">Tổng hợp 61 câu hỏi theo các chủ đề phổ biến nhất</p>
        </div>

        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Tìm theo chủ đề, câu hỏi..."
            className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl w-full md:w-72 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-2xs"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-4">
        {filtered.length > 0 ? filtered.map(item => {
          const isMastered = !!progress.mastered?.[item.id];

          return (
            <div 
              key={item.id} 
              className={`p-6 rounded-3xl border transition-all ${
                isMastered ? 'bg-emerald-50/60 border-emerald-200' : 'bg-white border-slate-200 shadow-2xs'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <span className="px-2.5 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-black rounded-full uppercase tracking-wider">
                  {item.topic}
                </span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => speak(item.question)} 
                    className="p-2 hover:bg-blue-50 rounded-full text-blue-600 transition-colors"
                    title="Nghe câu hỏi"
                  >
                    <Volume2 size={18} />
                  </button>
                  <button 
                    onClick={() => handleToggle(item.id)}
                    className={`p-2 rounded-full transition-colors ${
                      isMastered ? 'bg-emerald-100 text-emerald-600' : 'hover:bg-slate-100 text-slate-400'
                    }`}
                    title={isMastered ? "Bỏ đánh dấu thành thạo" : "Đánh dấu thành thạo"}
                  >
                    <Star size={18} fill={isMastered ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>

              <h4 className="font-bold text-base text-slate-800 leading-snug">{item.question}</h4>

              <div className="mt-4 p-4 bg-blue-50/60 rounded-2xl border border-blue-100">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-black uppercase text-blue-600 tracking-wider">Câu trả lời mẫu Band 8.5+</span>
                    <p className="text-xs text-blue-900 font-medium italic mt-1 leading-relaxed">"{item.sample}"</p>
                  </div>
                  <button 
                    onClick={() => speak(item.sample)} 
                    className="p-2 hover:bg-blue-100 rounded-full text-blue-600 shrink-0 transition-colors" 
                    title="Nghe câu trả lời mẫu"
                  >
                    <Play size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        }) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-400 font-medium text-sm">Không tìm thấy câu hỏi nào phù hợp với từ khóa.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// --- AI Oral Exam Component (Single Question Practice with Gemini) ---
function AIOralExam({ setProgress }) {
  const [currentQ, setCurrentQ] = useState(QUESTION_BANK[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        let currentText = "";
        for (let i = 0; i < event.results.length; i++) {
          currentText += event.results[i][0].transcript + " ";
        }
        setTranscript(currentText.trim());
      };

      recognition.onerror = (e) => console.warn("Speech error:", e);
      recognitionRef.current = recognition;
    }

    return () => {
      window.speechSynthesis?.cancel();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort?.();
          recognitionRef.current.stop();
        } catch { /* ignore */ }
      }
    };
  }, []);

  const toggleRecording = async () => {
    if (isRecording) {
      try { recognitionRef.current?.stop(); } catch { /* ignore */ }
      setIsRecording(false);
      handleEvaluate();
    } else {
      setTranscript("");
      setEvaluation(null);
      try {
        recognitionRef.current?.start();
        setIsRecording(true);
      } catch (err) {
        console.error("Mic start failed:", err);
      }
    }
  };

  const handleEvaluate = async () => {
    if (!transcript.trim()) return;
    setLoading(true);

    try {
      const evalResult = await evaluateSingleAnswer(currentQ.question, currentQ.sample, transcript);
      setEvaluation(evalResult);
      updateQuestionProgress(currentQ.id, 'learned');
      setProgress(getStudyProgress());
    } catch (error) {
      console.error("AI Evaluation error:", error);
    } finally {
      setLoading(false);
    }
  };

  const speakQuestion = () => {
    window.speechSynthesis?.cancel();
    const utterance = new SpeechSynthesisUtterance(currentQ.question);
    utterance.lang = 'en-GB';
    window.speechSynthesis?.speak(utterance);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto animate-in fade-in duration-300">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center space-y-6 relative">
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-purple-100 text-purple-700 text-[10px] font-black rounded-full uppercase tracking-wider">
            {currentQ.topic}
          </span>
        </div>

        <div className="flex flex-col items-center pt-2">
          <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-3xl flex items-center justify-center mb-3">
            <Mic size={32} />
          </div>
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Luyện Phát Âm & Phản Xạ AI</span>
          
          <div className="mt-4 flex items-center justify-center gap-2">
            <button 
              onClick={speakQuestion}
              className="p-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-2xl flex items-center gap-2 font-bold text-xs transition-colors"
            >
              <Volume2 size={18} /> Nghe câu hỏi của giám khảo
            </button>
            <button 
              onClick={() => setIsHidden(!isHidden)}
              className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl flex items-center gap-1.5 font-bold text-xs transition-colors"
            >
              {isHidden ? <Eye size={16} /> : <EyeOff size={16} />}
              {isHidden ? "Hiện câu hỏi" : "Ẩn câu hỏi"}
            </button>
          </div>

          {!isHidden && (
            <p className="text-xl font-bold text-slate-800 mt-4 max-w-lg leading-relaxed animate-in fade-in">
              "{currentQ.question}"
            </p>
          )}
        </div>

        {/* Recording Visualizer */}
        <div className="space-y-3">
          <button 
            onClick={toggleRecording}
            className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto transition-all ${
              isRecording 
                ? 'bg-red-500 text-white animate-pulse shadow-xl shadow-red-200 scale-105' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-200 active:scale-95'
            }`}
          >
            <Mic size={32} />
          </button>
          <p className="text-xs font-bold text-slate-500">
            {isRecording ? "Đang lắng nghe bạn nói... Nhấn để dừng & chấm điểm" : "Nhấn vào micro để bắt đầu trả lời"}
          </p>
        </div>

        {transcript && (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-left">
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Nội dung bạn đã nói:</p>
            <p className="text-sm font-medium text-slate-700 italic">"{transcript}"</p>
          </div>
        )}

        {loading && (
          <div className="flex items-center justify-center gap-2 text-indigo-600 text-sm font-bold">
            <Sparkles className="animate-spin" size={18} /> Giám khảo Gemini đang chấm điểm...
          </div>
        )}
      </div>

      {/* Evaluation Result */}
      {evaluation && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5 animate-in slide-in-from-bottom-3">
          <div className="flex justify-between items-center border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-black uppercase text-purple-600">Đánh giá của giám khảo</span>
              <h4 className="text-lg font-bold text-slate-800">Kết quả bài luyện nói</h4>
            </div>
            <div className="bg-purple-600 text-white px-4 py-2 rounded-2xl flex flex-col items-center">
              <span className="text-[9px] font-black uppercase opacity-80">Band</span>
              <span className="text-xl font-black">{evaluation.band || "6.5"}</span>
            </div>
          </div>

          <div className="flex gap-3 text-xs">
            <div className="p-1.5 bg-amber-50 h-fit rounded-lg text-amber-600 shrink-0">
              <AlertCircle size={16} />
            </div>
            <div>
              <p className="font-bold text-slate-700 mb-1">Nhận xét chi tiết:</p>
              <p className="text-slate-600 leading-relaxed">{evaluation.feedback}</p>
            </div>
          </div>

          <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-2xl space-y-2 text-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 flex items-center gap-1">
              <Sparkles size={12} /> Gợi ý Band 8.5+ Native Speaker
            </span>
            <p className="text-sm font-bold text-emerald-950 italic leading-relaxed">
              "{evaluation.improved}"
            </p>
          </div>

          <button 
            onClick={() => {
              const newQ = QUESTION_BANK[Math.floor(Math.random() * QUESTION_BANK.length)];
              setCurrentQ(newQ);
              setTranscript("");
              setEvaluation(null);
            }}
            className="w-full py-3.5 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 text-sm"
          >
            Luyện tập câu hỏi tiếp theo <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

// --- Answer Comparison Component ---
function AnswerComparison({ setProgress }) {
  const [index, setIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [comparison, setComparison] = useState(null);
  const [showSample, setShowSample] = useState(false);

  const currentQ = QUESTION_BANK[index];

  const calculateSimilarity = (text1, text2) => {
    const normalize = (str) => str.toLowerCase().trim();
    const t1 = normalize(text1);
    const t2 = normalize(text2);
    const words1 = t1.split(/\s+/).filter(w => w.length > 0);
    const words2 = t2.split(/\s+/).filter(w => w.length > 0);
    const matchCount = words1.filter(word => words2.includes(word)).length;
    const avgLength = (words1.length + words2.length) / 2;
    const similarity = avgLength > 0 ? (matchCount / avgLength) * 100 : 0;
    return Math.min(similarity, 100);
  };

  const handleCompare = () => {
    if (!userAnswer.trim()) {
      alert('Vui lòng nhập câu trả lời của bạn.');
      return;
    }
    const similarity = calculateSimilarity(userAnswer, currentQ.sample);
    setComparison({
      similarity: Math.round(similarity),
      userAnswer,
      sampleAnswer: currentQ.sample
    });
    updateQuestionProgress(currentQ.id, 'learned');
    setProgress(getStudyProgress());
  };

  const next = () => {
    setIndex((prev) => (prev + 1) % QUESTION_BANK.length);
    setUserAnswer("");
    setComparison(null);
    setShowSample(false);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + QUESTION_BANK.length) % QUESTION_BANK.length);
    setUserAnswer("");
    setComparison(null);
    setShowSample(false);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
          <CheckCircle className="text-cyan-600" size={22} /> Answer Check
        </h2>
        <span className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
          {index + 1} / {QUESTION_BANK.length}
        </span>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <span className="text-[10px] font-black uppercase text-cyan-600 bg-cyan-50 px-2.5 py-1 rounded-full">
          {currentQ.topic}
        </span>
        <p className="text-xl font-bold text-slate-900">{currentQ.question}</p>

        <textarea 
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder="Nhập câu trả lời bằng tiếng Anh của bạn tại đây..."
          className="w-full p-4 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-cyan-500 outline-none resize-none"
          rows={3}
        />

        <div className="flex justify-between items-center">
          <button 
            onClick={() => setShowSample(!showSample)}
            className="text-xs font-bold text-cyan-700 hover:text-cyan-800"
          >
            {showSample ? "Ẩn câu trả lời mẫu" : "Xem trước câu trả lời mẫu"}
          </button>
          <button 
            onClick={handleCompare}
            className="px-6 py-2.5 bg-cyan-600 text-white text-xs font-bold rounded-xl hover:bg-cyan-700 transition-colors"
          >
            So sánh
          </button>
        </div>

        {showSample && (
          <div className="p-4 bg-cyan-50 border border-cyan-100 rounded-2xl text-xs italic text-cyan-900">
            "{currentQ.sample}"
          </div>
        )}
      </div>

      {comparison && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3 animate-in fade-in">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-400 uppercase">Độ tương đồng từ vựng</span>
            <span className="text-2xl font-black text-cyan-600">{comparison.similarity}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${comparison.similarity}%` }} />
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <button onClick={prev} className="flex-1 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-colors">
          <ChevronLeft size={18} className="mx-auto" />
        </button>
        <button onClick={next} className="flex-1 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-colors">
          <ChevronRight size={18} className="mx-auto" />
        </button>
      </div>
    </div>
  );
}

// --- Progress Dashboard Component with Mock Test History ---
function ProgressDashboard({ progress, onNavigate }) {
  const learnedCount = Object.keys(progress.learned || {}).length;
  const masteredCount = Object.keys(progress.mastered || {}).length;
  const studiedCount = Object.keys(progress.studied || {}).length;
  const totalProgress = Math.round(((learnedCount + masteredCount * 2) / (QUESTION_BANK.length * 2)) * 100);

  const mockHistory = JSON.parse(localStorage.getItem('ielts-mock-history') || '[]');
  const nextToReview = getSpacedRepetitionQuestions(5);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="space-y-1">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <TrendingUp className="text-indigo-600" /> Tiến Độ Luyện Thi IELTS
        </h2>
        <p className="text-slate-500 text-sm">Theo dõi chi tiết số câu đã học và lịch sử thi Mock Test của bạn</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-5 rounded-3xl border border-orange-200 shadow-2xs">
          <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest mb-1">Đã Học</p>
          <p className="text-3xl font-black text-orange-700">{studiedCount}</p>
          <p className="text-[10px] text-orange-600 font-bold mt-1">câu hỏi</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-5 rounded-3xl border border-emerald-200 shadow-2xs">
          <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Thành Thạo</p>
          <p className="text-3xl font-black text-emerald-700">{masteredCount}</p>
          <p className="text-[10px] text-emerald-600 font-bold mt-1">câu hỏi</p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-3xl border border-blue-200 shadow-2xs">
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Chuỗi Ngày</p>
          <p className="text-3xl font-black text-blue-700">{progress.streak || 0}</p>
          <p className="text-[10px] text-blue-600 font-bold mt-1">ngày liên tục</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-3xl border border-purple-200 shadow-2xs">
          <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest mb-1">Bài Thi Mock</p>
          <p className="text-3xl font-black text-purple-700">{mockHistory.length}</p>
          <p className="text-[10px] text-purple-600 font-bold mt-1">lần thi thử</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-slate-800 text-base">Độ phủ ngân hàng câu hỏi</h3>
          <span className="text-2xl font-black text-indigo-600">{totalProgress}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3.5 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-indigo-600 to-blue-500 h-full rounded-full transition-all duration-700" 
            style={{ width: `${Math.min(totalProgress, 100)}%` }}
          />
        </div>
        <p className="text-xs text-slate-500">{learnedCount + masteredCount} / {QUESTION_BANK.length} câu hỏi đã được ôn tập</p>
      </div>

      {/* Spaced Repetition Recommendations */}
      {nextToReview.length > 0 && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Zap className="text-amber-500" size={18} /> Gợi ý ôn luyện hôm nay (Spaced Repetition)
          </h3>
          <div className="grid gap-2">
            {nextToReview.map(q => (
              <div key={q.id} className="p-3 bg-slate-50 rounded-xl flex items-center justify-between gap-3 text-xs">
                <span className="font-medium text-slate-700">{q.question}</span>
                <span className="text-[10px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded border border-slate-200 shrink-0">{q.topic}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mock Test History Section */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-5">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <Trophy className="text-emerald-600" size={20} /> Lịch Sử Thi Mock Test
          </h3>
          <button 
            onClick={() => onNavigate('mocktest')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl transition-colors"
          >
            + Thi bài mới
          </button>
        </div>

        {mockHistory.length > 0 ? (
          <div className="grid gap-3">
            {mockHistory.map((test, i) => (
              <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-wider text-slate-700">
                      {test.mode === 'full' ? 'Full Exam Simulation' : 'Part 1 Speed Drill'}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(test.date).toLocaleDateString('vi-VN')} {new Date(test.date).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs text-slate-500 pt-1">
                    <span>FC: <strong>{test.criteria?.fc?.score || '6.5'}</strong></span>
                    <span>•</span>
                    <span>LR: <strong>{test.criteria?.lr?.score || '6.5'}</strong></span>
                    <span>•</span>
                    <span>GRA: <strong>{test.criteria?.gra?.score || '6.0'}</strong></span>
                    <span>•</span>
                    <span>PR: <strong>{test.criteria?.pr?.score || '6.5'}</strong></span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-emerald-600 text-white px-3 py-1.5 rounded-xl text-center shrink-0">
                    <span className="text-[9px] font-black uppercase opacity-80 block">Band</span>
                    <span className="text-base font-black">{test.overallBand}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-slate-50 rounded-2xl space-y-3">
            <Trophy className="text-slate-300 mx-auto" size={36} />
            <p className="text-xs font-medium text-slate-500">Bạn chưa làm bài thi thử Mock Test nào.</p>
            <button 
              onClick={() => onNavigate('mocktest')}
              className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-colors"
            >
              Bắt đầu bài thi thử đầu tiên
            </button>
          </div>
        )}
      </div>

      {/* Reset Progress Data */}
      <button 
        onClick={() => {
          if (confirm('Bạn có chắc muốn xóa tất cả dữ liệu tiến độ và lịch sử thi?')) {
            localStorage.removeItem('ielts-study-progress');
            localStorage.removeItem('ielts-mock-history');
            window.location.reload();
          }
        }}
        className="w-full py-3 text-slate-400 hover:text-red-500 text-xs font-bold border border-dashed border-slate-200 rounded-2xl hover:border-red-200 transition-colors"
      >
        ↻ Đặt lại toàn bộ tiến độ & dữ liệu thi
      </button>
    </div>
  );
}