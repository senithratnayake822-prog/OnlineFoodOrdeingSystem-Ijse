import React from 'react';
import { ShoppingBag, Plus, Star } from 'lucide-react';
import { Button } from './Button';

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  category: string;
}

interface FoodCardProps {
  food: FoodItem;
  onAddToCart: (food: FoodItem) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({ food, onAddToCart }) => {
  return (
    <div className="group flex flex-col rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="relative w-full h-48 overflow-hidden bg-gray-100">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-sm text-gray-800">
          <Star className="w-3.5 h-3.5 text-yellow-500 fill-current" />
          {food.rating.toFixed(1)}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">{food.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-grow">{food.description}</p>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-bold text-gray-900">${food.price.toFixed(2)}</span>
          <Button
            size="sm"
            onClick={() => onAddToCart(food)}
            className="rounded-full w-10 h-10 p-0 flex items-center justify-center bg-primary text-white hover:bg-primary-hover active:scale-90"
            aria-label="Add to cart"
          >
            <Plus className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
