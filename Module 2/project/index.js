const { log } = require("console");
const ChatRoom = require("./chat_application");

const chat = new ChatRoom()

chat.on("join" , (user)=>{
    console.log(`${user} has Joined the Chat`);
    
})
chat.on("message" , (user,message)=>{
    console.log(`${user} : ${message}`);
    
})
chat.on("leave" , (user)=>{
    console.log(`${user} has Left the Chat`);
    
})

chat.join("Alice")

chat.join("Bob")

chat.sendMessages("Alice","hey Alice here Everyone")

chat.leave("Alice")
