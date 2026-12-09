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



**The app scans the whole booklet to find answer boundaries, but it uses the first readable page to suggest the paper, marks, and word limit. You confirm the paper and the question details before grading.** Sociology, PSIR, and Anthropology are manual Optional selections. The automatic classifier has five paper labels: GS1, GS2, GS3, GS4, and Essay. [Upload and detection flow](ekalavya-frontend/src/pages/Evaluate.tsx:349) · [Classifier configuration](ekalavya-ocr/detection/question_classifier.py:40)

## 1. How it decides GS1–GS4, Essay, or Optional

The normal upload path uses **Azure Document Intelligence**, with `prebuilt-layout` as the default model. PDFs are converted to page images. Azure returns text, lines and their coordinates, paragraphs, tables, figures, and confidence. The backend builds the question inventory from all extracted pages. For paper and metadata detection, the frontend sends the **first page containing text**. That can be a cover page. The Python detector itself uses the first 3,000 characters of the supplied OCR text when no first-page text is provided. [OCR provider](ekalavya-backend/src/index.ts:275) · [OCR preview](ekalavya-backend/src/index.ts:1732) · [Detector](ekalavya-ocr/detection/question_classifier.py:136)

If trained transformer classifiers load, the detector takes their highest-scoring label for paper, directive, and subject independently. Each of those can fall back to rules. Under the **rule-based paper detector**, explicit GS labels are checked first, then explicit Essay cues such as `Write an essay`, `Essay:` or `125 marks`. Otherwise, it counts distinct keyword matches and picks the group with the most hits. Ties follow the table order. The fallback with zero hits is **GS2**. [Classifier precedence and paper rules](ekalavya-ocr/detection/question_classifier.py:115)

| Paper | Exact fallback keyword groups, after the explicit label checks |
|---|---|
| **GS1** | `gs1`, `gs 1`, `general studies 1`, `general studies i`, `history`, `geography`, `society` |
| **GS2** | `gs2`, `gs 2`, `general studies 2`, `general studies ii`, `governance`, `constitution`, `polity`, `international relations`, `direct benefit transfer`, `dbt`, `welfare`, `corruption`, `leakages`, `exclusion` |
| **GS3** | `gs3`, `gs 3`, `general studies 3`, `general studies iii`, `economy`, `technology`, `environment`, `security` |
| **GS4** | `gs4`, `gs 4`, `general studies 4`, `general studies iv`, `ethics`, `integrity`, `case study` |
| **Essay** | `essay`, `write an essay`, `125 marks`, `250 marks`, `philosophical` |
| **Sociology, PSIR, Anthropology** | Choose **Optional** and enter the subject. The frontend submits the subject name, such as `PSIR Optional`. |

Two details matter here. The detector classifies the **supplied page text**, including any answer text on it, so terms from the answer can influence the suggestion. The booklet flow has **one confirmed paper for the entire upload**, with separate question text, marks, and word limits for each selected question. It does not perform paper classification for each question independently. The rule-only confidence is a fixed **0.85** when prompt extraction succeeds. With models loaded, the code uses **0.70 + 0.09 per agreement** with the three rule results. An empty extracted prompt sets confidence to **0**. The frontend does not use that confidence as a cutoff when applying booklet suggestions. [Detector confidence](ekalavya-ocr/detection/question_classifier.py:136) · [Booklet settings](ekalavya-frontend/src/pages/Evaluate.tsx:394) · [Grading context](ekalavya-backend/src/index.ts:552)

## 2. How it finds questions and separates their answers

There are **two separate operations**. One finds **where an answer starts and ends** in the booklet. The other tries to recover the **actual words of the question**.

### Finding the answer boundaries

The backend walks OCR lines in page order, starting in **Q1**. It keeps appending lines to the current answer across page breaks until it sees a new question marker.

| OCR signal | What the backend does |
|---|---|
| `Q2`, `Q.2`, `Question 2`, `Q no. 2`, `Ans 2`, `Answer 2` | Starts a new segment if the number changes and is **1–30**. An answer number can establish a boundary even when the printed prompt is missing. |
| `0.` or `O.` followed by a question cue | Treats it as a likely OCR misread of `Q.` and starts the next sequential question. |
| `2.` or `2)` plus a question cue | Can start a new segment. Cues include directive words such as `discuss`, `examine`, `explain`, `justify`, question phrases such as `what is`, and metadata such as `marks`, `10m`, `15m`, `20m`, or a number followed by `words`. |
| `2.` or `2)` without a question cue | Usually stays in the answer as a numbered list item. There is a fallback for the **first OCR line of a later page**, in the **top 22%** when coordinates are available, with the next sequential number, **more than 25 characters** after the marker, and no immediately preceding numbered-list line. That split is flagged ambiguous. |
| No clear split | Returns one aggregate **Q1** across the readable pages. A single Q1 row can therefore be a fallback. |

