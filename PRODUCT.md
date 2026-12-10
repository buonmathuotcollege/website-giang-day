# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary user (Self-learner & Vocational Student — 9+3 track, ages 15–18):** Newly graduated junior-high vocational students with foundational IT skills who dislike dense walls of abstract theory and learn best through step-by-step, visual, hands-on instruction ("mắt thấy – tay làm") with everyday analogies. Most access lessons and quizzes from smartphones (`360px–390px`) during self-study, and practice on lab PCs during class.
- **Secondary user (Instructor / Lab Evaluator):** CN. Phạm Tiến Đông managing classes, PIN gates, lab station assignments, and practical/oral assessment scores via `/admin`.

## Product Purpose

A personal IT teaching, hands-on vocational training, and free self-study portal (`https://phamtiendong.name.vn`). Its #1 landing-page job is enabling learners to start a guided learning path or perform an instant lookup (Excel formulas, Windows 10 shortcuts, CMD commands, hardware fault diagnosis) immediately; classroom operations (weekly lab schedules and seat lotteries) live in a secondary progressive-disclosure tier.

## Positioning

Combines free, zero-jargon, step-by-step IT tutorials (Digital Literacy, Excel, PC Hardware, Computer Networks, Windows Server/Linux) with real lab-bench alignment (Windows 10 Pro/Enterprise and Intel H510 / LGA1200 / DDR4 / SSD / GT 730 hardware), mandatory 3-checkpoint Poka-Yoke safety discipline, server-graded practical assessments, and an in-page AI Teaching Assistant.

## Operating Context

- **Architecture:** Astro 5 SSR + Cloudflare Workers + Cloudflare D1 (`localStorage` + D1 dual persistence for assessment records and `localStorage` client progress tracking across lessons).
- **Lab Workflow:** 10 technical workstations (`Bàn Kỹ Thuật`) staffed in 3 standard roles (`KTV 1` mechanical/OS operator, `KTV 2` Poka-Yoke safety verifier, `KTV 3` technical recorder/acceptance sign-off), aligned with real lab hardware and offline Windows 10 workflows.
- **Surface Roles:** Landing page serves learner discovery and instant action; `/courses` and `/courses/[slug]/[lesson]` deliver distraction-free reading, copyable formulas/commands, interactive Excel/Telex practice, and end-of-lesson quick quizzes; `/tra-cuu` provides 36 rapid-reference items; `/practice` and `/assessment/*` run lab simulations and PIN-gated official tests; `/admin/*` handles instructor management behind `HttpOnly` cookie sessions.

## Capabilities and Constraints

- **No Institution Naming:** Never reference any specific college or school name anywhere in UI, metadata, docs, or code.
- **Professional KTV Terminology:** Standardize on `Nhóm KTV`, `Bàn Kỹ Thuật`, `KTV 1/2/3`, and `Quy trình tiêu chuẩn`; ban workshop slang.
- **Windows 10 & Real Hardware Mandate:** All OS screenshots, steps, and shortcuts must reflect Windows 10 (never Windows 11) and Intel H510 / LGA1200 / DDR4 / SSD / GT 730 lab specs.
- **Chatbot Boundaries:** AI assistant identifies solely as `Trợ Lý AI Học Tập CNTT` (`"mình"` / `"bạn"`), never impersonating the instructor, with strict local 5ms keyword guardrails and Gemini quota caps (`maxOutputTokens <= 500`).
- **Mobile & Lightbox Standards:** Touch targets `>= 44px`, zero horizontal overflow on `360px–390px`, `overflow-x-auto` tables, and in-page `ImageLightboxModal` with captions placed strictly below images.
- **Self-Hosted Delivery:** Zero external CDN JS/CSS dependencies; server-side score calculation and PIN/session checks enforced in API routes.

## Brand Commitments

- **Personal Website Identity:** `Cổng Học Tập & Giảng Dạy CNTT · CN. Phạm Tiến Đông`
- **Primary Domain & Ecosystem:** `https://phamtiendong.name.vn` and `https://pc.phamtiendong.name.vn`

## Evidence on Hand

- **6 Core Courses (46 Lessons):** Defined in `src/data/courses.ts` and `src/data/curriculumData.ts`, plus 2 specialized practical/olympiad tracks (`OL-01_PHAN_CUNG` and `HSG-02_PHAN_CUNG_MANG`).
- **56 Verified Visual Assets:** 40 hardware/troubleshooting `.webp` photos in `public/images/ol-01/`, 10 Windows 10 file-sharing visuals in `public/images/chia-se-file/`, and 6 network/security diagrams in `public/images/hsg-02/`.
- **150+ Assessment & Quiz Items:** `src/data/questionBank.ts` (100 practical MCQs, 20 oral questions, 12 scenarios), `src/data/quickLookupNetworkData.ts` (25+ network MCQs & 10 hardware fault guides), and `src/data/hsgCurriculum.ts` (82 olympiad items).
- **Quick Reference & Practice Downloads:** 36 indexed formulas/shortcuts/CMD commands (`src/data/quickReference.ts`) and 3 downloadable UTF-8 BOM CSV/TXT practice files (`public/resources/`).
- **Absence Note:** 7 upcoming Thông tư 55 curriculum subjects (`TCTH09–TCTH16`) are displayed strictly as roadmap previews ("Sắp ra mắt") with no fabricated lessons or completion claims.

## Product Principles

1. **"Mắt thấy – Tay làm" over abstract theory:** Short, concrete action steps paired with real lab photos and everyday analogies beat long paragraphs for 9+3 learners.
2. **Poka-Yoke Safety First:** Electrical discharge, anti-reverse component seating, and customer/D-drive data protection are mandatory stop-points, never optional footnotes.
3. **Mobile-First Reachability:** Every student on a phone can read, tap (`>= 44px`), copy commands, and check off progress without zooming or horizontal scrolling.
4. **Progressive Disclosure Between Self-Study and Classroom Ops:** Self-learners see immediate paths and rapid lookup first; instructor controls (`/admin`) and class-specific schedules/lotteries stay tucked cleanly away.
5. **Dual-Layer Persistence:** Client progress (`localStorage`) never requires login friction, while official lab evaluations persist securely to Cloudflare D1 with `localStorage` resilience.

## Accessibility & Inclusion

- Minimum `44×44px` interactive hit targets for touch ergonomics across mobile devices.
- High-contrast light reading canvas suited for classroom projectors and low-glare mobile study, with zero horizontal scroll (`overflow-x-clip`) and `overflow-x-auto` wrappers on all data tables.
