
// "use client"

// import { useRouter } from "next/navigation"
// import { signOut } from "firebase/auth"
// import { auth } from "../firebase/firebase"
// import { useState } from "react"

// export default function Navbar() {
//   const router = useRouter()
//   const [open, setOpen] = useState(false)

//   const handleLogout = async () => {
//     await signOut(auth)
//     router.push("/login")
//   }

//   return (
//     <>
//       {/* ===== TOP BAR (MOBILE) ===== */}
//       <div className="topbar">
//         <h2 className="logo">Smart Todo 🚀</h2>
//         <button className="menuBtn" onClick={() => setOpen(!open)}>
//           ☰
//         </button>
//       </div>

//       {/* ===== SIDEBAR ===== */}
//       <nav className={`navbar ${open ? "open" : ""}`}>
//         <h2 className="logo desktopLogo">My App 🚀</h2>

//         <button onClick={() => { router.push("/"); setOpen(false) }}>
//           Home
//         </button>
//         <button onClick={() => { router.push("/dashboard"); setOpen(false) }}>
//           Tasks
//         </button>
//         <button onClick={() => { router.push("/tasks"); setOpen(false) }}>
//           Create Task
//         </button>
//         <button onClick={() => { router.push("/important"); setOpen(false) }}>
//           Important
//         </button>

//         <button className="logout" onClick={handleLogout}>
//           Logout
//         </button>
//       </nav>

//       <style jsx>{`
//         /* ===== TOP BAR ===== */
//         .topbar {
//           display: none;
//           height: 60px;
//           background:rgb(3, 7, 12) ;
//           color: white;
//           padding: 0 16px;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .menuBtn {
//           font-size: 24px;
//           background: none;
//           border: none;
//           color: white;
//           cursor: pointer;
//         }

//         /* ===== SIDEBAR ===== */
//         .navbar {
//           width: 220px;
//           min-height: 100vh;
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

//         .logout {
//           margin-top: auto;
//           background: #ef4444;
//         }

//         /* ===== MOBILE VIEW ===== */
//         @media (max-width: 768px) {
//           .topbar {
//             display: flex;
//           }

//           .navbar {
//             position: fixed;
//             top: 60px;
//             left: -100%;
//             width: 220px;
//             height: calc(100vh - 60px);
//             transition: left 0.3s ease;
//             z-index: 1000;
//           }

//           .navbar.open {
//             left: 0;
//           }

//           .desktopLogo {
//             display: none;
//           }
//         }
//       `}</style>
//     </>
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
        <h2 className="logo">Smart Todo 🚀</h2>
        <button className="menuBtn" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* ===== SIDEBAR ===== */}
      <nav className={`navbar ${open ? "open" : ""}`}>
        <h2 className="logo desktopLogo">Smart Todo</h2>

        <button onClick={() => { router.push("/"); setOpen(false) }}>
          🏠 Home
        </button>
        <button onClick={() => { router.push("/dashboard"); setOpen(false) }}>
          📋 Tasks
        </button>
        <button onClick={() => { router.push("/tasks"); setOpen(false) }}>
          ✏️ Create Task
        </button>
        <button onClick={() => { router.push("/important"); setOpen(false) }}>
          ⭐ Important Task 
        </button>

        <button className="logout" onClick={handleLogout}>
          🚪 Logout
        </button>
      </nav>

      <style jsx>{`
        /* ===== TOP BAR ===== */
        .topbar {
          display: none;
          height: 60px;
          background: #0b0f1a;
          color: white;
          padding: 0 16px;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .menuBtn {
          font-size: 26px;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
        }

        /* ===== SIDEBAR ===== */
        .navbar {
          width: 230px;
          min-height: 100vh;
          padding: 22px;
          background: linear-gradient(180deg, #0b0f1a, #05070d);
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-sizing: border-box;
          color: white;
          border-right: 1px solid rgba(255,255,255,0.08);
        }

        .logo {
          text-align: center;
          margin-bottom: 24px;
          font-size: 21px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

       

         button {
         padding: 13px;
         border-radius: 10px;
         border: none;
         background: rgba(255, 255, 255, 0.08);
         color: white;
         font-size: 15px;
         font-weight: 600;   /* 👈 makes buttons bold but elegant */
         cursor: pointer;
         text-align: left;
         letter-spacing: 0.3px; /* 👈 subtle premium feel */
         transition: all 0.25s ease;
          }

        button:hover {
          background: rgba(255, 255, 255, 0.18);
          transform: translateX(6px);
          box-shadow: 0 4px 14px rgba(0,0,0,0.4);
        }

        .logout {
          margin-top: auto;
          background: linear-gradient(135deg, #ef4444, #dc2626);
        }

        .logout:hover {
          background: linear-gradient(135deg, #f87171, #ef4444);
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
            width: 230px;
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
