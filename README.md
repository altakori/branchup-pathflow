<div align="center">
  <img src="docs/images/pathflow-hero.jpg" alt="PATHFLOW — Let your ‘why?’ become a new curriculum" width="100%" />

  <h1>PATHFLOW</h1>
  <h3>Let your ‘why?’ become a new curriculum</h3>
  <p><strong>Keep the flow flexible, and learning structured.</strong></p>
  <p>An AI language-learning experience that designs the next learning path in response to interests, questions, and mistakes</p>
  <p><em>PATHFLOW is a product concept; the runnable code in this repository is the BranchUp frontend prototype.</em></p>

  <p>
    <img alt="AI" src="https://img.shields.io/badge/AI-Personalized_Learning-6C3BF5?style=flat-square" />
    <img alt="EdTech" src="https://img.shields.io/badge/EdTech-Dynamic_Curriculum-A855F7?style=flat-square" />
    <img alt="BranchUp Prototype: Next.js 16" src="https://img.shields.io/badge/BranchUp_Prototype-Next.js_16-111111?style=flat-square&logo=nextdotjs" />
    <img alt="TypeScript" src="https://img.shields.io/badge/Language-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  </p>
</div>

---

## Service Overview

Traditional language learning often presents the same sequence to every learner or gets stuck in one-off answers with no continuing context. **PATHFLOW** connects a learner’s goals, interests, questions, and mistakes into a single learning flow, suggesting the next step needed at each moment.

> **PATH** — A structured learning path tailored to level and goals<br>
> **FLOW** — A learning experience that expands freely through conversations with an AI coach

Combining these elements to narrow the gap between a fixed curriculum and free-form conversation is the core of PATHFLOW.

## Core Experience

<table>
  <tr>
    <td width="50%">
      <img src="docs/images/personal-learning-route.jpg" alt="A personalized learning route generated in real time" />
    </td>
    <td width="50%">
      <img src="docs/images/ai-coach.jpg" alt="Flexible learning through conversations with an AI coach" />
    </td>
  </tr>
  <tr>
    <td><strong>01. Your Learning Route</strong><br/>Build a living, dynamic curriculum from goals, level, and interests.</td>
    <td><strong>02. Conversational AI Coach</strong><br/>Connect questions and anticipated questions to the learning path to maintain the flow of exploration.</td>
  </tr>
</table>

### 03. From Generation to Validation

<img src="docs/images/quality-pipeline.jpg" alt="Quality-management flow from analyzing user interests to generating AI content and staff validation" width="100%" />

The quality-management flow proposed in the presentation has three stages: **analyzing user interests → generating AI content → validation**. Rather than stopping at content generation, the design also includes an operational structure for checking learning context and tone.

## Personalization Design

<img src="docs/images/nearest-neighbor.jpg" alt="A Nearest Neighbor-based concept for exploring interests using level, grammar, and themes" width="100%" />

The PATHFLOW product concept combines level, grammar, and theme signals to find interests close to each learner, then uses them to generate the next content and learning path. This repository is a portfolio snapshot, so the algorithm diagram above represents the **personalization design concept proposed in the final presentation**.

## User Flow

<img src="docs/images/user-workflow-overview.jpg" alt="User flow for generating a personalized AI-based learning route" width="100%" />

<table>
  <tr>
    <td width="33%"><img src="docs/images/workflow-onboarding.jpg" alt="Onboarding" /></td>
    <td width="33%"><img src="docs/images/workflow-ai-coach.jpg" alt="AI coach" /></td>
    <td width="33%"><img src="docs/images/workflow-live-curriculum.jpg" alt="Live curriculum" /></td>
  </tr>
  <tr>
    <td><strong>1. Onboarding</strong><br/>Enter a goal to build the first learning path.</td>
    <td><strong>2. AI Coach</strong><br/>Connect conversation and assessment as one learning experience.</td>
    <td><strong>3. Live Curriculum</strong><br/>Turn questions and mistakes into milestones for the next lesson.</td>
  </tr>
</table>

## Repository Layout

| Path | Description | Status |
| --- | --- | --- |
| [`branchup/`](branchup/) | A Next.js prototype implementing a mobile-first learning path, dynamic branches, and lesson quizzes | Runnable |
| [`pathflow/`](pathflow/) | A portfolio record organizing the PATHFLOW product concept and original project structure | Documentation-focused snapshot |

> This repository is a sanitized snapshot prepared for portfolio publication. It does not include secrets, environment files, data, model weights, or generated artifacts from the original repository.

## Running the BranchUp Prototype

```bash
cd branchup
npm install
npm run dev
```

Open `http://localhost:3100` in a browser. A 390–420px mobile viewport is recommended for review.

To verify a production build:

```bash
npm run build
```

See [`branchup/README.md`](branchup/README.md) for detailed features and project structure.

---

<div align="center">
  <strong>PATHFLOW</strong><br/>
  Designing a new path for language learning between structured education and free exploration.
</div>
