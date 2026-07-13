## 2025-05-15 - Accessibility in Auth Forms
**Learning:** Auth pages (Login/Signup) often have custom layouts that bypass standard UI components, leading to missing accessibility attributes like `aria-label` on icon-only toggles and disconnected form labels.
**Action:** Always verify `aria-label` on password visibility and theme toggles in custom form implementations. Ensure all form labels use `htmlFor` to link to input `id`s.

## 2025-05-15 - Accessible Accordion Patterns
**Learning:** Accordion-style FAQs require explicit semantic links between the trigger (button) and the content (region) to guide screen reader users. Without `aria-controls` and `role="region"`, the relationship between a question and its answer is not programmatically established.
**Action:** Use `aria-controls` on buttons to point to content IDs, and wrap content in a `role="region"` with an `aria-labelledby` pointing back to the button ID.
