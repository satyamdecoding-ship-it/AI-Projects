
// "use client"

// import { useState, useEffect, useRef } from "react"

// interface Task {
//   id: number
//   title: string
//   description: string
//   priority?: string
//   completed: boolean
// }

// export default function Dashboard() {
//   const [tasks, setTasks] = useState<Task[]>([])
//   const [editId, setEditId] = useState<number | null>(null)
//   const [editTitle, setEditTitle] = useState("")
//   const [editDescription, setEditDescription] = useState("")


//   const [summary, setSummary] = useState("")
//   const [summaryLoading, setSummaryLoading] = useState(false)

 
//   const alertTimerRef = useRef<NodeJS.Timeout | null>(null)

 
//   const handleTaskAlerts = (taskList: Task[]) => {
//     if (alertTimerRef.current) {
//       clearInterval(alertTimerRef.current)
//       alertTimerRef.current = null
//     }

//     const nextTask = taskList.find(t => !t.completed)
//     if (!nextTask) return

//     alertTimerRef.current = setInterval(() => {
//       alert(`Complete this task: ${nextTask.title}`)
//     }, 10*60*1000)
//   }

//   const handleClick = (id: number) => {
//     const updatedTasks = tasks.map(task =>
//       task.id === id
//         ? { ...task, completed: !task.completed }
//         : task
//     )

//     setTasks(updatedTasks)
//     localStorage.setItem("tasks", JSON.stringify(updatedTasks))
//     handleTaskAlerts(updatedTasks)
//   }


//   useEffect(() => {
//     const oldTasks = localStorage.getItem("tasks")
//     if (!oldTasks || oldTasks === "undefined") return

//     try {
//       const parsedTasks: Task[] = JSON.parse(oldTasks).map((task: any) => ({
//         id: task.id,
//         title: task.title || "",
//         description:
//           typeof task.description === "string"
//             ? task.description
//             : task.description?.description || "",
//         priority:
//           typeof task.priority === "string"
//             ? task.priority
//             : task.priority?.priority || "",
//         completed: Boolean(task.completed),
//       }))

//       setTasks(parsedTasks)
//       generateAISummary(parsedTasks)
//       handleTaskAlerts(parsedTasks)
//     } catch {
//       setTasks([])
//     }
//   }, [])

 
//   const generateAISummary = async (taskList: Task[]) => {
//     if (taskList.length === 0) return
//     setSummaryLoading(true)

//     try {
//       const res = await fetch("/api/ai/summary", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ tasks: taskList }),
//       })
//       const data = await res.json()
//       setSummary(typeof data.summary === "string" ? data.summary : "")
//     } catch {
//       setSummary("Error generating summary")
//     }

//     setSummaryLoading(false)
//   }


//   const deleteTask = (id: number) => {
//     const newTasks = tasks.filter(task => task.id !== id)
//     setTasks(newTasks)
//     localStorage.setItem("tasks", JSON.stringify(newTasks))
//     generateAISummary(newTasks)
//     handleTaskAlerts(newTasks)
//   }

//   const startEdit = (task: Task) => {
//     setEditId(task.id)
//     setEditTitle(task.title)
//     setEditDescription(task.description)
//   }

//   const saveTask = () => {
//     if (editId === null) return

//     const updatedTasks = tasks.map(task =>
//       task.id === editId
//         ? { ...task, title: editTitle, description: editDescription }
//         : task
//     )

//     setTasks(updatedTasks)
//     localStorage.setItem("tasks", JSON.stringify(updatedTasks))
//     setEditId(null)
//     generateAISummary(updatedTasks)
//   }

//   return (
//     <div className="page">
//       <h1 className="title">My Tasks Dashboard 🚀</h1>

//       <div className="card ai">
//         <h3>🤖 AI Task Summary</h3>
//         {summaryLoading ? (
//           <p>Analyzing your tasks...</p>
//         ) : (
//           <p>{summary || "No summary available yet."}</p>
//         )}
//       </div>

      
//       {tasks.map(task => (
//         <div key={task.id} className="card">
//           {editId !== task.id ? (
//             <>
//               <h3>{task.title}</h3>
//               <p>{task.description}</p>

//               {task.priority && (
//                 <p>
//                   <b>Priority:</b> {task.priority}
//                 </p>
//               )}

