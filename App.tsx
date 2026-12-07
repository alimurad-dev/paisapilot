import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { ProductDetails } from './pages/ProductDetails';
import { AdminDashboard } from './pages/AdminDashboard';
import { DevGuide } from './pages/DevGuide';
import { ProductCard } from './components/ProductCard';
import { generateProductSearch } from './services/geminiService';
import { Product, ViewState, NotificationAlert } from './types';
import { Loader2, Bell } from 'lucide-react';

function App() {
  const [currentView, setView] = useState<ViewState>('HOME');
  const [isLoading, setIsLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [notifications, setNotifications] = useState<NotificationAlert[]>([]);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setView('SEARCH');
    try {
      const products = await generateProductSearch(query);
      setSearchResults(products);
    } catch (error) {
      console.error("Search failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setView('PRODUCT_DETAIL');
  };

  const handleSetAlert = (product: Product, targetPrice: number) => {
    const newAlert: NotificationAlert = {
        id: Math.random().toString(36).substr(2, 9),
        productId: product.id,
        productName: product.name,
        targetPrice,
        active: true
    };
    setNotifications([...notifications, newAlert]);
    alert(`Alert set for ${product.name} when price drops below ${product.currency} ${targetPrice}`);
  };

  // Render Content Switcher
  const renderContent = () => {
    switch (currentView) {
      case 'HOME':
        return <HomePage onSearch={handleSearch} />;
      
      case 'SEARCH':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Search Results</h2>
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                <Loader2 className="w-10 h-10 animate-spin text-blue-600 mb-4" />
                <p>Scanning stores for best prices...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onClick={handleProductClick} 
                  />
                ))}
              </div>
            )}
          </div>
        );

      case 'PRODUCT_DETAIL':
        return selectedProduct ? (
            <ProductDetails 
                product={selectedProduct} 
                onBack={() => setView('SEARCH')}
                onSetAlert={handleSetAlert}
            />
        ) : null;

      case 'ADMIN':
        return <AdminDashboard />;

      case 'DEV_GUIDE':
        return <DevGuide />;
        
      case 'NOTIFICATIONS':
        return (
            <div className="max-w-4xl mx-auto px-4 py-12">
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                    <Bell className="w-6 h-6 mr-2" /> Active Alerts
                </h2>
                {notifications.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                        <p className="text-slate-500">No active alerts. Search for a product to set one up.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {notifications.map(n => (
                            <div key={n.id} className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold text-slate-900">{n.productName}</h4>
                                    <p className="text-sm text-slate-500">Alert target: {n.targetPrice}</p>
                                </div>
                                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Active</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar currentView={currentView} setView={setView} />
      <main>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;