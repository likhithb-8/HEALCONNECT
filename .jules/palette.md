## 2025-05-15 - Accessibility in Auth Forms
**Learning:** Auth pages (Login/Signup) often have custom layouts that bypass standard UI components, leading to missing accessibility attributes like `aria-label` on icon-only toggles and disconnected form labels.
**Action:** Always verify `aria-label` on password visibility and theme toggles in custom form implementations. Ensure all form labels use `htmlFor` to link to input `id`s.

## 2025-05-20 - Accessible Custom Form Controls
**Learning:** Custom button-based radio groups and dynamic character counters are common in complex forms but often lack ARIA roles and live regions, making them invisible or non-interactive for screen readers.
**Action:** Always apply `role="radiogroup"` to containers and `role="radio"` with `aria-checked` to custom selection buttons. Ensure dynamic text like character counters use `aria-live="polite"`.
