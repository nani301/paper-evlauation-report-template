# Ekalavya Azure OCR structure starter

A dependency-free Node.js reference adapter for Azure Document Intelligence v4 JSON. It is standalone: the live Ekalavya checkout and an Azure integration fixture were not available here. Nothing was deployed or sent to Azure. Use Node.js 20 or newer.

## Run the sample
- `node --test adapter.test.mjs`
- `node demo.mjs`
- Open `demo-report.html` in a browser. It is a static synthetic visualization, not an actual handwritten scan. See `demo-report.json` for the corresponding data.

## Add to your checkout
1. Keep the current OCR client and report route. Export one redacted test response from the existing pipeline. The adapter expects REST v4 `2024-11-30` field names and `stringIndexType=utf16CodeUnit`; an SDK or older version may need mapping. Validate PDF inches and photo pixels against the same original-page frame. Keep Read for text-first pages and evaluate Layout for paragraphs/tables/figure candidates. Neither infers handwritten flowchart edges.
2. At the OCR response boundary, build the server-owned manifest: attempt ID, immutable bundle version, Azure-to-original page map, transformed normalized 0–1 geometry and approved nonoverlapping rectangular answer slots. Store the raw Azure response separately. Use explicit transforms. This reference supports one analysis page per original page and affine transforms only; adapt for stitched crops, nonrectangular answer boundaries, or nonlinear deskew.
3. Call `adaptAzure(response, manifest)`. Store raw OCR lines and words with coordinates and paragraph, figure, table and cell candidates. Read gives no Layout-only fields. A missing Azure figure is not evidence of absence; provide manual region entry or a targeted image reader for missed visuals. This reference currently accepts known Azure figure regions; manual figure ingestion and shape recognition belong in the app adapter.
4. Confirm reading order, continuation/cancellation, critical wording and material figure content in the review UI; then call `prepareAnswer(bundle, lock, decisions, graphs)`. It will reject stale/foreign IDs and leave an uncertain arrow as a candidate. The reference does not authenticate reviewer IDs. In the real app, only trusted server-side review actions may populate confirmed fields; verify ownership/authorization and immutable crop, transcript, rubric and finding versions before saving. OCR confidence does not prove that a word is right.
5. Map the result into the existing report object. Render text in verified order and project the stored polygons onto the original-page viewer. Reuse the same IDs for scanner navigation and rubric findings. Show candidate words as OCR, not confirmed quotes. Menu actions: **Confirm text**, **Confirm diagram**, **Fix split**, and **Open on page**. Only treat a missing demand as eligible when the relevant scope is complete and approved. Keep scores unchanged by the new path until integration and accuracy are verified.
6. Put the new path behind a flag disabled by default. Replay a real-as-permitted redacted Azure fixture, test it through upload → OCR → report → tap highlight, and compare current vs new on a consented set. Track ownership, character/word errors, critical word errors, diagram direction errors, coverage/review time and cost. Confirm Azure data handling before using real student scans.

## Scope boundaries
This starter normalizes supported Azure output and represents a reviewer-confirmed flowchart. It does not automatically detect handwritten boxes/arrows, interpret diagram or answer meaning, infer rhetorical roles, or replace a rubric. The earlier v2.1 evaluator playbook describes those downstream decisions. Do not advertise perfect handwriting recognition.
