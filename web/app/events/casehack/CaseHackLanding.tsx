import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { dissolve, gridLines, gridTicks, slices, streaks } from "./art";
import { about, cta, faq, hero, links, nav, people, roles, schedule } from "./content";
import { FaqAccordion, LetterGlitch, MotionRoot, PeopleTabs, SoundWaveEdge } from "./interactive";
import styles from "./casehack.module.css";

import blobBottom from "./assets/blob-bottom.svg";
import blobRight from "./assets/blob-right.svg";
import blobTopLeft from "./assets/blob-top-left.svg";
import ctaEllipse from "./assets/cta-ellipse.svg";
import ditherCta from "./assets/dither-cta.svg";
import ditherFaq from "./assets/dither-faq.svg";
import ditherJudges from "./assets/dither-judges.svg";
import focusBrackets from "./assets/focus-brackets.svg";
import iconBulb from "./assets/icon-bulb.svg";
import iconCursor from "./assets/icon-cursor.svg";
import iconMagnifier from "./assets/icon-magnifier.svg";
import iconPencil from "./assets/icon-pencil.svg";
import iconPeople from "./assets/icon-people.svg";
import iconTrophy from "./assets/icon-trophy.svg";
import leaderChallenge from "./assets/leader-challenge.svg";
import nodeEdges from "./assets/node-edges.svg";
import nodeSlot from "./assets/node-slot.svg";
import nodeSlotKey from "./assets/node-slot-key.svg";
import edgeCta from "./assets/pixel-edge-cta.svg";
import edgeFaq from "./assets/pixel-edge-faq.svg";
import edgeJudges from "./assets/pixel-edge-judges.svg";
import radar from "./assets/radar.svg";
import roleGlowDark from "./assets/role-ellipse-dark.svg";
import roleGlowLight from "./assets/role-ellipse-light.svg";
import ubcLogo from "./assets/ubc-logo.svg";
import wordmark from "./assets/wordmark.svg";

const icons: Record<string, StaticImageData> = {
  magnifier: iconMagnifier, pencil: iconPencil, trophy: iconTrophy, people: iconPeople, bulb: iconBulb,
};

/** Converts design pixels to the hero's scaled unit. */
const u = (px: number) => `calc(${px} * var(--u))`;
const box = (left: number, top: number, width?: number, height?: number): CSSProperties => ({
  left: u(left), top: u(top), ...(width !== undefined && { width: u(width) }), ...(height !== undefined && { height: u(height) }),
});
const vars = (values: Record<string, string | number>) => values as CSSProperties;

function Deco({ src, className }: { src: StaticImageData; className: string }) {
  return <Image src={src} alt="" aria-hidden="true" className={className} unoptimized />;
}

/** SUBJECT_01/02 annotation: the box locks on, keeps scanning, and its tag types itself out. */
function Subject({ variant, boxStyle, tagStyle, label }: { variant: "case" | "hack"; boxStyle: CSSProperties; tagStyle: CSSProperties; label: string }) {
  const timing = vars({ "--delay": variant === "case" ? "0.9s" : "1.15s" });
  return <>
    <span className={`${styles.box} ${styles.subjectBox}`} style={{ ...boxStyle, ...timing }}>
      <span className={styles.scan} />
      <span className={`${styles.corner} ${styles.cornerTL}`} />
      <span className={`${styles.corner} ${styles.cornerTR}`} />
      <span className={`${styles.corner} ${styles.cornerBL}`} />
      <span className={`${styles.corner} ${styles.cornerBR}`} />
    </span>
    <span className={`${styles.tag} ${styles.subjectTag}`} style={{ ...tagStyle, fontSize: u(14), ...timing }}>
      <span className={styles.tagText} style={vars({ "--chars": label.length })}>{label}</span>
      <span className={styles.tagCaret} />
    </span>
  </>;
}

function RsvpLink({ className, children }: { className: string; children: React.ReactNode }) {
  const external = Boolean(links.rsvp);
  return <a className={className} href={links.rsvp ?? "#rsvp"} {...(external && { target: "_blank", rel: "noreferrer" })}>{children}</a>;
}

