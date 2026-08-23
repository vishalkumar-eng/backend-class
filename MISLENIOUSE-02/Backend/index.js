const express=require('express');
const app=express();
const path=require("path");
const port=8080;
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("veiws",path.join(__dirname,"views"));

app.get("/register",(req,res)=>{
  res.send("this is get requist");
});

app.post("/register",(req,res)=>{
  // console.log(req.body)
  let{user,password}=req.body;
  res.send(`post requist ${user}`)
});

app.listen(port,()=>{
  console.log("requist recieved");

});