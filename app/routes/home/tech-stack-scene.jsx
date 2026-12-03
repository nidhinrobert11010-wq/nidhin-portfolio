import { Icon } from '~/components/icon';
import { useInterval } from '~/hooks';
import { useReducedMotion } from 'framer-motion';
import { useCallback, useRef, useState } from 'react';
import { classes } from '~/utils/style';
import styles from './tech-stack-scene.module.css';

const TECH_STACK = [
  {
    name: 'React',
    meta: '#61DAFB',
    icon: 'react',
    summary: 'Component-driven UI development with hooks and modern patterns.',
    gradient: 'linear-gradient(165deg, #1e4d5c 0%, #0f2830 45%, #081418 100%)',
    accent: '#61DAFB',
    logoLight: true,
  },
  {
    name: 'Next.js',
    meta: 'App Router',
    icon: 'nextdotjs',
    summary: 'Full-stack React framework with SSR, routing, and API routes.',
    gradient: 'linear-gradient(165deg, #2a2a2a 0%, #141414 45%, #080808 100%)',
    accent: '#ffffff',
    logoLight: false,
  },
  {
    name: 'Node.js',
    meta: 'v20 LTS',
    icon: 'nodedotjs',
    summary: 'JavaScript runtime powering scalable backend services and APIs.',
    gradient: 'linear-gradient(165deg, #1f4d28 0%, #122916 45%, #081408 100%)',
    accent: '#68a063',
    logoLight: true,
  },
  {
    name: 'MongoDB',
    meta: 'NoSQL',
    icon: 'mongodb',
    summary: 'Document database with aggregations, indexing, and flexible schemas.',
    gradient: 'linear-gradient(165deg, #1f4d28 0%, #0f3018 45%, #071408 100%)',
    accent: '#47A248',
    logoLight: true,
  },
  {
    name: 'TypeScript',
    meta: 'v5.x',
    icon: 'typescript',
    summary: 'Strongly typed JavaScript for safer, maintainable codebases.',
    gradient: 'linear-gradient(165deg, #1a3a6e 0%, #0f2244 45%, #081428 100%)',
    accent: '#3178C6',
    logoLight: true,
  },
  {
    name: 'Express',
    meta: 'REST API',
    icon: 'express',
    summary: 'Minimal Node.js framework for building fast HTTP APIs.',
    gradient: 'linear-gradient(165deg, #2a2a2a 0%, #161616 45%, #0a0a0a 100%)',
    accent: '#cccccc',
    logoLight: false,
  },
  {
    name: 'Tailwind',
    meta: 'CSS',
    icon: 'tailwindcss',
    summary: 'Utility-first styling for rapid, responsive interface design.',
    gradient: 'linear-gradient(165deg, #1a4a5c 0%, #0f2838 45%, #081018 100%)',
    accent: '#38bdf8',
    logoLight: true,
  },
];

const AUTO_SLIDE_MS = 3500;
const ICON_BASE = 'https://cdn.jsdelivr.net/npm/simple-icons@11.14.0/icons';

export function TechStackScene({ visible }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const touchStart = useRef(null);
  const activeTech = TECH_STACK[activeIndex];

  const goNext = useCallback(() => {
    setActiveIndex(current => (current + 1) % TECH_STACK.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex(current => (current - 1 + TECH_STACK.length) % TECH_STACK.length);
  }, []);

  useInterval(goNext, reduceMotion ? null : AUTO_SLIDE_MS, activeIndex);

  const handleTouchStart = event => {
    touchStart.current = event.touches[0].clientX;
  };

  const handleTouchEnd = event => {
    if (touchStart.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  return (
    <div className={styles.container} data-visible={visible}>
      <div className={styles.panel}>
        <div className={styles.grid} aria-hidden />
        <div className={styles.decor} aria-hidden>
          <span className={styles.decorShape} />
          <span className={classes(styles.decorShape, styles.decorShapeAlt)} />
        </div>

        <div className={styles.header}>
          <p className={styles.title}>
            Tech Stack{' '}
            <span className={styles.counter}>
              ({activeIndex + 1}/{TECH_STACK.length})
            </span>
          </p>
          <div className={styles.dots} role="tablist" aria-label="Tech stack items">
            {TECH_STACK.map((tech, index) => (
              <button
                key={tech.name}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={tech.name}
                className={styles.dot}
                data-active={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>

        <div
          className={styles.viewport}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className={styles.track} style={{ '--slideIndex': activeIndex }}>
            {TECH_STACK.map((tech, index) => {
              const isActive = index === activeIndex;
              return (
                <article
                  key={tech.name}
                  className={styles.card}
                  data-active={isActive}
                  style={{
                    background: tech.gradient,
                    '--cardAccent': tech.accent,
                  }}
                  aria-hidden={!isActive}
                >
                  <div className={styles.cardGlow} aria-hidden />
                  <img
                    className={classes(styles.logo, tech.logoLight && styles.logoLight)}
                    src={`${ICON_BASE}/${tech.icon}.svg`}
                    alt=""
                    loading="lazy"
                  />
                  <h4 className={styles.cardName}>{tech.name}</h4>
                  <p className={styles.cardMeta}>{tech.meta}</p>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className={classes(styles.nav, styles.navPrev)}
            aria-label="Previous technology"
            onClick={goPrev}
          >
            <Icon icon="arrow-left" size={18} />
          </button>
          <button
            type="button"
            className={classes(styles.nav, styles.navNext)}
            aria-label="Next technology"
            onClick={goNext}
          >
            <Icon icon="chevron-right" size={18} />
          </button>
        </div>

        <p className={styles.hint}>
          <Icon icon="arrow-left" size={14} />
          Swipe to explore stack
        </p>

        <p className={styles.activeLabel}>
          <span className={styles.activePrefix}>Active tool:</span>{' '}
          <strong>{activeTech.name}</strong> — {activeTech.summary}
        </p>
      </div>
    </div>
  );
}
