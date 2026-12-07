import type { Project } from '@/types';

const GH = 'https://github.com/alo9231';

/**
 * 포트폴리오 WORK 섹션 데이터.
 * 순서대로 화면에 표시되며, 새 프로젝트는 배열에 객체 하나만 추가하면 됩니다.
 */
export const PROJECTS: Project[] = [
  {
    id: 'b2b-saas',
    title: 'B2B SaaS 대시보드',
    year: '26',
    kind: 'personal',
    org: '토이 프로젝트',
    image: { src: '/images/work/cap_baas.png', alt: 'B2B SaaS 대시보드 화면', width: 1915, height: 904 },
    demoUrl: 'https://my-baas-project.vercel.app/dashboard',
    repoUrl: `${GH}/B2B-SaaS`,
    skills: ['Next.js 16 & TypeScript', 'Supabase', 'TanStack Query', 'Zustand', 'dnd-kit', 'Tailwind CSS'],
    highlight: '쿠키 세션 + Next.js Proxy로 서버 단 인증 처리, 칸반 낙관적 업데이트',
  },
  {
    id: 'my-goods-store',
    title: '쇼핑몰 (탭 필터, 장바구니)',
    year: '26',
    kind: 'personal',
    org: '토이 프로젝트',
    image: { src: '/images/work/cap_totalshop.png', alt: '쇼핑몰 상품 목록 화면', width: 1757, height: 903 },
    demoUrl: 'https://my-goods-store.vercel.app/',
    repoUrl: `${GH}/my-goods-store`,
    skills: ['Next.js & TypeScript', 'Zustand', 'Axios', 'GSAP', 'Tailwind CSS'],
    highlight: 'persist로 장바구니 유지, Axios 인터셉터 전역 로딩 처리',
  },
  {
    id: 'product-filter',
    title: '상품 필터링 검색',
    year: '26',
    kind: 'personal',
    org: '토이 프로젝트',
    image: { src: '/images/work/cap_ts.png', alt: '상품 필터링 검색 화면', width: 1411, height: 894 },
    demoUrl: 'https://typescript-practice-three.vercel.app/',
    repoUrl: `${GH}/product-filter`,
    skills: ['React & TypeScript (Vite)', 'Styled-Components', 'GSAP'],
    highlight: 'CRA → Vite 마이그레이션, transient props와 useGSAP 적용',
  },
  {
    id: 'mmaa',
    title: '군인공제회 고도화, 운영',
    year: '23-26',
    kind: 'company',
    org: '퀴리오스',
    image: { src: '/images/work/cap_mma.png', alt: '군인공제회 사이트 화면', width: 1904, height: 908 },
    demoUrl: 'https://www.mmaa.or.kr',
    skills: ['HTML', 'CSS', 'jQuery'],
  },
  {
    id: 'calvin',
    title: '칼빈대학교 리뉴얼',
    year: '24',
    kind: 'company',
    org: '퀴리오스',
    image: { src: '/images/work/cap_calvin.png', alt: '칼빈대학교 사이트 화면', width: 1902, height: 906 },
    demoUrl: 'http://www.calvin.ac.kr/main/index.do',
    skills: ['HTML', 'CSS', 'jQuery'],
  },
  {
    id: 'enliple',
    title: '인라이플 홈페이지 리뉴얼',
    year: '22',
    kind: 'company',
    org: '인라이플',
    image: { src: '/images/work/cap_enliple.png', alt: '인라이플 사이트 화면', width: 1916, height: 910 },
    demoUrl: 'https://enliple.com/',
    skills: ['HTML', 'CSS', 'jQuery'],
    note: '메인 제외 | 기여도 70%',
  },
  {
    id: 'samsung-sds',
    title: '삼성 SDS 운영 및 모듈 마크업 구축',
    year: '21',
    kind: 'company',
    org: '더피프티원',
    image: { src: '/images/work/cap_cube.png', alt: '삼성SDS DT 큐브 화면', width: 1899, height: 902 },
    demoUrl: 'https://www.samsungsds.com/kr/dtcube/dtcube.html',
    skills: ['HTML', 'CSS', 'jQuery'],
  },
];
