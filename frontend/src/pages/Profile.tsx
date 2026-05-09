import React from 'react';
import { User, Mail, Phone, Settings, LogOut, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import { getUserOrders } from '../services/api';

export const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [orders, setOrders] = React.useState<any[]>([]);

  React.useEffect(() => {
    if (user?.id) {
        getUserOrders(user.id).then(data => setOrders(data)).catch(console.error);
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/signin');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 w-full relative">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="md:col-span-1 border-r-0 md:border-r border-gray-100 pr-0 md:pr-8">
          <div className="flex flex-col items-center bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-center">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary relative">
              <User className="w-12 h-12" />
              <button className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full shadow-sm hover:scale-105 transition-transform">
                <Settings className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user?.username || 'User'}</h2>
            <p className="text-gray-500 text-sm mb-6">Food Lover #{user?.id || '000000'}</p>
            
            <div className="w-full space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <Mail className="w-4 h-4 text-primary" />
                {user?.email || 'email@example.com'}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <Phone className="w-4 h-4 text-primary" />
                {user?.phoneNumber || '+1 (555) 123-4567'}
              </div>
            </div>

            <Button 
              variant="secondary" 
              fullWidth 
              className="mt-6 text-red-500 hover:text-red-600 hover:bg-red-50 flex items-center justify-center gap-2"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </Button>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Order History</h2>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          
          <div className="space-y-4">
            {orders.length === 0 ? (
                <div className="text-center py-8 text-gray-500">No recent orders found.</div>
            ) : (
             orders.map((order: any, idx: number) => (
              <div key={order.orderId} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-gray-100 p-2 rounded-xl">
                      <Clock className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Order #{order.orderId}</h3>
                      <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString()} • {order.items?.length || 0} items</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex justify-between items-center border-t border-gray-50 pt-4">
                  <p className="text-sm text-gray-500 truncate max-w-[200px] sm:max-w-xs">
                    {order.items?.map((i: any) => i.foodName).join(', ')}
                  </p>
                  <p className="font-bold text-gray-900">${order.totalAmount?.toFixed(2)}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-50 flex gap-3">
                  <Button variant="secondary" size="sm" className="flex-1">Reorder</Button>
                  <Link to="/orders" className="flex-1">
                    <Button variant="ghost" size="sm" fullWidth>Details</Button>
                  </Link>
                </div>
              </div>
            )))}
          </div>
        </div>
      </div>
    </div>
  );
};
