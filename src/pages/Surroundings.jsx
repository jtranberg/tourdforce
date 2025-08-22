import { useState } from "react";

export default function Surroundings(){
  const [query, setQuery] = useState("healthy open late within 1km");
  const [results, setResults] = useState([
    { name:"Green Bowl", note:"Salads • 0.4km • open late" },
    { name:"Noodle Night", note:"Carbs for crew • 0.7km" },
  ]);

  function runAI(){
    // Placeholder: wire this to your backend AI call later.
    setResults([
      { name:"Fuel Kitchen", note:"Protein bowls • 0.3km" },
      { name:"Midnight Pizza", note:"Open till 2am • 0.9km" },
    ]);
  }

  return (
    <div className="card">
      <h2>Surroundings (AI)</h2>
      <div className="row">
        <input className="input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="What do you need?" />
        <button className="btn btn-primary" onClick={runAI}>Recommend</button>
      </div>
      <ul style={{marginTop:12}}>
        {results.map((r,i)=> <li key={i}><b>{r.name}</b> — {r.note}</li>)}
      </ul>
    </div>
  );
}
