import { useState } from "react";

const initialTickets = [
  { name: "FOH Engineer", type: "Crew", status: "Issued" },
  { name: "Guitar Tech", type: "Crew", status: "Issued" },
  { name: "Photographer", type: "Band", status: "Pending" },
];

export default function Tour(){
  const [tickets, setTickets] = useState(initialTickets);
  const [name, setName] = useState("");
  const [type, setType] = useState("Crew");

  function addTicket(){
    if(!name.trim()) return;
    setTickets([{ name, type, status: "Pending" }, ...tickets]);
    setName("");
  }

  return (
    <div className="card">
      <h2>Tour & Internal Tickets</h2>
      <div className="row">
        <input className="input" placeholder="Name / Role" value={name} onChange={e=>setName(e.target.value)} />
        <select className="select" value={type} onChange={e=>setType(e.target.value)}>
          <option>Crew</option>
          <option>Band</option>
          <option>Guest</option>
        </select>
        <button className="btn btn-primary" onClick={addTicket}>Issue</button>
      </div>

      <table className="table" style={{marginTop:12}}>
        <thead><tr><th>Name</th><th>Type</th><th>Status</th></tr></thead>
        <tbody>
          {tickets.map((t,i)=>(
            <tr key={i}><td>{t.name}</td><td>{t.type}</td><td>{t.status}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
