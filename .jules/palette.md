## 2025-05-15 - Accessibility in Auth Forms
**Learning:** Auth pages (Login/Signup) often have custom layouts that bypass standard UI components, leading to missing accessibility attributes like `aria-label` on icon-only toggles and disconnected form labels.
**Action:** Always verify `aria-label` on password visibility and theme toggles in custom form implementations. Ensure all form labels use `htmlFor` to link to input `id`s.

## 2025-05-20 - Contact Form Accessibility and UX
**Learning:** Custom selection buttons (like categories or priority levels) often lack proper ARIA roles, making them inaccessible to screen readers. Additionally, using variable indices for state access in JSX (e.g., `touched[name]`) can lead to silent failures if the variable is not correctly scoped.
**Action:** Always use `role="radiogroup"` and `role="radio"` for custom selection sets. Prefer literal property access (e.g., `touched.name`) for state validation in JSX to ensure reliability.
