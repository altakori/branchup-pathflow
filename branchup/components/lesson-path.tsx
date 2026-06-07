"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, RefObject } from "react";
import { LessonNode, Lesson } from "@/components/lesson-node";
import BranchIntroModal from "@/components/ui/branch-intro-modal";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

/* ===== 메인 수직 라인의 기본 노드 ===== */
const baseLessons: Lesson[] = [
  { id: 1, title: "기초 1", type: "lesson", status: "completed", position: "center" },
  { id: 2, title: "기초 2", type: "lesson", status: "completed", position: "center" },
  { id: 3, title: "인사",   type: "lesson", status: "current",   position: "center" },
  { id: 4, title: "음식",   type: "story",  status: "locked",    position: "center" },
  { id: 5, title: "가족",   type: "lesson", status: "locked",    position: "center" },
  { id: 6, title: "복습",   type: "practice", status: "locked",  position: "center" },
];

/* ===== 연구 브랜치 노드(전부 center) ===== */
const branchLessons: Lesson[] = [
  { id: 101, title: "경어 탐구 1", type: "lesson", status: "completed", position: "center", variant: "research", flagged: true },
  { id: 102, title: "경어 탐구 2", type: "lesson", status: "completed", position: "center", variant: "research" },
  { id: 103, title: "경어 탐구 3", type: "lesson", status: "completed", position: "center", variant: "research" },
];

type BranchState = "none" | "forming" | "open" | "closing" | "closed";

interface LessonPathProps {
  onLessonClick: (id: number) => void;
  /** 레슨 완료 직후 / 튜터 요청 직후 true로 만들어 브랜치 생성 시퀀스 시작 */
  branchTrigger?: boolean;
  scrollContainerRef?: RefObject<HTMLElement>;
}

