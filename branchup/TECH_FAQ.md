# BranchUp 기술 FAQ

공개 포트폴리오 스냅샷에 실제로 포함된 프런트엔드 프로토타입을 기준으로 정리했습니다.

## 1. 애플리케이션의 시작점은 어디인가요?

Next.js App Router의 `app/page.tsx`가 홈 화면을 렌더링합니다. 공개 스냅샷에는 별도의 `/research/*` 라우트가 없으며, 레슨은 홈 화면의 모달 흐름으로 진행됩니다.

## 2. 학습 경로와 연구 브랜치는 어떻게 구성되나요?

`components/lesson-path.tsx`의 `baseLessons`와 `branchLessons`가 노드 구성을 정의합니다. 브랜치는 `forming → open → closing` 상태를 거치며 생성·열기·접기 애니메이션을 표시합니다.

## 3. 브랜치는 어떻게 생성하나요?

홈 화면 하단 중앙의 `브랜치 생성` 버튼을 누르면 연구 브랜치가 열립니다. 생성 후에는 학습 경로 옆의 플로팅 토글로 브랜치를 접거나 다시 펼칠 수 있습니다.

## 4. 퀴즈는 어디에서 관리하나요?

`components/lesson-modal.tsx`의 `QUESTION_BANK`가 공개 프로토타입의 문제를 보관합니다. 레슨을 열면 문제 5개를 샘플링하고 보기 순서를 섞어 출제합니다.

## 5. 지원하는 문제 유형은 무엇인가요?

문장 조립(`build-sentence`), 번역(`translate`), 의미 선택(`select`) 유형을 지원합니다. 문제를 마치면 UI에서 XP를 낙관적으로 반영하고 서버 동기화를 시도합니다.

## 6. 진행도와 XP는 어디에 저장되나요?

`lib/api.ts`가 `NEXT_PUBLIC_BACKEND_URL`의 `/progress`와 `/lessons/complete` API를 호출합니다. API 서버는 이 공개 저장소에 포함되어 있지 않으므로, 서버가 없으면 진행도 불러오기와 완료 동기화에 오류 안내가 표시됩니다.

## 7. API 서버 없이도 화면을 확인할 수 있나요?

가능합니다. 학습 경로, 브랜치 애니메이션, 레슨 모달과 로컬 문제 풀이 UI는 실행할 수 있습니다. 다만 새로고침을 넘는 진행도 보존과 서버 동기화는 사용할 수 없습니다.

## 8. 모바일 전용인가요?

레이아웃은 최대 너비 `420px`의 모바일 경험을 중심으로 설계했습니다. 데스크톱에서도 실행되지만 브라우저 개발자 도구에서 390–420px 뷰포트로 확인하는 것이 가장 자연스럽습니다.

## 9. 접근성 처리는 무엇이 포함되나요?

하단 내비게이션과 AI 질문 버튼에 현재 선택 상태 및 레이블을 제공하고, 모달과 공통 UI는 Radix UI 기반 컴포넌트를 활용합니다. 완전한 접근성 감사를 통과했다고 주장하는 문서는 아닙니다.

## 10. 현재 검증된 명령은 무엇인가요?

```bash
npm install
npm run build
npm run dev
```

`npm run build`는 현재 공개 스냅샷에서 검증됐습니다. `package.json`에는 lint 스크립트가 있지만 ESLint 패키지가 포함되어 있지 않아 lint 통과를 검증 결과로 주장하지 않습니다.

## 11. 새 레슨이나 문제를 추가하려면 어떻게 하나요?

- 경로 노드: `components/lesson-path.tsx`의 `baseLessons`, `branchLessons`
- 문제: `components/lesson-modal.tsx`의 `QUESTION_BANK`
- 서버 연동: `lib/api.ts`

새 항목을 추가한 뒤 `npm run build`와 모바일 뷰포트 수동 검증을 실행하세요.

## 12. PATHFLOW와 BranchUp은 같은 구현인가요?

아닙니다. PATHFLOW는 최종 발표에서 제안한 제품 콘셉트이며, 이 폴더의 BranchUp은 실행 가능한 별도 프런트엔드 프로토타입입니다. PATHFLOW의 AI 개인화 파이프라인과 원본 백엔드는 이 공개 스냅샷에 포함되어 있지 않습니다.
