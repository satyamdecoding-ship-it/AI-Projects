
// "use client"
// import { useRouter } from "next/navigation"
// import { signOut } from "firebase/auth"
// import { auth } from "../firebase/firebase"

// export default function Navbar() {
//   const router = useRouter()
   
//   const  handlelogout = async()=> {
//     await signOut(auth);
//     router.push("/login")
//   }
//   return (
//     <div className="navbar">
//       <h2 className="logo">My App 🚀</h2>

//       <button onClick={() => router.push("/")}>Home</button>
//       <button onClick={() => router.push("/dashboard")}>Dashboard</button>
//       <button onClick={() => router.push("/tasks")}>Tasks</button>
//       <button
//         onClick={handlelogout}
//         style={{
//           marginTop: "auto",
//           background: "#ef4444",
//           color: "white",
//           padding: "10px",
//           border: "none",
//           borderRadius: "6px",
//           cursor: "pointer",
//         }}
//       >
//         Logout
//       </button>

  
//       <style jsx>{`
//         .navbar {
//           width: 220px;
//           height: 104vh;
//           padding: 20px;
//           background: linear-gradient(180deg, #667eea, #764ba2);
//           display: flex;
//           flex-direction: column;
//           gap: 14px;
//           box-sizing: border-box;
//           color: white;
//         }

//         .logo {
//           text-align: center;
//           margin-bottom: 20px;
//           font-size: 20px;
//           font-weight: bold;
//         }

//         button {
//           padding: 12px;
//           border-radius: 8px;
//           border: none;
//           background: rgba(255, 255, 255, 0.15);
//           color: white;
//           font-size: 15px;
//           cursor: pointer;
//           transition: background 0.2s ease, transform 0.2s ease;
//         }

//         button:hover {
//           background: rgba(255, 255, 255, 0.3);
//           transform: translateX(4px);
//         }

//         button:active {
//           transform: scale(0.98);
//         }
//       `}</style>
//     </div>
//   )
// }






"use client"

import { useRouter } from "next/navigation"
import { signOut } from "firebase/auth"
import { auth } from "../firebase/firebase"
import { useState } from "react"

export default function Navbar() {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const handleLogout = async () => {
    await signOut(auth)
    router.push("/login")
  }

  return (
    <>
      {/* ===== TOP BAR (MOBILE) ===== */}
      <div className="topbar">
        <h2 className="logo">My App 🚀</h2>
        <button className="menuBtn" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* ===== SIDEBAR ===== */}
      <nav className={`navbar ${open ? "open" : ""}`}>
        <h2 className="logo desktopLogo">My App 🚀</h2>

        <button onClick={() => { router.push("/"); setOpen(false) }}>
          Home
        </button>
        <button onClick={() => { router.push("/dashboard"); setOpen(false) }}>
          Dashboard
        </button>
        <button onClick={() => { router.push("/tasks"); setOpen(false) }}>
          Tasks
        </button>

        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      <style jsx>{`
        /* ===== TOP BAR ===== */
        .topbar {
          display: none;
          height: 60px;
          background: linear-gradient(90deg, #667eea, #764ba2);
          color: white;
          padding: 0 16px;
          align-items: center;
          justify-content: space-between;
        }

        .menuBtn {
          font-size: 24px;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
        }

        /* ===== SIDEBAR ===== */
        .navbar {
          width: 220px;
          min-height: 100vh;
          padding: 20px;
          background: linear-gradient(180deg, #667eea, #764ba2);
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-sizing: border-box;
          color: white;
        }

        .logo {
          text-align: center;
          margin-bottom: 20px;
          font-size: 20px;
          font-weight: bold;
        }

        button {
          padding: 12px;
          border-radius: 8px;
          border: none;
          background: rgba(255, 255, 255, 0.15);
          color: white;
          font-size: 15px;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.2s ease;
        }

        button:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: translateX(4px);
        }

        .logout {
          margin-top: auto;
          background: #ef4444;
        }

        /* ===== MOBILE VIEW ===== */
        @media (max-width: 768px) {
          .topbar {
            display: flex;
          }

          .navbar {
            position: fixed;
            top: 60px;
            left: -100%;
            width: 220px;
            height: calc(100vh - 60px);
            transition: left 0.3s ease;
            z-index: 1000;
          }

          .navbar.open {
            left: 0;
          }

          .desktopLogo {
            display: none;
          }
        }
      `}</style>
    </>
  )
}
