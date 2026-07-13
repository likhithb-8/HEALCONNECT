## 2025-05-15 - Avoiding Interval Churn in Real-time Components
**Learning:** In React components that use `setInterval` for high-frequency updates (like ECG monitors), including state or props in the `useEffect` dependency array causes the interval to be cleared and recreated on every update. This leads to "interval churn" and inconsistent timing.
**Action:** Use `useRef` to track fast-changing external data and functional updates (`setECGData(prev => ...)`) to keep the effect dependency array empty, ensuring a single stable interval for the component's lifecycle.

## 2025-05-15 - Memoizing Real-time Analysis Components
**Learning:** Components that perform O(n) array operations (like filtering history) or multiple status checks on every render can significantly impact performance when embedded in live monitoring views that "tick" every 2-3 seconds.
**Action:** Use `useMemo` to wrap expensive analysis logic in real-time dashboards, ensuring they only re-compute when the underlying data (current vitals or history) actually changes.

## 2025-05-15 - Eliminating Redundant Renders for Derived State
**Learning:** Using `useEffect` to sync state based on other state or props (like calculating a `criticalAlert` based on `currentVitals`) triggers a second render cycle immediately after the first.
**Action:** Replace `useEffect` + `useState` with `useMemo` for derived UI logic to compute values during the initial render and eliminate unnecessary updates.

## 2025-05-20 - Dual-Purpose Data Layers for Hook Safety
**Learning:** Forcing data fetching through a single custom hook often leads to "Rules of Hooks" violations when developers need that data inside `async` effects or conditional branches. This codebase previously attempted to `await` a hook call, which is illegal and performance-degrading.
**Action:** Design data libraries to export both a standard async function (for logic) and a React hook (for UI), ensuring developers don't have to choose between hook compliance and clean async/await patterns.

## 2025-05-20 - Invisible Memory Bloat from Next.js Image Sizing
**Learning:** Specifying large dimensions (e.g., 512px) for `Image` components that are displayed as small thumbnails (e.g., 32px) causes the browser to download and decode significantly more data than necessary, which is particularly impactful in long lists like a patient directory.
**Action:** Always match `Image` component `width` and `height` props to the actual display size in CSS/Tailwind classes to ensure the Next.js image optimizer serves the smallest possible valid asset.
