# Ekalavya · GS-II Examiner & Feedback Template
v1.0 | Mentor / evaluator / application specification

**Purpose:** Judge a verified answer against the actual question, explain what earned credit, and give the student a repair they can apply in another answer. This is an auditable Ekalavya practice standard. It does not claim access to UPSC's internal GS-II marking scheme.

## 1. Intake: make sure you are grading the right thing
Bind `source_type + exam_year + paper + official_question_no + prompt_version`, plus marks, word limit, answer medium, verified page/region IDs, transcript version and rubric version. Lock the current request and only accept a result that matches it. Custom/booklet numbering is not an official question identity. For a shared page, record separate regions. Validate continuation pages, corrected crops, cancelled text and any readable diagram/table against the actual scan; never infer them from OCR alone. Hide name, rank, institute and earlier marks.

| Input condition | Examiner action |
|---|---|
| Readable answer tied to correct prompt | Continue and anchor findings to scan spans. |
| Confirmed blank for a required question | Record a blank as a zero only under the approved practice rules. |
| Missing page, wrong question, uncertain boundary or grade-changing illegibility | Use Review Needed and withhold marks; record precise correction needed. Never score upload error as zero. |
| Material factual dispute or changed law/as-of date unresolved | Credit clear evidence, flag disputed row and withhold affected numeric result pending review. |
| Guide not approved, candidate text only partly visible, or subject reviewer unavailable | Feedback only on confirmed portions; no paper total. |

One Ekalavya regression already matters: a shared page can contain the end of booklet Q7 (DBT) and start of booklet Q8 (mobile governance). Neither is automatically official 2025 Q7, and the official 2022 DBT item is labeled Q8. Assign regions before counting words and never blend two answers.

## 2. Lock an independent question guide before reading answers
For every material demand save **prompt clause → required demonstration → boundary → acceptable alternative → common partial → source and as-of date → score weight if approved**. Confirm whether a noun phrase is a demand, a framing condition or just background.

- **Explicit demands** are required. **Reasonable implications** can demonstrate understanding. **Optional enrichment** (case, statistic, diagram, committee, quote, way forward) cannot become a hidden gate.
- If the question wants a legal principle, permit a correctly explained rule without a case name unless a named case or citation is required. If it explicitly wants an illustration, credit a verified equivalent example; never demand only the model answer's version.
- Set row-specific low, middle and strong anchors from original or consented examples. Distinguish proof from a list. Separate opening, readability or conclusion only when they represent unique examinable work; do not allocate cosmetic marks by default.
- Keep legal and current-affairs evidence tied to the time and jurisdiction in the question. Post-exam updates can be useful coaching notes after a grade; they do not rewrite the historical guide.
- Source hierarchy: Constitution/statute/rules or Gazette for legal text; original judgment and status for holdings; Parliament/CAG/ministry/department and credible study for policy implementation/outcomes; official communiqués and agreements with both parties where available for IR. Note the difference between issuer claim, independently measured outcome and illustrative scenario. Do not attach guessed case citations, statistics or unrelated retrieval excerpts.

## 3. The Examiner's visible decision record
For each demand ask: **What had to be shown? What did this student actually show? What is accurate and relevant? Where does the credit stop, and what evidence supports that decision?**

1. **Scope and directive.** Recheck every clause, qualifier and comparative half. Match assessment to what was asked. A “how far” answer needs a defensible extent; a description need not have a trade-off.
2. **Creditable contribution.** Mark a precise claim, valid analytical link, relevant source or legitimate example. An alternate stance gets full credit if it meets the demand defensibly. Don't falsely report a strength the scan doesn't support.
3. **What limits credit.** Missing vs shallow vs incomplete vs contradicted vs cannot judge are different. Verify a grade-changing factual claim before calling it wrong. A true but irrelevant fact does not earn demand credit. If you found no coverage, record the checked range and nearest insertion point; don't invent a quote for an absence.
4. **GS-II specificity.** For legal/constitutional answers check exact power, actor, procedure, exception, rule/holding and implications as needed. For implementation check design vs delivery, the barrier, affected person and remedy when asked. For social justice distinguish formal access from usable access; for IR check both interests, the actual instrument and a real constraint if pertinent. Don't award points just for a scheme or treaty name.
5. **Structure and expression.** Does the opening narrow the issue? Does the body make the demanded links readable? Does the ending resolve a question that calls for judgment? Presentation is useful when it clarifies meaning. No generic penalty for missing a literal “Conclusion”, way forward, diagram, underline, statistic, committee or a polished style. A verified word-limit issue is a separate observation unless an approved and disclosed practice policy calls for it. Poor OCR is not bad handwriting.
6. **Consistency.** Ground each material finding in one scan region/short exact excerpt, or a checked range for absence. Assign one finding ID and one primary consequence for an error; e.g. a wrong actor cannot be deducted again as “vague implementation” for the same sentence. Don't just restate the verdict in multiple panels.

