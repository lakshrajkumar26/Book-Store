require("dotenv").config()
const express =  require("express");
const app =express();
const port = process.env.port || 8080;
const authRoutes = require("./router/auth.router");
const dashboardRoutes = require("./router/dashboard.router");
const bookRoutes = require("./router/book.router");

const cors = require("cors");

require("./config/dbConn");

app.use(cors({
    origin : "http://localhost:5173",
    methods : ["GET", "POST"],
    credentials: true  
}))
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

app.use("/api/auth",authRoutes);
app.use("/api/dashboard",dashboardRoutes);
app.use("/api/book",bookRoutes);


app.get("/health", (req,res)=>{
    res.json("server is healthy");
})

app.listen(port , () => {
    console.log(`server is running on ${port}`)
})