"use client";

import { useEffect, useRef, useState } from "react";
import { LessonPath } from "@/components/lesson-path";
import { TopBar } from "@/components/top-bar";
import { BottomNav } from "@/components/bottom-nav";
import { LessonModal } from "@/components/lesson-modal";
import { completeLesson, fetchProgress } from "@/lib/api";

export default function Home() {
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [progressError, setProgressError] = useState<string | null>(null);
  const [isSyncingLesson, setIsSyncingLesson] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(true);

  // 브랜치 생성 트리거
  const [branchTrigger, setBranchTrigger] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let mounted = true;
    const loadProgress = async () => {
      try {
        const progress = await fetchProgress();
        if (!mounted) return;
        setCurrentStreak(progress.streak ?? 0);
        setTotalXP(progress.xp ?? 0);
        setProgressError(null);
      } catch (error) {
        console.error("Failed to fetch progress", error);
        if (mounted) {
          setProgressError("서버 진행도를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
        }
      } finally {
        if (mounted) {
          setLoadingProgress(false);
        }
      }
    };

    loadProgress();
    return () => {
      mounted = false;
    };
  }, []);

  const handleLessonComplete = async (lessonId: number, xp: number) => {
    setSelectedLesson(null);
    setIsSyncingLesson(true);
    setProgressError(null);

    // 낙관적 업데이트: 응답이 오면 정정
    setTotalXP((prev) => prev + xp);
    setCurrentStreak((prev) => Math.min(prev + 1, 365));

    try {
      const { progress } = await completeLesson(lessonId, xp);
      setCurrentStreak((prev) => (typeof progress.streak === "number" ? progress.streak : prev));
      setTotalXP((prev) => (typeof progress.xp === "number" ? progress.xp : prev));
    } catch (error) {
      console.error("Failed to sync lesson result", error);
      setProgressError("레슨 완료를 서버와 동기화하지 못했습니다. 인터넷 연결을 확인해 주세요.");
    } finally {
      setIsSyncingLesson(false);
      // 필요 시 특정 레슨 완료 후 자동 생성
      // setBranchTrigger(true);
    }
  };

  const startBranch = () => setBranchTrigger(true);

  return (
    <div className="relative h-screen max-w-md mx-auto grid-perspective">
      <div className="relative z-10 flex flex-col h-full">
        <TopBar streak={currentStreak} xp={totalXP} />

        {progressError && (
          <div className="px-4 py-2 bg-destructive/10 text-destructive text-xs text-center border-b border-destructive/30">
            {progressError}
          </div>
        )}

        <main ref={scrollContainerRef} className="relative flex-1 overflow-y-auto pb-36">
          {loadingProgress && (
            <div className="absolute inset-x-0 top-0 mx-4 mt-4 rounded-xl border border-border bg-card/80 px-4 py-3 text-center text-sm text-muted-foreground shadow">
              서버에서 진행도를 불러오는 중...
            </div>
          )}

          <LessonPath
            onLessonClick={setSelectedLesson}
            branchTrigger={branchTrigger}
            scrollContainerRef={scrollContainerRef}
          />

          {!branchTrigger && selectedLesson === null && (
            <button
              onClick={startBranch}
              className="fixed left-1/2 -translate-x-1/2 bottom-[calc(6rem+6px)] z-[60]
                         px-5 py-2.5 rounded-full bg-primary text-primary-foreground
                         shadow-[0_12px_24px_rgba(79,70,229,0.35)] hover:opacity-95 active:scale-95 transition"
            >
              브랜치 생성
            </button>
          )}
        </main>

        {selectedLesson === null && (
          <>
            <BottomNav />
            {isSyncingLesson && (
              <div className="pointer-events-none mx-auto mb-2 w-full max-w-md px-4 text-center text-xs text-muted-foreground">
                레슨 결과를 서버와 동기화하는 중입니다...
              </div>
            )}
          </>
        )}

        {selectedLesson !== null && (
          <LessonModal
            lessonId={selectedLesson}
            onClose={() => setSelectedLesson(null)}
            onComplete={handleLessonComplete}
          />
        )}
      </div>
    </div>
  );
}
