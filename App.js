
import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

function App(){
  const [msg, setMsg] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(()=>{
    socket.on('receiveMessage', (data)=>{
      setMessages(prev=>[...prev, data]);
    });
  },[]);

  const send = ()=>{
    socket.emit('sendMessage', msg);
    setMsg('');
  };

  return (
    <div>
      <h2>Real-Time Chat</h2>
      {messages.map((m,i)=><p key={i}>{m}</p>)}
      <input value={msg} onChange={e=>setMsg(e.target.value)} />
      <button onClick={send}>Send</button>
    </div>
  )
}

export default App;
