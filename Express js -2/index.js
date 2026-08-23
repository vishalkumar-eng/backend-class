const express=require("express");
const app=express();
console.dir(app);
const port = 3000;
app.get('/',(req,res)=>{
  console.log("equest recieved");
  res.send("this is basic responce");
})
app.listen(port,()=>{
  console.log(`request is running ${port} `);
});
