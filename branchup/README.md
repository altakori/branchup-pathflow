# BranchUp 학습 경로 프로토타입

BranchUp은 듀오링고 스타일의 모바일 학습 플로우를 Next.js 16으로 재현한 실험용 프로젝트입니다. 사용자는 기초 학습 경로를 따라가거나, “브랜치 생성” 버튼을 눌러 신규 연구 코스를 열고, 모달 퀴즈를 풀며 XP를 획득할 수 있습니다. 인터페이스는 모바일 뷰포트(최대 420px)를 기준으로 디자인되었습니다.

## 주요 기능
- **학습 현황 상단 바**: `components/top-bar.tsx`가 streak·XP 칩과 아바타 슬롯을 고정 헤더로 표시해 학습 진행률을 즉시 확인하게 합니다.
- **메인 학습 경로**: `components/lesson-path.tsx`가 기본 노드와 연구 브랜치를 `forming → open → closing` 상태 전환, 자동 스크롤, 스프링 애니메이션과 함께 렌더링합니다.
- **브랜치 생성 플로우**: 홈 화면의 `브랜치 생성` 버튼이 연구 브랜치 노드를 생성하고, `components/ui/branch-intro-modal.tsx`에서 신규 코스를 소개한 뒤 부동 토글 버튼으로 열고 닫을 수 있습니다.
- **모바일 하단 내비게이션 + AI 질문 버블**: `components/bottom-nav.tsx`가 세 탭 스위칭과 함께 전구 버튼을 통해 AI 질문 말풍선을 토글하며 접근성 속성을 포함합니다.
- **레슨 모달 퀴즈**: `components/lesson-modal.tsx`가 문제 은행에서 5문제를 샘플링해 보기 순서를 셔플하고, 문장 조립 자동 채점·정답 공개·진행도 표시 후 문제당 50XP(총 250XP)를 적립합니다.
- **UI 유틸과 테마**: `app/globals.css`, `components/theme-provider.tsx`, `lib/utils.ts`가 Tailwind 테마 토큰, 원근감 격자 배경, `cn` 유틸로 일관된 스타일을 제공합니다.

## 화면 흐름 & 사용법
1. **개발 서버 실행** → 브라우저에서 `http://localhost:3100`을 열면 모바일 중심 레이아웃이 나타납니다.
2. **브랜치 생성** → 메인 화면 우측 하단 `브랜치 생성` 버튼을 누르면 연구 브랜치가 그려지고, 신규 코스 소개 모달이 뜹니다. 모달을 닫은 뒤에도 우측 플로팅 버튼으로 브랜치를 접거나 펼칠 수 있습니다.
3. **레슨 선택** → 잠금이 해제된 노드를 클릭하면 레슨 모달이 열립니다.
4. **문제 풀이**
   - *문장 조립(build-sentence)*: 타일을 눌러 순서를 완성하면 자동으로 정답 여부가 평가됩니다. 오답 시 정답 순서가 제시됩니다.
   - *번역(translate)*: 한국어 프롬프트를 일본어 보기 중에서 고릅니다.
   - *의미 선택(select)*: 일본어 표현의 한국어 뜻을 선택합니다.
5. **계속하기** → 모든 문제를 마치면 XP가 누적되고 모달이 닫힙니다.

## 프로젝트 구조
```
branchup/
├── app/                 # App Router 엔트리 (layout, 페이지, 전역 스타일)
├── components/
│   ├── bottom-nav.tsx   # 모바일 하단 내비게이션
│   ├── lesson-*.tsx     # 학습 경로와 레슨 모달 관련 컴포넌트
│   ├── top-bar.tsx      # streak / XP 표시
│   └── ui/              # shadcn/ui 기반 공통 UI 컴포넌트
├── hooks/               # `useIsMobile`, `useToast` 등 클라이언트 훅
├── lib/                 # 공용 유틸 (`cn`)
├── public/              # 플레이스홀더 이미지 에셋
├── styles/              # (예비) 전역 스타일 샘플
└── dummy-windows-demo/  # 독립적인 React 데모 앱 (보조 자료)
```

## 실행 방법
### 요구 사항
- Node.js ≥ 18.18 (또는 20.x 권장)
- 패키지 매니저: npm, pnpm, 또는 yarn 중 하나

### 설치
```bash
# npm 예시
npm install

# pnpm을 선호한다면
pnpm install
```

