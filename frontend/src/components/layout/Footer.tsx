import { Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-primary/10 p-2 rounded-xl text-primary">
                <Flame className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">Crave<span className="text-primary">Bite</span></span>
            </Link>
            <p className="text-gray-500 text-sm mb-4">
              Delivering happiness to your doorstep, one delicious meal at a time.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#1877F2] transition-colors"><FaFacebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-[#E4405F] transition-colors"><FaInstagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors"><FaTiktok className="w-5 h-5" /></a>
            </div>
          </div>


        </div>
        <div className="border-t border-gray-100 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} CraveBite. All rights reserved.(ijse/senithratnayake-cmjd113)</p>
        </div>
      </div>
    </footer>
  );
};
