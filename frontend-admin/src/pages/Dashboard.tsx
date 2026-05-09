import React from 'react';
import { ShoppingBag, DollarSign, Users, Clock } from 'lucide-react';
import { StatCard } from '../components/ui/StatCard';
import { OrderStatusBadge } from '../components/ui/OrderStatusBadge';
import { getAllOrders } from '../services/api';

export function Dashboard() {
  const [orders, setOrders] = React.useState<any[]>([]);

  React.useEffect(() => {
    getAllOrders().then(setOrders).catch(console.error);
  }, []);

  return (
    <div className="fade-in">
      <div className="table-card fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="table-header">
          <h2>Recent Orders</h2>
          <button className="btn btn-secondary btn-sm">View All</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table" id="dashboard-orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Address</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map(order => (
                <tr key={order.orderId}>
                  <td>
                    <span style={{ fontWeight: 600, color: 'var(--primary)' }}>
                      #{order.orderId}
                    </span>
                  </td>
                  <td>
                    <div className="customer-cell">
                      <span className="name">User #{order.userId}</span>
                      <span className="phone">N/A</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {order.deliveryAddress}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontWeight: 600 }}>{order.items?.length || 0}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}> items</span>
                  </td>
                  <td>
                    <span style={{ fontWeight: 700 }}>${order.totalAmount?.toFixed(2) || '0.00'}</span>
                  </td>
                  <td>
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
