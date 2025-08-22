import { useState } from "react";

export default function DaySheets(){
  const [sheet, setSheet] = useState(
`Venue: Riverfront Arena
Date: 2025-08-21
Load-in: 11:00
Soundcheck: 15:30
Doors: 19:00
Set: 21:00
Bus Call: 23:30
Notes: Catering vegan + gluten-free option`
  );

  return (
    <div className="card">
      <h2>Day Sheets</h2>
      <p className="sub">Edit & push notifications to band/crew.</p>
      <textarea value={sheet} onChange={e=>setSheet(e.target.value)} />
      <div className="row" style={{marginTop:10}}>
        <button className="btn btn-primary">Save</button>
        <button className="btn">Notify Crew</button>
      </div>
    </div>
  );
}
