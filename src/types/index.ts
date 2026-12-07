export type ProjectKind = 'personal' | 'company';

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