### 개발 서버 시작
```bash
npm run dev
```
- 기본 포트는 `3100`입니다.
- 모바일 디자인 검증을 위해 브라우저 개발자 도구에서 뷰포트를 390~420px로 맞추면 가장 자연스럽습니다.

### 프로덕션용 빌드/실행
```bash
npm run build   # 정적 최적화 & 서버 번들 생성
npm run start   # 빌드 산출물 실행 (포트 3100)
npm run preview # build 후 결과를 3100번 포트에서 확인
```

### 백엔드(API) 서버 실행
```bash
cd branchup-backend
npm install
npm start        # 기본 포트 3000
```
- `.env` 또는 실행 명령어에서 `PORT`를 지정하면 다른 포트로 노출할 수 있습니다.

### 기타 스크립트
```bash
npm run lint    # ESLint 검사 (타입 오류 무시 설정: next.config.mjs 참고)
```

## 환경 변수
- `NEXT_PUBLIC_BACKEND_URL`: 진행도/레슨 API의 베이스 URL.
  - 로컬 개발 → `.env.local`에 `http://localhost:3000`
  - EC2/프로덕션 → `.env.production`에 `http://localhost:3000` (또는 실제 도메인)

## 핵심 구성 요소 안내
- `app/page.tsx`: 홈 화면 컨테이너. 브랜치 생성 트리거와 레슨 선택 상태를 관리합니다.
- `components/lesson-path.tsx`: 기본 레슨과 연구 브랜치 노드를 조합해 렌더링하며, 토글 버튼과 소개 모달을 제어합니다.
- `components/lesson-modal.tsx`: 문제 은행에서 5문제를 샘플링하여 자동 채점. `build-sentence` 유형은 선택한 타일 수가 정답 길이에 도달하면 즉시 평가합니다.
- `components/ui/branch-intro-modal.tsx`: 신규 코스 소개용 모달. 브랜치가 열릴 때 자동으로 등장합니다.
- `components/bottom-nav.tsx`: 하단 네비게이션과 AI 질문 전구 버튼을 관리하며, 선택된 탭 상태와 접근성 속성을 제공합니다.
- `hooks/use-mobile.ts`: 가로 폭 768px 미만 여부를 실시간으로 판단해 모바일 대응 UI를 구축할 수 있도록 도와줍니다.
- `hooks/use-toast.ts`: 단일 토스트 큐를 유지하면서 열고 닫는 상태를 중앙 집중 관리합니다.
- `components/ui/*`: shadcn/ui에서 가져온 컴포넌트 모음으로, Tailwind 테마(`app/globals.css`)와 함께 스타일 일관성을 유지합니다.

## 스타일 및 테마
- Tailwind CSS 4.1 기반 커스텀 테마를 사용하며, `app/globals.css`에서 색상/반경/애니메이션 토큰을 정의합니다.
- `tw-animate-css`와 커스텀 키프레임(`kf-` 접두사)을 활용해 브랜치 등장 애니메이션과 라인 글로우 효과를 구현했습니다.
- Next Themes(`components/theme-provider.tsx`)를 통해 다크 모드를 확장할 수 있습니다.

## 확장 포인트
- **레슨/브랜치 추가**: `components/lesson-path.tsx`의 `baseLessons`, `branchLessons` 배열에 노드를 추가하고, 적절한 `status`/`variant`를 지정합니다.
- **문제 은행 확장**: `components/lesson-modal.tsx`의 `QUESTION_BANK`에 항목을 추가하면 랜덤 출제에 자동으로 포함됩니다. `type`, `tiles`/`options`, `correct` 필드를 빠뜨리지 마세요.
- **XP/스테릭 로직 연동**: `app/page.tsx`에서 서버 진행도를 불러오고, 레슨 완료 시 `/lessons/complete` 엔드포인트로 동기화합니다.
- **토스트/알림 사용**: `hooks/use-toast.ts`와 `components/ui/toaster.tsx`를 사용해 학습 보상 안내 등을 손쉽게 표시할 수 있습니다.

## 추가 자료: dummy-windows-demo
`dummy-windows-demo/` 폴더에는 React + TypeScript로 작성된 별도 데모 앱이 포함되어 있습니다. 독립적으로 실행할 수 있으며, 더미 데이터로 다중 화면 네비게이션을 시연합니다.

```bash
cd dummy-windows-demo
npm install
npm start
```

---
궁금한 점이나 개선 아이디어가 있다면 이슈로 남겨 주세요. 즐거운 학습 경로 실험을 응원합니다!
