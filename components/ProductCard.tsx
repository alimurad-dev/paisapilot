import React from 'react';
import { Product, StockStatus } from '../types';
import { TrendingDown, MapPin, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const bestStore = product.stores.reduce((prev, curr) => prev.price < curr.price ? prev : curr);
  const stockColor = bestStore.stockStatus === StockStatus.IN_STOCK ? 'text-green-600' : bestStore.stockStatus === StockStatus.LOW_STOCK ? 'text-amber-600' : 'text-red-600';

  return (
    <div 
      className="group relative bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer overflow-hidden flex flex-col"
      onClick={() => onClick(product)}
    >
      <div className="aspect-square w-full overflow-hidden bg-slate-100 relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300" 
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold shadow-sm flex items-center text-slate-700">
            <Star className="w-3 h-3 text-yellow-400 mr-1 fill-yellow-400"/> {product.rating}
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="text-xs text-slate-500 mb-1">{product.category}</div>
        <h3 className="text-sm font-bold text-slate-900 line-clamp-2 mb-2 flex-1">
          {product.name}
        </h3>
        
        <div className="mt-2 space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-lg font-extrabold text-slate-900">
              {product.currency} {product.lowestPrice}
            </span>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full flex items-center">
              <TrendingDown className="w-3 h-3 mr-1" />
              Best Price
            </span>
          </div>
          
          <div className="flex items-center justify-between text-xs border-t border-slate-100 pt-2">
            <span className="text-slate-600 flex items-center truncate max-w-[60%]">
              @ {bestStore.storeName}
              {bestStore.location && <MapPin className="w-3 h-3 ml-1 inline text-slate-400" />}
            </span>
            <span className={`font-medium ${stockColor}`}>
              {bestStore.stockStatus}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};