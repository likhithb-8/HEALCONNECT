## 2025-05-15 - Accessibility in Auth Forms
**Learning:** Auth pages (Login/Signup) often have custom layouts that bypass standard UI components, leading to missing accessibility attributes like `aria-label` on icon-only toggles and disconnected form labels.
**Action:** Always verify `aria-label` on password visibility and theme toggles in custom form implementations. Ensure all form labels use `htmlFor` to link to input `id`s.

## 2025-05-16 - Accessible & Functional Newsletter Form
**Learning:** Static forms in footers often lack accessibility attributes and modern feedback mechanisms, causing page reloads or silent states that confuse users. Converting these to stateful React components with ARIA labels and non-disruptive toast notifications creates a more polished and inclusive experience.
**Action:** Identify static interaction points and enhance them with `react-hot-toast` feedback and explicit `aria-label` attributes to ensure consistent UX and accessibility.
