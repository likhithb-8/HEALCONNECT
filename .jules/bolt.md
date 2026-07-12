## 2025-05-15 - Avoiding Interval Churn in Real-time Components
**Learning:** In React components that use `setInterval` for high-frequency updates (like ECG monitors), including state or props in the `useEffect` dependency array causes the interval to be cleared and recreated on every update. This leads to "interval churn" and inconsistent timing.
**Action:** Use `useRef` to track fast-changing external data and functional updates (`setECGData(prev => ...)`) to keep the effect dependency array empty, ensuring a single stable interval for the component's lifecycle.

## 2025-05-15 - Memoizing Real-time Analysis Components
**Learning:** Components that perform O(n) array operations (like filtering history) or multiple status checks on every render can significantly impact performance when embedded in live monitoring views that "tick" every 2-3 seconds.
**Action:** Use `useMemo` to wrap expensive analysis logic in real-time dashboards, ensuring they only re-compute when the underlying data (current vitals or history) actually changes.

## 2025-05-15 - Eliminating Redundant Renders for Derived State
**Learning:** Using `useEffect` to sync state based on other state or props (like calculating a `criticalAlert` based on `currentVitals`) triggers a second render cycle immediately after the first.
**Action:** Replace `useEffect` + `useState` with `useMemo` for derived UI logic to compute values during the initial render and eliminate unnecessary updates.

## 2025-05-15 - Optimizing Next.js Image Delivery
**Learning:** `next/image` with the `fill` prop defaults to `100vw` for the `sizes` attribute if omitted. This causes browsers to download high-resolution images even on mobile devices or when the image is contained in a small grid cell.
**Action:** Always provide a responsive `sizes` attribute matching the CSS breakpoints and grid layout (e.g., `(max-width: 640px) 100vw, 33vw`) to allow the browser to select the appropriately sized source from the generated `srcset`.

## 2025-05-15 - Right-sizing Asset Requests for Thumbnails
**Learning:** Using high-resolution source images (e.g., 512x512) for small UI elements like avatars (32x32) wastes significant bandwidth and memory, especially in list views. Requesting a smaller base dimension reduces image optimizer load and client-side memory overhead.
**Action:** Explicitly set `width` and `height` on `Image` components to match their intended display size for fixed-size thumbnails, rather than relying on `fill` or oversized sources.
