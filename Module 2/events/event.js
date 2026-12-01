const { log } = require("node:console");
const EventEmitter = require("node:events");

const eventEmmiter = new EventEmitter()

eventEmmiter.on("greet",(username)=>{
console.log(`Hello and Welcome to Events in Nodejs from ${username}`);

})

eventEmmiter.emit("greet","RUdra");
