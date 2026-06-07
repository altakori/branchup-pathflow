"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Pin, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SuggestedInput } from "@/components/ui/suggested-input";

type LessonPhase = "page1" | "transition" | "page2";

interface ResearchParticleLessonProps {
  onClose: () => void;
}

const blockBase =
  "px-5 py-3 rounded-2xl border border-white/60 bg-white/80 text-lg font-semibold text-slate-800 shadow-sm backdrop-blur-sm transition-colors duration-300 inline-flex items-center justify-center whitespace-nowrap";
const particleHighlight =
  "bg-purple-200/70 border-purple-200 text-purple-900 shadow-[0_12px_24px_rgba(168,149,236,0.35)]";

export function ResearchParticleLesson({ onClose }: ResearchParticleLessonProps) {
  const [phase, setPhase] = useState<LessonPhase>("page1");
  const [containerWidth, setContainerWidth] = useState<number>(260);
  const [ghostShift, setGhostShift] = useState<{ x: number; y: number }>({ x: 0, y: -72 });
  const [ghostOrigin, setGhostOrigin] = useState<string>("50% center");
  const [inputValue, setInputValue] = useState("");
  const [showAiResponse, setShowAiResponse] = useState(false);
  const [isDefinitionExiting, setIsDefinitionExiting] = useState(false);
  const [supplementVisible, setSupplementVisible] = useState(false);
  const [supplementAnimated, setSupplementAnimated] = useState(false);
  const [showCurriculumModal, setShowCurriculumModal] = useState(false);
  const exitTimerRef = useRef<number | null>(null);
  const supplementTimerRef = useRef<number | null>(null);
  const [showDefinition, setShowDefinition] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const page1Ref = useRef<HTMLDivElement | null>(null);
  const page2Ref = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prevParticleRef = useRef<HTMLDivElement | null>(null);
  const currParticleRef = useRef<HTMLDivElement | null>(null);

  const updateWidth = useCallback(() => {
    const MIN_WIDTH = 260;
    const w1 = page1Ref.current?.scrollWidth ?? 0;
    const w2 = page2Ref.current?.scrollWidth ?? 0;
    setContainerWidth(Math.max(MIN_WIDTH, w1, w2));

    const prevParticle = prevParticleRef.current;
    const currParticle = currParticleRef.current;
    if (prevParticle && currParticle && containerRef.current && phase === "page1") {
      const prevRect = prevParticle.getBoundingClientRect();
      const currRect = currParticle.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();
      const deltaX = currRect.left + currRect.width / 2 - (prevRect.left + prevRect.width / 2);
      const gap = 24;
      const deltaY = -(prevRect.height + gap);
      setGhostShift({ x: deltaX, y: deltaY });

      const originX = prevRect.left + prevRect.width / 2 - containerRect.left;
      setGhostOrigin(`${originX}px center`);
    }
  }, [phase]);

  useEffect(() => {
    updateWidth();

    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(updateWidth);
    if (page1Ref.current) observer.observe(page1Ref.current);
    if (page2Ref.current) observer.observe(page2Ref.current);

    return () => observer.disconnect();
  }, [updateWidth]);

  useEffect(() => {
    updateWidth();
  }, [phase, updateWidth]);

  useEffect(() => {
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [updateWidth]);

  useEffect(() => {
    if (phase !== "transition") return;
    const timer = setTimeout(() => setPhase("page2"), 620);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "page2") {
      setShowDefinition(false);
      setIsDefinitionExiting(false);
      setSupplementVisible(false);
      setSupplementAnimated(false);
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      if (supplementTimerRef.current) {
        window.clearTimeout(supplementTimerRef.current);
        supplementTimerRef.current = null;
      }
    }
  }, [phase]);

  useEffect(() => {
    if (!supplementVisible) {
      setSupplementAnimated(false);
      if (supplementTimerRef.current) {
        window.clearTimeout(supplementTimerRef.current);
        supplementTimerRef.current = null;
      }
      return;
    }
    if (supplementTimerRef.current) {
      window.clearTimeout(supplementTimerRef.current);
    }
    supplementTimerRef.current = window.setTimeout(() => {
      setSupplementAnimated(true);
      supplementTimerRef.current = null;
    }, 40);
    return () => {
      if (supplementTimerRef.current) {
        window.clearTimeout(supplementTimerRef.current);
        supplementTimerRef.current = null;
      }
    };
  }, [supplementVisible]);

  useEffect(
    () => () => {
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      if (supplementTimerRef.current) {
        window.clearTimeout(supplementTimerRef.current);
        supplementTimerRef.current = null;
      }
    },
    []
  );

  const handleAdvance = useCallback(() => {
    if (showAiResponse || phase !== "page1") return;
    setPhase("transition");
  }, [phase, showAiResponse]);

  const handleClose = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      onClose();
    },
    [onClose]
  );

  const description = useMemo(() => {
    if (phase === "page2") {
      return "두 번째 문장은 'が(가)'를 썼어요. 'が'는 문장의 정보의 초점을 '고양이'에 맞춥니다. '고양이가 있다'처럼, 새로운 정보를 강조할 때 사용하죠.";
    }
    return "화면의 문장을 보세요. 'わたし 뒤에 は가 붙어 '나는' 이라는 의미를 만들죠. 마치 한국어의 '은/는'과 비슷한 역할을 한답니다.";
  }, [phase]);

  const connectorHeight = Math.max(0, Math.abs(ghostShift.y) - 18);
  const suggestions = useMemo(
    () => ["あります랑은 무슨 차이야?", "존댓말 표현이야?", "고양이의 위치를 표시하려면 어떻게 해?"],
    []
  );
  const definitionVisible = phase === "page2" && showDefinition;

  const handleSuggestionSelect = useCallback(
    (value: string) => {
      setInputValue(value);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });

      if (value !== "존댓말 표현이야?") return;
      if (definitionVisible && !isDefinitionExiting) {
        setIsDefinitionExiting(true);
        if (exitTimerRef.current) {
          window.clearTimeout(exitTimerRef.current);
        }
        exitTimerRef.current = window.setTimeout(() => {
          setShowDefinition(false);
          setIsDefinitionExiting(false);
          setSupplementAnimated(false);
          setSupplementVisible(true);
          exitTimerRef.current = null;
        }, 480);
      } else if (supplementVisible) {
        setSupplementAnimated(false);
        if (supplementTimerRef.current) {
          window.clearTimeout(supplementTimerRef.current);
        }
        supplementTimerRef.current = window.setTimeout(() => {
          setSupplementAnimated(true);
          supplementTimerRef.current = null;
        }, 40);
      }
    },
    [definitionVisible, isDefinitionExiting, supplementVisible]
  );

  const handleInputKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key !== "Enter" || event.isComposing) return;
      event.preventDefault();
      if (showAiResponse) {
        setShowCurriculumModal(false);
        return;
      }
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      if (supplementTimerRef.current) {
        window.clearTimeout(supplementTimerRef.current);
        supplementTimerRef.current = null;
      }

      setShowDefinition(false);
      setIsDefinitionExiting(false);
      setSupplementVisible(false);
      setSupplementAnimated(false);
      setShowAiResponse(true);
    },
    [showAiResponse]
  );

  const handleAiResponseClick = useCallback(() => {
    setShowCurriculumModal(true);
  }, []);

  const handleDecline = useCallback(() => {
    setShowCurriculumModal(false);
  }, []);

  const handleAccept = useCallback(() => {
    // Placeholder for specialized branch initiation hook.
    setShowCurriculumModal(false);
  }, []);

  const handleWordClick = useCallback(() => {
    if (phase !== "page2" || isDefinitionExiting) return;
    if (exitTimerRef.current) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (supplementVisible) {
      setSupplementVisible(false);
      setSupplementAnimated(false);
      if (supplementTimerRef.current) {
        window.clearTimeout(supplementTimerRef.current);
        supplementTimerRef.current = null;
      }
      setShowDefinition(true);
      return;
    }
    setShowDefinition((prev) => {
      const next = !prev;
      if (!next) {
        setIsDefinitionExiting(false);
      }
      return next;
    });
  }, [phase, isDefinitionExiting, supplementVisible]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-center bg-gradient-to-b from-[#f6f4ff] via-[#f4f0ff] to-[#efe8ff]"
      onClick={handleAdvance}
      role="presentation"
    >
      <div
        className="relative w-full max-w-md mx-auto px-6 py-8 flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="particle-lesson-heading"
      >
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 rounded-full bg-white/70 p-2 shadow-md backdrop-blur-sm text-slate-600 hover:text-slate-900 hover:bg-white transition"
          aria-label="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        {!showAiResponse && (
          <header className="mb-10 pt-6 select-none">
            <p className="text-sm font-semibold text-purple-500 uppercase tracking-[0.22em]">연구 노트</p>
            <h1 id="particle-lesson-heading" className="mt-3 text-2xl font-bold text-slate-900">
              문법 2-1: 기초적인 조사의 사용
            </h1>
          </header>
        )}

        <section
          className={cn(
            "flex-1 flex flex-col text-center select-none",
            showAiResponse ? "items-stretch gap-6" : "items-center justify-center gap-12"
          )}
          aria-live="polite"
        >
          <div className={cn("flex items-center gap-3 min-h-[72px]", showAiResponse ? "justify-center pt-10" : undefined)}>
            <div className={blockBase}>ねこ</div>

            <div
              className="relative h-16"
              style={containerWidth ? { width: `${containerWidth}px` } : undefined}
              ref={containerRef}
            >
              <div
                className={cn(
                  "absolute inset-0 flex items-center gap-3 transition-[transform,opacity] duration-500 ease-out",
                  phase !== "page1" && "pointer-events-none"
                )}
                ref={page1Ref}
                aria-hidden={phase !== "page1"}
                style={{
                  transform:
                    phase === "page1"
                      ? "translate3d(0,0,0) scale(1)"
                      : `translate3d(${ghostShift.x}px, ${ghostShift.y}px, 0)`,
                  opacity: phase === "page1" ? 1 : 0.7,
                  transformOrigin: ghostOrigin,
                }}
              >
                <div className={cn(blockBase, particleHighlight)} ref={prevParticleRef}>
                  は
                </div>
                <div className={blockBase}>かわいい</div>
                <div className={blockBase}>です</div>
              </div>

              <div
                className={cn(
                  "absolute inset-0 flex items-center gap-3 transition-all duration-500 ease-out",
                  phase === "page2" ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0 pointer-events-none"
                )}
                style={{ transitionDelay: phase === "page2" ? "140ms" : "0ms" }}
                ref={page2Ref}
                aria-hidden={phase !== "page2"}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(blockBase, "relative", particleHighlight)} ref={currParticleRef}>
                    が
                    {phase !== "page1" && connectorHeight > 0 && (
                      <span
                        className="pointer-events-none absolute left-1/2 -translate-x-1/2 border-l border-dashed border-purple-500/50 opacity-50"
                        style={{ top: -connectorHeight, height: connectorHeight }}
                      />
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleWordClick}
                  className={cn(
                    blockBase,
                    "cursor-pointer transition-transform duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
                  )}
                  style={
                    definitionVisible
                      ? { transform: "translateY(-12px) scale(1.2)", boxShadow: "0 18px 32px rgba(113,98,205,0.35)" }
                      : undefined
                  }
                  aria-pressed={definitionVisible}
                >
                  います
                </button>
              </div>
            </div>
          </div>
          {!showAiResponse && definitionVisible && (
            <div
              className={cn(
                "w-full max-w-xl mx-auto mt-6 px-4 transition-all duration-500 ease-out",
                isDefinitionExiting && "-translate-y-[calc(100%+6rem)] opacity-0 pointer-events-none"
              )}
            >
              <div className="relative pl-4 pr-4 pt-6">
                <div className="absolute -top-4 left-4 right-4 flex items-center justify-end gap-2">
                  <div className="rounded-full bg-rose-200/90 px-3 py-1 text-xs font-semibold text-rose-800 shadow-sm">
                    새로운 단어
                  </div>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-gray-200">
                    <Pin className="h-4 w-4 text-gray-700" aria-hidden="true" />
                  </span>
                </div>

                <div className="border-[3px] border-gray-400 rounded-[26px] bg-white/95 p-5 text-left shadow-[0_18px_32px_rgba(56,60,71,0.12)]">
                  <div className="grid grid-cols-[0.22fr_auto_1fr] gap-6 items-stretch">
                    <div className="flex h-full min-h-[120px] min-w-[68px] flex-col justify-center">
                      <p className="text-3xl font-extrabold text-gray-900 leading-none">いる</p>
                      <p className="mt-2 text-sm font-semibold text-gray-400">(います)</p>
                    </div>
                    <div className="border-l-[3px] border-gray-400 opacity-60" />
                    <div className="flex flex-col text-left text-base font-medium text-gray-700 leading-relaxed">
                      <p>01: 있다(살고 있다, 머무르고 있다).</p>
                      <p className="mt-3">02: 앉다. (↔立つ)</p>
                      <p className="mt-3">03: (움직이지 않고) 가만히 있다.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {!showAiResponse && supplementVisible && (
            <div className="w-full max-w-xl mx-auto mt-10 flex flex-col items-center gap-6 text-center px-6">
              <p
                className={cn(
                  "text-xl font-bold text-slate-900 transition-all duration-500",
                  supplementAnimated ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
                )}
                style={{ transitionDelay: "40ms" }}
              >
                &apos;いる&apos;와 &apos;います&apos;는 문장의 정중함 수준을 결정해요.
              </p>
              <p
                className={cn(
                  "text-base text-slate-700 leading-relaxed transition-all duration-500",
                  supplementAnimated ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
                )}
                style={{ transitionDelay: "160ms" }}
              >
                &apos;습니다/ㅂ니다&apos; 또는 &apos;해요&apos; 체와 가장 비슷한 역할을 한다고 이해하시면 됩니다.
              </p>
              <div
                className={cn(
                  "w-full rounded-3xl border border-white/70 bg-white/70 px-6 py-6 text-left transition-all duration-500 shadow-[0_16px_48px_rgba(87,78,130,0.16)]",
                  supplementAnimated ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
                )}
                style={{ transitionDelay: "280ms" }}
              >
                <p className="text-sm font-semibold text-slate-800">
                  역할: 일본어의 모든 동사가 격식 있는 상황 (처음 보는 사람과의 대화, 비즈니스, 뉴스 등)에서 사용될 때 꼬리표처럼 붙는 형태입니다.
                </p>
                <p className="mt-4 text-sm text-slate-600">
                  쉬운 이해: 한국어의 &apos;습니다/ㅂ니다&apos; 또는 &apos;해요&apos; 체와 가장 비슷한 역할을 한다고 이해하시면 됩니다.
                </p>
              </div>
            </div>
          )}
          {showAiResponse && (
            <div className="flex-1 flex items-center justify-center px-6 pb-12" role="button">
              <p
                className="ai-response-text clickable-response text-2xl font-semibold text-slate-900 leading-relaxed text-center tracking-tight"
                onClick={(event) => {
                  event.stopPropagation();
                  handleAiResponseClick();
                }}
              >
                {`「ます형」은 단순히 정중한 표현의 시작일 뿐이고, \n일본어에는 이보다 훨씬 복잡하고 중요한 \n진짜 높임법(경어) 체계가 있어요.`}
              </p>
            </div>
          )}
        </section>

        <footer className="mt-auto space-y-5 pb-4">
          {!showAiResponse && (
            <p className="text-base leading-relaxed text-slate-700 whitespace-pre-line">{description}</p>
          )}

          <SuggestedInput
            type="text"
            placeholder="예: ねこ が います"
            suggestions={suggestions}
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onSuggestionSelect={handleSuggestionSelect}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={handleInputKeyDown}
            ref={inputRef}
          />

          {!showAiResponse && (
            <p className="text-xs text-slate-400 text-center select-none">화면을 탭해 다음 예문으로 전환해 보세요.</p>
          )}
        </footer>

        {showCurriculumModal && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-6"
            role="presentation"
            onClick={() => setShowCurriculumModal(false)}
          >
            <div
              className="ai-curriculum-modal w-[80vw] max-w-3xl bg-white rounded-3xl shadow-2xl px-8 py-10 relative"
              role="dialog"
              aria-modal="true"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="rounded-full bg-purple-400 px-4 py-1 text-xs font-semibold tracking-wide text-white uppercase">
                  new lesson?
                </span>
              </div>
              <div className="mt-4 text-center">
                <p className="text-xl font-bold text-slate-900">[일본어 경어 탐구 브랜치: ます형을 넘어]</p>
              </div>
              <p className="mt-6 text-base leading-relaxed text-slate-700 whitespace-pre-line">
                {`목적: 단순히 {ます}를 붙이는 것을 넘어, 일본어의 '겸양어(자신을 낮춤)'와 '존경어(상대를 높임)' 사용 원리를 이해하고, 격식 있는 상황에서 완벽하게 대화할 수 있는 능력을 확보합니다.
이 브랜치가 왜 중요한가요? 「ます형」을 마스터하는 것은 B1까지의 목표이지만, 경어는 B2 후반과 C1 레벨의 비즈니스, 학문적 교류, 대인 관계에서 절대적으로 필요한 전문 지식입니다.`}
              </p>
              <div className="mt-10 flex items-center justify-between gap-4">
                <button
                  type="button"
                  className="w-full max-w-[160px] rounded-2xl bg-slate-200 px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-300"
                  onClick={handleDecline}
                >
                  decline
                </button>
                <button
                  type="button"
                  className="w-full max-w-[160px] rounded-2xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-purple-500"
                  onClick={handleAccept}
                >
                  accept
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
