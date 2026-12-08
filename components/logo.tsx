"use client";

import { useId } from "react";

export const MARK = {
  canvas: { w: 412, h: 430 },
  view: { x: 29, y: 19, w: 352, h: 392 },
  outer: [
    { x: 82, y: 72, r: 40 },
    { x: 82, y: 358, r: 40 },
    { x: 328, y: 72, r: 40 },
    { x: 328, y: 358, r: 40 },
  ],
  center: { x: 208, y: 215, r: 18 },
};

type Node = { x: number; y: number; r: number };

function edge(a: Node, b: Node) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = dx / dist;
  const ny = dy / dist;
  return {
    x1: a.x + nx * a.r,
    y1: a.y + ny * a.r,
    x2: b.x - nx * b.r,
    y2: b.y - ny * b.r,
  };
}

const nodes: Node[] = [...MARK.outer, MARK.center];
const links = [
  edge(nodes[0], nodes[1]),
  edge(nodes[2], nodes[3]),
  edge(nodes[0], nodes[4]),
  edge(nodes[4], nodes[3]),
];

export function LogoMark({
  id,
  className,
}: {
  id?: string;
  className?: string;
}) {
  const grad = useId().replace(/:/g, "");
  const { view } = MARK;

  return (
    <svg
      id={id}
      className={className}
      viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={grad}
          x1="40"
          y1="40"
          x2="360"
          y2="120"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#6B56FC" />
          <stop offset="0.48" stopColor="#366AFD" />
          <stop offset="1" stopColor="#15ADFA" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${grad})`} strokeLinecap="round">
        {links.map((line) => (
          <line
            key={`${line.x1}-${line.y1}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            strokeWidth="18"
          />
        ))}
        {MARK.outer.map((node) => (
          <circle key={`${node.x}-${node.y}`} cx={node.x} cy={node.y} r={node.r} strokeWidth="22" />
        ))}
        <circle cx={MARK.center.x} cy={MARK.center.y} r={MARK.center.r} strokeWidth="18" />
      </g>
    </svg>
  );
}
