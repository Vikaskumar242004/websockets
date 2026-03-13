// import {WebSocketServer, WebSocket} from "ws";

// const wss = new WebSocketServer({ port : 3000})

// // let userCount = 0;
// // let allSockets : WebSocket[] = [];   // global array which is used to run all the sockets at single time and websockets[] means that this is the type of array 


// wss.on("connection", (socket) =>{
//    allSockets.push(socket);

//     userCount = userCount + 1;
//     console.log("user connected #" + userCount);

//     socket.on("message", (message) => {
//         console.log("message received " + message.toString())
//     //     for(let i = 0; i<allSockets.length; i++){
//     //         const s = allSockets[i];
        
//     //   if (s && s.readyState === WebSocket.OPEN) {
//     //     s.send(message.toString() + ": sent from the server");
//     //   }
//     //     }

//     allSockets.forEach( s =>{
//            s.send(message.toString() + ": sent from the server");
//     })
//     })
// })



    //                   LIVE CHAT 


import {WebSocketServer, WebSocket} from "ws";

const wss = new WebSocketServer({ port : 8080})

interface User{
    socket : WebSocket;
    room : string;
}

let allSockets : User[] = [];

wss.on("connection", (socket) => {

socket.on("message", (message) =>{

    // @ts-ignore
    const parsedMessage = JSON.parse(message);
    if(parsedMessage.type == "join"){
        console.log(" User joined " + parsedMessage.payload.roomId)
        allSockets.push({
            socket,
            room : parsedMessage.payload.roomId
        })
    }

    if (parsedMessage.type == "chat"){
        console.log("User wants to chat ")
        // const currentUserRoom = allSockets.find((x) => x.socket == socket).room
     
        let currentUserRoom = null;
        for(let i = 0; i< allSockets.length; i++){
            // @ts-ignore
            if(allSockets[i].socket == socket){
                // @ts-ignore
                currentUserRoom = allSockets[i].room
            }
        }

        for(let i =0; i< allSockets.length; i++){
            // @ts-ignore
            if(allSockets[i].room == currentUserRoom){
                allSockets[i]?.socket.send(parsedMessage.payload.message)
            }
        }
    }
  })
 
})
