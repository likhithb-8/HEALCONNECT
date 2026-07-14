## 2025-05-15 - Accessibility in Auth Forms
**Learning:** Auth pages (Login/Signup) often have custom layouts that bypass standard UI components, leading to missing accessibility attributes like `aria-label` on icon-only toggles and disconnected form labels.
**Action:** Always verify `aria-label` on password visibility and theme toggles in custom form implementations. Ensure all form labels use `htmlFor` to link to input `id`s.

## 2025-07-14 - WAI-ARIA for Custom Radio Groups
**Learning:** Custom button-based radio groups (e.g. Category/Priority selection) require explicit `role="radiogroup"` on the container and `role="radio"` with `aria-checked` on buttons to be accessible. Simply styling the active button is insufficient for screen readers.
**Action:** Implement the WAI-ARIA radiogroup pattern for any custom selection components using buttons or cards.
