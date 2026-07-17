## 2025-05-15 - Accessibility in Auth Forms
**Learning:** Auth pages (Login/Signup) often have custom layouts that bypass standard UI components, leading to missing accessibility attributes like `aria-label` on icon-only toggles and disconnected form labels.
**Action:** Always verify `aria-label` on password visibility and theme toggles in custom form implementations. Ensure all form labels use `htmlFor` to link to input `id`s.

## 2025-10-24 - Custom Accordion & Keyboard Focus Indicators
**Learning:** Interactive collapsible custom-styled headers (like FAQ sections) are often non-accessible to screen readers and keyboard-only navigators unless the WAI-ARIA accordion pattern (`aria-controls`, `aria-expanded`, `role="region"`, `aria-labelledby`) is programmatically synchronized and visible `:focus-visible` focus rings are declared.
**Action:** Apply dynamic WAI-ARIA attributes linking header buttons to expand/collapse regions and leverage Tailwind or CSS `:focus-visible` styling to balance mouse usability and keyboard accessibility.
