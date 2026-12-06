"use client";

import Link from "next/link";
import styles from "./STimeline.module.css";
import { timeline } from "../content";

const CONTAINER_WIDTH = 366;
const CX = CONTAINER_WIDTH / 2;
const TOP_PAD = 40;
// Flattens the curve vertically (an ellipse instead of a circle) so the S
// reads as "squished" rather than just a smaller version of the same shape.
// Also cuts the component's total height by the same fraction.
const SQUISH_Y = 0.5625;

// S-position (0–480°, 0 = the top end) for each timeline event in order.
// Earliest event lands near the bottom (s close to 480); latest lands near
// the top (s close to 0). Kept away from 240 so no event sits exactly on the
// middle join point.
const EVENT_S_POSITIONS = [470, 400, 330, 260, 190, 120, 50];

const toRad = deg => (deg * Math.PI) / 180;

function pointOnEllipse(cy, r, rv, angleDeg) {
  const a = toRad(angleDeg);
  return [CX + r * Math.cos(a), cy + rv * Math.sin(a)];
}

function angleForS(s) {
  return s < 240 ? -30 - s : -90 + (s - 240);
}

// Tangent direction (unit vector) of the ellipse at angleDeg, in the
// direction of increasing angle — i.e. the direction the path is heading.
function tangentOnEllipse(r, rv, angleDeg) {
  const a = toRad(angleDeg);
  const dx = -r * Math.sin(a);
  const dy = rv * Math.cos(a);
  const len = Math.hypot(dx, dy) || 1;
  return [dx / len, dy / len];
}

const fmt = point => point.map(n => n.toFixed(1)).join(" ");

const LABEL_WIDTH = 84;
const LABEL_MIN_WIDTH = 50;
const EDGE_SAFETY = 8;

