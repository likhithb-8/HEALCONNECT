## 2025-05-15 - Accessibility in Auth Forms
**Learning:** Auth pages (Login/Signup) often have custom layouts that bypass standard UI components, leading to missing accessibility attributes like `aria-label` on icon-only toggles and disconnected form labels.
**Action:** Always verify `aria-label` on password visibility and theme toggles in custom form implementations. Ensure all form labels use `htmlFor` to link to input `id`s.

## 2025-05-15 - Enhancing Form Accessibility and Field Validation
**Learning:** Custom form layouts in this repository often lack basic accessibility links between labels and inputs (missing `htmlFor` and `id`), which also breaks automated testing tools like Playwright. Using `role="radiogroup"` and `role="radio"` for button-based selection groups significantly improves the experience for screen-reader users.
**Action:** Always verify that labels are programmatically linked to inputs. For any non-standard selection interface, apply appropriate ARIA roles to maintain semantic meaning.
