// components/Auth/AuthCheck.js
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function AuthCheck({ children } = {}) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const role = localStorage.getItem("userType");
      if (!role) {
        router.push("/login");
        return;
      }

      // Defense in depth: Verify role against URL path prefix
      const pathPrefix = router.pathname.split('/')[1];
      const protectedPrefixes = ['admin', 'doctor', 'patient'];

      if (protectedPrefixes.includes(pathPrefix) && role !== pathPrefix) {
        // Unauthorized access attempt to a different role's area
        router.push(`/${role}/dashboard`);
        return;
      }

      setAllowed(true);
    }
  }, [router]);

  if (!allowed) return null; // avoids rendering until check is done
  
  return <>{children}</>;
}
