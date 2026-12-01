# Spec: IFA Final Speaking & Lessons 1-11 Learning System

Status: ready-for-agent

## Problem Statement

IELTS Foundation students preparing for the IFA final speaking exam face three major obstacles:
1. They have an exam bank of 50+ speaking questions across 13 core topics, but 18 critical questions remain unanswered and unpracticed, leaving significant blind spots for test day.
2. Grammar rules (tenses, conditionals, passive voice, complex sentence formation) and vocabulary collocations learned across Lessons 1–11 are scattered in static lecture notes rather than actively retrieved through timed practice or interactive games.
3. Students lack an engaging, structured feedback loop to test their spontaneous speaking fluency, verify if they are using the correct target tenses, and evaluate their responses against standardized IELTS criteria (Fluency, Lexical Resource, Grammatical Range & Accuracy, Pronunciation).

## Solution

An integrated, gamified web application combining:
1. **IFA Speaking Exam Simulator & Answer Manager**: Full tracking of answered vs. unanswered questions, built-in model answer builder with Lesson 1–11 vocabulary recommendations, audio recorder, and AI speech evaluation against IELTS rubrics.
2. **Grammar & Tense Arena**: Rapid-fire interactive games (Tense Master Duel, Sentence Scramble from Simple to Complex, Conditional/Passive Voice Transformers) to reinforce correct tense usage under time constraints.
3. **Collocation & Lexical Flashcard Engine**: A 5-box Leitner Spaced Repetition (SRS) system for all ~120 collocations and vocabulary items from Lessons 1–11, complete with IPA pronunciation, Vietnamese meanings, and context-checking quizzes.
4. **Gamification & Progress Dashboard**: Daily study streaks, topic mastery progress bars, weak tense radar chart, and an overall IFA Readiness Index.

## User Stories

1. As a student, I want to see a clear list of all IFA speaking questions divided by topic, so that I understand the exact scope of my upcoming speaking exam.
2. As a student, I want to filter speaking questions into "Answered" and "Unanswered" states, so that I can immediately identify which questions still require preparation.
3. As a student, I want to draft or edit answers for unanswered questions directly within the application, so that my study notes are synchronized and persistent in one place.
4. As a student, I want to see suggested collocations and grammar structures from Lessons 1–11 while drafting an answer, so that I can naturally elevate my Lexical Resource and Grammatical Range score.
5. As a student, I want to practice answering each speaking question with an examiner audio prompt and a countdown timer, so that I get accustomed to real IELTS Part 1 exam pressure.
6. As a student, I want my spoken response to be recorded and transcribed, so that I can review what I actually said versus my intended answer.
7. As a student, I want automated AI speech evaluation breaking down my performance into the 4 IELTS criteria (Fluency, Lexicon, Grammar, Pronunciation), so that I know my estimated Band Score and specific improvement points.
8. As a student, I want the AI evaluator to detect whether I used the correct grammatical tense asked by the question (e.g. past simple for "When was the last time...", future for "Will you..."), so that I eliminate tense mismatches.
9. As a student, I want a Shadowing mode with word-masking (Full Text, Key Words Hidden, Blind Exam), so that I can build speaking reflex and fluency without memorizing by rote.
10. As a student, I want a dedicated Vocabulary & Collocation browser organized by Lessons 1–11, so that I can review topic-specific phrases like "relieve stress", "maintain a work-life balance", or "exhaust fumes".
11. As a student, I want an SRS Leitner flashcard deck with flip animation and audio pronunciation, so that words I struggle with appear more frequently than words I have mastered.
12. As a student, I want to play a "Tense Master Duel" mini-game with 10-second timers, so that I can instinctively choose the correct tense (Present Simple vs Continuous, Past Simple vs Present Perfect, Will vs Be Going To).
13. As a student, I want to play a "Collocation Matcher" game, so that I can quickly connect verbs and nouns into natural English pairs.
14. As a student, I want to play a "Sentence Scramble" game based on Lesson 10, so that I can practice turning two simple sentences into a complex sentence with subordinating conjunctions.
15. As a student, I want to view my daily streak, total questions mastered, and IFA Readiness Score on a dashboard, so that I stay motivated to practice every day.
16. As a student, I want to reset or export my practice history, so that I can start fresh or back up my custom answers.

