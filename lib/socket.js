import { createServer } from "http";
import { Server } from "socket.io";

const server = createServer();
const io = new Server(server, {
    cors: {
        origin: "*",
    }
});

//Socket Functions

io.on("connection", (socket) => {
    console.log("User Connected: ",socket.id);

    //Join to specific room 
    socket.on("join-room", (roomID) => {
        socket.join(roomID);
        console.log(`User ${socket.id} joined room: ${roomID}`);
    });

    //Code change event
    socket.on("code-change", (data) => {
        const { roomID, code } = data;
        socket.to(roomID).emit("code-update", code);
    });

    //socket disconnect event
    socket.on("disconnect", () => {
        console.log("User Disconnected: ",socket.id);
    });
});

export default server;