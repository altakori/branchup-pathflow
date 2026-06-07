"use client";

import { Star, Book, Trophy, Lock, Flag } from "lucide-react";
import { cn } from "@/lib/utils";
import { memo, useMemo } from "react";

export interface Lesson {
  id: number;
  title: string;
  type: "lesson" | "story" | "practice" | "test";
  status: "completed" | "current" | "locked";
  position: "left" | "center" | "right";
  variant?: "default" | "research";
  flagged?: boolean;
}

interface LessonNodeProps {
  lesson: Lesson;
  onClick: () => void;
  delay?: number;
}

const typeIcon = {
  story: Book,
  practice: Star,
  test: Trophy,
  lesson: Star,
} as const;

function LessonNodeBase({ lesson, onClick, delay = 0 }: LessonNodeProps) {
  const Icon = useMemo(() => typeIcon[lesson.type], [lesson.type]);

  const isLocked = lesson.status === "locked";
  const isCurrent = lesson.status === "current";
  const isCompleted = lesson.status === "completed";

  const baseColor =
    lesson.variant === "research"
      ? "bg-lime-300 text-lime-900" // 연구색
      : lesson.status === "locked"
      ? "bg-muted text-muted-foreground"
      : lesson.status === "completed"
      ? "bg-primary text-primary-foreground"
      : "bg-accent text-accent-foreground";

  return (
    <div
      className={cn("relative w-fit", {
        "mr-auto ml-8": lesson.position === "left",
        "ml-auto mr-8": lesson.position === "right",
        "mx-auto": lesson.position === "center",
      })}
      style={{ animationDelay: `${delay}s` }}
      data-lesson-id={lesson.id}
      data-lesson-variant={lesson.variant ?? "default"}
    >
      <button
        onClick={onClick}
        disabled={isLocked}
        aria-disabled={isLocked}
        aria-current={isCurrent ? "step" : undefined}
        title={isLocked ? "잠김" : lesson.title}
        className={cn(
          "relative w-20 h-20 rounded-full transition-transform duration-300",
          "flex items-center justify-center",
          "border-4 border-background shadow-lg",
          baseColor,
          !isLocked && "hover:scale-110 active:scale-95",
          isCurrent && "animate-pulse"
        )}
      >
        {isLocked ? <Lock className="w-6 h-6" /> : <Icon className="w-6 h-6" />}

        {isCompleted && (
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-secondary rounded-full flex items-center justify-center border-2 border-background">
            <Star className="w-3 h-3 text-secondary-foreground fill-current" />
          </div>
        )}

        {lesson.flagged && (
          <div className="absolute -left-2 -bottom-2">
            <Flag className="w-4 h-4 text-red-500 fill-red-500" />
          </div>
        )}
      </button>

      <p className="text-center mt-2 text-sm font-bold text-foreground">{lesson.title}</p>
    </div>
  );
}

export const LessonNode = memo(LessonNodeBase);
