'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SITE } from '@/data/site';
import styles from './KeyVisual.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function KeyVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const beltRef = useRef<SVGTextPathElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const forRef = useRef<HTMLSpanElement>(null);
  const betterRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // matchMedia: 화면 크기·동작 줄이기 설정이 바뀌면 애니메이션을 자동으로 다시 만듭니다.
      // 조건 중 하나라도 맞아야 콜백이 실행되므로 모바일·데스크톱을 모두 적어 둡니다.
      mm.add(
        {
          isMobile: '(max-width: 767px)',
          isDesktop: '(min-width: 768px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isMobile, reduceMotion } = context.conditions as {
            isMobile: boolean;
            reduceMotion: boolean;
          };

          gsap.set(zoomRef.current, {
            width: isMobile ? 300 : 600,
            height: isMobile ? 300 : 400,
            borderRadius: 20,
          });

          // 동작 줄이기: 스크롤 애니메이션 없이 글자만 화면 안에 보여줍니다.
          if (reduceMotion) {
            gsap.set([forRef.current, betterRef.current], { x: 0, y: 0 });
            gsap.set(forRef.current, { xPercent: -60 });
            gsap.set(betterRef.current, { xPercent: 60 });
            return;
          }

          gsap
            .timeline({
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1.2,
                invalidateOnRefresh: true,
              },
            })
            .to(beltRef.current, { attr: { startOffset: '5%' }, ease: 'none' }, 0)
            .to(forRef.current, { x: '-24vw', y: 0, ease: 'power2.inOut' }, 0)
            .to(betterRef.current, { x: '24vw', y: 0, ease: 'power2.inOut' }, 0)
            .to(
              zoomRef.current,
              { width: '100vw', height: '100dvh', borderRadius: 0, ease: 'power2.inOut' },
              0.1,
            )
            .to([forRef.current, betterRef.current], { color: '#fff', duration: 0.3 }, 0.7);
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <section className={styles.kv} aria-label="인사말">
      <h1 className="blind">
        {SITE.name} 포트폴리오 - {SITE.beltText}
      </h1>
      <div ref={containerRef} className={styles.container}>
        <div className={styles.sticky} aria-hidden="true">
          <svg className={styles.belt} viewBox="0 0 1600 800">
            <path id="kv-curve" d="M -200 650 Q 400 50 800 450 T 1800 250" fill="none" stroke="#4246ce" strokeWidth="110" />
            <text className={styles.beltText}>
              <textPath ref={beltRef} href="#kv-curve" startOffset="70%">
                {SITE.beltText}
              </textPath>
            </text>
          </svg>

          <div ref={zoomRef} className={styles.zoom}>
            <Image src="/images/img_kv_back.jpg" alt="" fill sizes="100vw" priority />
          </div>

          <div className={styles.merge}>
            <span ref={forRef} className={styles.for}>
              For the
            </span>
            <span ref={betterRef} className={styles.better}>
              Better
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
