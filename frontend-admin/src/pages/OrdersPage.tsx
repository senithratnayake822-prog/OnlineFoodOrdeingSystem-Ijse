import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  Check,
  ChefHat,
  Truck,
  Package,
  XCircle,
  Clock,
} from 'lucide-react';
import { OrderStatusBadge } from '../components/ui/OrderStatusBadge';
import { getAllOrders, updateOrderStatus } from '../services/api';
import type { Order } from '../types';
import { useToast } from '../components/ui/Toast';

const STATUS_FILTERS: ('All' | string)[] = [
  'All',
  'Pending',
  'Preparing',
  'On the Way',
  'Delivered',
  'Cancelled',
];

const STEP_ORDER: string[] = ['Pending', 'Preparing', 'On the Way', 'Delivered'];

const stepIcons: Record<string, React.ReactNode> = {
  Pending: <Clock size={14} />,
  Preparing: <ChefHat size={14} />,
  'On the Way': <Truck size={14} />,
  Delivered: <Check size={14} />,
};

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<'All' | string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const { showToast } = useToast();

  React.useEffect(() => {
    getAllOrders().then(setOrders).catch(console.error);
  }, []);

  const filtered = useMemo(() => {
    return orders.filter(o => {
      const matchesFilter = filter === 'All' || o.status === filter.toUpperCase().replace(' ', '_');
      const matchesSearch =
        searchQuery === '' ||
        o.orderId.toString().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [orders, filter, searchQuery]);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
        const backendStatus = newStatus.toUpperCase().replace(' ', '_');
        await updateOrderStatus(Number(orderId), backendStatus);
        
        setOrders(prev =>
        prev.map(o => (o.orderId.toString() === orderId.toString() ? { ...o, status: backendStatus } : o))
        );
        if (selectedOrder?.orderId.toString() === orderId.toString()) {
        setSelectedOrder(prev => prev ? { ...prev, status: backendStatus } : null);
        }
        showToast(`Order ${orderId} updated to "${newStatus}"`, 'success');
    } catch(err) {
        showToast('Failed to update status', 'error');
    }
  };

  const getStepState = (order: Order, step: string) => {
    const backendStatus = step.toUpperCase().replace(' ', '_');
    if (order.status === 'CANCELLED') {
      if (backendStatus === 'PENDING') return 'cancelled';
      return '';
    }
    
    const stepsMapped = ['PENDING', 'PREPARING', 'ON_THE_WAY', 'DELIVERED'];
    const currentIdx = stepsMapped.indexOf(order.status);
    const stepIdx = stepsMapped.indexOf(backendStatus);
    
    if (stepIdx < currentIdx) return 'completed';
    if (stepIdx === currentIdx) return 'active';
    return '';
  };

  return (
    <div className="fade-in">
      <div className="page-toolbar">
        <div className="filter-bar">
          {STATUS_FILTERS.map(s => (
            <button
              key={s}
              className={`filter-chip ${filter === s ? 'active' : ''}`}
              onClick={() => setFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="search-input-wrapper">
          <Search />
          <input
            className="form-input"
            placeholder="Search orders..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            id="orders-search"
          />
        </div>
      </div>

      <div className="table-card">
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table" id="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Address</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => (
                <tr
                  key={order.orderId}
                  className="clickable-row"
                  onClick={() => setSelectedOrder(order)}
                >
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
                    <span style={{ fontWeight: 700 }}>${order.totalAmount?.toFixed(2)}</span>
                  </td>
                  <td>
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td onClick={e => e.stopPropagation()}>
                    <select
                      className="status-select"
                      value={order.status}
                      onChange={e =>
                        handleStatusChange(order.orderId.toString(), e.target.value)
                      }
                    >
                      <option value="PENDING">Pending</option>
                      <option value="PREPARING">Preparing</option>
                      <option value="ON_THE_WAY">On the Way</option>
                      <option value="DELIVERED">Delivered</option>
                      <option value="CANCELLED">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <Package />
                      <p>No orders found</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedOrder && (
        <>
          <div
            className="dialog-overlay"
            onClick={() => setSelectedOrder(null)}
          />
          <div className="dialog order-detail-dialog" id="order-detail-dialog">
            <div className="dialog-header">
              <h2>
                Order{' '}
                <span style={{ color: 'var(--primary)' }}>
                  {selectedOrder.orderId}
                </span>
              </h2>
              <button
                className="dialog-close"
                onClick={() => setSelectedOrder(null)}
              >
                <X size={16} />
              </button>
            </div>

            <div className="dialog-body">
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 4 }}>
                  User #{selectedOrder.userId}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Delivery Address: {selectedOrder.deliveryAddress}
                </div>
              </div>

              <div className="order-step-tracker">
                {STEP_ORDER.map(step => (
                  <div
                    key={step}
                    className={`order-step ${getStepState(selectedOrder, step)}`}
                  >
                    <div className="step-circle">
                      {selectedOrder.status === 'Cancelled' && step === 'Pending'
                        ? <XCircle size={14} />
                        : stepIcons[step]}
                    </div>
                    <span className="step-label">{step}</span>
                  </div>
                ))}
              </div>

              <div className="order-items-list">
                {selectedOrder.items?.map(item => (
                  <div className="order-item-row" key={item.id}>
                    <div className="item-info">
                      <div className="item-name">{item.foodName}</div>
                      <div className="item-qty">Qty: {item.quantity}</div>
                    </div>
                    <div className="item-price">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-total-row">
                <span className="total-label">Order Total</span>
                <span className="total-value">
                  ${selectedOrder.totalAmount?.toFixed(2) || '0.00'}
                </span>
              </div>
            </div>

            <div className="dialog-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setSelectedOrder(null)}
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
