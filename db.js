const mongoose=require('mongoose');
// const mongooseurl="mongodb://localhost:27017/hotels";
const mongooseurl="mongodb://bpnrajendra522_db_user:z7nTYNxDloenoA3b@hotel.kkvhxxm.mongodb.net/"
mongoose.connect(mongooseurl); 
const db=mongoose.connection;
db.on('connected',()=>{console.log('connected to mongodb server')});
db.on('disconnected',()=>{console.log(' mongobd server disconnected')});
db.on('error',(err)=>{console.log(' mongodb server error',err)});
module.exports=db;