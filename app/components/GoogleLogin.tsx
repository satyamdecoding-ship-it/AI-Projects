"use client";

import { useEffect, useState } from "react";
import { auth, googleProvider } from "../firebase/firebase";
import { signInWithRedirect, getRedirectResult } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function GoogleLogin() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getRedirectResult(auth)
      .then((result) => {
        if (result.user) {
          console.log("User logged in:", result.user);
          router.push("/dashboard");
        }
      })
      .catch((error) => {
        console.error("Login failed:", error);
        alert("Google login failed: " + error.message);
      });
  }, []);

  const handleLogin = () => {
    setLoading(true);
    signInWithRedirect(auth, googleProvider);
  };

  return (
    <button
      onClick={handleLogin}
      className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
      disabled={loading}
    >
      {loading ? "Loading..." : "Continue with Google"}
    </button>
  );
}
