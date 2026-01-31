
"use client"

import { useState, useEffect, useRef } from "react"

interface Task {
  id: number
  title: string
  description: string
  priority?: string
  completed: boolean
  important?:boolean

}

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [editId, setEditId] = useState<number | null>(null)
  const [editTitle, setEditTitle] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [summary, setSummary] = useState("")
  const [summaryLoading, setSummaryLoading] = useState(false)
  const alertTimerRef = useRef<NodeJS.Timeout | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio("/click.mp3")
  }, [])
  const playSoundForOneSecond = () => {
   if(!audioRef.current) return
   audioRef.current.currentTime = 0;
   audioRef.current.play()
   setTimeout(()=>{
    audioRef.current?.pause()
    if(audioRef.current){
   audioRef.current.currentTime = 0;
    }
   },1000)
  }

  const handleTaskAlerts = (taskList: Task[]) => {
  
    if (alertTimerRef.current) clearInterval(alertTimerRef.current)
    const nextTask = taskList.find(t => !t.completed)
    if (!nextTask) return
    alertTimerRef.current = setInterval(() => {
      alert(`Complete this task: ${nextTask.title}`)
    }, 10 * 60 * 1000)
  }

  const handleClick = (id: number) => {
    playSoundForOneSecond()
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    )
    setTasks(updatedTasks)
    localStorage.setItem("tasks", JSON.stringify(updatedTasks))
    handleTaskAlerts(updatedTasks)
  }

  const toggleImportant = (id: number) => {
    playSoundForOneSecond()
    const updated = tasks.map(t =>
      t.id === id ? { ...t, important: !t.important } : t
    )
    setTasks(updated)
    localStorage.setItem("tasks", JSON.stringify(updated))
  }
  useEffect(() => {
    const oldTasks = localStorage.getItem("tasks")
    if (!oldTasks || oldTasks === "undefined") return
    try {
      const parsedTasks: Task[] = JSON.parse(oldTasks)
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
      task.id === editId
        ? { ...task, title: editTitle, description: editDescription }
        : task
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
                <div className="task-header">
                  <button className="tick-btn" onClick={() => handleClick(task.id)}>
                    {task.completed && <span className="completed-text">✔</span>}
                  </button>
                  <h3>{task.title}</h3>
                  <label className="important-label">
                  <input
                    type="checkbox"
                    className="important-box"
                    checked={!!task.important}
                    onChange={() => toggleImportant(task.id)}
                    title="Mark as Important"
                  />
                  <span>Important</span>
                  </label>
                </div>

                <p>{task.description}</p>

                {task.priority && (
                  <p>
                    <b>Priority:</b> {task.priority}
                  </p>
                )}

                <div className="actions">
                  <button className="delete" onClick={() => deleteTask(task.id)}>Delete</button>
                  <button className="edit" onClick={() => startEdit(task)}>Edit</button>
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
          background: linear-gradient(135deg,rgb(48, 48, 48),rgb(48, 48, 48));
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
          .important-label input {
           width: 18px;
           height: 18px;
           cursor: pointer;
           
           
        }
           .important-box {
          margin-left: 350px;
          width: 20px;
          height: 20px;
          cursor: pointer;
          border:2px solid black;
        }

        .card {
          background: #ffffff;
          padding: 20px;
          border-radius: 14px;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
        }

        .ai {
          background: #f0f4ff;
          border-left: 6px solid #007bff;
          grid-column: 1 / -1;
        }

        .task-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
        }

        .card h3 {
          margin: 0;
          color: #333;
        }

        .card p {
          color: #555;
          margin: 10px 0;
        }

        .actions {
          display: flex;
          gap: 10px;
          margin-top: 10px;
        }

        button {
          padding: 8px 12px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          font-weight: 600;
        }

        .delete {
           border: 2px solid black;
          color: black;
        }

        .edit {
          border: 2px solid black;
          color: black;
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

        .tick-btn {
          width: 22px;
          height: 22px;
          border: 2px solid #007bff;
          border-radius: 6px;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
        }

        .completed-text {
          font-size: 14px;
        }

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
        }
      `}</style>
    </div>
  )
}





       