Use statuses **Met / Partial / Missing / Cannot Judge** for substantive demands. “Missing” means no relevant attempt found in confirmed scope; a relevant but incorrect attempt is not a blank. Keep numeric level, factual finding and demand state separate.

## 4. Optional practice scoring: off until calibrated
Use independently approved, prompt-specific weights that sum to the printed marks. For each row use the preapproved evidence anchors. A proposed 0–4 level scale:
- **0** no creditable demonstration for this demand (could be missing or an incorrect attempt).
- **1** relevant recognition/fragment, no meaningful demonstration of the asked work.
- **2** real but partial demonstration; material link, aspect or qualification absent.
- **3** mostly demonstrated with a specific shortfall.
- **4** sufficient, accurate demonstration for the question depth.
- **Unresolved** → null, not zero. If material, no answer or paper mark presented.

Compute row credit as weight × level ÷ 4, add, then round to the nearest half mark once per item (halfway ties upward). The sum of displayed item marks is the displayed paper total only after every required item is resolved. Reject duplicate/missing rows, mark budget mismatches and stale inputs. No mark caps by habit, repeated penalties, precision unsupported by the guide, bonus for slogans, or grade averaging between AI modes. These are draft product conventions, not a description of official UPSC weights or rounding.

### Worked grade and repair · same 2025 Q7 used in the writing template
Fictional submission: “E-governance uses technology to provide services. Portals link databases, which saves time. Poor people may not have internet. Government should increase digital literacy.”

Illustrative guide (10 marks, not calibrated, no real candidate):
| Demand | Max | Level | Credit | Decision and evidence |
|---|---:|---:|---:|---|
| Explain the technology-first bias and its consequence | 4 | 1 | 1.0 | Names portals and links. Doesn't explain why agencies prioritise integration or how a success metric can mask failure. |
| Show what users need and where exclusion happens | 4 | 2 | 2.0 | Internet access is a valid barrier. No service step, effect on a user or specific recovery route is explained. |
| Weigh usefulness of integration against design bias and reach a finding | 2 | 2 | 1.0 | Recognises a time saving, but doesn't reconcile it with exclusion or give a qualified judgment. Credit the distinct benefit here; don't count it as a demonstrated bias above. |

**Illustrative mark: 4/10.** “You didn't mention access” would be wrong. “Make access operational: explain where the user gets stuck and how they recover” is useful.

**Student report:**  
**Keep:** You recognised that integrating records can save time and that internet access limits who benefits.  
**Fix first:** After “saves time”, show how the service can fail even when the databases connect, and how the applicant can recover.  
**Rewrite just that part:** “If a linked pension portal rejects a name mismatch with no correction route, an eligible applicant still has to visit an office. An assisted correction and status update let them complete the claim while keeping the advantages of integrated records.”  
**Unseen practice:** In 150 words, explain how a digital scholarship portal could improve accountability while still excluding eligible students. Pass if you trace one specific failure from system design to an eligible student's outcome and propose the matching correction. Hold the solution until submission.

**Polity countercheck:** A response to 2025 Q12 that correctly states the two separate House-majority requirements but says all amendments need ratification earns procedural credit for the correct step; pinpoint the overgeneralisation. If it also explains the basic-structure limit accurately without naming *Minerva Mills*, credit the demonstrated principle. The same error should not create a second “weak conclusion” deduction.

