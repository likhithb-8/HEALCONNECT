import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

export default function IndexAuthCheck({ children } = {}) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const SignOutNow = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("userType");
      localStorage.removeItem("username");
      router.push("/login");
    }
  };

  if (!mounted) return null;

  const userType = localStorage.getItem("userType");
  const path = router.pathname;

  if (!userType) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
       <h2>You Don&apos;t Have Access!</h2>
        <p>Dashboard can only be accessed by Legitimate User.</p>
        <button onClick={() => router.push("/login")} style={{ marginRight: "1rem" }}>
          Go to Login
        </button>
        <button onClick={SignOutNow}>Sign Out</button>
      </div>
    );
  }

  // Path-based role validation
  const pathParts = path.split('/').filter(Boolean);
  const pathRole = pathParts[0];
  const validRoles = ['admin', 'doctor', 'patient'];

  if (validRoles.includes(pathRole) && userType !== pathRole) {
    // If user has a role but is accessing the wrong dashboard
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>Access Denied</h2>
        <p>You do not have permission to access the {pathRole} dashboard.</p>
        <button
          onClick={() => router.push(`/${userType}/dashboard`)}
          style={{
            marginRight: "1rem",
            padding: "8px 16px",
            background: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          Go to Your Dashboard
        </button>
        <button
          onClick={SignOutNow}
          style={{
            padding: "8px 16px",
            background: "#f44336",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          Sign Out
        </button>
      </div>
    );
  }

  return <>{children}</>;
}
