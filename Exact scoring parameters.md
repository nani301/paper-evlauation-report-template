**The current code uses four scoring rubrics.** GS1, GS2, and GS3 share one set of weights. GS4 uses the Ethics rubric for both theory and case studies. Essay has its own rubric. Sociology, PSIR, and Anthropology all use the same Optional weights, with the selected subject name passed to the evaluator for discipline-specific feedback. These are the app’s coaching weights. [Rubric source](ekalavya-backend/src/engine/PaperRubrics.ts:4)

## Exact scoring parameters

The table uses the exact `parameterEvaluations` keys. A dash means the key is absent from that rubric. Each column totals **100%**.

| Parameter key | GS1, GS2, GS3 | GS4 Ethics | Essay | Optional |
|---|---:|---:|---:|---:|
| `questionDemand` | 25% | 15% | 15% | 20% |
| `contentKnowledge` | 25% | — | — | — |
| `analyticalDepth` | 15% | — | 15% | 15% |
| `multiDimensionality` | 10% | — | 12.5% | — |
| `examplesAndData` | 10% | 7.5% | 10% | 15% |
| `structureOrganization` | 7.5% | 7.5% | 12.5% | 10% |
| `conclusionAndWayForward` | 5% | 5% | — | 5% |
| `presentationAndMechanics` | 2.5% | — | — | — |
| `ethicalReasoning` | — | 15% | — | — |
| `practicalDecisionMaking` | — | 15% | — | — |
| `ethicalPrinciples` | — | 10% | — | — |
| `stakeholderAnalysis` | — | 10% | — | — |
| `administrativeValues` | — | 10% | — | — |
| `consequenceAnalysis` | — | 5% | — | — |
| `thesisAndDirection` | — | — | 12.5% | — |
| `originality` | — | — | 7.5% | — |
| `balanceAndNuance` | — | — | 5% | — |
| `languageAndExpression` | — | — | 5% | — |
| `introductionAndConclusion` | — | — | 5% | — |
| `theoreticalFrameworks` | — | — | — | 20% |
| `disciplinaryRigor` | — | — | — | 10% |
| `syllabusLinkages` | — | — | — | 5% |
| **Number of parameters** | **8** | **10** | **10** | **8** |

## What the evaluator looks for in each paper

| Paper | Paper-specific guidance |
|---|---|
| **GS1 Geography** | Spatial distribution and regional examples, physical-process causality, and disaster or resource linkages. A labelled India or world map or spatial cross-section can add value. |
| **GS1 History and Indian Society** | Specific periods or reformers, sociological dimensions and data, and continuity versus change. A timeline or regional comparison table can help when comparing phases or movements. |
| **GS2 Polity, Governance and Social Justice** | Constitutional Articles, Supreme Court judgments, committee reports such as 2nd ARC, Sarkaria and Punchhi, plus scheme outcomes and limitations. A mechanism flowchart can help explain multi-tier governance. |
| **GS2 International Relations** | Strategic interests and treaties, regional balance and risks, and a pragmatic diplomatic way forward. A corridor or chokepoint map or a bilateral comparison table can add value. |
| **GS3 Environment, Economy, Technology and Security** | Implementation bottlenecks and trade-offs, technology or institutional reform pathways, and indicators from the Economic Survey, RBI or NITI Aayog where relevant. The Environment profile shares this checklist. Causal flowcharts or hub-and-spoke diagrams can clarify multi-step mechanisms. |
| **GS4 Ethics theory** | Conceptual application, coherent moral justification, relevant examples, and constitutional or administrative values. Concept-to-example schematics or subheadings can help where they clarify the answer. The theory prompt waives the case-study action-plan expectation. |
| **GS4 Ethics case study** | Each explicit subquestion, facts and role constraints, stakeholder interests and vulnerabilities, competing values, legal and administrative constraints, realistic options and second-order effects, justified choice, immediate through systemic implementation, safeguards, accountability, communication, empathy, and contingency or monitoring. A stakeholder-versus-value matrix can clarify trade-offs. |
| **Essay** | Topic interpretation, sustained thesis, introduction, argument arc, paragraph progression and transitions, connected dimensions, integrated evidence, counter-perspectives, originality, reflective depth, clear expression, and a conclusion that resolves the central premise. The prompt favors organic paragraph flow and assesses language using reliable OCR evidence. |
| **Sociology Optional** | The shared Optional rubric, with `Sociology Optional` supplied as the discipline. |
| **PSIR Optional** | The shared Optional rubric, with `PSIR Optional` supplied as the discipline. |
| **Anthropology Optional** | The shared Optional rubric, with `Anthropology Optional` supplied as the discipline. |

