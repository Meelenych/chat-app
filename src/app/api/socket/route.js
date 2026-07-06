// import { Server } from "socket.io";

// let io;

// export function GET() {
//     if (!io) {
//         io = new Server(3001, {
//             cors: {
//                 origin: "*",
//             },
//         });

//         io.on("connection", (socket) => {
//             console.log(socket.handshake.auth);

//             // const username = socket.handshake.auth.username || "Anonymous";
//             // console.log(`Client connected: ${username}`);

//             socket.on("message", (msg) => {
//                 io.emit("message", { user: socket.handshake.auth.username || "Anonymous", text: msg });
//             });
//         });

//         console.log("Socket.IO server started on :3001");
//     }

//     return new Response("Socket initialized");
// }
