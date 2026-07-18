// components/Auth/AuthCheck.js
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

/**
 * AuthCheck component to enforce Role-Based Access Control (RBAC).
 * It validates the user's role against a required role, either explicitly provided
 * or inferred from the current URL path.
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Children to render if authorized
 * @param {string} [props.requiredRole] - Explicit role required for access
 */
export default function AuthCheck({ children, requiredRole } = {}) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const userRole = localStorage.getItem("userType");

      if (!userRole) {
        router.push("/login");
        return;
      }

      // Automatically infer required role from path if not explicitly provided
      let effectiveRequiredRole = requiredRole;
      if (!effectiveRequiredRole) {
        if (router.pathname.startsWith('/admin')) effectiveRequiredRole = 'admin';
        else if (router.pathname.startsWith('/doctor')) effectiveRequiredRole = 'doctor';
        else if (router.pathname.startsWith('/patient')) effectiveRequiredRole = 'patient';
      }

      if (effectiveRequiredRole && userRole !== effectiveRequiredRole) {
        // Redirect to their own dashboard if they have a role but it's the wrong one
        // If they are a patient trying to access /admin, they go back to /patient/dashboard
        router.push(`/${userRole}/dashboard`);
      } else {
        setAllowed(true);
      }
    }
  }, [router, requiredRole]);

  if (!allowed) return null; // avoids rendering until check is done

  return <>{children}</>;
}
