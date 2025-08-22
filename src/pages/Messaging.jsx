import { useState } from "react";

export default function Messaging(){
  const [room, setRoom] = useState("Production");
  const [msg, setMsg] = useState("");
  const [log, setLog] = useState([
    { room:"Production", text:"Load-in moved to 11:15." },
    { room:"Band", text:"Meet & greet confirmed 19:30." },
  ]);

  function send(){
    if(!msg.trim()) return;
    setLog([{ room, text: msg }, ...log]);
    setMsg("");
  }

  return (
    <div className="card">
      <h2>Messaging & Rooms</h2>
      <div className="row">
        <select className="select" value={room} onChange={e=>setRoom(e.target.value)}>
          <option>Production</option>
          <option>Band</option>
          <option>Crew</option>
          <option>Merch</option>
          <option>Management</option>
        </select>
        <input className="input" placeholder="Type a message…" value={msg} onChange={e=>setMsg(e.target.value)} />
        <button className="btn btn-primary" onClick={send}>Send</button>
      </div>
      <ul style={{marginTop:12}}>
        {log.map((m,i)=> <li key={i}><span className="badge">{m.room}</span> — {m.text}</li>)}
      </ul>
    </div>
  );
}
