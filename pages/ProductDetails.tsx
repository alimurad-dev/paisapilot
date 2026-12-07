import React, { useState, useEffect } from 'react';
import { Product, StoreType } from '../types';
import { ArrowLeft, ExternalLink, MapPin, Bell, Share2, CheckCircle, Info } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { getProductAnalysis } from '../services/geminiService';

interface ProductDetailsProps {
  product: Product;
  onBack: () => void;
  onSetAlert: (product: Product, price: number) => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ product, onBack, onSetAlert }) => {
  const [analysis, setAnalysis] = useState<string>("Analyzing market trends...");
  
  useEffect(() => {
      getProductAnalysis(product).then(setAnalysis);
      // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product]);

  const onlineStores = product.stores.filter(s => s.type === StoreType.ONLINE);
  const offlineStores = product.stores.filter(s => s.type === StoreType.OFFLINE);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center text-slate-500 hover:text-blue-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Image & Info */}
        <div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8 flex items-center justify-center">
            <img 
                src={product.image} 
                alt={product.name} 
                className="max-h-96 w-auto object-contain" 
            />
          </div>
          
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
                <h4 className="font-semibold text-blue-900 text-sm mb-1">AI Market Analysis</h4>
                <p className="text-blue-700 text-sm leading-relaxed">{analysis}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Details & Comparison */}
        <div>
            <div className="flex justify-between items-start mb-4">
                <div>
                    <span className="text-sm text-slate-500 font-medium uppercase tracking-wider">{product.category}</span>
                    <h1 className="text-3xl font-bold text-slate-900 mt-1 mb-2">{product.name}</h1>
                    <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center text-yellow-500 font-bold">
                            ★ {product.rating}
                        </span>
                        <span className="text-slate-400">|</span>
                        <span className="text-slate-500">{product.reviews} reviews</span>
                    </div>
                </div>
                <div className="flex gap-2">
                     <button onClick={() => onSetAlert(product, product.lowestPrice * 0.9)} className="p-2 text-slate-400 hover:text-blue-600 bg-slate-50 rounded-lg hover:bg-blue-50 transition-colors" title="Set Price Alert">
                        <Bell className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-blue-600 bg-slate-50 rounded-lg hover:bg-blue-50 transition-colors">
                        <Share2 className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="flex items-baseline gap-3 mb-8">
                <span className="text-4xl font-extrabold text-slate-900">{product.currency} {product.lowestPrice}</span>
                <span className="text-slate-500 font-medium">Lowest Price</span>
            </div>

            {/* Online Stores */}
            <div className="mb-8">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Online Retailers</h3>
                <div className="space-y-3">
                    {onlineStores.map((store, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-300 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-500 text-xs">
                                    {store.storeName.substring(0,2).toUpperCase()}
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-900">{store.storeName}</p>
                                    <p className={`text-xs font-medium ${store.stockStatus === 'In Stock' ? 'text-green-600' : 'text-red-500'}`}>
                                        {store.stockStatus}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="font-bold text-lg text-slate-700">{store.currency} {store.price}</span>
                                <a 
                                    href={store.url} 
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center"
                                >
                                    Buy <ExternalLink className="w-3 h-3 ml-1" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Local Stores */}
            <div className="mb-8">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Nearby Local Stores</h3>
                <div className="space-y-3">
                    {offlineStores.map((store, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-600">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-900">{store.storeName}</p>
                                    <p className="text-xs text-slate-500">{store.location}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="font-bold text-lg text-slate-700">{store.currency} {store.price}</div>
                                <p className="text-xs text-slate-500">{store.stockStatus}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Price History Chart */}
            <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Price History (6 Months)</h3>
                <div className="h-48 w-full bg-white p-2 rounded-xl border border-slate-200">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={product.priceHistory}>
                            <defs>
                                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                            <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                            <Tooltip 
                                contentStyle={{backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                                itemStyle={{color: '#1e293b', fontWeight: 600}}
                            />
                            <Area type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
                        </AreaChart>
                     </ResponsiveContainer>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};