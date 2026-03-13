"use client"

import { useState, useEffect } from "react"
import { io, Socket } from "socket.io-client"

const socket: Socket = io()
// Define the ChatMessage type
type ChatMessage = {
  user: string
  message: string
  room: string
}


export default function Home() {
  
  //username and room state
  const [username, setUsername] = useState("")
  const [room, setRoom] = useState("friends")
  const [message, setMessage] = useState<string>("")
  const [messages, setMessages] = useState<ChatMessage[]>([])

  useEffect(() => {

    socket.emit("join-room", room)

    socket.on("chat message", (msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg])
    })
    return () => {
      socket.off("chat message")
    }
  }, [room])

  const sendMessage = () => {

    if (!message || !username) return

    socket.emit("chat message", {
      user: username,
      message: message,
      room: room
    })
    setMessage("")
  }

  return (
    <div className="p-10">

      <h1 className="text-2xl mb-6">Friends Chat</h1>

      <input
        className="border p-2 mb-4"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        className="border p-2 mb-4"
        placeholder="Room name"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />
      
      <div className="border p-4 h-64 overflow-y-auto mb-4">
        {messages.map((msg, i) => (
          <p key={i}>
            <b>{msg.user}</b>: {msg.message}
          </p>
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