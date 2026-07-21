const mongoose=require('mongoose');
require("dotenv").config();
// const dns =require("dns");
// dns.setServers(["1.1.1.1","8.8.8.8"]);
// mongoose.connect(process.env.mongooseonlineurl);
const mongooseurl=process.env.mongooseurl;
mongoose.connect(mongooseurl);

const db=mongoose.connection;
db.on('connected',()=>{console.log('connected to mongodb server')});
db.on('disconnected',()=>{console.log(' mongobd server disconnected')});
db.on('error',(err)=>{console.log(' mongodb server error',err)});
module.exports=db;