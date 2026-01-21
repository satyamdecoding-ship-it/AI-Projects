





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
//     <div className="container">
//       <h1 className="welcome">Welcome, {user.displayName || "User"}</h1>
//       <p className="email">Email: {user.email}</p>

//       <div className="hero">
//         <h1 className="title">Smart Task Manager 🚀</h1>
//         <p className="subtitle">
//           Manage your tasks intelligently with AI-generated descriptions,
//           smart priority detection, and productivity reminders.
//         </p>
//       </div>

//       <div className="stepsContainer">
//         <h2 className="stepsTitle">How It Works</h2>

//         {[ 
//           "Go to the Tasks Page and enter only the task title.",
//           "Click on Generate Description (AI) and the AI will automatically create a clear and meaningful description for your task.",
//           "Click on Set Priority and the AI will intelligently decide whether your task is High, Medium, or Low priority.",
//           "Click on Create Task. Your task will be saved and instantly visible in the Dashboard.",
//           "The Dashboard shows a clean summary of all your tasks including their status and priority.",
//           "Once a task is completed, click the Complete checkbox. Until then, the system will keep reminding you with messages like: “Complete your top priority task!”"
//         ].map((text, idx) => (
//           <div key={idx} className="step">
//             <span className="stepNumber">{idx + 1}</span>
//             <p className="stepText">{text}</p>
//           </div>
//         ))}
//       </div>

//       <div className="footer">
//         <p>⚡ Stay focused. Stay productive. Let AI manage your tasks.</p>
//       </div>

//       <style jsx>{`
//         .container {
//           min-height: 100vh;
//           background: linear-gradient(135deg, #0f172a, #1e293b);
//           color: #ffffff;
//           padding: 40px 20px;
//           font-family: Arial, sans-serif;
//         }

//         .welcome, .email {
//           text-align: center;
//           margin: 0;
//         }

//         .hero {
//           text-align: center;
//           margin-bottom: 50px;
//         }

//         .title {
//           font-size: 42px;
//           font-weight: bold;
//           margin-bottom: 10px;
//         }

//         .subtitle {
//           font-size: 18px;
//           max-width: 700px;
//           margin: 0 auto;
//           color: #cbd5f5;
//         }

//         .stepsContainer {
//           max-width: 900px;
//           margin: 0 auto;
//           background-color: #020617;
//           border-radius: 16px;
//           padding: 30px;
//           box-shadow: 0 20px 40px rgba(0,0,0,0.4);
//         }

//         .stepsTitle {
//           font-size: 28px;
//           text-align: center;
//           margin-bottom: 30px;
//         }

//         .step {
//           display: flex;
//           align-items: flex-start;
//           gap: 16px;
//           margin-bottom: 20px;
//         }

//         .stepNumber {
//           min-width: 36px;
//           height: 36px;
//           border-radius: 50%;
//           background-color: #6366f1;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-weight: bold;
//         }

//         .stepText {
//           font-size: 16px;
//           line-height: 1.6;
//           color: #e5e7eb;
//         }

//         .footer {
//           text-align: center;
//           margin-top: 40px;
//           font-size: 14px;
//           color: #94a3b8;
//         }

//         /* ================== RESPONSIVE ================== */
//         @media (max-width: 768px) {
//           .title {
//             font-size: 32px;
//           }
//           .subtitle {
//             font-size: 16px;
//             padding: 0 10px;
//           }
//           .stepsContainer {
//             padding: 20px;
//           }
//           .stepsTitle {
//             font-size: 24px;
//           }
//           .stepText {
//             font-size: 14px;
//           }
//         }

//         @media (max-width: 480px) {
//           .title {
//             font-size: 24px;
//           }
//           .subtitle {
//             font-size: 14px;
//           }
//           .stepsContainer {
//             padding: 15px;
//           }
//           .step {
//             flex-direction: column;
//             gap: 8px;
//           }
//           .stepNumber {
//             width: 28px;
//             height: 28px;
//             font-size: 14px;
//           }
//           .stepText {
//             font-size: 13px;
//           }
//         }
//       `}</style>
//     </div>
//   )
// }





import GoogleLogin from "../components/GoogleLogin";

export default function Page() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded shadow text-center">
        <h1 className="text-2xl font-bold mb-6">Login to Smart Todo</h1>
        <GoogleLogin />
      </div>
    </div>
  );
}
