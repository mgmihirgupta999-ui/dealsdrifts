import React from 'react';

export default function OrderList(){
  const sample = [{id:1,product:'Cotton T-shirt',status:'new',price:299}];
  return (
    <main className="container">
      <h1>Orders</h1>
      <div className="card">
        <table className="table">
          <thead><tr><th>Order</th><th>Product</th><th>Status</th><th>Price</th></tr></thead>
          <tbody>
            {sample.map(o=>(<tr key={o.id}><td>#{o.id}</td><td>{o.product}</td><td>{o.status}</td><td>₹{o.price}</td></tr>))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
