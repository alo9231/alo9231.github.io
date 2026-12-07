'use client';

import { useEffect, useRef } from 'react';
import LoopText from '@/components/ui/LoopText';
import { SITE } from '@/data/site';
import { useReveal } from '@/hooks/useReveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './Contact.module.scss';

// 원마다 스크롤 속도를 다르게 줘서 깊이감을 만듭니다.
const CIRCLE_SPEEDS = [0.25, -0.2, 0.15, -0.12];

export default function Contact() {
  const [sectionRef, active] = useReveal<HTMLElement>();
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduceMotion) return;

    let ticking = false;
    const update = () => {
      const top = section.getBoundingClientRect().top;
      circleRefs.current.forEach((circle, i) => {
        if (circle) circle.style.transform = `translate3d(0, ${(top * CIRCLE_SPEEDS[i]).toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    // 섹션이 보일 때만 스크롤 이벤트를 연결합니다.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', onScroll, { passive: true });
        update();
      } else {
        window.removeEventListener('scroll', onScroll);
      }
    });
    observer.observe(section);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [sectionRef, reduceMotion]);

  return (
    <section ref={sectionRef} id="contact" className={styles.contact} data-active={active} aria-labelledby="contact-title">
      <div className={styles.inner}>
        <h2 id="contact-title" className={styles.title} aria-label="CONTACT">
          {'CONTACT'.split('').map((ch, i) => (
            <span key={i} className={styles.letter} style={{ '--i': i } as React.CSSProperties} aria-hidden="true">
              {ch}
            </span>
          ))}
        </h2>

        <a href={`mailto:${SITE.email}`} className={styles.email} aria-label={`이메일 보내기: ${SITE.email}`}>
          {SITE.email.split('').map((ch, i) => (
            <span key={i} style={{ '--i': i } as React.CSSProperties} aria-hidden="true">
              {ch}
            </span>
          ))}
        </a>

        <a href={SITE.github} className={styles.discover} target="_blank" rel="noopener noreferrer">
          <span className={styles.circle} aria-hidden="true">
            <span className={styles.arrow} />
          </span>
          <span className={styles.buttonText}>
            깃허브 보러가기<span className="blind">(새 창)</span>
          </span>
        </a>
      </div>

      <LoopText text={`UI Developer 😁 ${SITE.nameEn} 😎 `} />

      {CIRCLE_SPEEDS.map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            circleRefs.current[i] = el;
          }}
          className={`${styles.bubble} ${styles[`bubble${i + 1}`]}`}
          aria-hidden="true"
        />
      ))}
    </section>
  );
}
