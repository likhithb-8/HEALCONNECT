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
        return;
      }

      // Role-based path protection
      const pathParts = path.split('/').filter(Boolean);
      const pathRole = pathParts[0]; // e.g., 'admin', 'doctor', 'patient'

      const validRoles = ['admin', 'doctor', 'patient'];

      if (validRoles.includes(pathRole) && role !== pathRole) {
        // Unauthorized role for this path, redirect to their own dashboard
        router.push(`/${role}/dashboard`);
        return;
      }

      setAllowed(true);
    }
  }, [router]);

  if (!allowed) return null; // avoids rendering until check is done
  
  return <>{children}</>;
}
