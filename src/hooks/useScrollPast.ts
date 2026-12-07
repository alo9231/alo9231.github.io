'use client';

import { useEffect, useState } from 'react';

/** 스크롤 위치가 threshold(px)를 넘었는지 여부. requestAnimationFrame으로 호출 횟수를 줄입니다. */
export function useScrollPast(threshold: number) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      setPast(window.scrollY > threshold);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return past;
}
