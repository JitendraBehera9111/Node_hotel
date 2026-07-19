const express=require("express");
const db=require("./db");
const router=require("./routingperson/personinfo");
const person=require("./models/person");
const bodyparser=require('body-parser');
const app=express();
app.use(bodyparser.json());
app.get('/',function(req,res){res.send("hello i am  owner of jarvis hostel")});
app.use("/person",router);
// comment added
app.listen(5006,()=>console.log("server is live")) 