For all three optionals, the prompt asks for the exact disciplinary demand, syllabus location, command word, concepts and theories, relevant scholars or models, technical accuracy, disciplinary methods, evidence and case material, debates and counterarguments, interdisciplinary links **within the syllabus**, academic structure, and synthesis. The guidance also calls for precise terminology, critique, and contemporary empirical links. The app has no hard-coded subject-specific scoring keys, prescribed scholar lists, or Paper I versus Paper II weight splits for these three subjects. The frontend requires an optional subject name before submission. [Adaptive rubric and prompt](ekalavya-backend/src/engine/PaperRubrics.ts:42) · [Paper-specific analysis](ekalavya-backend/src/engine/PaperSpecificAnalysis.ts:17) · [Optional subject submission](ekalavya-frontend/src/pages/Evaluate.tsx:111)

Essay, Optional, and GS4 case studies also get a `paperSpecificAnalysis` feedback section. Each entry contains a criterion, status, what worked, the gap, how to improve, and an exam-ready example. The prompt normally asks for **8–11 sections for a complete Essay** and **8–12 for a lengthy Ethics case**, plus a next-attempt blueprint. [Analysis schema and instructions](ekalavya-backend/src/engine/PaperSpecificAnalysis.ts:3)

## How marks are calculated

- **Confirmed inputs** are the paper, question, maximum marks, and word limit. The backend accepts whole-number maximum marks from **1–250** and word limits from **1–5,000**. The question analyzer uses the confirmed word limit and aims for about **3 focused dimensions at 1–10 marks**, **4 at 11–15**, and **5 or more at 16+**. [Settings schema](ekalavya-backend/src/schemas/evaluation-settings.ts:4) · [Depth guidance](ekalavya-backend/src/engine/QuestionDeconstructor.ts:193)
- **Each criterion** is requested out of **10**, with `score`, `maxScore`, `strengths`, `criticalGaps`, and `directEvidence`. The server uses the returned `maxScore` as the denominator. **Raw marks = confirmed maximum marks × Σ(weight × clamped score ÷ criterion maxScore).** The final total is rounded to the nearest **0.5 mark**. Missing required keys make the result provisional and their weights stay in place. Only exact keys from the selected rubric contribute marks. [Evaluation schema](ekalavya-backend/src/schemas/evaluation.ts:14) · [Scorer](ekalavya-backend/src/engine/DeterministicScorer.ts:105)
- **Coaching bands** are **Below Average** below 35%, **Average** from 35% to below 45%, **Good** from 45% through 55%, and **Topper Level** above 55%. A provisional result displays **Review required**. [Performance bands](ekalavya-backend/src/engine/DeterministicScorer.ts:176)

### Exact score caps

Caps below are expressed **out of 10**. A key affects marks only if it belongs to the selected rubric.

| Trigger | Criterion caps |
|---|---|
| Incomplete script or detected missing conclusion | Conclusion **1.5**, `structureOrganization` **4.5** |
| Explicit omission with effective subpart coverage **≤50%** | `questionDemand` **3.5**, `contentKnowledge` **4.5**, `analyticalDepth` **4.0**, `multiDimensionality` **3.5** |
| Explicit omission with effective subpart coverage **>50% and <85%** | `questionDemand` **4.5**, `contentKnowledge` **5.5**, `analyticalDepth` **5.0**, `multiDimensionality` **4.5** |
| Positive word count **<45%** of a confirmed limit of **at least 100 words** | `questionDemand` **3.5**, `contentKnowledge` **4.0**, `analyticalDepth` **3.5**, `multiDimensionality` **3.5**, `examplesAndData` **4.0**, `structureOrganization` **4.0**, conclusion **2.0** |
| Directive marked `NON_COMPLIANT` | `questionDemand` **4.0**, `analyticalDepth` **4.0** |
| Directive marked `PARTIAL` for critically, examine, evaluate, or assess, with a text audit that finds no counterargument signal | `analyticalDepth` **5.0** |
| GS, Ethics or Optional answer **>150%** of a confirmed limit of **at least 100 words** | `structureOrganization` and `presentationAndMechanics` **4.5** each, tightening to **3.5** above 200% |
| Same papers **>200%** of the limit with off-topic spillover, or **>220%** regardless | Additional caps of `questionDemand` **4.5** and `examplesAndData` **5.0** |

The conclusion key is `introductionAndConclusion` for Essay and `conclusionAndWayForward` for the other rubrics. The scorer also applies a **pre-rounding overall ceiling**, in this priority order, of **4.0/10** for severe under-length, **4.25/10** for an incomplete answer with an explicit omission, or **5.0/10** for extreme spillover. The incomplete-answer feedback string says **4.5/10**, while the executable ceiling is **4.25/10**. [Calibration code](ekalavya-backend/src/engine/DeterministicScorer.ts:249)

This is verified against the current workspace code. Live deployment and historical saved reports were outside this check.