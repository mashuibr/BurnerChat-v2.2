import { createServer } from "http"
import { Server } from "socket.io"
import next from "next"

console.log("Starting server...")

const dev = true
const app = next({ dev })
const handler = app.getRequestHandler()

app.prepare().then(() => {

    console.log("Next.js prepared")

    const server = createServer(handler)

    const io = new Server(server)

    io.on("connection", (socket) => {

        console.log("User connected:", socket.id)

        socket.on("chat message", (msg: string) => {
            io.emit("chat message", msg)
        })

    })

    server.listen(3000, () => {
        console.log("Server running on http://localhost:3000")
    })

})