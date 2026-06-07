"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface BranchIntroModalProps {
  open: boolean;
  onClose: () => void;
}

export default function BranchIntroModal({ open, onClose }: BranchIntroModalProps) {
  if (!open) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex items-end justify-center sm:items-center"
      )}
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div className="relative w-full sm:w-[420px] rounded-t-2xl sm:rounded-2xl bg-background p-6 shadow-2xl border mx-0 sm:mx-4">
        <button
          className="absolute right-3 top-3 p-1 rounded-md hover:bg-muted"
          onClick={onClose}
          aria-label="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-2">
          <span className="text-xs font-bold px-2 py-1 rounded-full bg-blue-100 text-blue-700">
            NEW COURSE
          </span>
        </div>

        <h2 className="text-xl font-extrabold tracking-tight mb-4">
          개발자 면접 합격하기
        </h2>

        <ul className="space-y-3">
          <li className="p-3 rounded-lg bg-muted text-sm">
            <b>기술 프레임워크 설명 마스터</b>
            <div className="text-muted-foreground">
              React state 등 복잡 개념을 명료하게 설명하는 능력 습득
            </div>
          </li>
          <li className="p-3 rounded-lg bg-muted text-sm">
            <b>행동 기반 스토리텔링 완성</b>
            <div className="text-muted-foreground">
              프로젝트 실패/학습 경험을 설득력 있게 답변하는 능력 습득
            </div>
          </li>
          <li className="p-3 rounded-lg bg-muted text-sm">
            <b>전략적 Q&amp;A 및 연봉 협상</b>
            <div className="text-muted-foreground">
              근무 조건/연봉 협상 커뮤니케이션 기술 습득
            </div>
          </li>
        </ul>

        <button
          onClick={onClose}
          className="mt-5 w-full h-11 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90"
        >
          바로 학습하기
        </button>
      </div>
    </div>
  );
}
