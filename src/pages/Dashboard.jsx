export default function Dashboard(){
  return (
    <>
      <div className="grid cols-3">
        <div className="card">
          <h2>Tonight’s Venue</h2>
          <div className="kpi">Riverfront Arena</div>
          <div className="sub">Load-in 11:00 • Soundcheck 15:30 • Doors 19:00</div>
        </div>
        <div className="card">
          <h2>Tickets (Crew/Band)</h2>
          <div className="kpi">28 / 32 issued</div>
          <div className="sub">2 pending approvals</div>
        </div>
        <div className="card">
          <h2>Merch Revenue (est.)</h2>
          <div className="kpi">$7,420</div>
          <div className="sub">Top seller: Black Tour Tee (M)</div>
        </div>
      </div>

      <div className="grid cols-2">
        <div className="card">
          <h2>Day Sheet (Today)</h2>
          <ul>
            <li>11:00 – Load-in</li>
            <li>12:30 – Lunch (catering)</li>
            <li>15:30 – Soundcheck</li>
            <li>19:00 – Doors</li>
            <li>20:00 – Support</li>
            <li>21:00 – Headliner</li>
            <li>23:00 – Load-out / Bus call</li>
          </ul>
        </div>

        <div className="card">
          <h2>Alerts</h2>
          <div className="row">
            <span className="badge">Lighting Patch Updated</span>
            <span className="badge">New Hospitality Rider v3</span>
            <span className="badge">2 crew tickets requested</span>
          </div>
        </div>
      </div>
    </>
  );
}
