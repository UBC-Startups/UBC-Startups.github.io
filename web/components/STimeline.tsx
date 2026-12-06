"use client";

import { useId, useMemo } from "react";
import Link from "next/link";
import styles from "./STimeline.module.css";

export interface STimelineEvent {
  name: string;
  date: string;
  /** Position along the 480deg S-path; 0 = top (latest) end. */
  s: number;
  /** Slug of the matching entry in data/events.js, used to deep-link into /events. */
  slug: string;
}

export interface STimelineProps {
  r1?: number;
  r2?: number;
  events?: STimelineEvent[];
  showArrow?: boolean;
}

const DEFAULT_EVENTS: STimelineEvent[] = [
  { name: "Founder's Circle", date: "Sept. 24th", s: 470, slug: "founders-circle" },
  { name: "Diagram Ventures", date: "Oct 15", s: 400, slug: "diagram-ventures-2026" },
  { name: "Pitch & Propel", date: "Oct 29th", s: 330, slug: "pitch-propel" },
  { name: "Capital Connect", date: "Dec 3", s: 260, slug: "capital-connect" },
  { name: "LaunchLink", date: "Jan 14", s: 190, slug: "launchlink" },
  { name: "CaseHack", date: "Feb 6–7", s: 120, slug: "casehack" },
  { name: "SOAR", date: "March 21", s: 50, slug: "soar" },
];

const WIDTH = 358;
const CX = 180;
const TOP_PAD = 40;
const LABEL_OFFSET = 20;
const LABEL_WIDTH = 84;

const toRad = (deg: number) => (deg * Math.PI) / 180;

function pointOnCircle(cyc: number, r: number, aDeg: number) {
  const rad = toRad(aDeg);
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return { x: CX + r * cos, y: cyc + r * sin, cos, sin };
}

function computeGeometry(r1: number, r2: number, events: STimelineEvent[]) {
  const c1y = TOP_PAD + r1;
  const midY = c1y + r1;
  const c2y = midY + r2;
  const height = c2y + r2 + 70;

  const start = pointOnCircle(c1y, r1, -30);
  const mid = { x: CX, y: midY };
  const end = pointOnCircle(c2y, r2, 150);

  const pathD = `M ${start.x} ${start.y} A ${r1} ${r1} 0 1 0 ${mid.x} ${mid.y} A ${r2} ${r2} 0 1 1 ${end.x} ${end.y}`;

  const placed = events.map((event) => {
    const { s } = event;
    const onTop = s < 240;
    const a = onTop ? -30 - s : -90 + (s - 240);
    const point = onTop ? pointOnCircle(c1y, r1, a) : pointOnCircle(c2y, r2, a);

    const labelX = point.x + point.cos * LABEL_OFFSET;
    const labelY = point.y + point.sin * LABEL_OFFSET;
    const hAnchor: "left" | "right" = point.cos >= 0 ? "left" : "right";
    const vAnchor: "top" | "bottom" | "middle" =
      point.sin > 0.7 ? "top" : point.sin < -0.7 ? "bottom" : "middle";

    return { ...event, x: point.x, y: point.y, labelX, labelY, hAnchor, vAnchor };
  });

  return { width: WIDTH, height, pathD, placed };
}

const ANCHOR_TRANSFORM: Record<"left" | "right", string> = {
  left: "translateX(0)",
  right: "translateX(-100%)",
};

const V_ANCHOR_TRANSFORM: Record<"top" | "bottom" | "middle", string> = {
  top: "translateY(0)",
  bottom: "translateY(-100%)",
  middle: "translateY(-50%)",
};

export default function STimeline({
  r1 = 66,
  r2 = 88,
  events = DEFAULT_EVENTS,
  showArrow = true,
}: STimelineProps) {
  const arrowId = useId();
  const geometry = useMemo(() => computeGeometry(r1, r2, events), [r1, r2, events]);

  return (
    <div className={styles.container} style={{ width: geometry.width, height: geometry.height }}>
      <svg
        className={styles.svg}
        width={geometry.width}
        height={geometry.height}
        viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      >
        {showArrow && (
          <defs>
            <marker
              id={arrowId}
              markerWidth="8"
              markerHeight="8"
              refX="4"
              refY="4"
              orient="auto-start-reverse"
              markerUnits="userSpaceOnUse"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill="#fff" />
            </marker>
          </defs>
        )}
        <path
          d={geometry.pathD}
          stroke="#fff"
          strokeWidth={2}
          strokeLinecap="round"
          fill="none"
          markerStart={showArrow ? `url(#${arrowId})` : undefined}
        />
      </svg>
      <div className={styles.overlay}>
        {geometry.placed.map((event) => (
          <Link
            key={event.name}
            href={`/events#${event.slug}`}
            className={styles.eventLink}
            aria-label={`View ${event.name} details`}
          >
            <span className={styles.hitArea} style={{ left: event.x, top: event.y }} />
            <span className={styles.halo} style={{ left: event.x, top: event.y }} />
            <span className={styles.dot} style={{ left: event.x, top: event.y }} />
            <span
              className={styles.label}
              style={{
                left: event.labelX,
                top: event.labelY,
                width: LABEL_WIDTH,
                textAlign: event.hAnchor,
                transform: `${ANCHOR_TRANSFORM[event.hAnchor]} ${V_ANCHOR_TRANSFORM[event.vAnchor]}`,
              }}
            >
              <span className={styles.name}>{event.name}</span>
              <span className={styles.date}>({event.date})</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
