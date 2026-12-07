'use client';

import { useScrollPast } from '@/hooks/useScrollPast';
import styles from './TopButton.module.scss';

export default function TopButton() {
  const visible = useScrollPast(100);

  return (
    <button
      type="button"
      className={styles.button}
      data-visible={visible}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <span className="blind">맨 위로 가기</span>
    </button>
  );
}
