require("dotenv").config();

const http = require("http");
const app = require("./app")
const connectDB = require("./config/db")

const { initializeSocket } = require("./sockets/socket");

// Starts scheduled background jobs.
const eventReminderJob = require("./jobs/eventReminderJob");
const bookingCleanupJob = require("./jobs/bookingCleanupJob");
const eventStatusJob = require("./jobs/eventStatusJob");

const PORT = process.env.PORT || 5000; //process object comes from Node.js itself

const startServer = async () => {
    try {
        //connect to mongoDB first so we write await
        await connectDB();

        // Create HTTP server using Express app.
        const server = http.createServer(app);

        // Initialize Socket.IO.
        initializeSocket(server);
        // Start background jobs.
        eventReminderJob();
        bookingCleanupJob();
        eventStatusJob();

        //start express server
        server.listen(PORT,() => {
            console.log(`EventSphere server running on port ${PORT}`);
        });
    }
    catch(error){
        console.error("Server startup failed: ",error.message);
        process.exit(1);
    }
}

startServer();




