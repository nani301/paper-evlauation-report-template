# Ekalavya GS-I: Evaluation and Scan Highlights
Version 2.0 · Examiner and implementation playbook · Use file 01 for coaching.

## 1. Confirm the evidence before judging

Bind feedback to the authorized attempt, answer slot, paper/session, exact question and subpart, prompt version, confirmed page regions, scan/crop version, transcript version, and guide version. Keep the question and its continuations separate from neighboring answers even on one image. Do not rely on OCR alone for page ownership or cancellation.

- **Confirmed and readable:** proceed.
- **Confirmed blank:** record it separately. A required blank can receive zero only under an approved numeric practice guide.
- **Missing image, uncertain boundary, unreadable material text, or critical diagram not visible:** hold the affected judgment. Offer Confirm text, Fix page split, or Re-upload page. No mark or invented evidence.
- **Guide missing or not approved:** coaching only; no numeric estimate.

## 2. Evaluate each question demand

Before reading scripts, set a guide with the exact prompt clause, expected demonstration, credible fact sources where relevant, acceptable alternatives, and common partial responses. Separate explicit requirements from optional enrichment. Hide rank, name, coaching affiliation and prior marks from the examiner where possible.

Read in order: **What did the student show? Where? Does it answer the directive? What limits the credit?** Mark each demand Met / Partial / Missing / Cannot judge. Credit valid alternate arguments and examples. An unsupported claim is not automatically false. Record actual scan-visible organization or diagram evidence, not formatting inferred from OCR. Assess writing structure by how it serves the demand, not by the presence of headings. No double penalties or automatic deduction for absent diagrams, quotes, conclusions, statistics or a way forward.

| Lens | Common reason to mark a line |
|---|---|
| Heritage and history | Correct named example but wrong period or no comparison; timeline without cause or significance. |
| Physical geography | Process skips an intermediate step; source setting confused with impact location; incorrect diagram label. |
| Human geography | Places listed without an explanation of the spatial pattern or scale. |
| Society | Relevant group or example, but mechanism is missing or a claim overgeneralizes. |

## 3. Put each highlight where it can be verified

| Label | Placement | End button |
|---|---|---|
| Keep | Teal underline on the smallest phrase that earns credit. | Why this works |
| Improve | Amber bracket on the exact weak sentence, paragraph, or diagram label. | Rewrite this line / Revise this paragraph |
| Missing | Dashed margin marker at a suggested insertion point, or checklist entry if no honest location exists. A Missing decision requires a complete, verified checked range. | Add the missing point |
| Correct | Red underline only on a reliably read, verifiably wrong claim; attach the correction and source or reasoning. | See correction |
| Check scan | Neutral outline if the location is known; otherwise an answer-level warning. Not a student error. | Confirm text / Fix page split / Re-upload page |

Use visible labels and icons alongside color. Mark only the affected arrow or label on diagrams. Use separate anchors for one finding that spans multiple pages. If a verified finding cannot be precisely anchored, show a text note with Open page without pretending to have coordinates. Provide Show original and a keyboard/screen-reader-accessible text list. On mobile keep the selected line visible above the note sheet; on desktop synchronize scan and note selection.

## 4. Generation and report rules

- **B Fast:** show one earned strength if present, the most important repair, and a fresh drill. No student-facing mark by default.
- **C Strict:** verify a consequential disputed finding, factual objection, or omission using the same locked evidence. Do not generate a second report or average two grades.
- Store each issue once. Minimal finding: `finding_id, demand_id, type, reason, evidence_ref_or_checked_range, optional_repair_location`. Link the attempt and version bindings through the verified evaluation. Render the card, rubric and scan overlay from that same finding ID. Reading an existing note, toggling markup or navigating to another marker makes no model call.
- Renderer projects verified word/line or diagram polygons on the page image and checks region ownership. It must not treat model-generated rectangles as verified locations. Version changes invalidate old anchors; do not silently transfer them.
- Question footer: **Fix this answer** or **Confirm scan**, plus **Next question**. After revision: **Compare rewrite** then **Practise on a new question**. Paper footer: up to three recurring skills with linked examples and **Practise my top weakness**. Keep upload issues separate from skill gaps.

## 5. Worked evaluator decision

For a tsunami answer that names earthquakes and the 2004 flood impact in India but never explains water displacement or the source region:
- **Keep:** underline the impact example. Do not call India the source.
- **Improve:** bracket the earthquake line; formation mechanism is Partial, not factually wrong.
- **Missing:** source setting, only after the verified scope has been checked. Use one priority repair with a separate demand reference rather than repeating the same rewrite.
- **Action:** Rewrite this line. File 01 contains the short example and fresh drill.

## 6. Release checks and scoring gate

- A synthetic shared page: answer A ends at the top, answer B starts below. Reject cross-boundary markers, and invalidate only A’s finding after an A-only crop change.
- Test rotated/zoomed pages, diagrams, omitted demands, alternate valid answers, unreadable continuations, and verified blank versus missing upload. A correct line shouldn’t receive a second penalty from another card. A stale highlight should never be reassigned to a nearby line.
- Keep marks internal until two independent qualified GS-I reviewers grade the same unseen scripts with locked, question-specific guides, disagreements are adjudicated, and held-out accuracy and evidence checks pass. Use diverse scripts and compare to a simple baseline. If released later, label them practice marks. Do not use a universal weight, assume a coaching mock score is ground truth, or show a total if required answers remain unresolved.
- Test learning separately: can the student repair the targeted gap on a different timed question without seeing its answer?

## References
- [UPSC evaluation FAQ, paper-level moderation](https://upsconline.nic.in/caf/assets/PDF/Faq.pdf#page=17)
- [Marked Vajiram practice script](https://vajiramias.sgp1.cdn.digitaloceanspaces.com/strapi/Shruti_Sharma_GS_Test1_ff1a46db74.pdf#page=2)
- [W3C web annotation data model](https://www.w3.org/TR/annotation-model/#svg-selector)
- [WCAG 2.2: use of color](https://www.w3.org/TR/WCAG22/#use-of-color)
- [EEF teacher feedback guidance](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/feedback)

This is a proposed Ekalavya workflow, not an official UPSC scoring key or a deployed or validated evaluator.
