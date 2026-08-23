const express=require("express");
const app=express();
const port=3000;
const path=require("path");
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.set(express.static(path.join(__dirname,"public")));
let posts=[
  {
    username:"apnacollege",
    content:"i love coding"
  },
  {
    username:"shradha khapra",
    content:"hard work is important to achieve succes"
  },
  {
    username:"rahul kumar",
    content:"i get selected for intership"
  }
]
app.get("/posts",(req,res)=>{
  res.send("index.ejs",{posts})
});

app.listen(port,()=>{
  console.log("server is runnig")
});