//               <div className="actions">
//                 <button className="delete" onClick={() => deleteTask(task.id)}>
//                   Delete
//                 </button>
//                 <button className="edit" onClick={() => startEdit(task)}>
//                   Edit
//                 </button>

                
//                 <button
//                   onClick={() => handleClick(task.id)}
//                   style={{
//                     position:"absolute",
//                     top:"12px",
//                     right:"12px",
//                     width: "26px",
//                     height: "26px",
//                     border: "2px solid #007bff",
//                     borderRadius: "6px",
//                     background: "white",
//                     cursor: "pointer",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     color: "#007bff",
//                     fontSize: "18px",
//                     fontWeight: "bold",
//                   }}
//                 >
//                  <span style={{
//                     position:"absolute",
//                     top:"-1px",
//                     right:"30px",
//                   }}>completed:</span> {task.completed && "✔"}
//                 </button>

//               </div>
//             </>
//           ) : (
//             <>
//               <input
//                 value={editTitle}
//                 onChange={e => setEditTitle(e.target.value)}
//               />
//               <input
//                 value={editDescription}
//                 onChange={e => setEditDescription(e.target.value)}
//               />
//               <button className="save" onClick={saveTask}>
//                 Save
//               </button>
//             </>
//           )}
//         </div>
//       ))}

   
//       <style jsx>{`
//         .page {
//           min-height: 100vh;
//           padding: 40px;
//           background: linear-gradient(135deg, #1d2671, #c33764);
//           font-family: "Segoe UI", sans-serif;
//         }

//         .title {
//           text-align: center;
//           color: #fff;
//           margin-bottom: 30px;
//           font-size: 32px;
//         }

//         .card {
//           background: #ffffff;
//           padding: 20px;
//           margin-bottom: 15px;
//           border-radius: 14px;
//           box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
//         }

//         .ai {
//           background: #f0f4ff;
//           border-left: 6px solid #667eea;
//         }

//         .card h3 {
//           margin: 0;
//           color: #333;
//         }

//         .card p {
//           color: #555;
//           margin: 10px 0 15px;
//         }

//         .actions {
//           position:relative;
//           display: flex;
//           gap: 10px;
//         }

//         button {
//           padding: 8px 12px;
//           border-radius: 6px;
//           border: none;
//           cursor: pointer;
//           font-weight: 600;
//         }

//         .delete {
//           background: #ff4d4d;
//           color: white;
//         }

//         .edit {
//           background: #667eea;
//           color: white;
//         }

//         .save {
//           background: #28a745;
//           color: white;
//           margin-top: 10px;
//         }

//         input {
//           width: 100%;
//           padding: 10px;
//           margin-bottom: 10px;
//           border-radius: 6px;
//           border: 1px solid #ccc;
//         }

//         input:focus {
//           outline: none;
//           border-color: #667eea;
//         }

//         .tick-btn {
//           width: 30px;
//           height: 30px;
//           border: 2px solid #007bff;
//           border-radius: 6px;
//           background: white;
//           cursor: pointer;
//           font-size: 18px;
//           color: #007bff;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }
//       `}</style>
//     </div>
//   )
// }







"use client"

import { useState, useEffect, useRef } from "react"

