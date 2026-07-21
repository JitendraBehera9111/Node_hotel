const express=require("express");
require("dotenv").config();
const db=require("./db");
const router=require("./routingperson/personinfo");
const person=require("./models/person");
const bodyparser=require('body-parser');
const app=express();
app.use(bodyparser.json());
app.get('/',function(req,res){res.send("hello i am  owner of jarvis hostel")});
app.use("/person",router);
// comment added
const port=process.env.PORT||5006;
app.listen(port,()=>console.log("server is live")) ;

