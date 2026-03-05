https://www.notion.so/WebSockets-1477dfd10735802982becc925074b5f0


# Websockets

   :- websockets provide a way to establish a persistant, full-duplex communicatioln channel over a single TCP connection betweeen the client (typically a web browser) and the server.


   Real World Example (Sabse Easy)
💬 WhatsApp / Chat App

Socho tum WhatsApp use kar rahe ho:

Tum message bhejte ho → friend ko instantly milta hai

Friend typing karta hai → tumhe “typing…” turant dikhta hai

New message → automatically show ho jata hai (refresh nahi karte)

Yeh sab WebSockets ki wajah se hota hai.


# webrtc vs ws
   
    Browser se browser direct connection (server sirf initial connection setup ke liye hota hai)

    Features:

Audio, Video, Screen Sharing

Ultra low latency

Peer-to-peer connection

Uses UDP (faster for media)


# Polling 
 
  asking (send req) again and again to the backend called polling