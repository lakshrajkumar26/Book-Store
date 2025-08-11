const mongoose = require("mongoose");
const mongoURL =  process.env.mongoURL 

mongoose.connect(mongoURL);

const db = mongoose.connection;

db.on("connected" ,() => {
    console.log("server connected")
})
db.on("disconnected" ,() => {
    console.log("server disconnected")
})
db.on("error" ,(err) => {
    console.log("connection error",err)
})
module.exports =db;


