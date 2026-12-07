import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';
import { Package, Users, DollarSign, AlertTriangle } from 'lucide-react';

const data = [
  { name: 'Mon', searches: 4000, sales: 2400 },
  { name: 'Tue', searches: 3000, sales: 1398 },
  { name: 'Wed', searches: 2000, sales: 9800 },
  { name: 'Thu', searches: 2780, sales: 3908 },
  { name: 'Fri', searches: 1890, sales: 4800 },
  { name: 'Sat', searches: 2390, sales: 3800 },
  { name: 'Sun', searches: 3490, sales: 4300 },
];

const productPerformance = [
    { name: 'iPhone 15', savings: 120, stock: 85 },
    { name: 'Sony XM5', savings: 45, stock: 40 },
    { name: 'Macbook Air', savings: 200, stock: 15 },
    { name: 'Air Jordan', savings: 30, stock: 90 },
];

export const AdminDashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-slate-500">Overview of PaisaPilot performance, user activity, and inventory alerts.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: "Total Searches", value: "124,592", icon: Users, color: "bg-blue-500" },
          { title: "Inventory Alerts", value: "18", icon: AlertTriangle, color: "bg-amber-500" },
          { title: "Active Products", value: "45,231", icon: Package, color: "bg-emerald-500" },
          { title: "User Savings Est.", value: "$1.2M", icon: DollarSign, color: "bg-purple-500" },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Traffic Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">User Activity Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Line type="monotone" dataKey="searches" stroke="#3b82f6" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Savings */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Top Products by Avg. Savings ($)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productPerformance} layout="vertical">
                 <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0"/>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px'}} />
                <Bar dataKey="savings" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Inventory Table Mock */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <h3 className="font-semibold text-slate-900">Recent Store Updates</h3>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
        </div>
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-3">Store</th>
              <th className="px-6 py-3">Product</th>
              <th className="px-6 py-3">Update Type</th>
              <th className="px-6 py-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {[
                { store: "Local Tech Shop", product: "iPhone 15 Pro", type: "Stock: Low", time: "2 mins ago" },
                { store: "Amazon", product: "Samsung S24", type: "Price: $899 -> $849", time: "15 mins ago" },
                { store: "Nike Downtown", product: "Air Jordan 1", type: "Stock: In Stock", time: "1 hour ago" },
            ].map((row, i) => (
                <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">{row.store}</td>
                    <td className="px-6 py-4 text-slate-600">{row.product}</td>
                    <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.type.includes("Price") ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                            {row.type}
                        </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400">{row.time}</td>
                </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};