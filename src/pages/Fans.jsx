import { useState } from "react";

export default function Fans(){
  const [post, setPost] = useState("");
  const [feed, setFeed] = useState([
    { when:"Today 14:10", text:"Load-in done. Doors at 7. See you soon, CityName!" }
  ]);

  function publish(){
    if(!post.trim()) return;
    setFeed([{ when:"Now", text:post }, ...feed]);
    setPost("");
  }

  return (
    <div className="card">
      <h2>Fans (One-Way Broadcast)</h2>
      <p className="sub">Draft a message to broadcast across your social channels (one-way).</p>
      <textarea placeholder="Write a short update…" value={post} onChange={e=>setPost(e.target.value)} />
      <div className="row" style={{marginTop:10}}>
        <button className="btn">Preview</button>
        <button className="btn btn-primary" onClick={publish}>Publish (Mock)</button>
      </div>
      <ul style={{marginTop:12}}>
        {feed.map((f,i)=> <li key={i}><span className="badge">{f.when}</span> — {f.text}</li>)}
      </ul>
    </div>
  );
}