export default function STimeline({
  r1 = 74,
  r2 = 98
}) {
  const rv1 = r1 * SQUISH_Y;
  const rv2 = r2 * SQUISH_Y;
  const topPad = TOP_PAD * SQUISH_Y;
  const bottomPad = 70 * SQUISH_Y;

  const c1 = topPad + rv1;
  const midY = c1 + rv1;
  const c2 = midY + rv2;
  const height = c2 + rv2 + bottomPad;

  // The drawn line should only span the actual events — start exactly at the
  // latest (SOAR, top) and stop exactly at the earliest (Founder's Circle,
  // bottom), instead of over/under-shooting past them.
  const latestS = EVENT_S_POSITIONS[EVENT_S_POSITIONS.length - 1];
  const earliestS = EVENT_S_POSITIONS[0];
  const diagramVenturesS = EVENT_S_POSITIONS[1];
  const pitchPropelS = EVENT_S_POSITIONS[2];
  const capitalConnectS = EVENT_S_POSITIONS[3];
  const caseHackS = EVENT_S_POSITIONS[5];

  // Pulled right to sit between Capital Connect and Pitch & Propel, at the
  // same height — the CaseHack-to-SOAR segment below stretches to meet it.
  const capitalConnectX = pointOnEllipse(c2, r2, rv2, angleForS(capitalConnectS))[0];
  const pitchPropelX = pointOnEllipse(c2, r2, rv2, angleForS(pitchPropelS))[0];
  const start = pointOnEllipse(c1, r1, rv1, angleForS(latestS));
  const SOAR_SHIFT_RIGHT = (capitalConnectX + pitchPropelX) / 2 - start[0];
  start[0] = (capitalConnectX + pitchPropelX) / 2;
  const mid = [CX, midY];
  const caseHack = pointOnEllipse(c1, r1, rv1, angleForS(caseHackS));
  const diagramVentures = pointOnEllipse(c2, r2, rv2, angleForS(diagramVenturesS));
  // Nudged down a little from where the ellipse formula would put it, so the
  // tail end to Diagram Ventures has room for a gentle bow instead of being
  // dead straight.
  const FOUNDERS_CIRCLE_DROP = 22;
  const end = pointOnEllipse(c2, r2, rv2, angleForS(earliestS));
  end[1] += FOUNDERS_CIRCLE_DROP;

  // From SOAR to CaseHack, swap the circular arc for a curve that still
  // arrives at CaseHack along the same tangent the CaseHack-to-mid arc
  // continues on, so it reads as one continuous line, just stretched to
  // reach SOAR's shifted spot.
  const [hx, hy] = tangentOnEllipse(r1, rv1, angleForS(caseHackS));
  const headChordLen = Math.hypot(caseHack[0] - start[0], caseHack[1] - start[1]) || 1;
  const headControl = [caseHack[0] + hx * headChordLen * 0.4, caseHack[1] + hy * headChordLen * 0.4];

  // From Diagram Ventures to Founder's Circle, swap the circular arc for a
  // gentler curve — but keep it leaving Diagram Ventures along the same
  // tangent the arc was already heading, so it reads as one continuous line
  // instead of two different pieces stitched together.
  const [tx, ty] = tangentOnEllipse(r2, rv2, angleForS(diagramVenturesS));
  const chordLen = Math.hypot(end[0] - diagramVentures[0], end[1] - diagramVentures[1]) || 1;
  const tailControl = [diagramVentures[0] + tx * chordLen * 0.4, diagramVentures[1] + ty * chordLen * 0.4];

  const d = `M ${fmt(start)} Q ${fmt(headControl)} ${fmt(caseHack)} A ${r1} ${rv1} 0 0 0 ${fmt(mid)} A ${r2} ${rv2} 0 0 1 ${fmt(diagramVentures)} Q ${fmt(tailControl)} ${fmt(end)}`;

  const events = timeline.map((m, i) => {
    const s = EVENT_S_POSITIONS[i];
    const onTop = s < 240;
    const cy = onTop ? c1 : c2;
    const r = onTop ? r1 : r2;
    const rv = onTop ? rv1 : rv2;
    const angle = onTop ? -30 - s : -90 + (s - 240);
    const [x0, y0] = pointOnEllipse(cy, r, rv, angle);
    const x = s === latestS ? x0 + SOAR_SHIFT_RIGHT : x0;
    const y = s === earliestS ? y0 + FOUNDERS_CIRCLE_DROP : y0;
    const rad = toRad(angle);
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const gap = 20;
    const labelX = x + cos * gap;
    // Points near the sides of the curve sit close to the container edge once
    // it's this wide — shrink just that label's box so it wraps an extra line
    // instead of reaching past the edge, rather than disturbing its position.
    const maxWidth = cos >= 0 ? CONTAINER_WIDTH - EDGE_SAFETY - labelX : labelX - EDGE_SAFETY;
    const labelWidth = Math.max(LABEL_MIN_WIDTH, Math.min(LABEL_WIDTH, maxWidth));
    const translateX = cos >= 0 ? "0" : "-100%";
    const translateY = sin > 0.7 ? "0" : sin < -0.7 ? "-100%" : "-50%";
    return {
      ...m,
      x,
      y,
      labelX,
      labelY: y + sin * SQUISH_Y * gap,
      labelWidth,
      transform: `translate(${translateX}, ${translateY})`,
      align: cos >= 0 ? "left" : "right"
    };
  });

  return <div className={styles.Root} style={{
    width: CONTAINER_WIDTH,
    height
  }}>
      <svg aria-hidden className={styles.Svg} viewBox={`0 0 ${CONTAINER_WIDTH} ${height}`}>
        <path d={d} fill="none" stroke="rgba(255,255,255,0.92)" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {events.map(ev => <Link key={ev.name} href={`/events#${ev.slug}`} className={styles.Event}>
          <span aria-hidden className={styles.Halo} style={{
        left: ev.x,
        top: ev.y
      }} />
          <span aria-hidden className={styles.Dot} style={{
        left: ev.x,
        top: ev.y
      }} />
          <span className={styles.Label} style={{
        left: ev.labelX,
        top: ev.labelY,
        width: ev.labelWidth,
        transform: ev.transform,
        textAlign: ev.align
      }}>
            <span className={styles.Name}>{ev.name}</span>
            <span className={styles.Date}>({ev.date})</span>
          </span>
        </Link>)}
    </div>;
}
