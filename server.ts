import { createServer } from "http"
import { Server } from "socket.io"
import next from "next"

console.log("Starting server...")

const dev = true
const app = next({ dev })
const handler = app.getRequestHandler()

// Define the ChatMessage type
type ChatMessage = {
  user: string
  message: string
  room: string
}

app.prepare().then(() => {

    console.log("Next.js prepared")

    const server = createServer(handler)

    const io = new Server(server)

    io.on("connection", (socket) => {
        console.log("User connected:", socket.id)

        socket.on("join-room", (room: string) => {
            socket.rooms.forEach((r) => {
                if (r !== socket.id) {
                socket.leave(r)
                }
            })

            socket.join(room)

            console.log(`${socket.id} joined room ${room}`)
        })

        socket.on("chat message", (msg: ChatMessage) => {
            socket.on("chat message", (data: ChatMessage) => {
                io.to(data.room).emit("chat message", data)
            })
        })

    })

    server.listen(3000, () => {
        console.log("Server running on http://localhost:3000")
    })

})