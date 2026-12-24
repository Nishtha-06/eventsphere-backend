// initializes Socket.IO and handles real-time client connections.

const { Server } = require("socket.io") // Server is a class provided by Socket.IO, it need to create Socket.IO server

let io;

const initializeSocket = (server) => { //We will pass our HTTP server from server.js into this function
    io = new Server(server, {
        cors: {
            origin: process.env.CLIENT_URL, //reads the frontend URL from .env
            credentials:true
        }
    })

    io.on("connection",(socket) => { //io.on() listens for an event.
        console.log(`User connected: ${socket.id}`)

        //Join a room for user-specific notifications
        //we use rooms to send notifications to specific users instead of sending them to everyone.
        socket.on("joinRoom",(userId) => {
            socket.join(userId);
            console.log(`User joined room: ${userId}`)
        })

        //handle user disconnection
        socket.on("disconnect",() => {
            console.log(`User disconnected: ${socket.id}`);
        })
    })
    return io;
}

// Returns the Socket.IO instance.
const getIO = () => {
  if (!io) {
    throw new Error("Socket.IO has not been initialized.");
  }

  return io;
};

module.exports = { initializeSocket, getIO };