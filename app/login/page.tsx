// "use client"

// import { GoogleAuthProvider, signInWithPopup } from "firebase/auth"
// import { useRouter } from "next/navigation"
// import { auth } from "../firebase/firebase"

// export default function Loginpage() {
//   const router = useRouter()

//   const handleGoogleLogin = async () => {
//     try {
//       const provider = new GoogleAuthProvider()
//       await signInWithPopup(auth, provider)
//       router.push("/")
//     } catch (error) {
//       alert("Google login failed")
//     }
//   }

//   return (
//     <div
//       style={{
//         height: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "linear-gradient(135deg, #667eea, #764ba2)",
//       }}
//     >
//       <div
//         style={{
//           width: "360px",
//           padding: "32px",
//           borderRadius: "12px",
//           backgroundColor: "#fff",
//           boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
//           textAlign: "center",
//         }}
//       >
//         <h1 style={{ marginBottom: "8px", fontSize: "28px" }}>
//           Smart Todo
//         </h1>

//         <p style={{ marginBottom: "24px", color: "#555" }}>
//           Organize your work. Boost productivity.
//         </p>

//         <button
//           onClick={handleGoogleLogin}
//           style={{
//             width: "100%",
//             padding: "12px",
//             fontSize: "16px",
//             fontWeight: "500",
//             cursor: "pointer",
//             borderRadius: "8px",
//             border: "1px solid #ddd",
//             backgroundColor: "#fff",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             gap: "10px",
//             transition: "all 0.3s ease",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.backgroundColor = "#f5f5f5"
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.backgroundColor = "#fff"
//           }}
//         >
//           <img
//             src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
//             alt="Google"
//             width={20}
//             height={20}
//           />
//           Continue with Google
//         </button>

//         <p style={{ marginTop: "20px", fontSize: "12px", color: "#888" }}>
//           By continuing, you agree to our Terms & Privacy Policy
//         </p>
//       </div>
//     </div>
//   )
// }




"use client"
import { signInAnonymously } from "firebase/auth"
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth"
import { useRouter } from "next/navigation"
import { auth } from "../firebase/firebase"

export default function Loginpage() {
  const router = useRouter()
   
  const guestloginfunction = async()=>{
    try {
      await signInAnonymously(auth)
      router.push("/dashboard")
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
        className="border px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
        >Continue as Guest</button>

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
          background: linear-gradient(135deg, #667eea, #764ba2);
          padding: 20px;
        }

        .login-box {
          width: 360px;
          max-width: 100%;
          padding: 32px;
          border-radius: 12px;
          background-color: #fff;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          text-align: center;
        }

        .login-title {
          margin-bottom: 8px;
          font-size: 28px;
        }

        .login-subtitle {
          margin-bottom: 24px;
          color: #555;
          font-size: 16px;
        }

        .google-btn {
          width: 100%;
          padding: 12px;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          border-radius: 8px;
          border: 1px solid #ddd;
          background-color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s ease;
        }

        .google-btn:hover {
          background-color: #f5f5f5;
        }

        .google-icon {
          width: 20px;
          height: 20px;
        }

        .terms {
          margin-top: 20px;
          font-size: 12px;
          color: #888;
        }

        /* MOBILE RESPONSIVE */
        @media (max-width: 480px) {
          .login-box {
            padding: 24px;
          }

          .login-title {
            font-size: 24px;
          }

          .login-subtitle {
            font-size: 14px;
          }

          .google-btn {
            font-size: 14px;
            padding: 10px;
          }

          .terms {
            font-size: 10px;
          }
        }
      `}</style>
    </div>
  )
}
