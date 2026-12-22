"use client";

import React from "react";

interface Flake {
  id: number;
  left: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
  glyph: string;
}

const FLAKES: Flake[] = Array.from({ length: 32 }, (_, i) => {
  const glyphs = ["❄", "❅", "❆", "•"];
  return {
    id: i,
    left: `${(i * 3.17 + (i % 5) * 1.3) % 100}%`,
    size: `${10 + (i % 5) * 3}px`,
    duration: `${9 + (i % 7) * 2.2}s`,
    delay: `${-((i * 1.7) % 14)}s`,
    opacity: 0.35 + (i % 4) * 0.15,
    drift: `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10)}px`,
    glyph: glyphs[i % glyphs.length],
  };
});

export function Snowflakes() {
  return (
    <div
      aria-hidden="true"
      className="elvora-snow-container fixed inset-0 pointer-events-none z-50 overflow-hidden select-none"
    >
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="elvora-snowflake"
          style={
            {
              left: flake.left,
              fontSize: flake.size,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              opacity: flake.opacity,
              "--snow-drift": flake.drift,
            } as React.CSSProperties
          }
        >
          {flake.glyph}
        </span>
      ))}
    </div>
  );
}
