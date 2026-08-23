import { faker } from '@faker-js/faker';
import mysql from 'mysql2/promise';
import express from "express";
import path from "path";
// const express=require("express");
const app = express();
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/view"))
const connection =await  mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database:'del_app',
  password: 'vishal@123',
});
const getRandomUser=()=> {
  return [
     faker.string.uuid(),
     faker.internet.username(),
     faker.internet.email(), 
     faker.internet.password(),
  ];
}
console.log(getRandomUser());

let q="INSERT INTO vishal (id,username,email,password) VALUES ?";
// let users=[
//            ["123","vishal_123","abc@gmail.com","abc"],
//            ["123c","vishal_123c","abc@gmailc.com","abcc"],
//          ]
const data=[];
for(let i=1;i<=100;i++){
  data.push(getRandomUser());
}
try{
  const results=await connection.query(q,[data],(err,results)=>{
    if(err) throw err;
    console.log(results);
  });
}
   catch(err){
    console.log(err)

  }
  // connection.end();

  app.get("/",(req,res)=>{
    let q=`SELECT COUNT(*) FROM vishal`;
    try{
      connection.query(q,(err,results)=>{
        if(err) throw err;
        let count=(result[0]["COUNT(*)"]);
      res.render("home.ejs",{count});

      });
    }
    catch(err){
      console.log(err);
      res.send("here is error");
    }

    res.send("this is home page");
  });

  app.listen("8080",()=>{
    console.log("server start");
  });


  