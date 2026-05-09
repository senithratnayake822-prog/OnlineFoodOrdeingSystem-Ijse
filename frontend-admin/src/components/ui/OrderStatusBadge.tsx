import React from 'react';
interface OrderStatusBadgeProps {
  status: string;
}

const statusClassMap: Record<string, string> = {
  'PENDING': 'pending',
  'PREPARING': 'preparing',
  'ON_THE_WAY': 'on-the-way',
  'DELIVERED': 'delivered',
  'CANCELLED': 'cancelled',
};

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <span className={`status-badge ${statusClassMap[status]}`}>
      <span className="dot" />
      {status}
    </span>
  );
}
