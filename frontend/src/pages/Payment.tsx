import React, { useState } from 'react';
import { CreditCard, CheckCircle2, MapPin, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { placeOrder, processPayment } from '../services/api';

export const Payment = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Move to address step first
    setTimeout(() => {
      setIsProcessing(false);
      setStep(2); 
    }, 500);
  };

  const handleLocationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim() || !user?.id) return;
    setIsProcessing(true);
    setError('');
    
    try {
        const order = await placeOrder(user.id, address);
        await processPayment(user.id, order.orderId, "CREDIT_CARD");

        localStorage.setItem('deliveryAddress', address);
        setIsProcessing(false);
        navigate('/orders');
    } catch (err: any) {
        setIsProcessing(false);
        setError(err.message || 'Failed to place order');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 w-full min-h-[600px]">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10">
        
        {step === 1 && (
          <div className="animate-in fade-in duration-500">
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-100">
              <div className="bg-primary/10 p-3 rounded-xl">
                <CreditCard className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Secure Checkout</h1>
                <p className="text-gray-500">Please enter your payment (bank) details</p>
              </div>
            </div>

            <form onSubmit={handlePaymentSubmit} className="space-y-6">
              <Input 
                label="Cardholder Name" 
                placeholder="John Doe" 
                required 
              />
              <Input 
                label="Card Number" 
                placeholder="0000 0000 0000 0000" 
                maxLength={19}
                required 
              />
              
              <div className="grid grid-cols-2 gap-6">
                <Input 
                  label="Expiry Date" 
                  placeholder="MM/YY" 
                  maxLength={5}
                  required 
                />
                <Input 
                  label="CVV" 
                  placeholder="123" 
                  type="password"
                  maxLength={4}
                  required 
                />
              </div>
              
              <div className="pt-6">
                <Button 
                  type="submit" 
                  fullWidth 
                  size="lg" 
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" /> Processing Payment...
                    </span>
                  ) : 'Process Payment'}
                </Button>
              </div>
              <p className="text-center text-sm text-gray-500 flex items-center justify-center gap-1 mt-4">
                <CheckCircle2 className="w-4 h-4 text-green-500" /> Payments are secure and encrypted
              </p>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-100">
              <div className="bg-primary/10 p-3 rounded-xl">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Delivery Address</h1>
                <p className="text-gray-500">Please provide your exact address for delivery</p>
              </div>
            </div>

            <form onSubmit={handleLocationSubmit} className="space-y-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">Detailed Address</label>
                <textarea
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10 min-h-[150px] resize-none"
                  placeholder="Building No, Street Name, City/Town, Zip Code"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              <div className="pt-2">
                {error && <div className="p-3 mb-3 bg-red-50 text-red-500 rounded-lg text-sm">{error}</div>}
                <Button 
                  type="submit"
                  fullWidth 
                  size="lg" 
                  disabled={!address.trim() || isProcessing}
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" /> Confirming Order...
                    </span>
                  ) : 'Finish & Confirm Order'}
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

