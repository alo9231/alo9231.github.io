'use client';

import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '@/data/site';
import { useScrollPast } from '@/hooks/useScrollPast';
import type { SectionId } from '@/types';
import styles from './Header.module.scss';

export default function Header() {
  const shrink = useScrollPast(50);
  const [active, setActive] = useState<SectionId | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  // 메뉴 클릭으로 이동하는 동안에는 스크롤 감지로 메뉴가 바뀌지 않게 잠급니다.
  const lockRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (lockRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        });
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();

    lockRef.current = true;
    setActive(id);

    // 이동이 끝나면 헤더가 줄어든 상태이므로 줄어든 높이만큼 빼고 이동합니다.
    const shrinkHeight = parseInt(
      getComputedStyle(headerRef.current!).getPropertyValue('--header-h-shrink'),
      10,
    );
    const top = target.getBoundingClientRect().top + window.scrollY - shrinkHeight;
    window.scrollTo({ top, behavior: 'smooth' });
    history.replaceState(null, '', `#${id}`);

    window.setTimeout(() => {
      lockRef.current = false;
    }, 800);
  };

  return (
    <header ref={headerRef} className={styles.header} data-shrink={shrink}>
      <div className={styles.inner}>
        <a href="#top" className={styles.logo} onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          J<span className="m-hide">iseon</span>&apos;s <span className="m-hide">Web </span>Portfolio
        </a>
        <nav aria-label="주요 메뉴" className={styles.nav}>
          <ul className={styles.menu}>
            {NAV_ITEMS.map(({ id, label, suffix }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={styles.link}
                  aria-current={active === id ? 'location' : undefined}
                  onClick={(e) => handleNavClick(e, id)}
                >
                  {label}
                  {suffix && <span className="m-hide">{suffix}</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
