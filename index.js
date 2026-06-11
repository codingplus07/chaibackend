console.log("Hello Aditya");
require('dotenv').config();
const express = require("express");
const app = express();
const port =4000;
app.get("/",(req,res)=>{
    res.send("Jai shree ram");
})
app.get('/instagram',(req,res)=>{
    res.send("This is my instagram page");
})
app.get('/login',(req,res)=>{
    res.send("This is an login page");
})

app.get("/youtube",(req,res)=>{
    res.send("<h1>chlo chai pite hue code krte hai</h1>")
})
app.listen(process.env.PORT,()=>{
    console.log(`Example app listening on port ${port}`);
})