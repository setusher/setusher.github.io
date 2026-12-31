"use client";

import type { CSSProperties } from "react";
import type { DiagramKind } from "@/lib/content";
import { useInView } from "@/lib/useInView";

const svgClass = "h-auto w-full";

function PipelineDiagram() {
  return (
    <svg
      viewBox="0 0 360 200"
      role="img"
      aria-label="Upload, processing and approval stages connected in sequence"
      className={svgClass}
    >
      <g fill="none" stroke="rgba(244, 240, 238, 0.22)" strokeWidth="1">
        <line x1="56" y1="74" x2="56" y2="84" strokeDasharray="2 3" />
        <line x1="180" y1="74" x2="180" y2="84" strokeDasharray="2 3" />
        <line x1="304" y1="74" x2="304" y2="84" strokeDasharray="2 3" />
      </g>

      <g fill="rgba(244, 240, 238, 0.55)">
        <circle cx="44" cy="62" r="2.5" />
        <circle cx="56" cy="62" r="2.5" />
        <circle cx="68" cy="62" r="2.5" />
      </g>
      <g fill="none" stroke="rgba(244, 240, 238, 0.28)" strokeWidth="1">
        <line x1="160" y1="62" x2="200" y2="62" />
      </g>
      <rect x="160" y="60.5" width="16" height="3" fill="#f2a93b" />
      <g fill="none" stroke="#4fd8c4" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path className="snap-tick" d="M294 64l5 5 10-11" />
      </g>

      <g fill="none" stroke="rgba(244, 240, 238, 0.28)" strokeWidth="1">
        <rect x="10" y="84" width="92" height="52" />
        <rect x="134" y="84" width="92" height="52" />
        <rect x="258" y="84" width="92" height="52" />
      </g>
      <g fill="none" stroke="rgba(244, 240, 238, 0.55)" strokeWidth="1.2">
        <line x1="102" y1="110" x2="128" y2="110" />
        <line x1="226" y1="110" x2="252" y2="110" />
      </g>
      <g fill="none" stroke="#f2a93b" strokeWidth="1.3">
        <path d="M124 105l6 5-6 5" />
        <path d="M248 105l6 5-6 5" />
      </g>
      <g className="mono" fill="#f5ead6" textAnchor="middle">
        <text x="56" y="128">
          Upload
        </text>
        <text x="180" y="128">
          Processing
        </text>
        <text x="304" y="128">
          Approval
        </text>
      </g>

      <g className="snap-tile" aria-hidden="true">
        <rect x="-8" y="-5" width="16" height="10" rx="1.5" fill="#f5ead6" />
        <path d="M-5 1.5 L-2 -1.5 L1 1 L3.5 -0.5 L6 1.5 Z" fill="rgba(12, 11, 14, 0.4)" />
        <rect className="snap-tag" x="5" y="-8" width="9" height="4" rx="1" fill="#f2a93b" />
        <path
          className="snap-mark"
          d="M-6 3 L6 -3"
          fill="none"
          stroke="#f2a93b"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>

      <g fill="none" stroke="rgba(244, 240, 238, 0.2)" strokeWidth="1">
        <line x1="10" y1="164" x2="350" y2="164" />
      </g>
    </svg>
  );
}

const SPACING_POINTS = [
  { x: 30, y: 130 },
  { x: 70, y: 130 },
  { x: 130, y: 130 },
  { x: 215, y: 130 },
  { x: 330, y: 130 },
];

