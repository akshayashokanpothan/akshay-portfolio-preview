# Sources Needed for FactWeavers Case Study (`/work/factweavers`)

Every unverified metric, team count, discovery gap, and outcome claim on `/work/factweavers` is tracked below with a matching `[NEEDS SOURCE]` marker in code comments and/or visible preview placeholders. No numbers, baselines, or testimonials have been invented.

---

## 1. Hero Metrics & Headline Numbers

1. **`3–4×` faster dashboard creation vs traditional workflows**
   - **Where:** `KEY_RESULTS[0]` (`FactWeaversCaseStudy.tsx`), TL;DR outcome line
   - **What is needed:** Legacy baseline time, measurement method (time-on-task study, pilot timing, or engineering/PM estimate), and sample details.

2. **`20–30 min` average time to build a dashboard using the guided flow**
   - **Where:** `KEY_RESULTS[1]` (`FactWeaversCaseStudy.tsx`), TL;DR outcome line
   - **What is needed:** Sample size, user profile (business user vs. analyst), and how completion time was recorded.

3. **`↑ Trust` in AI-generated insights (replaced with `Qualitative · Trust via explainable AI`)**
   - **Where:** `KEY_RESULTS[2]` (`FactWeaversCaseStudy.tsx`)
   - **What is needed:** User testing feedback, trust rating/survey score, or customer quote if you want to present a measured lift; otherwise confirm keeping the qualitative label.

---

## 2. Team & Discovery Evidence

4. **Team composition mismatch (`4 designers` vs. 3 listed roles)**
   - **Where:** `META.team` (`"4 designers"`), `TEAM` array (`Junior Product Designer`, `Product Designer (me)`, `Principal Product Designer`), Overview Team block
   - **What is needed:** Confirm whether the team had 4 designers (and supply the missing 4th role/title) or 3 designers.

5. **Problem discovery method (`How I identified these problems`)**
   - **Where:** `ProblemSection` (`FactWeaversCaseStudy.tsx`)
   - **What is needed:** Concrete discovery methods used (e.g., stakeholder interviews, user interviews, product analytics audit, support ticket review, heuristic audit) and scope.

6. **Legacy "Before" product screenshot**
   - **Where:** `ProblemSection` placeholder slot (`FactWeaversCaseStudy.tsx`)
   - **What is needed:** Pre-redesign UI screenshot(s) illustrating the fragmented workflow (or confirmation that legacy visuals are unavailable).

7. **Legacy "Before" workflow steps (IA comparison)**
   - **Where:** `IAFlow` "Before" placeholder (`FactWeaversCaseStudy.tsx`)
   - **What is needed:** Step-by-step description or diagram of the disconnected pre-redesign user journey to pair against `Onboard → Define & create → Visualize → Share & act`.

---

## 3. Outcome & Impact Claims Requiring Evidence

8. **`reused across three major platform surfaces` / `cutting repeated design effort across three major surfaces`**
   - **Where:** `MY_CONTRIBUTION` (`Design systems`), `SYSTEM_LAYERS[0]` comment archive
   - **What is needed:** Name the exact three surfaces (e.g., Discover, Metric Builder, Dashboard Builder, Universal AI) and confirm shared component reuse in production.

9. **`Higher enterprise adoption of AI features`**
   - **Where:** `PRINCIPLES[0]` (`FactWeaversCaseStudy.tsx`)
   - **What is needed:** Adoption rate, pilot-to-production data, or stakeholder confirmation.

10. **`Fewer drop-offs` & `Reduced onboarding drop-off`**
    - **Where:** `PRINCIPLES[1]` comment/log, `PRINCIPLES[3]` (`FactWeaversCaseStudy.tsx`)
    - **What is needed:** Onboarding or funnel completion telemetry before vs. after redesign (or confirm framing purely as design intent).

11. **`Reduced one-off dashboard requests routed through data teams` & `Reduced dependency on data teams`**
    - **Where:** `PRINCIPLES[4]`, `OUTCOME_SUMMARY`, `WORKFLOWS[2]` (`FactWeaversCaseStudy.tsx`)
    - **What is needed:** Support/data-team request logs or customer feedback confirming self-serve shift.

12. **`Reduced new metric type implementation from multi-week design cycles to configuration decisions`**
    - **Where:** `SYSTEM_LAYERS[0]` comment archive (`FactWeaversCaseStudy.tsx`)
    - **What is needed:** Engineering/PM confirmation of implementation lead time before vs. after the composable metric card shell.

13. **`Reduced onboarding confusion and support escalation`**
    - **Where:** `SYSTEM_LAYERS[1]` comment archive (`FactWeaversCaseStudy.tsx`)
    - **What is needed:** Support escalation volume or customer onboarding notes confirming reduction.

14. **`Prevented visualization sprawl and reduced misinterpretation` & `Reduced back-and-forth during implementation`**
    - **Where:** `SYSTEM_LAYERS[2]` comment archive, `MY_CONTRIBUTION` (`Developer handoff`) comment archive
    - **What is needed:** QA/usability observations or engineering handoff feedback (or keep purely as qualitative architectural rationale).

15. **`Accelerated onboarding and activation`, `Widened the addressable user base`, & `Increased decision-making confidence`**
    - **Where:** `PRINCIPLES[2]` comment archive, `IMPACT_CATEGORIES` (`FactWeaversCaseStudy.tsx`)
    - **What is needed:** Activation data, user-segment growth evidence, or customer quotes (or keep framed as design capability).

---

## 4. Visual Asset Verification Note

16. **Duplicate screenshot file: `factweavers-hero.png` and `factweavers-home-discover.png`**
    - **Where:** `CaseHero` and `QuickOverview` (`FactWeaversCaseStudy.tsx`)
    - **Note:** Both files in `public/projects/factweavers/` are currently byte-identical (`3052×1992`, 494 KB). Confirm if you want to provide a distinct Discover catalog image for `factweavers-home-discover.png` later.
