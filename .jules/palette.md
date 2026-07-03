## 2025-05-15 - Accessibility in Auth Forms
**Learning:** Auth pages (Login/Signup) often have custom layouts that bypass standard UI components, leading to missing accessibility attributes like `aria-label` on icon-only toggles and disconnected form labels.
**Action:** Always verify `aria-label` on password visibility and theme toggles in custom form implementations. Ensure all form labels use `htmlFor` to link to input `id`s.

## 2026-07-03 - Accessible Form Interactions
**Learning:** Custom button-based selections (like Category or Priority in `pages/contact.js`) lack semantic meaning for screen readers unless explicitly marked with `role="radiogroup"` and `role="radio"`. Additionally, using variable-based state access like `touched[name]` inside JSX can lead to bugs if not carefully scoped; literal property access (`touched.name`) is safer for local form states.
**Action:** Implement ARIA radio roles for custom selection groups. Use `aria-live="polite"` for dynamic content like character counters. Always use `id`/`htmlFor` for form field associations.
