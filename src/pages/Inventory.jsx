export default function Inventory(){
  const gear = [
    { id:"AMP-VOX-AC30", where:"Stage Left", status:"OK" },
    { id:"MIC-SM58-01", where:"Vocal 1", status:"OK" },
    { id:"SNK-32CH", where:"Stage Box", status:"Checked" },
  ];
  return (
    <div className="card">
      <h2>Gear Inventory</h2>
      <table className="table">
        <thead><tr><th>ID</th><th>Location</th><th>Status</th></tr></thead>
        <tbody>
          {gear.map((g)=>(
            <tr key={g.id}><td>{g.id}</td><td>{g.where}</td><td>{g.status}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
