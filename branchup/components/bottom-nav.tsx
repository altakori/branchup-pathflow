"use client";

import { useState } from "react";
import Image from "next/image";
import { Home, Trophy, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const [active, setActive] = useState("home");
  const [showAiBubble, setShowAiBubble] = useState(false);

  const navItems = [
    { id: "home", icon: Home, label: "학습" },
    { id: "practice", icon: Trophy, label: "연습" },
    { id: "profile", icon: User, label: "마이페이지" },
  ];

  const toggleAiBubble = () => setShowAiBubble((prev) => !prev);

  return (
    <nav className="pointer-events-none fixed bottom-0 left-0 right-0 mx-auto w-full max-w-md z-[120]">
      <div className="pointer-events-none relative px-6 pb-6 pt-2">
        <div className="pointer-events-auto absolute right-6 bottom-[112px] flex flex-col items-end gap-4">
          {showAiBubble && (
            <div
              id="ai-q-bubble"
              className="relative w-[min(360px,calc(100vw-48px))] rounded-2xl border border-black/10 bg-[#dcd5ff] px-4 py-4 text-sm font-medium text-[#2e1f5e] shadow-[0_18px_40px_rgba(0,0,0,0.25)]"
              role="status"
            >
              <p className="text-[13px] leading-relaxed">
                최근에 배운 ‘○○があります/います’를 활용해서, 지금 학습자님 방에 있는 가장 재미있는 물건을 세 문장으로 설명해 주시겠어요?
              </p>
              <span className="absolute -bottom-2 right-8 h-4 w-4 rotate-45 rounded-sm border-r border-b border-black/10 bg-[#dcd5ff]" />
            </div>
          )}

          <button
            type="button"
            onClick={toggleAiBubble}
            aria-expanded={showAiBubble}
            aria-controls="ai-q-bubble"
            className="relative flex h-16 w-16 items-center justify-center rounded-full hover:scale-105 transition-transform duration-200"
          >
            <Image
              src={showAiBubble ? "/images/bulbopen.png" : "/images/bulbclose.png"}
              alt={showAiBubble ? "AI 질문 닫기" : "AI 질문 열기"}
              width={66}
              height={66}
              className="h-[66px] w-[66px] translate-y-[1px] rounded-full object-cover shadow-[0_12px_30px_rgba(0,0,0,0.18)]"
              priority
            />
          </button>
        </div>

        <div className="pointer-events-auto flex items-center justify-between gap-8 rounded-3xl border border-border bg-card/95 px-6 py-2 shadow-[0_18px_40px_rgba(10,12,18,0.25)] backdrop-blur">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-lg px-3 py-2 transition-transform transition-colors",
                  isActive ? "text-primary scale-105" : "text-muted-foreground"
                )}
              >
                <Icon className="h-6 w-6" />
                <span className="text-xs font-semibold">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
