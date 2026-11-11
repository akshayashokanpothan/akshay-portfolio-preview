# Sources Needed for FactWeavers Case Study (`/work/factweavers`)

Every unverified metric, team count, discovery gap, and outcome claim on `/work/factweavers` is tracked below and searchable via `NEEDS SOURCE` in [FactWeaversCaseStudy.tsx](components/case-study/FactWeaversCaseStudy.tsx). No numbers, baselines, timelines, or testimonials were invented.

---

## A. Visible `[NEEDS SOURCE]` Placeholders Currently Rendered on `/work/factweavers`

1. **TL;DR outcome baseline & telemetry**
   - **Placeholder on page:** `[NEEDS SOURCE: baseline & telemetry]` (Hero TL;DR `Outcome` row)
   - **What is needed:** Baseline dashboard time, sample size, and adoption data backing `3–4×` and `20–30 min`.

2. **Team composition mismatch (`4 designers` vs. 3 listed roles)**
   - **Placeholder on page:** `[NEEDS SOURCE: confirm team composition — 4 designers vs 3 listed]` (Overview → Team)
   - **What is needed:** Confirm whether the team had 4 designers (and provide the 4th role/title) or 3 designers.

3. **Problem discovery method**
   - **Placeholder on page:** `[NEEDS SOURCE: describe discovery method — interviews, usage data, stakeholder input, or audit]` (The Problem → How I identified these problems)
   - **What is needed:** Discovery methods used (interviews, analytics audit, stakeholder workshops, support logs) and scope.

4. **Legacy "Before" product screenshot**
   - **Placeholder on page:** `[NEEDS SOURCE: add legacy “before” UI screenshot]` (The Problem → Before state slot)
   - **What is needed:** Pre-redesign screenshot showing the fragmented metric/dashboard workflow (or confirmation none is available).

5. **Enterprise AI adoption evidence**
   - **Placeholder on page:** `[NEEDS SOURCE: adoption]` (Design Principles → Principle 01)
   - **What is needed:** Adoption metrics, pilot feedback, or qualitative stakeholder confirmation (originally `"Higher enterprise adoption of AI features"`).

6. **Onboarding drop-off telemetry**
   - **Placeholder on page:** `[NEEDS SOURCE: funnel]` (Design Principles → Principle 04)
   - **What is needed:** Before/after onboarding completion data (originally `"Reduced onboarding drop-off"`).

7. **Legacy "Before" IA workflow steps**
   - **Placeholder on page:** `[NEEDS SOURCE: list legacy steps before IA restructure]` (Information Architecture → Before placeholder)
   - **What is needed:** Exact legacy steps prior to `Onboard → Define & create → Visualize → Share & act`.

8. **Onboarding activation telemetry**
   - **Placeholder on page:** `[NEEDS SOURCE: activation telemetry]` (Impact → Organization takeaway)
   - **What is needed:** Activation rate/time-to-first-value data (originally `"Accelerated onboarding and activation"`).

---

## B. Tracked in Code Comments & Softened to Qualitative Copy

9. **`3–4×` faster dashboard creation vs. traditional workflows** (`KEY_RESULTS[0]` + `MY_CONTRIBUTION` archive)
   - **What is needed:** Legacy baseline duration and measurement methodology.

10. **`20–30 min` average time to build a dashboard using guided flow** (`KEY_RESULTS[1]`)
    - **What is needed:** Sample size, user profile (business user vs. analyst), and timing method.

11. **`↑ Trust` in AI-generated insights** (`KEY_RESULTS[2]`, replaced with `"Qualitative · Explainable AI outputs"`)
    - **What is needed:** Usability test trust rating or customer quote if you want to present a measured improvement; otherwise confirm keeping the qualitative label.

12. **`Reused across three major platform surfaces` & `multi-week design cycles to configuration decisions`** (`SYSTEM_LAYERS[0]` archive + `MY_CONTRIBUTION` archive)
    - **What is needed:** Name the exact three surfaces and confirm engineering implementation lead-time reduction.

13. **`Reduced onboarding confusion and support escalation`** (`SYSTEM_LAYERS[1]` archive)
    - **What is needed:** Support ticket/escalation count before vs. after role-aware UI changes.

14. **`Prevented visualization sprawl and reduced misinterpretation`** (`SYSTEM_LAYERS[2]` archive)
    - **What is needed:** Usability findings or QA observations supporting reduced misinterpretation.

15. **`Fewer drop-offs`, `Widened the addressable user base`, `Reduced one-off dashboard requests`, & `Reduced back-and-forth during implementation`** (`PRINCIPLES` & `MY_CONTRIBUTION` archives)
    - **What is needed:** Funnel metrics, segment growth data, request logs, or engineering handoff confirmation (softened to qualitative architectural intent on the page).

---

## C. Visual Asset Verification Note

16. **Duplicate image file: `factweavers-hero.png` and `factweavers-home-discover.png`**
    - **Note:** Both files in `public/projects/factweavers/` are currently byte-identical (`3052×1992`, 494 KB). Confirm if you want to swap in a distinct Discover catalog screenshot for `factweavers-home-discover.png` later.
