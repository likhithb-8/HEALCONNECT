// components/Auth/AuthCheck.js
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function AuthCheck({ children } = {}) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const role = localStorage.getItem("userType");
      const path = router.pathname;

      if (!role) {
        router.push("/login");
      } else {
        /**
         * Enforce role-based access control (RBAC) by checking path prefix.
         * NOTE: Client-side RBAC is a navigation-level security enhancement and
         * should NOT be a substitute for server-side authorization.
         */
        const isUnauthorized =
          (path.startsWith('/admin') && role !== 'admin') ||
          (path.startsWith('/doctor') && role !== 'doctor') ||
          (path.startsWith('/patient') && role !== 'patient');

        if (isUnauthorized) {
          // Redirect to the correct dashboard based on role
          router.push(`/${role}/dashboard`);
        } else {
          setAllowed(true);
        }
      }
    }
  }, [router, router.pathname]);

  if (!allowed) return null; // avoids rendering until check is done
  
  return <>{children}</>;
}
