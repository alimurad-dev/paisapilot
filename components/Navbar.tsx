import React from 'react';
import { ShoppingBag, Bell, BarChart2, Search, ShieldCheck, LayoutDashboard, Code } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setView('HOME')}>
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">PaisaPilot</span>
            </div>
          </div>
          
          <div className="hidden sm:flex sm:items-center sm:space-x-8">
            <button 
              onClick={() => setView('HOME')}
              className={`${currentView === 'HOME' || currentView === 'SEARCH' ? 'border-blue-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium h-full`}
            >
              <Search className="w-4 h-4 mr-2" />
              Find Products
            </button>
            <button 
              onClick={() => setView('NOTIFICATIONS')}
              className={`${currentView === 'NOTIFICATIONS' ? 'border-blue-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium h-full`}
            >
              <Bell className="w-4 h-4 mr-2" />
              Alerts
            </button>
            <button 
              onClick={() => setView('ADMIN')}
              className={`${currentView === 'ADMIN' ? 'border-blue-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium h-full`}
            >
              <LayoutDashboard className="w-4 h-4 mr-2" />
              Admin
            </button>
            <button 
              onClick={() => setView('DEV_GUIDE')}
              className={`${currentView === 'DEV_GUIDE' ? 'border-blue-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium h-full`}
            >
              <Code className="w-4 h-4 mr-2" />
              Dev Guide
            </button>
          </div>

          <div className="flex items-center">
             <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
               <ShieldCheck className="w-3 h-3 mr-1"/> Live
             </span>
          </div>
        </div>
      </div>
    </nav>
  );
};