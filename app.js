const express = require("express")
const cors = require("cors") // cors used for cross origin resource sharing
const cookieParser = require("cookie-parser") // cookie parser used for parsing cookies means that it can read cookies from incoming requests and make them accessible in your application.

const app = express();

//middleware
app.use(
    cors({
        origin: process.env.CLIENT_URL, // allow requests from the specified origin
        credentials: true, // allow cookies to be sent with requests
    })
)

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

//health check API
app.get("/",(req,res) => {
    res.status(200).json({
        success: true,
        message : "Welcome to EventSphere API"
    })
});


module.exports = app;