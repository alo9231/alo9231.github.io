'use client';

import StrokeTitle from '@/components/ui/StrokeTitle';
import { SKILLS } from '@/data/skills';
import { useReveal } from '@/hooks/useReveal';
import styles from './Skills.module.scss';

export default function Skills() {
  const [sectionRef, active] = useReveal<HTMLElement>('0px 0px -30% 0px');

  return (
    <section ref={sectionRef} id="skills" className={styles.skills} data-active={active} aria-labelledby="skills-title">
      <StrokeTitle id="skills-title" solid="SKILL" stroke="S" active={active} />
      <ul className={styles.board}>
        {SKILLS.map(({ name, detail }) => (
          <li key={name} className={styles.row} tabIndex={0}>
            <span className={styles.name}>{name}</span>
            <span className={styles.detail}>{detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