function SpacingDiagram() {
  const arcs = [
    "M30 130 Q50 102 70 130",
    "M70 130 Q100 82 130 130",
    "M130 130 Q172.5 58 215 130",
    "M215 130 Q272.5 34 330 130",
  ];

  return (
    <svg
      viewBox="0 0 360 180"
      role="img"
      aria-label="Spaced repetition review intervals growing further apart over time"
      className={svgClass}
    >
      <line x1="22" y1="130" x2="338" y2="130" stroke="rgba(244, 240, 238, 0.24)" strokeWidth="1" />
      <g fill="none" stroke="rgba(244, 240, 238, 0.22)" strokeWidth="1">
        {SPACING_POINTS.map((point) => (
          <line key={point.x} x1={point.x} y1="130" x2={point.x} y2="142" />
        ))}
      </g>
      <g fill="none" stroke="rgba(244, 240, 238, 0.4)" strokeWidth="1">
        {arcs.map((d, i) => (
          <path
            key={d}
            className="feyn-arc"
            d={d}
            pathLength={1}
            style={{ "--i": i } as CSSProperties}
          />
        ))}
      </g>
      <g fill="#f5ead6">
        {SPACING_POINTS.slice(0, 4).map((point) => (
          <circle key={point.x} cx={point.x} cy={point.y} r="3.5" />
        ))}
      </g>
      <circle cx="330" cy="130" r="3.5" fill="#f2a93b" />
      <g>
        {SPACING_POINTS.map((point, i) => (
          <circle
            key={point.x}
            className="feyn-pulse"
            cx={point.x}
            cy={point.y}
            r="7"
            fill="none"
            stroke="rgba(244, 240, 238, 0.5)"
            strokeWidth="1"
            style={{ "--i": i } as CSSProperties}
          />
        ))}
      </g>
      <circle className="feyn-dot" cx="0" cy="0" r="3.5" fill="#4fd8c4" />
    </svg>
  );
}

const PIXEL_FILLS = [
  "rgba(244, 240, 238, 0.8)",
  "rgba(244, 240, 238, 0.35)",
  "rgba(163, 157, 166, 0.6)",
  "rgba(163, 157, 166, 0.5)",
  "#f2a93b",
  "rgba(244, 240, 238, 0.3)",
  "rgba(244, 240, 238, 0.55)",
  "rgba(163, 157, 166, 0.45)",
  "rgba(244, 240, 238, 0.75)",
];

function PixelsDiagram() {
  const circles: Array<{ x: number; y: number }> = [];
  const faceCircles: Array<{ x: number; y: number }> = [];
  const pixels: Array<{ x: number; y: number; fill: string }> = [];

  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 10; col++) {
      const x = 36 + col * 32;
      const y = 36 + row * 32;
      const px = col - 4;
      const py = row - 1;
      if (px >= 0 && px <= 2 && py >= 0 && py <= 2) {
        faceCircles.push({ x, y });
        pixels.push({ x, y, fill: PIXEL_FILLS[py * 3 + px] });
      } else {
        circles.push({ x, y });
      }
    }
  }

  return (
    <svg
      viewBox="0 0 360 200"
      role="img"
      aria-label="Grid of small circles with a face-like central region pixelated"
      className={svgClass}
    >
      <circle
        cx="196"
        cy="100"
        r="44"
        fill="none"
        stroke="rgba(244, 240, 238, 0.14)"
        strokeWidth="1"
      />
      <g fill="rgba(244, 240, 238, 0.42)">
        {circles.map((circle) => (
          <circle key={`${circle.x}-${circle.y}`} cx={circle.x} cy={circle.y} r="5" />
        ))}
      </g>
      <g className="shy-dots" fill="rgba(244, 240, 238, 0.42)">
        {faceCircles.map((circle) => (
          <circle key={`${circle.x}-${circle.y}`} cx={circle.x} cy={circle.y} r="5" />
        ))}
      </g>
      <g className="shy-pixels">
        {pixels.map((pixel) => (
          <rect
            key={`${pixel.x}-${pixel.y}`}
            x={pixel.x - 10}
            y={pixel.y - 10}
            width="20"
            height="20"
            fill={pixel.fill}
          />
        ))}
      </g>
      <line
        className="shy-scan"
        x1="8"
        y1="12"
        x2="8"
        y2="188"
        stroke="#4fd8c4"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ProjectDiagram({ kind }: { kind: DiagramKind }) {
  const { ref, inView } = useInView<HTMLDivElement>({
    once: false,
    threshold: 0.15,
    rootMargin: "0px",
  });

  return (
    <div
      ref={ref}
      className={`diagram w-full max-w-[380px] lg:max-w-[480px] ${inView ? "is-active" : ""}`.trim()}
    >
      {kind === "pipeline" ? (
        <PipelineDiagram />
      ) : kind === "spacing" ? (
        <SpacingDiagram />
      ) : (
        <PixelsDiagram />
      )}
    </div>
  );
}
