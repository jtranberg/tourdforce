export default function Vehicles(){
  const rentals = [
    { provider:"Hertz", item:"Transit Van", when:"08:00–23:59", ref:"#HRTZ-1188" },
    { provider:"Ryder", item:"24' Box Truck", when:"All day", ref:"#RYD-9921" },
  ];
  return (
    <div className="card">
      <h2>Vehicles / Rentals</h2>
      <div className="row" style={{marginBottom:10}}>
        <button className="btn btn-primary">Book Van</button>
        <button className="btn">Book Box Truck</button>
      </div>
      <ul>
        {rentals.map((r,i)=>(
          <li key={i}><b>{r.item}</b> — {r.provider} — {r.when} — <span className="badge">{r.ref}</span></li>
        ))}
      </ul>
    </div>
  );
}
