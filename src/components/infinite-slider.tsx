"use client";

import { cn } from "@/lib/utils";
import { ReactNode, CSSProperties } from "react";

export type InfiniteSliderProps = {
  children: ReactNode;
  gap?: number;
  speed?: number;
  speedOnHover?: number;
  reverse?: boolean;
  className?: string;
};

export function InfiniteSlider({
  children,
  gap = 16,
  speed = 20,
  speedOnHover,
  reverse = false,
  className,
}: InfiniteSliderProps) {
  const duration = speed;
  const hoverDuration = speedOnHover || speed;

  return (
    <div
      className={cn(
        "group flex overflow-hidden [--gap:1rem]",
        className
      )}
      style={
        {
          "--gap": `${gap}px`,
          "--duration": `${duration}s`,
          "--hover-duration": `${hoverDuration}s`,
        } as CSSProperties
      }
    >
      <div
        className={cn(
          "flex shrink-0 items-center justify-around gap-[--gap] animate-infinite-scroll group-hover:[animation-duration:var(--hover-duration)]",
          reverse && "[animation-direction:reverse]"
        )}
      >
        {children}
      </div>
      <div
        className={cn(
          "flex shrink-0 items-center justify-around gap-[--gap] animate-infinite-scroll group-hover:[animation-duration:var(--hover-duration)]",
          reverse && "[animation-direction:reverse]"
        )}
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  );
}