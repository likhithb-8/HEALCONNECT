## 2025-05-15 - Accessibility in Auth Forms
**Learning:** Auth pages (Login/Signup) often have custom layouts that bypass standard UI components, leading to missing accessibility attributes like `aria-label` on icon-only toggles and disconnected form labels.
**Action:** Always verify `aria-label` on password visibility and theme toggles in custom form implementations. Ensure all form labels use `htmlFor` to link to input `id`s.

## 2025-05-20 - Correct State Access in Validation
**Learning:** In 'pages/contact.js', using bracket notation with an unquoted variable (e.g., 'touched[name]') instead of the correct property (e.g., 'touched.name') failed to trigger error UI for the Full Name field because 'name' was not defined in the local scope.
**Action:** Always use dot notation or quoted string keys for state object access in JSX to ensure reliability, especially when mapping or handling individual form fields.
