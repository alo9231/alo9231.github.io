'use client';

import { useEffect, useRef } from 'react';
import ProjectCard from '@/components/ui/ProjectCard';
import StrokeTitle from '@/components/ui/StrokeTitle';
import { PROJECTS } from '@/data/projects';
import { useReveal } from '@/hooks/useReveal';
import styles from './Work.module.scss';

export default function Work() {
  const [sectionRef, active] = useReveal<HTMLElement>();
  const fillRef = useRef<HTMLDivElement>(null);

  // 섹션을 읽어 내려간 만큼 배경이 왼쪽부터 채워지는 진행 표시
  useEffect(() => {
    const section = sectionRef.current;
    const fill = fillRef.current;
    if (!section || !fill) return;

    let ticking = false;
    const update = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      const progress = rect.top > 0 ? 0 : Math.min(Math.abs(rect.top) / scrollable, 1);
      fill.style.transform = `scaleX(${progress})`;
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sectionRef]);

  return (
    <section ref={sectionRef} id="work" className={styles.work} aria-labelledby="work-title">
      <div ref={fillRef} className={styles.fill} aria-hidden="true" />
      <div className={styles.inner}>
        <StrokeTitle id="work-title" solid="WOR" stroke="K" active={active} />
        <ul className={styles.list}>
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} align={i % 2 === 0 ? 'left' : 'right'} />
          ))}
        </ul>
      </div>
    </section>
  );
}
