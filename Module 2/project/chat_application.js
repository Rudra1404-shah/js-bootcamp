const EventEmitter = require("node:events");
const eventEmitter = new EventEmitter();

class ChatRoom extends EventEmitter{
    constructor(){
        super()
        this.users = new Set();
    }
    join(user){
        this.users.add(user);
        this.emit("Join",user);
    }
    sendMessages(user,message){
        if (this.users.has(user)){
            this.emit('message',user,message)
        }
        else{
            console.log("User Not in The Set");
            
        }


    }
    leave(user){
        if (this.users.has(user)){
            this.users.delete(user)
            this.emit('leave',user)
        }
        else{
            console.log(`${user} Not in the Chat`)
        }
    }
}

module.exports = ChatRoom;