export function LessonPath({ onLessonClick, branchTrigger = false, scrollContainerRef }: LessonPathProps) {
  const [branchState, setBranchState] = useState<BranchState>("none");
  const [showModal, setShowModal] = useState(false);
  const [springActive, setSpringActive] = useState(false);
  const branchScrollTriggered = useRef(false);

  // 트리거: none → forming(중앙선 글로우) → open(연구 노드 등장 + 모달)
  useEffect(() => {
    if (!branchTrigger || branchState !== "none") return;
    setBranchState("forming");
    const t = setTimeout(() => {
      setBranchState("open");
      setShowModal(true);
    }, 900); // 글로우 한 번 켜지고 난 뒤 open
    return () => clearTimeout(t);
  }, [branchTrigger, branchState]);

  const isOpen = branchState === "open";
  const isForming = branchState === "forming";
  const glowMain = isForming || isOpen;

  // 토글 open ↔ closed (데이터는 유지, 렌더만 숨김)
  const handleToggle = () => {
    setBranchState((state) => {
      if (state === "open" || state === "forming") return "closing";
      if (state === "closing") return state;
      if (state === "closed") return "open";
      return state;
    });
  };

  useEffect(() => {
    if (branchState !== "forming" || branchScrollTriggered.current) return;
    branchScrollTriggered.current = true;

    const anchorLessonId = baseLessons.find((lesson) => lesson.id === 3)?.id;
    const anchorSelector = anchorLessonId ? `[data-lesson-id="${anchorLessonId}"]` : null;
    const anchor = anchorSelector ? document.querySelector<HTMLElement>(anchorSelector) : null;
    const container = scrollContainerRef?.current;

    if (anchor) {
      if (container) {
        const containerRect = container.getBoundingClientRect();
        const anchorRect = anchor.getBoundingClientRect();
        const gap = 0.15 * container.clientHeight;
        const targetTop = container.scrollTop + anchorRect.top - containerRect.top - gap;
        container.scrollTo({ top: Math.max(targetTop, 0), behavior: "smooth" });
      } else {
        anchor.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [branchState, scrollContainerRef]);

  useEffect(() => {
    if (branchState !== "closing") return;
    const timer = setTimeout(() => setBranchState("closed"), 320);
    return () => clearTimeout(timer);
  }, [branchState]);

  useEffect(() => {
    if (branchState !== "open") return;
    setSpringActive(true);
    const timer = setTimeout(() => setSpringActive(false), 650);
    return () => clearTimeout(timer);
  }, [branchState]);

  // 중앙 라인에 연구 노드를 끼워 넣음: 인사(id=3) **위**에 3개 삽입
  const listWithBranch = useMemo(() => {
    if (!isOpen && !isForming && branchState !== "closing") return baseLessons; // 접힘/미생성 시 연구노드 없음
    const out: Lesson[] = [];
    for (const item of baseLessons) {
      if (item.id === 3) {
        // 연구 노드 3개를 먼저(위쪽에) 붙이고, 이어서 '인사'가 오도록
        out.push(...branchLessons);
      }
      out.push(item);
    }
    return out;
  }, [isOpen, isForming, branchState]);

  // 노드 순차 등장(연구 노드만 딜레이)
  const NODE_DURATION = 450; // css .kf-fade-in-up 과 동일
  const NODE_GAP = 120;
  const nodeDelay = (i: number) => 250 + i * (NODE_DURATION * 0.25 + NODE_GAP);

  return (
    <div className="relative py-8 px-4 overflow-hidden">
      {/* === 메인 수직 라인 === */}
      <div
        className={cn(
          "absolute left-1/2 top-6 bottom-[120px] w-[12px] -translate-x-1/2 lesson-path-line",
          glowMain &&
            "after:content-[''] after:absolute after:inset-0 after:rounded-full after:opacity-90 after:animate-lineGlow",
          branchState === "closing" && "lesson-path-line--fade-out"
        )}
      />

      {/* === 안내 메시지 (상단 배치) === */}
      <div className="relative z-10 mb-6 text-center">
        <div className="inline-block rounded-full bg-muted/80 px-6 py-3 shadow-md backdrop-blur">
          <p className="text-sm font-semibold text-muted-foreground">더 많은 레슨 준비중...</p>
        </div>
      </div>

      {/* === 노드 렌더 (아래에서 위로 진행) === */}
      <div className={cn("relative z-10 flex flex-col-reverse gap-6", springActive && "spring-bounce")}>
        {listWithBranch.map((lesson, idx) => {
          const isResearch = lesson.variant === "research";
          const hideResearch = branchState === "closed" && isResearch;
          if (hideResearch) return null; // 접힘: 숨기기(데이터 유지)

          let delayStyle: CSSProperties | undefined;
          if (isResearch && branchState !== "closing") {
            const bi = branchLessons.findIndex((b) => b.id === lesson.id); // 0,1,2
            delayStyle = { animationDelay: `${nodeDelay(bi)}ms` };
          }

          return (
            <div
              key={`${lesson.variant ?? "base"}-${lesson.id}`}
              className={cn(
                isResearch && branchState !== "closing" && "kf-fade-in-up-spring",
                isResearch && branchState === "closing" && "kf-fade-out-down"
              )}
              style={branchState === "closing" ? undefined : delayStyle}
            >
              <LessonNode
                lesson={lesson}
                onClick={() => lesson.status !== "locked" && onLessonClick(lesson.id)}
                delay={idx * 0.02}
              />
            </div>
          );
        })}
      </div>

      {/* === 브랜치 소개 모달 === */}
      <BranchIntroModal open={showModal} onClose={() => setShowModal(false)} />

      {/* === 브랜치 토글 버튼 (모달 뒤쪽 + 아주 높은 z-index) === */}
      {(branchState === "open" || branchState === "closed") && (
        <button
          onClick={handleToggle}
          className="fixed right-4 bottom-28 z-[9999]
                     pointer-events-auto
                     rounded-full bg-white/95 backdrop-blur border shadow-xl p-3
                     transition hover:scale-105 active:scale-95"
          aria-label={branchState === "open" ? "브랜치 닫기" : "브랜치 열기"}
          title={branchState === "open" ? "브랜치 닫기" : "브랜치 열기"}
        >
          {branchState === "open" ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      )}

      {/* (선택) 디버그 배지: 상태 확인용 - 필요 없으면 삭제 */}
      {/* <div className="fixed top-2 right-2 z-[9999] rounded bg-black/70 text-white text-xs px-2 py-1">
        state: {branchState}
      </div> */}
    </div>
  );
}
