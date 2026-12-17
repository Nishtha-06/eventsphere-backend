require("dotenv").config();

const app = require("./app")
const connectDB = require("./config/db")

const PORT = process.env.PORT || 5000; //process object comes from Node.js itself

const startServer = async () => {
    try {
        //connect to mongoDB first so we write await
        await connectDB();

        //start express server
        app.listen(PORT,() => {
            console.log(`EventSphere server running on port ${PORT}`);
        });
    }
    catch(error){
        console.error("Server startup failed: ",error.message);
        process.exit(1);
    }
}

startServer();




