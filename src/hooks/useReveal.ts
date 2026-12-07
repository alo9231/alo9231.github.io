'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * 요소가 화면에 들어오면 true, 화면 아래로 다시 내려가면 false를 돌려줍니다.
 * (위로 스크롤해 지나간 요소는 상태를 유지해서 깜빡임을 막습니다.)
 */
export function useReveal<T extends Element>(rootMargin = '0px 0px -20% 0px') {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true);
        else if (entry.boundingClientRect.top > 0) setActive(false);
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, active] as const;
}
