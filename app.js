const express=require("express");
const bodyParser=require("body-parser");
const app=express();
var port=3000;

app.use(bodyParser.urlencoded({ extended: true}));
app.get("/",(req,res)=>{
    res.sendFile(__dirname+"/index.html")
})

app.post("/login",(req,res)=>{
    console.log(req.body);
})
app.post("/register",(req,res)=>{
    console.log(req.body);
})

app.listen(port,()=>{
    console.log(`server started at ${port}`);
})