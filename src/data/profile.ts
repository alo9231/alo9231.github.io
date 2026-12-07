import type { Career, Education } from '@/types';

export const ABOUT_PARAGRAPHS: string[] = [
  '안녕하세요! 6년 넘게 웹 UI를 만들어 온 UI·프론트엔드 개발자 이지선입니다.',
  '공공기관, 대학, 기업 사이트의 구축과 운영을 맡으며 시안을 정확하게 옮기는 마크업과 CSS, 인터랙션 스크립트를 꾸준히 다뤄 왔습니다.',
  '최근 SK하이닉스 ERP 고도화 프로젝트에서 React, TypeScript, SCSS로 ERP 화면 퍼블리싱을 맡았고, 개인 프로젝트로 Next.js와 Nuxt 기반 서비스를 만들며 상태 관리, 서버 데이터, 인증, 웹 접근성까지 영역을 넓히고 있습니다.',
  '모르는 부분은 직접 찾아보고 테스트하며, 작은 디테일까지 꼼꼼하게 확인하고 개선합니다.',
];

export const CAREERS: Career[] = [
  { company: 'SK hynix (프리랜서)', period: '2026.09 ~ 2026.11' },
  { company: '퀴리오스', period: '2023.04 ~ 2026.01' },
  { company: '인라이플', period: '2021.12 ~ 2023.01' },
  { company: '더피프티원', period: '2021.01 ~ 2021.09' },
  { company: '아이파트너즈', period: '2019.08 ~ 2020.08' },
  { company: '이노데일', period: '2019.01 ~ 2019.08' },
];

export const EDUCATIONS: Education[] = [
  { period: '2019.02 ~ 2025.02', title: '학점은행제 컴퓨터공학과 학사 졸업' },
  {
    period: '2016.10 ~ 2017.03',
    title: 'HTML, CSS, HTML5, CSS3, JavaScript, jQuery 과정 수료',
    from: '더조은컴퓨터학원',
  },
  { period: '2016.10 ~ 2017.01', title: 'Adobe Illustrator 활용 과정 수료', from: '이젠아카데미' },
  { period: '2007.03 ~ 2010.03', title: '광주예술고등학교 국악과 졸업' },
];
