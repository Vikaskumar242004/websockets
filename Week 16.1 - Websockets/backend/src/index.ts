import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 3000 })

// event handler

wss.on("connection", function (socket) {
    console.log("user connected")
    // setInterval(() =>{
    //     socket.send("current price of vikaharo is " + Math.random())
    // },1000)


    // socket.on("message", (e) => {
    //     console.log(e.toString())
    // })

    socket.on("message", (e) => {
//   .trim() is used to remove the extra space 
        if (e.toString().trim() === "ping") {
            socket.send("pong");
        }
    })

    // setInterval(() =>{
    //  socket.send("hello")
    // },500)
})
  