A question can span multiple pages, and two answers can share one page. On shared pages, the backend uses line coordinates to crop the image supplied for grading. It skips the image when it cannot confidently separate the neighboring answers geometrically. One limitation is that a numbered answer bullet containing a directive or marks cue can satisfy the same rule as a new question. [Boundary parser](ekalavya-backend/src/engine/DocumentProcessor.ts:132) · [Segmentation](ekalavya-backend/src/engine/DocumentProcessor.ts:196) · [Image cropping](ekalavya-backend/src/index.ts:461)

### Recovering the actual question text

- **Booklet inventory:** For a split segment, the backend checks its **first line** after removing the question number. It uses that line as the question if it starts with a recognized directive such as `Discuss`, `Critically Examine`, `Compare`, `What`, `How`, or `Why`. The aggregate Q1 fallback scans for the first matching line. This inventory rule can miss statement-first prompts and capture only the first line of a multi-line question. [Inventory question text](ekalavya-backend/src/engine/DocumentProcessor.ts:259)
- **First-page extractor:** The Python extractor removes common writing-margin and scanner text, looks for a numbered start in the **first eight non-empty lines**, then reads up to **16 lines** from that start. It requires a directive cue, a candidate of at least **15 characters**, and an ending it recognizes, such as a question mark, `with examples`, or a command ending in punctuation. It can keep contiguous labelled or explicit follow-on demands. It returns empty if it finds no qualifying candidate or exceeds **1,800 characters**. A bare Essay title can therefore be missed even when the paper is correctly suggested as Essay. [Question extraction rules](ekalavya-ocr/detection/question_extraction.py:4)
- **What the form uses:** The inventory’s extracted question text wins when present. If it is blank, the **first row** can use the Python-extracted prompt or the current question field. Later rows with missing text need manual entry. The selectable booklet path routes answers by **question number**. The older single-question path tries a number in the confirmed question text, then falls back to keyword overlap with the detected segments. [Form population](ekalavya-frontend/src/pages/Evaluate.tsx:394) · [Answer routing](ekalavya-backend/src/index.ts:507) · [Single-question matching](ekalavya-backend/src/engine/DocumentProcessor.ts:395)

## 3. Exactly how it guesses marks and word limits

| Situation | Current behavior |
|---|---|
| OCR text contains marks | Looks for `N marks`, `(N marks)`, `worth N`, or `carries N`, in that pattern order. It takes the **largest number** matched by the first pattern that gets a hit. |
| OCR text contains a word limit | Looks for `N words`, `in N words`, `within N words`, or `not exceeding N`, in that pattern order. It takes the **first match** from the first successful pattern. |
| Marks missing, a word limit appears | **250 words or more → 15 marks**. Otherwise **10 marks**. |
| Word limit missing, marks appear | **15 marks or more → 250 words**. Otherwise **150 words**. |
| Neither appears | The Python detector returns **10 marks and 150 words**. |
| First row in the booklet inventory | Uses the first-page metadata estimates when positive integers are returned. Those estimates can be fallbacks. The frontend treats them the same way as extracted numbers. |
| Later rows in the booklet inventory | Uses **Q1–Q10 → 10 marks / 150 words** and **Q11 onward → 15 marks / 250 words**. If the paper is Essay, those rows default to **125 marks / 1,000 words**. There is no later-row parser for printed marks or word limits. |
| Manual paper and marks selections | Selecting Essay sets **125 / 1,000**. Marks buttons set **10 → 150**, **15 → 250**, **20 → 250**, **25 → 300**, and **125 → 1,000**. The Essay **100-mark** button changes marks and keeps the current word limit. |

**The biggest marks-detection limitation is that the regexes scan the page text, not an individually identified question.** If the first page contains `Maximum Marks: 250` and `10 marks`, the detector can pick up the paper total or another question’s marks depending on the text pattern. If the page says `125 marks` and has no word limit, Python suggests **250 words**, which can override the first Essay row’s **1,000-word** default. Likewise, an Optional Q11 can receive **15 / 250** from its number alone. The confirmed inputs used for grading allow integer marks **1–250** and integer word limits **1–5,000**. [Metadata extraction](ekalavya-ocr/detection/question_classifier.py:355) · [Inventory defaults](ekalavya-frontend/src/pages/Evaluate.tsx:394) · [Manual presets](ekalavya-frontend/src/pages/Evaluate.tsx:156) · [Backend validation](ekalavya-backend/src/schemas/evaluation-settings.ts:4)

## 4. How it labels introduction, body, conclusion, and way forward

After routing the answer, the backend builds a layout profile using **Azure paragraphs when available**, otherwise OCR blocks. It assigns roles in this order. The order matters when a line matches multiple rules.

