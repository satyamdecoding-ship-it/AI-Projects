
"use client"

import { signInAnonymously } from "firebase/auth"
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth"
import { useRouter } from "next/navigation"
import { auth } from "../firebase/firebase"

export default function Loginpage() {
  const router = useRouter()

  const guestloginfunction = async () => {
    try {
      await signInAnonymously(auth)
      router.push("/")
    } catch (error) {
      console.error("Guest login failed", error)
    }
  }

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider()
      await signInWithPopup(auth, provider)
      router.push("/")
    } catch (error) {
      alert("Google login failed")
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">Smart Todo</h1>

        <p className="login-subtitle">
          Organize your work. Boost productivity.
        </p>

        <button className="google-btn" onClick={handleGoogleLogin}>
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            className="google-icon"
          />
          Continue with Google
        </button>

        <button
          type="button"
          onClick={guestloginfunction}
          className="guest-btn"
        >
          Continue as Guest
        </button>

        <p className="terms">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </div>

      <style jsx>{`
        .login-container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #0d1117;
          padding: 20px;
        }

        .login-box {
          width: 420px;
          max-width: 100%;
          padding: 36px;
          border-radius: 14px;
          background-color: #ffffff;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          text-align: center;
        }

        .login-title {
          margin-bottom: 12px;
          font-size: 3.2rem;
          font-weight: 800;
          letter-spacing: 0.1px;
          line-height: 0.9;
        }

        .login-subtitle {
          margin-bottom: 28px;
          color: #555;
          font-size: 1.05rem;
          line-height: 0.5;
          letter-spacing: 0.3px;
        }

        .google-btn {
          width: 100%;
          padding: 14px;
          font-size: 17px;
          font-weight: 600;
          cursor: pointer;
          border-radius: 10px;
          border: 2px solid #ddd;
          background-color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          transition: all 0.3s ease;
          margin-bottom: 14px;
        }

        .google-btn:hover {
          background-color: #f5f5f5;
        }

        .google-icon {
          width: 22px;
          height: 22px;
        }

        .guest-btn {
          width: 100%;
          padding: 13px;
          font-size: 16px;
          font-weight: 600;
          border-radius: 10px;
          border: 1px solid  #ddd;
          background-color: #e5e7eb;
          cursor: pointer;
          margin-bottom: 18px;
          transition: background-color 0.3s ease;
        }

        .guest-btn:hover {
          background-color: #d1d5db;
        }

        .terms {
          margin-top: 10px;
          font-size: 15px;
          color: #555;
          line-height: 1.5;
          letter-spacing: 0.2px;
        }

        /* MOBILE RESPONSIVE */
        @media (max-width: 480px) {
          .login-box {
            padding: 26px;
            width: 100%;
          }

          .login-title {
            font-size: 2.4rem;
            letter-spacing: 0.8px;
          }

          .login-subtitle {
            font-size: 15px;
          }

          .google-btn,
          .guest-btn {
            font-size: 15px;
            padding: 12px;
          }

          .terms {
            font-size: 11px;
          }
        }
      `}</style>
    </div>
  )
}
