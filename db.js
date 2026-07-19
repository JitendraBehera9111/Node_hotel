const mongoose=require('mongoose');
const mongooseurl="mongodb://localhost:27017/hotels";
mongoose.connect(mongooseurl); 
const db=mongoose.connection;
db.on('connected',()=>{console.log('connected to mongodb server')});
db.on('disconnected',()=>{console.log(' mongobd server disconnected')});
db.on('error',(err)=>{console.log(' mongodb server error',err)});
module.exports=db;