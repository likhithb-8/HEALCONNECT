## 2025-05-15 - Accessibility in Auth Forms
**Learning:** Auth pages (Login/Signup) often have custom layouts that bypass standard UI components, leading to missing accessibility attributes like `aria-label` on icon-only toggles and disconnected form labels.
**Action:** Always verify `aria-label` on password visibility and theme toggles in custom form implementations. Ensure all form labels use `htmlFor` to link to input `id`s.

## 2026-07-04 - Form Validation Accessibility
**Learning:** For client-side form validation, using `aria-invalid`, `aria-required`, and linking error messages via `aria-describedby` significantly improves the experience for screen reader users by providing immediate, context-aware feedback.
**Action:** Implement `aria-invalid` and `aria-describedby` alongside standard validation UI to ensure errors are programmatically associated with their inputs.
