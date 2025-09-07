import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function Dashboard(){
  const [metrics, setMetrics] = useState(null);
  useEffect(()=>{
    axios.get('/api/health').then(()=>{
      // placeholder metrics
      setMetrics({totalSales: 123, pendingOrders: 5, revenue: 45200});
    }).catch(()=>{
      setMetrics({totalSales: 0, pendingOrders: 0, revenue: 0});
    });
  },[]);
  return (
    <main className="container">
      <h1>Supplier Dashboard</h1>
      <section className="grid">
        <div className="card">Total Sales<br/><strong>{metrics?.totalSales ?? '—'}</strong></div>
        <div className="card">Pending Orders<br/><strong>{metrics?.pendingOrders ?? '—'}</strong></div>
        <div className="card">Revenue<br/><strong>₹{metrics?.revenue ?? '—'}</strong></div>
      </section>
      <section style={{marginTop:16}} className="card">
        <h3>Recent Activity</h3>
        <ul>
          <li>Order #123 placed</li>
          <li>Product 'Cotton T-shirt' approved</li>
        </ul>
      </section>
    </main>
  );
}
