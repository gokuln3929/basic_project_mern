const express=require("express");
const app=express();
app.use(express.json())
app.post("/sendData" ,(req,res)=>{
const data1=req.body;
console.log(data1);
res.send(data1);
} )
app.listen(3002,()=>{
    console.log("server running 3002");
    
})