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
  const [joinedRoom, setJoinedRoom] = useState("")

  useEffect(() => {
    socket.on("chat message", (msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg])
    })
    return () => {
      socket.off("chat message")
    }
  }, [room])

  const joinRoom = () => {
    if (!room) return

    socket.emit("join-room", room)
    setJoinedRoom(room)
  }

  const sendMessage = () => {

    if (!message || !username || !joinedRoom) return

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
        className="border p-2 mb-2"
        placeholder="Room name"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2 mb-4"
        onClick={joinRoom}
        disabled={joinedRoom === room}
      >
        Join Room
      </button>
      {joinedRoom && (
        <p className="text-green-600 mb-4">
          Joined room: {joinedRoom}
        </p>
      )}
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