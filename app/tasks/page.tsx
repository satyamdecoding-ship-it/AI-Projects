
// "use client"
// import { useState } from "react"
// import { useRouter } from "next/navigation"

// export default function CreateTask() {
//   const [title, setTitle] = useState("")
//   const [description, setDescription] = useState("")
//   const [priority,setPriority] = useState("")
//   const [loading,setLoading] = useState(false)
//   const router = useRouter()

// const generateDescription = async () =>{
// setLoading(true);

// const res = await fetch("/api/ai", {
//   method:"POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({ title }),
// })
//  const data = await res.json();
//  setDescription(data)
//  setLoading(false)
// };



// const detectPriority = async()=>{
//   if(!title||!description)return ;
//   setLoading(true)
//   try{
//     const res = await fetch("/api/ai/priority", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ title, description }),
//     });
//     if(!res.ok){
//       setPriority("AI error")
//       return
//     }
//     const text = await res.text();
//     if(!text){
//       setPriority("");
//       return
//     }

//     const data = JSON.parse(text);
//     setPriority(typeof data.priority === "string" ? data.priority : "");
//   }catch(err){
//     console.error(err)
//     setPriority("failed")
// } finally{
//   setLoading(false);
// }
  
// } 
//   const addtask = () => {
//     const oldtask = localStorage.getItem("tasks")
//     const tasks = oldtask ? JSON.parse(oldtask) : []

//     const newtask = {
//       id: Date.now(),
//       title,
//       description,
//     }

//     tasks.push(newtask)
//     localStorage.setItem("tasks", JSON.stringify(tasks))
//     router.push("/dashboard")
//   }

//   return (
//     <div className="page">
//       <div className="card">
//         <h1>Create a New Task ✨</h1>

//         <input
//           type="text"
//           placeholder="Task Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />

//         <textarea
//           placeholder="Task Description"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />

//         <button onClick={addtask}>Create Task</button>
//         <button onClick={generateDescription}> Generate Description (AI)</button>
//         <button onClick={detectPriority}> Detect Priority (AI)</button>
        
//       <p>Priority: {priority}</p>
//       </div>

//       <style jsx>{`
//         .page {
//           min-height: 100vh;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: linear-gradient(135deg,rgb(83, 113, 247), #764ba2);
//           font-family: "Segoe UI", sans-serif;
//         }

//         .card {
//           background: #ffffff;
//           padding: 30px;
//           width: 100%;
//           max-width: 400px;
//           border-radius: 16px;
//           box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
//           display: flex;
//           flex-direction: column;
//           gap: 15px;
//         }

//         h1 {
//           text-align: center;
//           color: #333;
//           margin-bottom: 10px;
//         }

//         input,
//         textarea {
//           padding: 12px;
//           border-radius: 8px;
//           border: 1px solid #ccc;
//           font-size: 14px;
//           outline: none;
//           transition: border 0.3s;
//         }

//         input:focus,
//         textarea:focus {
//           border-color: #667eea;
//         }

//         textarea {
//           resize: none;
//           height: 90px;
//         }

//         button {
//           padding: 12px;
//           border-radius: 8px;
//           border: none;
//           background: linear-gradient(135deg, #667eea, #764ba2);
//           color: white;
//           font-size: 16px;
//           font-weight: bold;
//           cursor: pointer;
//           transition: transform 0.2s, box-shadow 0.2s;
//         }

//         button:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
//         }
//       `}</style>
//     </div>
//   )
// }





"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function CreateTask() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const generateDescription = async () => {
    setLoading(true)
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    })
    const data = await res.json()
    setDescription(data)
    setLoading(false)
  }

  const detectPriority = async () => {
    if (!title || !description) return
    setLoading(true)
    try {
      const res = await fetch("/api/ai/priority", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      })
      if (!res.ok) {
        setPriority("AI error")
        return
      }
      const text = await res.text()
      if (!text) {
        setPriority("")
        return
      }
      const data = JSON.parse(text)
      setPriority(typeof data.priority === "string" ? data.priority : "")
    } catch (err) {
      console.error(err)
      setPriority("failed")
    } finally {
      setLoading(false)
    }
  }

  const addtask = () => {
    const oldtask = localStorage.getItem("tasks")
    const tasks = oldtask ? JSON.parse(oldtask) : []

    const newtask = {
      id: Date.now(),
      title,
      description,
    }

    tasks.push(newtask)
    localStorage.setItem("tasks", JSON.stringify(tasks))
    router.push("/dashboard")
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Create a New Task ✨</h1>

        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button onClick={addtask}>Create Task</button>
        <button onClick={generateDescription}>
          Generate Description (AI)
        </button>
        <button onClick={detectPriority}>Detect Priority (AI)</button>

        <p className="priority">Priority: {priority}</p>
      </div>

      <style jsx>{`
        .page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgb(83, 113, 247), #764ba2);
          font-family: "Segoe UI", sans-serif;
          padding: 20px;
        }

        .card {
          background: #ffffff;
          padding: 30px;
          width: 100%;
          max-width: 400px;
          border-radius: 16px;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        h1 {
          text-align: center;
          color: #333;
          margin-bottom: 10px;
          font-size: 28px;
        }

        input,
        textarea {
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
          outline: none;
          transition: border 0.3s;
        }

        input:focus,
        textarea:focus {
          border-color: #667eea;
        }

        textarea {
          resize: none;
          height: 90px;
        }

        button {
          padding: 12px;
          border-radius: 8px;
          border: none;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
        }

        .priority {
          text-align: center;
          font-weight: bold;
          margin-top: 10px;
        }

        /* ===================== MOBILE RESPONSIVE ===================== */
        @media (max-width: 480px) {
          .card {
            padding: 20px;
          }

          h1 {
            font-size: 22px;
          }

          input,
          textarea {
            font-size: 13px;
            padding: 10px;
          }

          button {
            font-size: 14px;
            padding: 10px;
          }

          .priority {
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  )
}
