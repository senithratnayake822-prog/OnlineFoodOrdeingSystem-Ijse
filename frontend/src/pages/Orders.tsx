import React, { useEffect, useState } from 'react';
import { ChefHat, CheckCircle2, Bike, Package, MapPin } from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { getUserOrders } from '../services/api';

export const Orders = () => {
  const { user } = useAuth();
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [latestOrder, setLatestOrder] = useState<any>(null);
  
  const currentStep = latestOrder ? (
    latestOrder.status === 'PENDING' ? 0 :
    latestOrder.status === 'PREPARING' ? 1 :
    latestOrder.status === 'ON_THE_WAY' ? 2 : 3
  ) : 0;


  useEffect(() => {
    if (user?.id) {
       getUserOrders(user.id).then(orders => {
          if (orders && orders.length > 0) {
              setLatestOrder(orders[0]); // assuming sorted
              setDeliveryAddress(orders[0].deliveryAddress);
          }
       }).catch(console.error);
    } else {
        const savedAddress = localStorage.getItem('deliveryAddress');
        if (savedAddress) {
          setDeliveryAddress(savedAddress);
        }
    }
  }, [user]);

  const steps = [
    { label: 'Order Confirmed', icon: <CheckCircle2 className="w-6 h-6" /> },
    { label: 'Preparing Food', icon: <ChefHat className="w-6 h-6" /> },
    { label: 'Out for Delivery', icon: <Bike className="w-6 h-6" /> },
    { label: 'Delivered', icon: <Package className="w-6 h-6" /> },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 w-full mb-20">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Order Tracking</h1>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10 mb-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-gray-500 text-sm">Order ID: #{latestOrder?.orderId || 'New'}</p>
            <h2 className="text-xl font-bold text-gray-900">Estimated Arrival: 12:45 PM</h2>
          </div>
          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">
            {latestOrder?.status || 'Processing'}
          </span>
        </div>

        <div className="relative py-8">
          <div className="absolute left-8 sm:left-auto sm:top-1/2 sm:-translate-y-1/2 sm:w-full h-full sm:h-auto w-1 bg-gray-100 -z-10 rounded-full" style={{ top: '3rem', bottom: '3rem' }}></div>
          <div className="flex flex-col sm:flex-row justify-between relative pl-16 sm:pl-0 gap-8 sm:gap-0">
            <div className="hidden sm:block absolute top-6 left-0 w-full h-1 bg-gray-100 -z-10"></div>
            <div className="hidden sm:block absolute top-6 left-0 h-1 bg-primary -z-10 transition-all duration-1000" style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}></div>

            <div className="sm:hidden absolute left-6 top-0 h-full w-1 bg-gray-100 -z-10"></div>
            <div className="sm:hidden absolute left-6 top-0 w-1 bg-primary -z-10 transition-all duration-1000" style={{ height: `${(currentStep / (steps.length - 1)) * 100}%` }}></div>

            {steps.map((step, index) => {
              const isCompleted = index <= currentStep;
              const isCurrent = index === currentStep;
              return (
                <div key={step.label} className="flex sm:flex-col items-center gap-4 sm:gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 transition-colors duration-500 ${isCompleted ? 'bg-primary border-primary/20 text-white' : 'bg-white border-gray-100 text-gray-300'
                    } ${isCurrent ? 'ring-4 ring-primary/10' : ''}`}>
                    {step.icon}
                  </div>
                  <span className={`text-sm font-medium ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex items-center gap-3 mb-5">
          <div className="bg-primary/10 p-2 rounded-xl text-primary">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">Delivery Address</h3>
            <p className="text-sm text-gray-500">Your order is being delivered to this location</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex gap-4">
          <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 h-fit">
            <MapPin className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-grow">
            <h4 className="font-bold text-gray-900 mb-1">Destination</h4>
            <p className="text-gray-600 leading-relaxed text-lg">
              {deliveryAddress}
            </p>
          </div>
        </div>
        
        <div className="mt-5 p-4 bg-blue-50/50 rounded-xl border border-blue-100/50 flex items-center gap-3 text-blue-700">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          <p className="text-sm font-medium">The rider is using this address for your delivery</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-lg mb-4 text-gray-900">Items Ordered</h3>
        <ul className="divide-y divide-gray-100">
          {latestOrder?.items ? latestOrder.items.map((item: any, idx: number) => (
              <li key={idx} className="py-3 flex justify-between">
                <span className="text-gray-600">{item.quantity}x {item.foodName}</span>
                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
              </li>
          )) : (
              <li className="py-3 text-gray-600">No items found</li>
          )}
          <li className="pt-4 flex justify-between font-bold text-gray-900">
            <span>Total Paid</span>
            <span>${latestOrder?.totalAmount ? latestOrder.totalAmount.toFixed(2) : '0.00'}</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

