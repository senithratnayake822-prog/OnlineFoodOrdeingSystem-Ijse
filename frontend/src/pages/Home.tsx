import React from 'react';
import { ArrowRight, Search, Clock, ShieldCheck, Truck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { FoodCard, type FoodItem } from '../components/ui/FoodCard';
import { getFoods } from '../services/api';
import { Link } from 'react-router-dom';

export const Home = () => {
  const [foods, setFoods] = React.useState<FoodItem[]>([]);

  React.useEffect(() => {
    getFoods().then(data => setFoods(data)).catch(console.error);
  }, []);

  return (
    <div className="flex-grow">
      <section className="relative bg-[#FFEDD5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 md:pt-24 md:pb-32 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 w-full relative z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6 tracking-wide uppercase">
              Fastest Delivery
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Enjoy Delicious Food <br className="hidden md:block"/>
              <span className="text-primary">Anytime, Anywhere.</span>
            </h1>
            <p className="text-lg text-gray-700 mb-8 max-w-lg">
              Order your favorite meals from top-rated restaurants. Fresh ingredients, fast delivery to your door.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu">
                <Button size="lg" className="w-full sm:w-auto px-8 py-4 text-lg">
                  Order Now <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            
            <div className="mt-10 flex items-center gap-6 text-gray-600 font-medium">
              <div className="flex items-center gap-2"><Clock className="text-primary w-5 h-5" /> Fast Delivery</div>
              <div className="flex items-center gap-2"><ShieldCheck className="text-primary w-5 h-5" /> 100% Secure</div>
            </div>
          </div>
          
          <div className="flex-1 relative z-10 hidden md:block">
            <img 
              src="https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Delicious Burger" 
              className="w-full h-auto object-cover rounded-full shadow-2xl border-8 border-white animate-[bounce_10s_infinite]"
            />
          </div>
          
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] rounded-full bg-primary/10 blur-3xl -z-0"></div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Deals</h2>
              <p className="text-gray-500">The most popular dishes right now</p>
            </div>
            <Link to="/menu" className="hidden sm:flex text-primary font-medium hover:text-primary-hover items-center">
              View full menu <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {foods.slice(0, 3).map((food) => (
              <FoodCard key={food.id} food={food} onAddToCart={(f) => console.log('Add to cart', f)} />
            ))}
          </div>
          
          <div className="mt-8 sm:hidden">
            <Link to="/menu">
              <Button variant="secondary" fullWidth>View full menu</Button>
            </Link>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-16">How It Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                <Search className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">1. Find your food</h3>
              <p className="text-gray-500">Browse menus from your favorite local restaurants and select your favorite dishes.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">2. Easy checkout</h3>
              <p className="text-gray-500">Pay fast and securely using our streamlined checkout process.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                <Truck className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">3. Fast delivery</h3>
              <p className="text-gray-500">We'll deliver your fresh, hot food directly to your doorstep.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
