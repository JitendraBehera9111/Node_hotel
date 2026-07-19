const { json } = require('express');
var note=require('./server.js');
var _=require("lodash")
var data=['hello',1,3,5,'2','1',1,'hello1','hello']
console.log(_.uniq(data))
console.log('server file is available');
console.log(note.age);
console.log(note.add(5,6));
const object={ "name":"jitendra","age":30,"city":"new york"

}
const jsobject =json.parse(object)
console.log(jsobject)