## Implementation Decisions

### 1. Domain Modeling and State
- **Question Bank Data**: A centralized, immutable dataset containing all 13 IFA speaking topics (50+ questions). Each question includes its unique ID, topic category, question text, user sample answer (or null if unanswered), target tense, and suggested collocations from Lessons 1–11.
- **User Customizations Store**: LocalStorage-backed state storing custom answers drafted by the user for unanswered questions, ensuring offline persistence without requiring backend database accounts.
- **Vocabulary & Grammar Data**: Structured dataset mapping Lessons 1 to 11 with categories, phonetic IPA, English definitions, Vietnamese translations, collocations, and example sentences.
- **SRS Leitner State**: A 5-box tier system where correct answers promote a card to higher intervals (1 day, 2 days, 4 days, 7 days, 14 days) and incorrect answers demote the card back to Box 1.

### 2. Architecture & Component Seams
- **IFA Question Hub**: Tabbed interface switching between Topics, Unanswered Questions, and Answered Questions, with modal for drafting answers and one-click launch into practice mode.
- **Speaking Examiner Seam**: Clean component boundary encapsulating question playback (TTS/Web Speech API), MediaRecorder audio capture, timer constraints, and Gemini API evaluation dispatch.
- **Grammar & Game Arena Seam**: Independent game engine components (`TenseDuel`, `CollocationMatch`, `SentenceArchitect`) emitting standardized completion events with score, streak, and error tracking.
- **Navigation Seam**: Top-level navigation bar switching between:
  - 🎙️ *Speaking Exam Prep* (IFA Question Bank, Shadowing Room, Mock Simulator)
  - 📚 *Lessons 1-11 Vocab & Collocations* (Topic Explorer, SRS Flashcards)
  - 🎮 *Grammar & Tense Arena* (Tense Duel, Collocation Match, Sentence Builder)
  - 📊 *Progress Dashboard* (Readiness Index, Weak Point Radar)

### 3. AI Service Contracts
- Maintain structured JSON responses from Gemini 2.5 Flash / Flash fallback with strict response parsing.
- Evaluation rubric tuned specifically for IELTS Foundation (target Band 3.0 to 5.0+):
  - `overallBand`: Number (e.g. 3.5, 4.0, 4.5, 5.0)
  - `scores`: `{ fluency, lexical, grammar, pronunciation }`
  - `tenseAccuracy`: `{ questionExpectedTense, studentUsedTense, isCorrect, feedback }`
  - `suggestedUpgrade`: Enhanced answer incorporating relevant Lesson 1–11 collocations.

## Testing Decisions

- Test user-facing behavior and core business logic rather than implementation details:
  - Spaced repetition algorithm promotion and demotion transitions.
  - Question bank filtering (answered vs unanswered count matching ground truth of 18 unanswered).
  - Tense validation logic matching question grammatical cues.
  - Collocation matching validation.
  - Sentence reconstruction parser.
- Verify production build with Vite (`npm run build`) ensuring zero bundle errors or React 19 incompatibilities.

## Out of Scope

- Cloud database authentication / multi-user login (all progress persists locally in browser LocalStorage).
- Native iOS/Android builds (responsive web application running on desktop and mobile browsers).
- IELTS Academic Writing Task 1/2 grading (focus is strictly Speaking and Lessons 1–11 grammar/vocab).

## Further Notes

- All 18 unanswered questions are seeded with high-quality model answer drafts incorporating Lesson 1–11 collocations, allowing the user to either accept them with one click or customize them to their personal background.

