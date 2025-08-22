export default function Contracts(){
  return (
    <div className="card">
      <h2>Contracts (Blockchain)</h2>
      <p className="sub">Mock actions to represent on-chain storage / signatures.</p>
      <div className="row">
        <button className="btn btn-primary">Upload Contract</button>
        <button className="btn">Generate Hash (SHA-256)</button>
        <button className="btn">Record On-Chain (Testnet)</button>
      </div>
      <ul style={{marginTop:12}}>
        <li>Riverfront Arena – Guarantee.docx — <span className="badge">Pending hash</span></li>
        <li>EU Festival – Offer.pdf — <span className="badge">On-chain (tx: 0x…e3)</span></li>
      </ul>
    </div>
  );
}
