const express=require('express')
const app=express();
app.use(express.json());
app.get('/',(req,res) =>{
    res.send("GET Request Successful");
});
app.post('/',(req,res)=>{
    res.send("POST Request Successful");
});
app.listen(4000,()=>{
    console.log("Server Running on port 4000");
});