| Role | Exact detection logic |
|---|---|
| **Question header** | The normalized block matches the confirmed question, or contains its first 30 normalized characters when the question is longer than 20 characters. |
| **Margin note** | The short text is under **40 characters** and its bounding box lies in the far-left band, ending before **140 on a 0–1,000 scale**. |
| **Heading** | Azure labels it `sectionHeading` or `title`, or the text passes a short-heading pattern: initial capital or digit, at most **seven words**, no sentence punctuation or newline other than an optional final colon, and no leading numbered-list marker. |
| **Bullet** | Starts with `-`, `•`, `*`, a one- or two-digit list marker such as `2.`, or a parenthesized marker such as `(a)`, followed by whitespace. |
| **Conclusion / way forward** | Starts with `Conclusion`, `Way Forward`, `In Conclusion`, `Thus`, or `Therefore`, and has passed the earlier checks. There is one `conclusion` role for both. |
| **Introduction** | The first substantive unit on the first routed page that falls through the earlier checks. It can be an unlabelled paragraph. |
| **Body** | The default for other text. |
| **Diagram** | An Azure-detected figure, with its caption if available. Tables are counted separately. |

If the last readable page has no `conclusion` zone, the backend relabels its **last body paragraph or bullet** as a conclusion. A standalone `Way Forward` heading can also be labelled `heading` because the heading check comes first. These labels describe layout. Gemini separately reads the routed transcript and any attached target images to assess whether the opening frames the answer, the body addresses the question, and the ending actually synthesizes the argument or offers a relevant way forward. The prompt receives summary signals such as bullets, headings, figure and table counts, and words per page. It does **not** receive the individual intro/body/conclusion labels in that layout summary. On shared pages, the code narrows the text blocks but can retain whole-page Azure paragraphs, tables, and figures, so the summary can pick up layout from a neighboring answer. [Layout role rules](ekalavya-backend/src/engine/DocumentProcessor.ts:518) · [Shared-page layout input](ekalavya-backend/src/index.ts:555) · [Gemini grading inputs](ekalavya-backend/src/providers/GeminiProviderImpl.ts:548)

## 5. What happens after you confirm

- **The backend analyzes the confirmed prompt again.** It prioritizes compound directives such as `Critically Examine`, then ordinary directives. It defaults to **Reflective Thesis** for Essay and **Discuss** otherwise. It splits demands at question marks, semicolons, line breaks, and `and` followed by a fresh directive, with a comma-splitting fallback. It adds implicit expectations where triggered, such as counterarguments for critical prompts, implementation bottlenecks for policy questions, and constitutional or judicial grounding for relevant GS2 questions. This stage also identifies a subject **within** the confirmed paper for retrieval and grading guidance. [Question deconstruction](ekalavya-backend/src/engine/QuestionDeconstructor.ts:6)
- **GS4 theory and case study use the same weights.** Within GS4, the case-study profile looks for cues such as `you are`, `district magistrate`, `collector`, `case`, `dilemma`, or `options`. The grading prompt then looks for stakeholders, competing values, realistic options, a justified decision, implementation, and moral justification as applicable to the subquestions. It has no fixed marks split across those subquestions unless the question specifies one. [GS4 profile](ekalavya-backend/src/engine/PaperRubrics.ts:66) · [Grading prompt](ekalavya-backend/src/providers/GeminiProviderImpl.ts:476)
- **Readability and boundary checks run before grading.** In the booklet flow, an answer needs **at least 15 letters or digits** after filtering page markers, common boilerplate, number-only lines, and a matching question line. Duplicate segments for the same number or a span longer than `max(6, ceil(wordLimit / 80) + 2)` pages can block grading for that item. Ambiguous splits and segment confidence below **0.65** can require review. Missing or failed pages within an answer span can make it incomplete. [Readability filter](ekalavya-backend/src/engine/DocumentProcessor.ts:6) · [Segment review rules](ekalavya-backend/src/engine/DocumentProcessor.ts:304) · [Grading checks](ekalavya-backend/src/index.ts:518)
- **The reported word count is computed from OCR.** It counts whitespace-separated tokens in the routed transcript after removing page and blank-page markers. A question line left in that transcript can count toward the total. The report uses `OVER_LIMIT` when the count exceeds the confirmed limit, `WITHIN_LIMIT` for a positive count at or below it, and `UNKNOWN` for zero. The scoring engine separately applies its severe under-length and spillover rules. [Report word count](ekalavya-backend/src/engine/EvaluationQuality.ts:25) · [Scoring caps](ekalavya-backend/src/engine/DeterministicScorer.ts:345)
- **Marks are awarded for the answer using the confirmed rubric.** There are no marks for the scanner successfully identifying a question number, introduction, or heading. Whether the answer satisfies the question earns credit under `questionDemand` and related criteria. The confirmed maximum marks is the denominator, and the final awarded score comes from the weighted rubric. [Rubric weights](ekalavya-backend/src/engine/PaperRubrics.ts:4) · [Final score calculation](ekalavya-backend/src/engine/DeterministicScorer.ts:105)

This is the behavior in the current workspace code. I did not test a live upload or verify which optional classifier checkpoints are loaded on the deployment.