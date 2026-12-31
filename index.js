const express = require("express");

const app = express();

app.get("/", (req,res)=>{
    res.send("hello world")
})

app.get("/girls",(req, res)=>{
    res.json({
        "firstname":"supriya",
    "lastname":"sah"   
})
})

.get("/home",(req,res)=>{
    res.send("hello world");
})

app.listen("3000",()=>{
    console.log("server is running");
})
