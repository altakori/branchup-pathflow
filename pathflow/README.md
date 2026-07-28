<div align="center">
  <img src="../docs/images/pathflow-hero.jpg" alt="PATHFLOW — 당신의 ‘왜?’가 새로운 커리큘럼이 되도록" width="100%" />

  <h1>PATHFLOW</h1>
  <h3>당신의 ‘왜?’가 새로운 커리큘럼이 되도록</h3>
  <p><strong>흐름은 자유롭게, 학습은 체계적으로.</strong></p>
</div>

## 개요

PATHFLOW는 학습자의 **목표·관심사·질문·오답**에 반응해 다음 학습 단계를 구성하는 AI 언어 학습 서비스 콘셉트입니다. 획일적인 순서와 맥락이 끊기는 일회성 LLM 답변 사이에서, 체계적인 경로(**Path**)와 자유로운 탐색(**Flow**)을 함께 제공하는 것을 목표로 합니다.

## 제품 원칙

1. **개인화된 학습 경로** — 레벨·문법·테마를 바탕으로 학습자에게 필요한 다음 단계를 제시합니다.
2. **대화와 학습의 연결** — AI 코치와 나눈 질문을 별도 대화로 흘려보내지 않고 커리큘럼에 반영합니다.
3. **오답 기반 적응** — 실수를 실패가 아닌 다음 학습의 이정표로 사용합니다.
4. **검증 가능한 콘텐츠 운영** — 관심사 분석, AI 생성, 검증으로 이어지는 품질 관리 흐름을 전제로 합니다.

<img src="../docs/images/user-workflow-overview.jpg" alt="PATHFLOW 사용자 워크플로우" width="100%" />

## 이 디렉터리에 관하여

이 폴더는 원본 PATHFLOW 프로젝트를 포트폴리오용으로 정리한 **문서 중심 스냅샷**입니다. 원본 프로젝트는 다음과 같은 구조로 설계되었습니다.

```text
pathflow/
├── frontend/   # Vite + React + TypeScript 클라이언트
└── backend/    # FastAPI/ASGI 스타일 API 및 서비스 계층
```

현재 공개 스냅샷에는 원본 구현 전체가 포함되어 있지 않습니다. 실행 가능한 학습 경로 프로토타입은 [`../branchup/`](../branchup/)에서 확인할 수 있으며, 전체 제품 소개와 발표 시각 자료는 [저장소 메인 README](../README.md)에 정리되어 있습니다.

## 발표 기반 핵심 화면

<table>
  <tr>
    <td width="50%"><img src="../docs/images/personal-learning-route.jpg" alt="개인화 학습 루트" /></td>
    <td width="50%"><img src="../docs/images/ai-coach.jpg" alt="AI 코치" /></td>
  </tr>
  <tr>
    <td><strong>실시간 학습 루트</strong><br/>학습자의 현재 상태에 따라 다음 경로를 구성합니다.</td>
    <td><strong>자유로운 AI 코칭</strong><br/>질문과 평가를 학습 흐름 안에서 연결합니다.</td>
  </tr>
</table>

<img src="../docs/images/quality-pipeline.jpg" alt="PATHFLOW 콘텐츠 품질 관리 흐름" width="100%" />

---

> Presentation source: Data Venture 2025-2 final presentation. Images in this README were selected from the user-provided final deck and sanitized for portfolio presentation. The repository does not grant reuse rights to the original deck or its assets.
