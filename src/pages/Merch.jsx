import { useState } from "react";

const seed = [
  { sku:"TEE-BLK-M", item:"Tour Tee (Black, M)", price:35, qty:120, sold:64 },
  { sku:"TEE-BLK-L", item:"Tour Tee (Black, L)", price:35, qty:110, sold:72 },
  { sku:"HAT-TRK", item:"Trucker Hat", price:28, qty:60, sold:22 },
];

export default function Merch(){
  const [rows, setRows] = useState(seed);

  function adjust(index, delta){
    const next = [...rows];
    next[index].sold = Math.max(0, next[index].sold + delta);
    setRows(next);
  }

  const total = rows.reduce((s,r)=> s + r.sold * r.price, 0);

  return (
    <div className="card">
      <h2>Merch Sheets & Inventory</h2>
      <table className="table">
        <thead><tr><th>SKU</th><th>Item</th><th>Price</th><th>On Hand</th><th>Sold</th><th></th></tr></thead>
        <tbody>
          {rows.map((r,i)=>(
            <tr key={r.sku}>
              <td>{r.sku}</td>
              <td>{r.item}</td>
              <td>${r.price}</td>
              <td>{r.qty}</td>
              <td>{r.sold}</td>
              <td className="row">
                <button className="btn" onClick={()=>adjust(i,-1)}>-</button>
                <button className="btn" onClick={()=>adjust(i,1)}>+</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{marginTop:10}}><b>Est. total:</b> ${total.toLocaleString()}</div>
    </div>
  );
}
