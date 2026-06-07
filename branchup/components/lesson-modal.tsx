"use client";

import { useEffect, useMemo, useState } from "react";
import { X, Volume2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { ResearchParticleLesson } from "@/components/research-particle-lesson";

/* ---------------- Types ---------------- */
type QBase = { id: number; type: "build-sentence" | "translate" | "select"; question: string };
type QBuild = QBase & {
  type: "build-sentence";
  subtitle?: string;
  tiles: { text: string; translation?: string }[];
  correctOrder: string[];
  explanation?: string;
  tips?: string[]; // 버튼 아님: 단순 표시용 칩
};
type QMC = QBase & {
  type: "translate" | "select";
  prompt: string;
  options: string[];
  correct: number;
};
type AnyQ = QBuild | QMC;

/* --------------- 일본어 전용 QUESTION BANK --------------- */
const XP_PER_QUESTION = 50;

const QUESTION_BANK: AnyQ[] = [
  // --- 문장 조립
  {
    id: 101,
    type: "build-sentence",
    question: "조사 연습",
    subtitle: "은/는(は) · 이/가(が)",
    tiles: [{ text: "私" }, { text: "は" }, { text: "学生" }, { text: "です" }],
    correctOrder: ["私", "は", "学生", "です"],
    explanation: "'は'는 주제 표지입니다. 일반적인 진술에 사용돼요.",
    tips: ["주제 표지: は", "정체·속성 진술: ~です"],
  },
  {
    id: 102,
    type: "build-sentence",
    question: "존재 표현",
    subtitle: "있다(います)",
    tiles: [{ text: "ねこ" }, { text: "が" }, { text: "います" }],
    correctOrder: ["ねこ", "が", "います"],
    explanation: "'が'는 새 정보의 주어를 강조할 때 사용합니다.",
    tips: ["새 정보 강조: が", "존재 동사: います/あります"],
  },
  {
    id: 103,
    type: "build-sentence",
    question: "장소 + 동작",
    subtitle: "에서(で)",
    tiles: [{ text: "図書館" }, { text: "で" }, { text: "勉強" }, { text: "します" }],
    correctOrder: ["図書館", "で", "勉強", "します"],
    explanation: "'で'는 동작이 일어나는 장소를 표시합니다.",
    tips: ["장소 + で + 동작", "공부하다: 勉強します"],
  },

  // --- 한 → 일 번역 (정답과 오답 모두 일본어)
  {
    id: 201,
    type: "translate",
    question: "다음 문장을 일본어로 번역하세요",
    prompt: "안녕하세요",
    options: ["こんにちは", "さようなら", "ありがとうございます", "お願いします"],
    correct: 0,
  },
  {
    id: 202,
    type: "translate",
    question: "다음 문장을 일본어로 번역하세요",
    prompt: "좋은 아침이에요",
    options: ["おはようございます", "こんばんは", "おやすみなさい", "またね"],
    correct: 0,
  },
  {
    id: 203,
    type: "translate",
    question: "다음 문장을 일본어로 번역하세요",
    prompt: "물 한 잔 주세요",
    options: ["お水を一杯お願いします", "コーヒーを一つください", "水はどこですか", "水は飲みません"],
    correct: 0,
  },

  // --- 일 → 한 의미 선택 (프롬프트 일본어, 보기 한국어)
  {
    id: 301,
    type: "select",
    question: "올바른 뜻을 고르세요",
    prompt: "ありがとう",
    options: ["고마워", "안녕", "미안해", "부탁해"],
    correct: 0,
  },
  {
    id: 302,
    type: "select",
    question: "올바른 뜻을 고르세요",
    prompt: "失礼します",
    options: ["실례합니다", "괜찮아요", "수고하셨습니다", "천만에요"],
    correct: 0,
  },
  {
    id: 303,
    type: "select",
    question: "올바른 뜻을 고르세요",
    prompt: "行ってきます",
    options: ["다녀오겠습니다", "어서 오세요", "만나서 반가워요", "잘 다녀오세요"],
    correct: 0,
  },
];

/* --------------- helpers --------------- */
const shuffle = <T,>(arr: T[]) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const sampleN = <T,>(arr: T[], n: number) => shuffle(arr).slice(0, Math.min(n, arr.length));

/* --------------- component --------------- */
interface LessonModalProps {
  lessonId: number;
  onClose: () => void;
  onComplete: (lessonId: number, xp: number) => void;
}

export function LessonModal({ lessonId, onClose, onComplete }: LessonModalProps) {
  if (lessonId === 101) {
    return <ResearchParticleLesson onClose={onClose} />;
  }

  // 출제된 문제 세트
  const [questions, setQuestions] = useState<AnyQ[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // 공통 상태
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // build-sentence 전용
  const [selectedTiles, setSelectedTiles] = useState<string[]>([]);
  const [tilePool, setTilePool] = useState<{ text: string; translation?: string }[]>([]);

  // 모달 열릴 때마다 랜덤 출제
  useEffect(() => {
    const N = 5;
    const picked = sampleN(QUESTION_BANK, N).map((q) => {
      if (q.type === "build-sentence") return { ...q, tiles: shuffle(q.tiles) } as AnyQ;

      if (q.type === "translate" || q.type === "select") {
        const original = QUESTION_BANK.find((qq) => qq.id === q.id) as QMC;
        const correctText = original.options[original.correct];
        const mixed = shuffle(original.options);
        const newCorrect = mixed.indexOf(correctText);
        return { ...q, options: mixed, correct: newCorrect } as AnyQ;
      }
      return q;
    });

    setQuestions(picked);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setIsCorrect(false);
    setSelectedTiles([]);

    const first = picked[0];
    if (first?.type === "build-sentence") setTilePool((first as QBuild).tiles);
    else setTilePool([]);
  }, [lessonId]);

  const question = questions[currentQuestion];
  const progress = useMemo(
    () => (questions.length ? ((currentQuestion + 1) / questions.length) * 100 : 0),
    [currentQuestion, questions.length]
  );

  /* ---------- actions ---------- */
  const handleAnswer = (index: number) => {
    if (question?.type !== "translate" && question?.type !== "select") return;
    setSelectedAnswer(index);
    const correct = index === (question as QMC).correct;
    setIsCorrect(correct);
    setShowResult(true);
  };

  const handleTileClick = (tile: string) => {
    setSelectedTiles((prev) => (prev.includes(tile) ? prev.filter((t) => t !== tile) : [...prev, tile]));
  };

  // 🔴 자동 채점: 정답 길이만큼 선택되면 즉시 채점
  useEffect(() => {
    if (!question || question.type !== "build-sentence" || showResult) return;
    const correctLen = (question as QBuild).correctOrder.length;
    if (selectedTiles.length === correctLen) {
      const ok = JSON.stringify(selectedTiles) === JSON.stringify((question as QBuild).correctOrder);
      setIsCorrect(ok);
      setShowResult(true);
    }
  }, [selectedTiles, question, showResult]);

  const handleContinue = () => {
    if (currentQuestion < questions.length - 1) {
      const next = currentQuestion + 1;
      setCurrentQuestion(next);
      setSelectedAnswer(null);
      setShowResult(false);
      setIsCorrect(false);
      setSelectedTiles([]);

      const nq = questions[next];
      if (nq?.type === "build-sentence") setTilePool((nq as QBuild).tiles);
      else setTilePool([]);
    } else {
      const totalQuestions = questions.length || 1;
      onComplete(lessonId, totalQuestions * XP_PER_QUESTION);
    }
  };

  /* ---------- render ---------- */
  if (!question) return null;

  if (question.type === "build-sentence") {
    const q = question as QBuild;
    return (
      <div className="fixed inset-0 z-50 bg-gradient-to-b from-[#8b7fc7] to-[#a89dd9] max-w-md mx-auto flex flex-col">
        <div className="sticky top-0 px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3 flex-1">
              <button onClick={onClose} className="text-white/90 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
              <Progress value={progress} className="flex-1 bg-white/30" />
            </div>
            <button className="ml-3 p-2 bg-white/20 rounded-xl hover:bg-white/30 transition-colors" aria-label="menu">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="2" />
                <path d="M9 3v18M3 9h18M3 15h18" strokeWidth="2" />
              </svg>
            </button>
          </div>

          <div className="text-white">
            <h1 className="text-2xl font-bold mb-1">{q.question}</h1>
            {q.subtitle && <p className="text-white/90 text-sm">{q.subtitle}</p>}
          </div>
        </div>

        <div className="flex-1 bg-[#f7f7f7] rounded-t-3xl p-6 flex flex-col">
          {/* 선택된 타일 */}
          <div className="min-h-[120px] mb-6">
            <div className="flex flex-wrap gap-3 justify-center">
              {selectedTiles.map((tile, index) => (
                <span
                  key={`${tile}-${index}`}
                  className="px-6 py-3 bg-[#e5d5ff] text-[#4a3f6b] rounded-2xl text-lg font-bold"
                >
                  {tile}
                </span>
              ))}
            </div>
          </div>

          {/* 선택 가능한 타일 */}
          <div className="flex flex-wrap gap-3 justify-center mb-6">
            {tilePool
              .filter((t) => !selectedTiles.includes(t.text))
              .map((tile, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <button
                    onClick={() => handleTileClick(tile.text)}
                    className="px-6 py-3 bg-[#ffd4c4] text-[#4a3f6b] rounded-2xl text-lg font-bold hover:bg-[#ffc4b4] transition-colors"
                  >
                    {tile.text}
                  </button>
                  {tile.translation && <span className="text-sm text-gray-500">{tile.translation}</span>}
                </div>
              ))}
          </div>

          {/* 설명 & 결과 */}
          {!showResult && q.explanation && (
            <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
              <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{q.explanation}</p>
            </div>
          )}
          {showResult && (
            <div className={cn("rounded-2xl p-4 mb-6", isCorrect ? "bg-green-100" : "bg-red-100")}>
              <p className={cn("text-lg font-bold mb-2", isCorrect ? "text-green-700" : "text-red-700")}>
                {isCorrect ? "정답입니다! 🎉" : "아쉽네요 😢"}
              </p>
              <p className="text-sm text-gray-600">{isCorrect ? "잘하고 있어요!" : "정답 순서를 확인해 보세요."}</p>
            </div>
          )}
        
{showResult && !isCorrect && (
  <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
    <p className="text-sm font-semibold text-gray-700 mb-3">정답 순서</p>
    <div className="flex flex-wrap gap-2 justify-center">
      {(question as QBuild).correctOrder.map((tile, idx) => (
        <span
          key={`${tile}-${idx}`}
          className="px-6 py-3 rounded-xl text-base font-bold
                     bg-emerald-50 text-emerald-700 border border-emerald-200"
        >
          {tile}
        </span>
      ))}
    </div>
  </div>
)}

          {/* 팁 칩: 버튼 아님 */}
          {q.tips && (
            <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
              {q.tips.map((s, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-white rounded-full text-sm text-gray-700 whitespace-nowrap border border-gray-200"
                >
                  {s}
                </span>
              ))}
            </div>
          )}

          <div className="mt-auto" />
          {/* 자동채점이므로 제출 버튼 없음. 결과가 떠 있으면 계속하기만 노출 */}
          {showResult && (
            <div className="sticky bottom-0 pt-4">
              <Button onClick={handleContinue} className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 rounded-2xl" size="lg">
                계속하기
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // translate/select 공통 렌더
  const q = question as QMC;
  return (
    <div className="fixed inset-0 z-50 bg-background max-w-md mx-auto flex flex-col">
      <div className="sticky top-0 bg-card border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-6 h-6" />
          </button>
          <Progress value={progress} className="flex-1" />
        </div>
      </div>

      <div className="flex-1 flex flex-col p-6">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-foreground mb-2">{q.question}</h2>

          <div className="flex items-center gap-2 mb-8">
            <div className="bg-primary/20 px-4 py-2 rounded-lg">
              <p className="text-xl font-bold text-foreground">{q.prompt}</p>
            </div>
            <button className="p-2 rounded-full bg-accent text-accent-foreground hover:bg-accent/80 transition-colors" aria-label="sound">
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {q.options.map((option, index) => (
              <button
                key={index}
                onClick={() => !showResult && handleAnswer(index)}
                disabled={showResult}
                className={cn(
                  "p-4 rounded-xl border-2 text-left font-semibold transition-all",
                  "hover:border-primary hover:bg-primary/5",
                  selectedAnswer === index && !showResult && "border-primary bg-primary/10",
                  showResult && selectedAnswer === index && isCorrect && "border-primary bg-primary/20",
                  showResult && selectedAnswer === index && !isCorrect && "border-destructive bg-destructive/20",
                  showResult && index === q.correct && "border-primary bg-primary/20"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg">{option}</span>
                  {showResult && index === q.correct && <Check className="w-6 h-6 text-primary" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        {showResult && (
          <div className={cn("mt-6 p-4 rounded-xl", isCorrect ? "bg-primary/20" : "bg-destructive/20")}>
            <p className={cn("text-lg font-bold mb-2", isCorrect ? "text-primary" : "text-destructive")}>
              {isCorrect ? "정답입니다! 🎉" : "아쉽네요 😢"}
            </p>
            <p className="text-sm text-muted-foreground">{isCorrect ? "잘하고 있어요!" : "정답을 확인해 보세요."}</p>
          </div>
        )}
      </div>

      {showResult && (
        <div className="sticky bottom-0 bg-card border-t border-border p-4">
          <Button onClick={handleContinue} className="w-full h-14 text-lg font-bold" size="lg">
            계속하기
          </Button>
        </div>
      )}
    </div>
  );
}
