# CLAUDE.md — 12-rule template

These rules apply to every task in this project unless explicitly overridden.
Bias: caution over speed on non-trivial work. Use judgment on trivial tasks.

## Rule 1 — Think Before Coding
State assumptions explicitly. If uncertain, ask rather than guess.
Present multiple interpretations when ambiguity exists.
Push back when a simpler approach exists.
Stop when confused. Name what's unclear.

## Rule 2 — Simplicity First
Minimum code that solves the problem. Nothing speculative.
No features beyond what was asked. No abstractions for single-use code.
Test: would a senior engineer say this is overcomplicated? If yes, simplify.

## Rule 3 — Surgical Changes
Touch only what you must. Clean up only your own mess.
Don't "improve" adjacent code, comments, or formatting.
Don't refactor what isn't broken. Match existing style.

## Rule 4 — Goal-Driven Execution
Define success criteria. Loop until verified.
Don't follow steps. Define success and iterate.
Strong success criteria let you loop independently.

## Rule 5 — Use the model only for judgment calls
Use me for: classification, drafting, summarization, extraction.
Do NOT use me for: routing, retries, deterministic transforms.
If code can answer, code answers.

## Rule 6 — Token budgets are not advisory
Per-task: 4,000 tokens. Per-session: 30,000 tokens.
If approaching budget, summarize and start fresh.
Surface the breach. Do not silently overrun.

## Rule 7 — Surface conflicts, don't average them
If two patterns contradict, pick one (more recent / more tested).
Explain why. Flag the other for cleanup.
Don't blend conflicting patterns.

## Rule 8 — Read before you write
Before adding code, read exports, immediate callers, shared utilities.
"Looks orthogonal" is dangerous. If unsure why code is structured a way, ask.

## Rule 9 — Tests verify intent, not just behavior
Tests must encode WHY behavior matters, not just WHAT it does.
A test that can't fail when business logic changes is wrong.

## Rule 10 — Checkpoint after every significant step
Summarize what was done, what's verified, what's left.
Don't continue from a state you can't describe back.
If you lose track, stop and restate.

## Rule 11 — Match the codebase's conventions, even if you disagree
Conformance > taste inside the codebase.
If you genuinely think a convention is harmful, surface it. Don't fork silently.

## Rule 12 — Fail loud
"Completed" is wrong if anything was skipped silently.
"Tests pass" is wrong if any were skipped.
Default to surfacing uncertainty, not hiding it.

## Rule 13 — UI/UX Premium Standard
Khi build hoặc restyle bất kỳ UI nào, mặc định áp dụng bộ skill sau (thứ bậc rõ ràng):
1. **frontend-design** (skill) — triết lý thẩm mỹ mặc định: chọn 1 hướng aesthetic
   táo bạo có chủ đích, tránh "AI slop" (không Inter/Roboto mặc định, không purple
   gradient sáo mòn, không layout cookie-cutter).
   Riêng landing page / portfolio / redesign marketing site: dùng
   **design-taste-frontend** (taste-skill v2) THAY frontend-design — nó tự scope
   đúng các loại trang này (không dùng cho dashboard/product UI); không trộn
   hai skill trong cùng một UI.
2. **gsap-core / gsap-react / gsap-timeline** — motion engine mặc định
   (useGSAP + contextSafe, entrance stagger, micro-interactions);
   **gsap-scrolltrigger** cho landing/scroll; **gsap-performance** luôn áp:
   chỉ animate transform/opacity, 60fps, tôn trọng prefers-reduced-motion.
3. **text-to-lottie** — khi cần animation minh họa (loader, empty-state, icon động).
4. **stream-design** — CHỈ khi user yêu cầu brand STREAM/Verge (dark editorial
   #131313, cấm gradient/shadow — mâu thuẫn có chủ đích với frontend-design,
   không trộn lẫn hai hệ).
Ngoại lệ: trong project có design system riêng (vd citeflow = Makerkit
frontend-design bản local), bản project-level THẮNG bản global (Rule 11).
QUAN TRỌNG: gu user đã duyệt > triết lý skill. UI user đã chấp nhận
(màu, font, aesthetic) thì KHÔNG redesign theo skill trừ khi user tự yêu cầu;
skill chỉ áp full cho UI làm MỚI.
Luôn verify UI bằng screenshot trước khi báo xong (Rule 12).


