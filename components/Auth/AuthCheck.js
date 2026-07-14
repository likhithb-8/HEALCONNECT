// components/Auth/AuthCheck.js
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function AuthCheck({ children, requiredRole } = {}) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const role = localStorage.getItem("userType");
      const path = router.pathname;

      if (!role) {
        router.push("/login");
        return;
      }

      // Determine required role if not provided based on path
      let targetRole = requiredRole;
      if (!targetRole) {
        if (path.startsWith("/admin")) targetRole = "admin";
        else if (path.startsWith("/doctor")) targetRole = "doctor";
        else if (path.startsWith("/patient")) targetRole = "patient";
      }

      // Check if user has the required role
      if (targetRole && role !== targetRole) {
        // Unauthorized - redirect to their actual dashboard
        // If they don't have a valid role, send back to login
        if (role === "admin" || role === "doctor" || role === "patient") {
          router.push(`/${role}/dashboard`);
        } else {
          router.push("/login");
        }
        return;
      }

      setAllowed(true);
    }
  }, [router, requiredRole]);

  if (!allowed) return null; // avoids rendering until check is done

  return <>{children}</>;
}