function Hero() {
  return <section className={styles.hero} aria-labelledby="casehack-title">
    <div className={styles.heroWrap}>
      <div className={styles.heroArt} aria-hidden="true">
        <div className={styles.layerBack}>
          <Deco src={blobTopLeft} className={`${styles.abs} ${styles.blobTopLeft}`} />
          <Deco src={blobRight} className={`${styles.abs} ${styles.blobRight}`} />
          <Deco src={blobBottom} className={`${styles.abs} ${styles.blobBottom}`} />
          <LetterGlitch />
          <div className={`${styles.abs} ${styles.streaks}`}>
            {streaks.map(([left, top, width, height, alpha], i) => <span
              key={i}
              className={styles.streak}
              style={{ ...box(left, top, width, Math.max(height, 1)), ...vars({ "--streak-mid": `rgba(207, 235, 221, ${alpha})`, "--d": `${3 + (i % 7) * 0.6}s`, "--delay": `${(i * 0.29) % 4}s` }) }}
            />)}
          </div>
        </div>

        <div className={styles.layerFront}>
          {gridLines.map(([l, t, w, h], i) => <span key={`g${i}`} className={styles.gridLine} style={box(l, t, w, h)} />)}
          {gridTicks.map(([l, t, w, h], i) => <span key={`t${i}`} className={styles.gridTick} style={box(l, t, w, h)} />)}
          <p className={`${styles.abs} ${styles.gridNumber}`}>{hero.number}</p>
          <p className={`${styles.abs} ${styles.heroDates}`}>{hero.dates}</p>

          <div className={`${styles.abs} ${styles.wordmark}`}><Image src={wordmark} alt="" unoptimized priority /></div>
          {slices.map(([l, t, w, h], i) => <span key={`s${i}`} className={styles.slice} style={{ ...box(l, t, w, h), ...vars({ "--delay": `${i * 0.4}s` }) }} />)}

          <Subject variant="case" boxStyle={box(57, 233.43, 526.9, 368.19)} tagStyle={box(57, 208.43, 526.9)} label={hero.tags.case} />
          <Subject variant="hack" boxStyle={box(571.09, 330.43, 526.9, 271.19)} tagStyle={box(571.09, 305.43, 526.9)} label={hero.tags.hack} />
          <span className={`${styles.tag} ${styles.tagChallenge}`} style={{ ...box(1010, 178), fontSize: u(13) }}>
            {hero.tags.challenge.map(line => <span key={line} style={{ display: "block" }}>{line}</span>)}
          </span>
          <span className={`${styles.tag} ${styles.tagFocus}`} style={{ ...box(1008, 607.62), fontSize: u(12) }}>{hero.tags.focus}</span>
          <Deco src={focusBrackets} className={`${styles.abs} ${styles.annotationArt} ${styles.brackets}`} />
          <Deco src={leaderChallenge} className={`${styles.abs} ${styles.annotationArt} ${styles.leaderArt}`} />

          {dissolve.map(([l, t, color, alpha], i) => <span
            key={`p${i}`}
            className={styles.pixel}
            style={{ ...box(l, t), background: color, opacity: alpha, ...vars({ "--d": `${2.2 + (i % 4) * 0.8}s`, "--delay": `${(i * 0.53) % 3}s` }) }}
          />)}
        </div>
      </div>

      <nav className={styles.nav} aria-label="CaseHack">
        <a className={styles.brand} href="#main-content">
          <Image src={ubcLogo} alt="" unoptimized />
          <span>
            <span className={styles.brandName}>CaseHack</span>
            <span className={styles.brandSub}>by UBC Startups</span>
          </span>
        </a>
        <ul className={styles.navLinks}>
          {nav.map(item => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}
        </ul>
        <RsvpLink className={styles.navRsvp}>{"RSVP  ▸"}</RsvpLink>
      </nav>

      <div className={styles.heroEdges} aria-hidden="true">
        <SoundWaveEdge />
      </div>

      <div className={styles.heroCopy}>
        <h1 id="casehack-title"><span className={styles.srOnly}>CaseHack: </span>{hero.subtitle}</h1>
        <div className={styles.ctas}>
          <RsvpLink className={styles.btnPrimary}>{hero.primaryCta}</RsvpLink>
          <a className={styles.btnGhost} href="#roles">{hero.secondaryCta}</a>
        </div>
      </div>

      <div className={styles.cardSlot}>
        <div className={styles.configCard} role="group" aria-label="Event details">
          <div className={styles.windowBar} aria-hidden="true">
            <span className={`${styles.dot} ${styles.dotRed}`} />
            <span className={`${styles.dot} ${styles.dotYellow}`} />
            <span className={`${styles.dot} ${styles.dotGreen}`} />
            <span className={styles.windowFile}>{hero.config.file}</span>
          </div>
          <div className={styles.code}>
            {hero.config.lines.map((line, i) => <p key={line.key} className={styles.codeLine} style={vars({ "--i": i })}>
              <span className={styles.codeKey}>{line.key}</span>
              <span className={styles.codeEq}>{" = "}</span>
              <span className={"tone" in line ? styles.codeWarm : styles.codeVal}>{line.value}</span>
            </p>)}
            <p className={`${styles.codeLine} ${styles.prompt}`} style={vars({ "--i": hero.config.lines.length })}>
              {hero.config.prompt} <span className={styles.caret} aria-hidden="true">█</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>;
}

function About() {
  return <section id="about" className={`${styles.section} ${styles.about}`} aria-labelledby="about-title">
    <div className={styles.inner}>
      <h2 id="about-title" className={styles.titleHighlight} data-reveal>{about.title}</h2>
      <div className={styles.steps}>
        {about.steps.map((step, i) => <article key={step.step} className={styles.stepCard} data-reveal style={vars({ "--i": i })}>
          <span className={styles.iconTile}><Image src={icons[step.icon]} alt="" unoptimized /></span>
          <p className={styles.stepLabel}>{step.step}</p>
          <h3 className={styles.stepTitle}>{step.title}</h3>
          <p className={styles.stepBody}>{step.body}</p>
        </article>)}
        <div className={styles.nodeGraph} aria-hidden="true" data-observe>
          <Image src={nodeEdges} alt="" className={styles.nodeEdges} unoptimized />
          {about.nodes.map((node, i) => <span key={node.label} className={styles.node} style={{ left: `${(node.left / 1248) * 100}%`, top: node.top, ...vars({ "--i": i }) }}>
            <span className={styles.nodeHandle} />
            <span className={styles.nodeLabel}>{node.label}</span>
          </span>)}
        </div>
      </div>
    </div>
  </section>;
}

function Schedule() {
  return <section id="schedule" className={`${styles.section} ${styles.schedule}`} aria-labelledby="schedule-title">
    <div className={styles.inner}>
      <h2 id="schedule-title" className={styles.titleHighlight} data-reveal>{schedule.title}</h2>
      <div className={styles.days}>
        {schedule.days.map((day, d) => <article key={day.day} className={styles.dayCard} data-reveal style={vars({ "--i": d })}>
          <div className={styles.dayBar} aria-hidden="true">
            <span className={`${styles.dot} ${styles.dotRed}`} />
            <span className={`${styles.dot} ${styles.dotYellow}`} />
            <span className={`${styles.dot} ${styles.dotGreen}`} />
            <span className={styles.windowFile}>{day.file}</span>
          </div>
          <div className={styles.log} data-observe>
            <div className={styles.dayHead}>
              <h3 className={styles.dayName}>{day.day}</h3>
              <p className={styles.dayWhen}>{day.when}</p>
            </div>
            <div className={styles.rowsWrap}>
              <span className={styles.timeline} aria-hidden="true" />
              <ol className={styles.rows}>
              {day.rows.map((row, i) => <li key={row.time + row.label} className={`${styles.row} ${row.key ? styles.rowKey : ""}`} style={vars({ "--i": i })}>
                <Image src={row.key ? nodeSlotKey : nodeSlot} alt="" unoptimized />
                <span className={styles.rowTime}>{row.time}</span>
                <span className={styles.rowLabel}>{row.label}</span>
                {row.key && <span className={styles.keyPill}>KEY</span>}
              </li>)}
              </ol>
            </div>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

function Roles() {
  return <>
    <section id="roles" className={`${styles.section} ${styles.roles}`} aria-label="Roles">
      <div className={`${styles.inner} ${styles.roleGrid}`}>
        {roles.map((role, r) => {
          const href = links[role.id];
          return <article key={role.id} className={`${styles.roleCard} ${role.tone === "light" ? styles.roleLight : styles.roleDark}`} data-reveal style={vars({ "--i": r })}>
            <Deco src={role.tone === "light" ? roleGlowLight : roleGlowDark} className={styles.roleGlow} />
            <div className={styles.rolePixels} aria-hidden="true">
              {role.pixels.map(([left, top, alpha], i) => <span
                key={i}
                className={styles.rolePixel}
                style={{
                  left: left - 360, top,
                  background: alpha < 0 ? "#8d91ef" : role.tone === "light" ? `rgba(12, 26, 20, ${alpha})` : `rgba(142, 224, 188, ${alpha})`,
                  ...vars({ "--d": `${2.5 + (i % 5) * 0.6}s`, "--delay": `${(i * 0.41) % 3}s` }),
                }}
              />)}
            </div>
            <div className={styles.roleContent}>
              <span className={styles.roleIcon}><Image src={icons[role.icon]} alt="" unoptimized /></span>
              <p className={styles.roleEyebrow}>{role.eyebrow}</p>
              <h2 className={styles.roleTitle}>{role.title.map(line => <span key={line}>{line}</span>)}</h2>
              <p className={styles.roleBody}>{role.body}</p>
              {href
                ? <a className={styles.roleBtn} href={href} target="_blank" rel="noreferrer">{role.cta}</a>
                : <>
                  <span className={styles.roleBtn} role="link" aria-disabled="true">{role.cta}</span>
                  <span className={styles.soon}>Application link coming soon</span>
                </>}
            </div>
          </article>;
        })}
      </div>
    </section>
    <div className={`${styles.transition} ${styles.rolesEdges}`} aria-hidden="true">
      <Image src={ditherJudges} alt="" unoptimized />
      <Image src={edgeJudges} alt="" unoptimized />
    </div>
  </>;
}

function Judges() {
  return <>
    <section id="judges" className={`${styles.section} ${styles.judges}`} aria-labelledby="judges-title">
      <div className={styles.inner}>
        <div className={styles.judgesHead}>
          <h2 id="judges-title" className={styles.judgesTitle} data-reveal>{people.title.map(line => <span key={line}>{line}</span>)}</h2>
          <PeopleTabs />
        </div>
        <p className={styles.more}>{people.more}</p>
      </div>
    </section>
    <div className={`${styles.transition} ${styles.judgesEdges}`} aria-hidden="true">
      <Image src={ditherFaq} alt="" unoptimized />
      <Image src={edgeFaq} alt="" unoptimized />
    </div>
  </>;
}

function Faq() {
  return <section id="faq" className={`${styles.section} ${styles.faq}`} aria-labelledby="faq-title">
    <div className={`${styles.inner} ${styles.faqLayout}`}>
      <h2 id="faq-title" className={`${styles.titleHighlight} ${styles.faqTitle}`} data-reveal>{faq.title}</h2>
      <FaqAccordion />
    </div>
  </section>;
}

function Cta() {
  const tickerLines = (text: string) => Array.from({ length: 14 }, (_, i) => <span key={i}>{text}</span>);
  return <>
    <div className={`${styles.transition} ${styles.ctaEdges}`} aria-hidden="true">
      <Image src={edgeCta} alt="" unoptimized />
    </div>
    <section id="rsvp" className={styles.cta} aria-labelledby="rsvp-title">
      <Deco src={ctaEllipse} className={styles.ctaGlow} />
      <Deco src={ditherCta} className={styles.ctaDither} />
      <span className={styles.ctaGrid} style={{ top: 130 }} aria-hidden="true" />
      <span className={styles.ctaGrid} style={{ top: 520 }} aria-hidden="true" />
      <div className={styles.ctaStage}>
        <div className={styles.radar} aria-hidden="true">
          <span className={styles.sweep} />
          <Image src={radar} alt="" unoptimized />
          <span className={styles.blip} />
        </div>
        <p className={styles.target} aria-hidden="true">{cta.target.join("\n")}</p>
        <div className={`${styles.ticker} ${styles.tickerLeft}`} aria-hidden="true"><div className={styles.tickerTrack}>{tickerLines(cta.tickerLeft)}</div></div>
        <div className={`${styles.ticker} ${styles.tickerRight}`} aria-hidden="true"><div className={styles.tickerTrack}>{tickerLines(cta.tickerRight)}</div></div>
        <div className={styles.ctaCopy} data-reveal>
          <h2 id="rsvp-title" className={styles.ctaTitle}>{cta.title}</h2>
          <p className={styles.ctaBody}>{cta.body}</p>
          <div className={styles.ctaButtonWrap}>
            {links.rsvp
              ? <a className={styles.btnXL} href={links.rsvp} target="_blank" rel="noreferrer">{cta.button}</a>
              : <span className={styles.btnXL} role="link" aria-disabled="true" title="RSVP link coming soon">{cta.button}</span>}
            <Image src={iconCursor} alt="" className={styles.cursor} unoptimized />
          </div>
        </div>
      </div>
      <footer className={styles.footer}>
        <p className={styles.footerBrand}>{cta.footer.brand}</p>
        <p className={styles.footerMeta}>{cta.footer.handle}</p>
        <p className={styles.footerMeta}>{cta.footer.copy}</p>
      </footer>
    </section>
  </>;
}

export default function CaseHackLanding({ fontClassName }: { fontClassName: string }) {
  return <MotionRoot className={`${styles.page} ${fontClassName}`}>
    <Hero />
    <About />
    <Schedule />
    <Roles />
    <Judges />
    <Faq />
    <Cta />
  </MotionRoot>;
}
