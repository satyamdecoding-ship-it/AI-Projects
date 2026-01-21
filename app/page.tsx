


// "use client"

// import { onAuthStateChanged } from "firebase/auth"
// import { auth } from "./firebase/firebase" 
// import { useEffect, useState } from "react"
// import { useRouter } from "next/navigation"


// export default function Home() {
//   const [user, setUser] = useState<any>(null)
//   const router = useRouter()
  
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentuser) => {
//       if (!currentuser) {
//         router.push("/login")
//       } else {
//         setUser(currentuser)
//       }
//     })
//     return () => unsubscribe()
//   }, [router])

 

//   if (!user) return null

//   return (
//     <div style={styles.container}>
//       <h1>Welcome, {user.displayName || "User"}</h1>
//       <p>Email: {user.email}</p>
    
    
//       <div style={styles.hero}>
//         <h1 style={styles.title}>Smart Task Manager 🚀</h1>
//         <p style={styles.subtitle}>
//           Manage your tasks intelligently with AI-generated descriptions,
//           smart priority detection, and productivity reminders.
//         </p>
//       </div>

//       <div style={styles.stepsContainer}>
//         <h2 style={styles.stepsTitle}>How It Works</h2>

//         <div style={styles.step}>
//           <span style={styles.stepNumber}>1</span>
//           <p style={styles.stepText}>
//             Go to the <strong>Tasks Page</strong> and enter only the task title.
//           </p>
//         </div>

//         <div style={styles.step}>
//           <span style={styles.stepNumber}>2</span>
//           <p style={styles.stepText}>
//             Click on <strong>Generate Description (AI)</strong> and the AI will
//             automatically create a clear and meaningful description for your task.
//           </p>
//         </div>

//         <div style={styles.step}>
//           <span style={styles.stepNumber}>3</span>
//           <p style={styles.stepText}>
//             Click on <strong>Set Priority</strong> and the AI will intelligently
//             decide whether your task is <strong>High</strong>, <strong>Medium</strong>,
//             or <strong>Low</strong> priority.
//           </p>
//         </div>

//         <div style={styles.step}>
//           <span style={styles.stepNumber}>4</span>
//           <p style={styles.stepText}>
//             Click on <strong>Create Task</strong>. Your task will be saved and
//             instantly visible in the <strong>Dashboard</strong>.
//           </p>
//         </div>

//         <div style={styles.step}>
//           <span style={styles.stepNumber}>5</span>
//           <p style={styles.stepText}>
//             The <strong>Dashboard</strong> shows a clean summary of all your tasks
//             including their status and priority.
//           </p>
//         </div>

//         <div style={styles.step}>
//           <span style={styles.stepNumber}>6</span>
//           <p style={styles.stepText}>
//             Once a task is completed, click the <strong>Complete</strong> checkbox.
//             Until then, the system will keep reminding you with messages like:
//             <em> “Complete your top priority task!”</em>
//           </p>
//         </div>
//       </div>

//       <div style={styles.footer}>
//         <p>⚡ Stay focused. Stay productive. Let AI manage your tasks.</p>
//       </div>
//     </div>
//   )
// }

// /* ===================== STYLES ===================== */

// const styles = {
//   container: {
//     minHeight: "100vh",
//     background: "linear-gradient(135deg, #0f172a, #1e293b)",
//     color: "#ffffff",
//     padding: "40px 20px",
//     fontFamily: "Arial, sans-serif",
//   },

//   hero: {
//     textAlign: "center" as const,
//     marginBottom: "50px",
//   },

//   title: {
//     fontSize: "42px",
//     fontWeight: "bold",
//     marginBottom: "10px",
//   },

//   subtitle: {
//     fontSize: "18px",
//     maxWidth: "700px",
//     margin: "0 auto",
//     color: "#cbd5f5",
//   },

//   stepsContainer: {
//     maxWidth: "900px",
//     margin: "0 auto",
//     backgroundColor: "#020617",
//     borderRadius: "16px",
//     padding: "30px",
//     boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
//   },

//   stepsTitle: {
//     fontSize: "28px",
//     textAlign: "center" as const,
//     marginBottom: "30px",
//   },

//   step: {
//     display: "flex",
//     alignItems: "flex-start",
//     gap: "16px",
//     marginBottom: "20px",
//   },

//   stepNumber: {
//     minWidth: "36px",
//     height: "36px",
//     borderRadius: "50%",
//     backgroundColor: "#6366f1",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     fontWeight: "bold",
//   },

//   stepText: {
//     fontSize: "16px",
//     lineHeight: "1.6",
//     color: "#e5e7eb",
//   },

//   footer: {
//     textAlign: "center" as const,
//     marginTop: "40px",
//     fontSize: "14px",
//     color: "#94a3b8",
//   },
// }






"use client"

import { onAuthStateChanged } from "firebase/auth"
import { auth } from "./firebase/firebase" 
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const router = useRouter()
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentuser) => {
      if (!currentuser) {
        router.push("/login")
      } else {
        setUser(currentuser)
      }
    })
    return () => unsubscribe()
  }, [router])

  if (!user) return null

  return (
    <div className="container">
      <h1 className="welcome">Welcome, {user.displayName || "User"}</h1>
      <p className="email">Email: {user.email}</p>

      <div className="hero">
        <h1 className="title">Smart Task Manager 🚀</h1>
        <p className="subtitle">
          Manage your tasks intelligently with AI-generated descriptions,
          smart priority detection, and productivity reminders.
        </p>
      </div>

      <div className="stepsContainer">
        <h2 className="stepsTitle">How It Works</h2>

        {[ 
          "Go to the Tasks Page and enter only the task title.",
          "Click on Generate Description (AI) and the AI will automatically create a clear and meaningful description for your task.",
          "Click on Set Priority and the AI will intelligently decide whether your task is High, Medium, or Low priority.",
          "Click on Create Task. Your task will be saved and instantly visible in the Dashboard.",
          "The Dashboard shows a clean summary of all your tasks including their status and priority.",
          "Once a task is completed, click the Complete checkbox. Until then, the system will keep reminding you with messages like: “Complete your top priority task!”"
        ].map((text, idx) => (
          <div key={idx} className="step">
            <span className="stepNumber">{idx + 1}</span>
            <p className="stepText">{text}</p>
          </div>
        ))}
      </div>

      <div className="footer">
        <p>⚡ Stay focused. Stay productive. Let AI manage your tasks.</p>
      </div>

      <style jsx>{`
        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f172a, #1e293b);
          color: #ffffff;
          padding: 40px 20px;
          font-family: Arial, sans-serif;
        }

        .welcome, .email {
          text-align: center;
          margin: 0;
        }

        .hero {
          text-align: center;
          margin-bottom: 50px;
        }

        .title {
          font-size: 42px;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .subtitle {
          font-size: 18px;
          max-width: 700px;
          margin: 0 auto;
          color: #cbd5f5;
        }

        .stepsContainer {
          max-width: 900px;
          margin: 0 auto;
          background-color: #020617;
          border-radius: 16px;
          padding: 30px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }

        .stepsTitle {
          font-size: 28px;
          text-align: center;
          margin-bottom: 30px;
        }

        .step {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 20px;
        }

        .stepNumber {
          min-width: 36px;
          height: 36px;
          border-radius: 50%;
          background-color: #6366f1;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        .stepText {
          font-size: 16px;
          line-height: 1.6;
          color: #e5e7eb;
        }

        .footer {
          text-align: center;
          margin-top: 40px;
          font-size: 14px;
          color: #94a3b8;
        }

        /* ================== RESPONSIVE ================== */
        @media (max-width: 768px) {
          .title {
            font-size: 32px;
          }
          .subtitle {
            font-size: 16px;
            padding: 0 10px;
          }
          .stepsContainer {
            padding: 20px;
          }
          .stepsTitle {
            font-size: 24px;
          }
          .stepText {
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .title {
            font-size: 24px;
          }
          .subtitle {
            font-size: 14px;
          }
          .stepsContainer {
            padding: 15px;
          }
          .step {
            flex-direction: column;
            gap: 8px;
          }
          .stepNumber {
            width: 28px;
            height: 28px;
            font-size: 14px;
          }
          .stepText {
            font-size: 13px;
          }
        }
      `}</style>
    </div>
  )
}
