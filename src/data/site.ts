import type { NavItem } from '@/types';

export const SITE = {
  name: '이지선',
  nameEn: 'Lee Ji Seon',
  title: '이지선 | UI·프론트엔드 개발자 포트폴리오',
  description:
    '마크업과 인터랙션에 강한 UI·프론트엔드 개발자 이지선의 포트폴리오입니다. React, Next.js, Vue, Nuxt, TypeScript 프로젝트를 소개합니다.',
  url: 'https://alo9231.github.io',
  email: 'ko9231@daum.net',
  github: 'https://github.com/alo9231',
  status: '🤝 2026.11.06 ~ 함께할 회사를 찾고 있습니다 🍀',
  beltText:
    '안녕하세요 UI·프론트엔드 개발자 이지선입니다. 저의 포트폴리오 사이트에 방문해 주셔서 감사합니다. 항상 겸손한 마음으로 발전하는 개발자가 되겠습니다.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'contact', label: 'CONTACT' },
  { id: 'about', label: 'ABOUT', suffix: ' ME' },
  { id: 'work', label: 'WORK' },
  { id: 'skills', label: 'SKILLS' },
];
