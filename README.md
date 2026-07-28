<div align="center">
  <img src="docs/images/pathflow-hero.jpg" alt="PATHFLOW — 당신의 ‘왜?’가 새로운 커리큘럼이 되도록" width="100%" />

  <h1>PATHFLOW</h1>
  <h3>당신의 ‘왜?’가 새로운 커리큘럼이 되도록</h3>
  <p><strong>흐름은 자유롭게, 학습은 체계적으로.</strong></p>
  <p>관심사·질문·오답에 반응해 다음 학습 경로를 설계하는 AI 언어 학습 경험</p>
  <p><em>PATHFLOW는 제품 콘셉트이며, 이 저장소에서 실행 가능한 코드는 BranchUp 프런트엔드 프로토타입입니다.</em></p>

  <p>
    <img alt="AI" src="https://img.shields.io/badge/AI-Personalized_Learning-6C3BF5?style=flat-square" />
    <img alt="EdTech" src="https://img.shields.io/badge/EdTech-Dynamic_Curriculum-A855F7?style=flat-square" />
    <img alt="BranchUp Prototype: Next.js 16" src="https://img.shields.io/badge/BranchUp_Prototype-Next.js_16-111111?style=flat-square&logo=nextdotjs" />
    <img alt="TypeScript" src="https://img.shields.io/badge/Language-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  </p>
</div>

---

## 서비스 소개

기존 언어 학습은 모든 학습자에게 같은 순서를 제시하거나, 맥락이 이어지지 않는 일회성 답변에 머무르기 쉽습니다. **PATHFLOW**는 학습자의 목표와 관심사, 질문, 실수를 하나의 학습 흐름으로 연결해 매 순간 필요한 다음 단계를 제안합니다.

> **PATH** — 레벨과 목표에 맞춘 체계적인 학습 경로<br>
> **FLOW** — AI 코치와 대화하며 자유롭게 확장되는 학습 경험

두 요소를 결합해 정해진 커리큘럼과 자유로운 대화 사이의 간극을 줄이는 것이 PATHFLOW의 핵심입니다.

## 핵심 경험

<table>
  <tr>
    <td width="50%">
      <img src="docs/images/personal-learning-route.jpg" alt="실시간 생성되는 나만의 학습 루트" />
    </td>
    <td width="50%">
      <img src="docs/images/ai-coach.jpg" alt="AI 코치와 대화하며 자유로운 학습" />
    </td>
  </tr>
  <tr>
    <td><strong>01. 나만의 학습 루트</strong><br/>목표·레벨·관심사를 바탕으로 살아 있는 동적 커리큘럼을 구성합니다.</td>
    <td><strong>02. 대화형 AI 코치</strong><br/>질문과 예상 질문을 학습 경로에 연결해 탐색의 흐름을 유지합니다.</td>
  </tr>
</table>

### 03. 생성에서 검증까지

<img src="docs/images/quality-pipeline.jpg" alt="사용자 관심사 분석, AI 콘텐츠 생성, 직원 검증으로 이어지는 품질 관리 흐름" width="100%" />

발표 자료에서 제안한 품질 관리 흐름은 **사용자 관심사 분석 → AI 콘텐츠 생성 → 검증**의 세 단계입니다. 단순히 콘텐츠를 생성하는 데서 끝나지 않고, 학습 맥락과 톤을 점검하는 운영 구조를 함께 설계했습니다.

## 개인화 설계

<img src="docs/images/nearest-neighbor.jpg" alt="레벨, 문법, 테마를 활용한 Nearest Neighbor 기반 관심사 탐색 개념" width="100%" />

PATHFLOW의 제품 콘셉트는 레벨·문법·테마 신호를 조합해 학습자에게 가까운 관심사를 찾고, 이를 다음 콘텐츠와 학습 경로 생성에 활용합니다. 이 저장소는 포트폴리오용 정리본이므로, 위 알고리즘 도식은 **최종 발표에서 제안한 개인화 설계 개념**을 나타냅니다.

## 사용자 흐름

<img src="docs/images/user-workflow-overview.jpg" alt="AI 기반 나만의 학습 루트 생성 사용자 흐름" width="100%" />

<table>
  <tr>
    <td width="33%"><img src="docs/images/workflow-onboarding.jpg" alt="온보딩" /></td>
    <td width="33%"><img src="docs/images/workflow-ai-coach.jpg" alt="AI 코치" /></td>
    <td width="33%"><img src="docs/images/workflow-live-curriculum.jpg" alt="실시간 커리큘럼" /></td>
  </tr>
  <tr>
    <td><strong>1. 온보딩</strong><br/>목표를 입력하면 첫 학습 경로를 구성합니다.</td>
    <td><strong>2. AI 코치</strong><br/>대화와 평가를 하나의 학습 경험으로 연결합니다.</td>
    <td><strong>3. 실시간 커리큘럼</strong><br/>질문과 오답을 다음 학습의 이정표로 반영합니다.</td>
  </tr>
</table>

## 저장소 구성

| 경로 | 내용 | 상태 |
| --- | --- | --- |
| [`branchup/`](branchup/) | 모바일 중심 학습 경로, 동적 브랜치, 레슨 퀴즈를 구현한 Next.js 프로토타입 | 실행 가능 |
| [`pathflow/`](pathflow/) | PATHFLOW 제품 콘셉트와 원본 프로젝트 구조를 정리한 포트폴리오 기록 | 문서 중심 스냅샷 |

> 이 저장소는 포트폴리오 공개를 위해 정리한 sanitized snapshot입니다. 원본 저장소의 비밀정보, 환경 파일, 데이터, 모델 가중치, 생성 산출물 등은 포함하지 않습니다.

## BranchUp 프로토타입 실행

```bash
cd branchup
npm install
npm run dev
```

브라우저에서 `http://localhost:3100`을 열고 390–420px 모바일 뷰포트로 확인하는 것을 권장합니다.

프로덕션 빌드 확인:

```bash
npm run build
```

세부 기능과 프로젝트 구조는 [`branchup/README.md`](branchup/README.md)를 참고하세요.

---

<div align="center">
  <strong>PATHFLOW</strong><br/>
  체계적인 교육과 자유로운 탐색 사이에서, 새로운 언어 학습의 길을 설계합니다.
</div>
