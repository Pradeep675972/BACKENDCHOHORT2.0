const express = require("express")
const app = express()//server instance create ho rha hai
app.get("/",(req,res)=>{
     res.send("hello world")
})
app.get("/about",(req,res)=>{
    res.send("this is  about page")
})
app.get("/home",(req,res)=>{
    res.send("this is home page")
})
app.listen(3000)//server ko start krta hai or port number 3000 pe listen krta hai