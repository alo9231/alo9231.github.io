# 🌞 이지선 포트폴리오

> 마크업과 인터랙션에 강한 UI·프론트엔드 개발자 이지선의 포트폴리오 사이트입니다.

**🔗 https://alo9231.github.io/**

<br/>

## 🛠 Tech Stack

| 분류 | 기술 |
| :-- | :-- |
| **Framework** | Next.js 16 (App Router, Static Export), React 19 |
| **Language** | TypeScript |
| **Styling** | SCSS Modules (변수·믹스인 분리), next/font/local |
| **Motion** | GSAP + ScrollTrigger (`@gsap/react`의 `useGSAP`) |
| **Deploy** | GitHub Actions → GitHub Pages |

<br/>

## ✨ 주요 특징

### 1. 데이터와 화면 분리
경력·프로젝트·기술 정보를 `src/data/*.ts`에 타입이 있는 데이터로 분리했습니다. 새 프로젝트는 `projects.ts`에 객체 하나만 추가하면 카드가 자동으로 그려집니다.

### 2. 스크롤 인터랙션을 React 방식으로
| 인터랙션 | 구현 |
| :-- | :-- |
| 키비주얼 이미지 확대, 곡선 텍스트 이동 | `useGSAP` + ScrollTrigger `scrub`, `gsap.matchMedia`로 반응형 대응 |
| 섹션 등장 애니메이션 | `useReveal` 커스텀 훅 (IntersectionObserver) |
| 메뉴 활성화 표시 | IntersectionObserver + 클릭 이동 중 잠금 처리 |
| 헤더 축소, 맨 위로 버튼 | `useScrollPast` 훅 (requestAnimationFrame으로 호출 최소화) |
| 무한 롤링 텍스트, 패럴랙스 원 | 화면에 보일 때만 동작하도록 IntersectionObserver로 시작·정지 |

### 3. 웹 접근성
- 본문 바로가기 링크, 시맨틱 마크업(`header`·`nav`·`main`·`section`·`article`), 섹션별 `aria-labelledby`
- 현재 위치 메뉴에 `aria-current`, 새 창 링크 안내 문구
- 키보드 포커스 표시(`:focus-visible`), 기술 목록 hover 효과를 키보드 포커스에도 적용
- OS의 **동작 줄이기** 설정(`prefers-reduced-motion`)을 감지해 애니메이션 최소화

### 4. 성능
- 실제로 사용하는 폰트 굵기 9개만 `next/font/local`로 불러오기 (기존 24개 → 9개)
- jQuery 제거, 사용하지 않는 이미지·CSS 정리

<br/>

## 🧯 Troubleshooting

**GSAP `matchMedia`에서 데스크톱 애니메이션이 실행되지 않던 문제**
- **Problem**: 모바일·동작 줄이기 조건만 등록했더니 데스크톱에서 키비주얼 애니메이션이 만들어지지 않음
- **Cause**: `gsap.matchMedia().add(조건 객체, 콜백)`은 조건 중 **하나라도 일치할 때만** 콜백을 실행함
- **Solution**: `isDesktop` 조건을 함께 등록해 모든 화면 크기에서 콜백이 실행되도록 수정

<br/>

## 📂 Project Structure

```text
src/
├── app/            # layout(메타데이터·폰트), page(섹션 조립)
├── components/
│   ├── layout/     # Header, Footer, TopButton
│   ├── sections/   # KeyVisual, Contact, About, Work, Skills
│   └── ui/         # ProjectCard, StrokeTitle, LoopText
├── data/           # site, profile, projects, skills
├── hooks/          # useReveal, useScrollPast, useReducedMotion
├── styles/         # _variables, _mixins, globals
├── types/          # Project, Career, Skill 등 공통 타입
└── fonts/
```

<br/>

## ▶️ 실행 방법

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # out/ 폴더에 정적 파일 생성
```

`main` 브랜치에 푸시하면 GitHub Actions가 자동으로 빌드해 GitHub Pages에 배포합니다.
