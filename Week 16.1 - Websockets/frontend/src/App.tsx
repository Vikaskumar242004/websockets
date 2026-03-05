import { useEffect, useState, useRef} from 'react'
import './App.css'

function App() {

//   const [socket, setSocket] = useState<WebSocket | null>(null);
//   const inputRef = useRef();

//   function sendMessages(){
//     if(!socket){
//       return
//     }
//      const message = inputRef.current.value;
//     //@ts-ignore
//     socket.send(message)
//   }

//   useEffect(() =>{
//     const ws = new WebSocket("ws://localhost:3000")
  
//     setSocket(ws)

//     ws.onmessage = (ev) =>{
//       alert(ev.data);
//     }
//   }, [])

  return (
 <>
 <input type = "text" placeholder="Message..."></input>
 <button onClick={sendMessages}>Send</button>
 </>
  )
}

export default App