## 5. Paper-level examiner, mentor and product handoff
- Reconcile official expected questions vs entries reviewed. Count attempted, confirmed blanks and unresolved scans separately. No total when any required item is unresolved. No rank or predicted UPSC marks.
- Aggregate skills, not duplicated prose. Pick the two most recurring or consequential issues, with affected question IDs and no repeated diagnosis blocks. A recurring problem should link to at least two examples; do not label a single isolated error a pattern. Distinguish criteria evidence from presentation coaching. If flags stem from one OCR/crop failure, keep them out of the student skill summary.
- **B Fast** generates feedback only by default: earned strength, priority gap, evidence, one rewrite, one retest. **C Strict** reviews disputed or high-impact findings, e.g. an Article the grader may have misread, apparent omission of a named demand, or mis-scoping. Give C the same immutable input, not a regenerated transcription. Inspect the disagreement at demand level, even if totals agree. Avoid a second full report call by default.
- Feed style templates and topper evidence to the coach as secondary context, not the grading context. Examiner inputs are the exact question, verified scan/transcript and approved guide. Optional current-affairs retrieval should be targeted, date-stamped and source-checked, or offered after the answer; reject irrelevant chunks. Store one canonical finding, one optional model answer and one word count per version. UI reuse is separate from actual token savings.
- **Pilot:** Start with a diverse consented set (e.g. 80+ answers) covering polity/constitution, governance, social justice and IR, 10- and 15-mark formats, multiple score ranges, and failure cases. Use separate practice/calibration and held-out sets split by student and prompt family. Two qualified GS-II mentors mark blindly from the same verified script and locked guide. A third adjudicator or explicit reconciliation resolves material differences. Test model error and bias by domain/format, human–human agreement, classification of missed demands, unsupported criticisms, abstention and coverage. Compare against a simple baseline; set release criteria before checking the holdout. Measure student learning on a fresh timed question scored blind. Pilot design is not completed validation.
- **Hard regression gates:** no scoring a merged shared page; no stale result after prompt/crop/guide edit; no invented scan quote; no score when material text is unknown; no double deduction; no missing-case-name penalty if a valid holding is explained; no numeric penalty for a missing cosmetic section; no declaring a proposal enacted or treaty implemented without evidence. Fail to feedback-only or human review until fixed.

**Minimal output contract:**  
`question_id, prompt_version, scan_version, transcript_version, guide_version, scope_status, demands[{id,status,level?,credit?,evidence_refs,credit_reason}], findings[{id,demand_id,type,source_ref?,scan_anchor,verified_reason,priority,repair_location}], score_status, practice_mark|null, coach{keep_ref,fix_ref,rewrite,unseen_practice,success_test}, paper_status`.

## Sources and scope
- [UPSC official FAQ](https://upsconline.nic.in/caf/assets/PDF/Faq.pdf#page=17): head and additional examiners align standards; moderation, where applied, is to the paper total. Final question-level scores do not subsist. It does not publish a secret GS-II item rubric.
- [Official GS-II syllabus and general standards](https://cms.upsc.gov.in/uploads/2026/05/Civil-Services-Preliminary-Examination-2026-Notice-E.pdf#page=34): depth, relevance and economy of expression, not a formal quota of cases, diagrams or headings. [2025 question paper](https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-ii-1-1.pdf) fixes the demands in the worked examples.
- [ForumIAS coaching evaluation FAQ](https://forumias.com/blog/evaluation/) describes its own coaching limits, margin and paper-level feedback, and mentoring. That does not establish UPSC ceilings or product weights.

### What could be verified in marked GS-II material
The checked AIR 1 and AIR 2 writing sources did not establish reliable visible question-level awards in the sampled pages. Do not read a mock's printed marks grid, website label, testimonial, aggregate official marks or candidate ranks as a series of marks awarded to those answers. The following is a **clearly labelled AIR 27 coaching comparator**, not an AIR 1/2 score source.

| Directly checked source | Observed coaching feedback | Implementation takeaway |
|---|---|---|
| [Saksham Goel, Vajiram Test 2, pp.2–4](https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/FGST_2_30_Saksham_Goel_eval_1_b3f4e81f6b.pdf#page=2) | The Preamble/challenges answer received 4/10; reviewer asks for fewer, explained points. Summary says no background when unnecessary and not every ending needs suggestions. | Link a challenge to its effect on liberal democracy. A long list isn't proof of analysis. Don't import this coach's sub-marks. |
| [Same mock, pp.5–6](https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/FGST_2_30_Saksham_Goel_eval_1_b3f4e81f6b.pdf#page=5) | Reviewer circles an elaborate timeline as off-demand for the question about harmonising Fundamental Rights and Directive Principles. | Assess what the visual shows. A well-drawn chronology cannot substitute for explaining harmonisation and its effect. |
| [Same mock, e-governance p.45](https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/FGST_2_30_Saksham_Goel_eval_1_b3f4e81f6b.pdf#page=45) | Reviewer asks for the use and value of services rather than extended app descriptions. | Replace app inventories with mechanism and user outcome. Credit a named example for what it actually demonstrates. |
| [Same mock, IR pp.20–22](https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/FGST_2_30_Saksham_Goel_eval_1_b3f4e81f6b.pdf#page=20) | Marker credits concrete links with Bhutan and asks for named diaspora examples and an ending tied to actual contributions rather than vague soft power. | Verify partner, mechanism and outcomes in context; don't score a buzzword in place of an argument. |

Do not train on, bundle or redistribute candidate scripts just because they are publicly reachable. The proposed score and retest are original Ekalavya examples.