interface Task {
  id: number
  title: string
  description: string
  priority?: string
  completed: boolean
}

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [editId, setEditId] = useState<number | null>(null)
  const [editTitle, setEditTitle] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [summary, setSummary] = useState("")
  const [summaryLoading, setSummaryLoading] = useState(false)
  const alertTimerRef = useRef<NodeJS.Timeout | null>(null)

  const handleTaskAlerts = (taskList: Task[]) => {
    if (alertTimerRef.current) clearInterval(alertTimerRef.current)
    const nextTask = taskList.find(t => !t.completed)
    if (!nextTask) return
    alertTimerRef.current = setInterval(() => {
      alert(`Complete this task: ${nextTask.title}`)
    }, 10 * 60 * 1000)
  }

  const handleClick = (id: number) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    )
    setTasks(updatedTasks)
    localStorage.setItem("tasks", JSON.stringify(updatedTasks))
    handleTaskAlerts(updatedTasks)
  }

  useEffect(() => {
    const oldTasks = localStorage.getItem("tasks")
    if (!oldTasks || oldTasks === "undefined") return
    try {
      const parsedTasks: Task[] = JSON.parse(oldTasks).map((task: any) => ({
        id: task.id,
        title: task.title || "",
        description:
          typeof task.description === "string"
            ? task.description
            : task.description?.description || "",
        priority:
          typeof task.priority === "string"
            ? task.priority
            : task.priority?.priority || "",
        completed: Boolean(task.completed),
      }))
      setTasks(parsedTasks)
      generateAISummary(parsedTasks)
      handleTaskAlerts(parsedTasks)
    } catch {
      setTasks([])
    }
  }, [])

  const generateAISummary = async (taskList: Task[]) => {
    if (taskList.length === 0) return
    setSummaryLoading(true)
    try {
      const res = await fetch("/api/ai/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks: taskList }),
      })
      const data = await res.json()
      setSummary(typeof data.summary === "string" ? data.summary : "")
    } catch {
      setSummary("Error generating summary")
    }
    setSummaryLoading(false)
  }

  const deleteTask = (id: number) => {
    const newTasks = tasks.filter(task => task.id !== id)
    setTasks(newTasks)
    localStorage.setItem("tasks", JSON.stringify(newTasks))
    generateAISummary(newTasks)
    handleTaskAlerts(newTasks)
  }

  const startEdit = (task: Task) => {
    setEditId(task.id)
    setEditTitle(task.title)
    setEditDescription(task.description)
  }

  const saveTask = () => {
    if (editId === null) return
    const updatedTasks = tasks.map(task =>
      task.id === editId ? { ...task, title: editTitle, description: editDescription } : task
    )
    setTasks(updatedTasks)
    localStorage.setItem("tasks", JSON.stringify(updatedTasks))
    setEditId(null)
    generateAISummary(updatedTasks)
  }

  return (
    <div className="page">
      <h1 className="title">My Tasks Dashboard 🚀</h1>

      <div className="card ai">
        <h3>🤖 AI Task Summary</h3>
        {summaryLoading ? <p>Analyzing your tasks...</p> : <p>{summary || "No summary available yet."}</p>}
      </div>

      <div className="tasks-container">
        {tasks.map(task => (
          <div key={task.id} className="card task-card">
            {editId !== task.id ? (
              <>
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                {task.priority && (
                  <p>
                    <b>Priority:</b> {task.priority}
                  </p>
                )}

                <div className="actions">
                  <button className="delete" onClick={() => deleteTask(task.id)}>Delete</button>
                  <button className="edit" onClick={() => startEdit(task)}>Edit</button>
                  <button className="tick-btn" onClick={() => handleClick(task.id)}>
                    <span className="completed-text">completed:</span> {task.completed && "✔"}
                  </button>
                </div>
              </>
            ) : (
              <>
                <input value={editTitle} onChange={e => setEditTitle(e.target.value)} />
                <input value={editDescription} onChange={e => setEditDescription(e.target.value)} />
                <button className="save" onClick={saveTask}>Save</button>
              </>
            )}
          </div>
        ))}
      </div>

      <style jsx>{`
        .page {
          min-height: 100vh;
          padding: 40px;
          background: linear-gradient(135deg, #1d2671, #c33764);
          font-family: "Segoe UI", sans-serif;
        }

        .title {
          text-align: center;
          color: #fff;
          margin-bottom: 30px;
          font-size: 32px;
        }

        .tasks-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .card {
          background: #ffffff;
          padding: 20px;
          border-radius: 14px;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
          position: relative;
        }

        .ai {
          background: #f0f4ff;
          border-left: 6px solid #667eea;
          grid-column: 1 / -1;
        }

        .card h3 {
          margin: 0;
          color: #333;
        }

        .card p {
          color: #555;
          margin: 10px 0 15px;
        }

        .actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 10px;
          align-items: center;
        }

        button {
          padding: 8px 12px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          font-weight: 600;
        }

        .delete {
          background: #ff4d4d;
          color: white;
        }

        .edit {
          background: #667eea;
          color: white;
        }

        .save {
          background: #28a745;
          color: white;
          margin-top: 10px;
        }

        input {
          width: 100%;
          padding: 10px;
          margin-bottom: 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
        }

        input:focus {
          outline: none;
          border-color: #667eea;
        }

        .tick-btn {
          width: auto;
          min-width: 80px;
          height: 30px;
          border: 2px solid #007bff;
          border-radius: 6px;
          background: white;
          cursor: pointer;
          font-size: 14px;
          color: #007bff;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 8px;
        }

        .completed-text {
          margin-right: 5px;
          font-size: 12px;
          font-weight: normal;
        }

        /* MOBILE RESPONSIVE */
        @media (max-width: 768px) {
          .page {
            padding: 20px;
          }

          .title {
            font-size: 28px;
          }

          .card {
            padding: 15px;
          }

          .tick-btn {
            font-size: 12px;
            min-width: 70px;
            height: 28px;
          }
        }
      `}</style>
    </div>
  )
}
