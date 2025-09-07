import React from 'react';

export default function ProductList(){
  const sample = [{title:'Cotton T-shirt',price:299,stock:120},{title:'Kurta',price:799,stock:80}];
  return (
    <main className="container">
      <h1>Products</h1>
      <div className="card">
        <table className="table">
          <thead><tr><th>Title</th><th>Price</th><th>Stock</th></tr></thead>
          <tbody>
            {sample.map((p,i)=>(<tr key={i}><td>{p.title}</td><td>₹{p.price}</td><td>{p.stock}</td></tr>))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
