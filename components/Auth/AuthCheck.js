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

      // Secondary Role Check (Defense in Depth)
      const path = router.pathname;
      const isTryingAdmin = path.startsWith("/admin");
      const isTryingDoctor = path.startsWith("/doctor");
      const isTryingPatient = path.startsWith("/patient");

      if ((isTryingAdmin && role !== "admin") ||
          (isTryingDoctor && role !== "doctor") ||
          (isTryingPatient && role !== "patient")) {
        router.push(`/${role}/dashboard`);
        return;
      }

      setAllowed(true);
    }
  }, [router]);

  if (!allowed) return null; // avoids rendering until check is done
  
  return <>{children}</>;
}
