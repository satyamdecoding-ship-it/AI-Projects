"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

interface Task {
  id: number
  title: string
  description: string
  important?: boolean
}

export default function ImportantPage() {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    const stored = localStorage.getItem("tasks")
    if (!stored) return
    const allTasks: Task[] = JSON.parse(stored)
    setTasks(allTasks.filter(t => t.important))
  }, [])

  return (
    <div className="page">
      <Link href="/dashboard" className="back">
        ⬅ Back to Dashboard
      </Link>
      <h1>⭐ Important Tasks</h1>


      {tasks.length === 0 && <p>No important tasks yet.</p>}

      {tasks.map(task => (
        <div key={task.id} className="card">
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>
      ))}

      <style jsx>{`
        .page {
          min-height: 100vh;
          padding: 40px;
          background: #0d1117;
          color: white;
        }

        .back {
          display: inline-block;
          margin-bottom: 20px;
          color: #facc15;
        }

        .card {
          background: #161b22;
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 15px;
        }
      `}</style>
    </div>
  )
}
