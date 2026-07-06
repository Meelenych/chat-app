import { createServer } from "http";
import { Server } from "socket.io";

const httpServer = createServer();

const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:3000",
    },
});

io.on("connection", (socket) => {
    const username = socket.handshake.auth.username || "Anonymous";

    console.log(username, "connected");
    io.emit("system", {
        text: `${username} joined the chat`,
        type: "join",
    });

    socket.on("message", (msg) => {
        io.emit("message", {
            user: username,
            text: msg,
            timestamp: new Date().toLocaleTimeString(),
        });
    });

    socket.on("disconnect", () => {
        console.log(`${username} disconnected`);

        io.emit("system", {
            text: `${username} left the chat`,
            type: "leave",
        });
    });
});

httpServer.listen(3001, () => {
    console.log("Socket.IO running on :3001");
});