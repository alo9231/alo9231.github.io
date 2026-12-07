'use client';

import Image from 'next/image';
import { useReveal } from '@/hooks/useReveal';
import type { Project } from '@/types';
import styles from './ProjectCard.module.scss';

interface ProjectCardProps {
  project: Project;
  /** 짝수 번째 카드는 오른쪽으로 정렬 */
  align: 'left' | 'right';
}

export default function ProjectCard({ project, align }: ProjectCardProps) {
  const [ref, active] = useReveal<HTMLLIElement>('0px 0px -30% 0px');
  const { title, year, org, image, demoUrl, repoUrl, skills, highlight, note, kind } = project;
  const thumbHref = demoUrl ?? repoUrl;

  const thumb = (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes="(max-width: 767px) 90vw, 55vw"
    />
  );

  return (
    <li ref={ref} className={styles.item} data-active={active} data-align={align}>
      <article className={styles.card}>
        <div className={styles.thumb}>
          {thumbHref ? (
            <a href={thumbHref} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
              {thumb}
            </a>
          ) : (
            thumb
          )}
        </div>

        <div className={styles.body}>
          <div className={styles.head}>
            <h3 className={styles.title}>{title}</h3>
            <span className={styles.year}>
              <span className="blind">작업 연도: </span>`{year}
            </span>
          </div>

          {highlight && <p className={styles.highlight}>{highlight}</p>}

          <p className={styles.skills}>
            <span className="blind">사용 기술: </span>
            {skills.map((s) => (
              <span key={s} className={styles.skill}>
                {s}
              </span>
            ))}
            {note && <span className={styles.note}>({note})</span>}
          </p>

          <div className={styles.meta}>
            <span className={styles.org} data-kind={kind}>
              {org}
            </span>
            {demoUrl && (
              <a href={demoUrl} className={styles.link} target="_blank" rel="noopener noreferrer">
                사이트 보기<span className="blind">: {title} (새 창)</span>
              </a>
            )}
            {repoUrl && (
              <a href={repoUrl} className={styles.link} target="_blank" rel="noopener noreferrer">
                코드 보기
                <Image src="/images/ico_github.png" alt="" width={20} height={20} />
                <span className="blind">: {title} GitHub (새 창)</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}
