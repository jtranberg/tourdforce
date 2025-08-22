export default function Docs(){
  const items = [
    { name:"Hospitality Rider v3.pdf", tag:"Rider" },
    { name:"Lighting Layout 2025-08-21.dxf", tag:"Lighting" },
    { name:"FOH Patch List.xlsx", tag:"Tech" },
    { name:"Press Kit.zip", tag:"Assets" },
  ];
  return (
    <div className="card">
      <h2>Docs / Assets</h2>
      <div className="row" style={{marginBottom:10}}>
        <button className="btn btn-primary">Upload</button>
        <button className="btn">Share With Venue</button>
      </div>
      <ul>
        {items.map((it,i)=>(
          <li key={i}><span className="badge">{it.tag}</span> — {it.name}</li>
        ))}
      </ul>
    </div>
  );
}
