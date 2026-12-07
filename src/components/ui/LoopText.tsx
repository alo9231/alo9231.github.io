'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './LoopText.module.scss';

interface LoopTextProps {
  text: string;
  /** 한 프레임에 이동할 거리 (%) */
  speed?: number;
}

/** 같은 문장 두 개를 이어 붙여 끊김 없이 흐르는 텍스트 */
export default function LoopText({ text, speed = 0.2 }: LoopTextProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduceMotion) return;

    const lerp = (current: number, target: number, factor: number) =>
      current * (1 - factor) + target * factor;
    let current = 0;
    let target = 0;
    let frameId = 0;
    let running = false;

    const render = () => {
      target += speed;
      current = lerp(current, target, 0.1);
      if (target > 100) {
        current -= target;
        target = 0;
      }
      track.style.transform = `translateX(${-current}%)`;
      frameId = requestAnimationFrame(render);
    };

    // 화면에 보일 때만 애니메이션을 돌려 CPU 사용을 줄입니다.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        frameId = requestAnimationFrame(render);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(frameId);
      }
    });
    observer.observe(track);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [speed, reduceMotion]);

  return (
    <div className={styles.wrap} aria-hidden="true">
      <div ref={trackRef} className={styles.track}>
        <span className={styles.item}>{text}</span>
        <span className={`${styles.item} ${styles.clone}`}>{text}</span>
      </div>
    </div>
  );
}
