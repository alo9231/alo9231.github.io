export type ProjectKind = 'personal' | 'company';

/** 버전(브랜치)별 코드 링크 (예: Zustand 버전 / Redux 버전) */
export interface RepoLink {
  /** 버튼에 붙는 버전 이름 (예: "Zustand") */
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  /** 작업 연도 표기 (예: "26", "23-26") */
  year: string;
  kind: ProjectKind;
  /** 근무처 또는 "토이 프로젝트" */
  org: string;
  image: { src: string; alt: string; width: number; height: number };
  /** 이미지를 눌렀을 때 이동할 주소 (배포 사이트) */
  demoUrl?: string;
  repoUrl?: string;
  /** 코드를 버전별로 나눠 보여줄 때 사용. 있으면 repoUrl 대신 이 목록으로 버튼을 만듦 */
  repoLinks?: RepoLink[];
  skills: string[];
  /** 한 줄 요약: 무엇을 고민하고 어떻게 해결했는지 */
  highlight?: string;
  note?: string;
}

export interface Career {
  company: string;
  period: string;
  role?: string;
}

export interface Education {
  period: string;
  title: string;
  from?: string;
}

export interface Skill {
  name: string;
  detail: string;
}

export type SectionId = 'contact' | 'about' | 'work' | 'skills';

export interface NavItem {
  id: SectionId;
  label: string;
  /** 모바일에서 숨길 뒷부분 (예: "ABOUT" + " ME") */
  suffix?: string;
}
