'use client';

import StrokeTitle from '@/components/ui/StrokeTitle';
import { ABOUT_PARAGRAPHS, CAREERS, EDUCATIONS } from '@/data/profile';
import { useReveal } from '@/hooks/useReveal';
import styles from './About.module.scss';

export default function About() {
  const [sectionRef, active] = useReveal<HTMLElement>();

  return (
    <section ref={sectionRef} id="about" className={styles.about} data-active={active} aria-labelledby="about-title">
      <div className={styles.wrapper}>
        <aside className={styles.aside} aria-hidden="true">
          <div className={styles.parallax} />
        </aside>

        <article className={styles.main}>
          <StrokeTitle id="about-title" solid="ABOUT " stroke="ME" active={active} />

          <div className={styles.text}>
            <p className={styles.signature}>
              <span className={styles.sign}>jiseon Lee</span>
              <span className={styles.sun} aria-hidden="true">
                🌞
              </span>
            </p>
            {ABOUT_PARAGRAPHS.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className={styles.career}>
            <h3 className={styles.subTitle}>Work Experience</h3>
            <ul className={styles.list}>
              {CAREERS.map(({ company, period }) => (
                <li key={company}>
                  <strong className={styles.company}>{company}</strong>
                  <span>{period}</span>
                </li>
              ))}
            </ul>

            <h3 className={styles.subTitle}>Education</h3>
            <ul className={styles.list}>
              {EDUCATIONS.map(({ period, title, from }) => (
                <li key={title} className={styles.edu}>
                  <span className={styles.year}>{period}</span>
                  <span>
                    {title}
                    {from && <span className={styles.from}> - {from}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
