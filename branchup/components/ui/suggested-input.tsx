"use client";

import { forwardRef, useCallback } from "react";
import type { InputHTMLAttributes } from "react";
import { Mic } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

interface SuggestedInputProps extends InputHTMLAttributes<HTMLInputElement> {
  suggestions: string[];
  onSuggestionSelect?: (value: string) => void;
}

export const SuggestedInput = forwardRef<HTMLInputElement, SuggestedInputProps>(function SuggestedInput(
  { suggestions, onSuggestionSelect, className, onClick, ...props },
  ref
) {
  const handleSuggestionClick = useCallback(
    (value: string) => () => {
      onSuggestionSelect?.(value);
    },
    [onSuggestionSelect]
  );

  const handleContainerClick = useCallback<NonNullable<SuggestedInputProps["onClick"]>>(
    (event) => {
      event.stopPropagation();
      onClick?.(event);
    },
    [onClick]
  );

  return (
    <div className="w-full space-y-3" onClick={handleContainerClick}>
      <div className="relative">
        <div
          className={cn(
            "flex gap-3 overflow-x-auto pb-2 pr-12",
            "scroll-smooth snap-x snap-mandatory",
            "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          )}
        >
          {suggestions.map((suggestion, index) => (
            <button
              key={`${suggestion}-${index}`}
              type="button"
              onClick={handleSuggestionClick(suggestion)}
              className="shrink-0 snap-start rounded-2xl border border-purple-200/70 bg-white/80 px-4 py-2 text-sm font-semibold text-purple-800 shadow-sm transition-colors hover:bg-purple-50/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <Input
          {...props}
          ref={ref}
          className={cn("rounded-3xl border border-purple-200 bg-white/70 px-5 py-3 pr-12 text-base shadow-inner", className)}
        />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-purple-100/80 p-2 text-purple-500 shadow-sm">
          <Mic className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
});
