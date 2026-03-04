"use client"

import { useState, useEffect } from "react"
import { io, Socket } from "socket.io-client"

const socket: Socket = io()

export default function Home() {

  const [message, setMessage] = useState<string>("")
  const [messages, setMessages] = useState<string[]>([])

  useEffect(() => {

    socket.on("chat message", (msg: string) => {
      setMessages((prev) => [...prev, msg])
    })

  }, [])

  const sendMessage = () => {

    if (!message) return

    socket.emit("chat message", message)
    setMessage("")
  }

  return (
    <div className="p-10">

      <h1 className="text-2xl mb-6">Friends Chat</h1>

      <div className="border p-4 h-64 overflow-y-auto mb-4">
        {messages.map((msg, index) => (
          <p key={index}>{msg}</p>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="border p-2 flex-1"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          className="bg-black text-white px-4"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>

    </div>
  )
}