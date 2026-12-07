import React from 'react';
import { Terminal, Database, Server, Bell } from 'lucide-react';
import { PYTHON_SCRAPER_TEMPLATE } from '../constants';

export const DevGuide: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">PaisaPilot System Architecture</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Technical documentation, deployment strategy, and automation scripts for the full-stack implementation.
        </p>
      </div>

      {/* Architecture Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg"><Server className="w-5 h-5 text-blue-600"/></div>
                <h3 className="font-bold text-slate-900">Backend & API</h3>
            </div>
            <ul className="list-disc list-inside text-slate-600 space-y-2 text-sm">
                <li><strong>Node.js + Express:</strong> RESTful API for product aggregation.</li>
                <li><strong>Endpoints:</strong> <code>/api/search</code>, <code>/api/alert</code>, <code>/api/inventory-hook</code>.</li>
                <li><strong>Hosting:</strong> Render or Railway (Free Tier).</li>
            </ul>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-100 rounded-lg"><Database className="w-5 h-5 text-green-600"/></div>
                <h3 className="font-bold text-slate-900">Database (MongoDB)</h3>
            </div>
            <ul className="list-disc list-inside text-slate-600 space-y-2 text-sm">
                <li><strong>Products:</strong> Stores static info (Name, Image, UPC).</li>
                <li><strong>Prices:</strong> Time-series collection for price history.</li>
                <li><strong>Alerts:</strong> User triggers for price drops.</li>
                <li><strong>Hosting:</strong> MongoDB Atlas (Free Tier).</li>
            </ul>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg"><Terminal className="w-5 h-5 text-purple-600"/></div>
                <h3 className="font-bold text-slate-900">Automation & Scraping</h3>
            </div>
            <ul className="list-disc list-inside text-slate-600 space-y-2 text-sm">
                <li><strong>Python (BS4/Selenium):</strong> Scheduled jobs to scrape retailer sites.</li>
                <li><strong>Cron Jobs:</strong> GitHub Actions or Cloud Scheduler.</li>
                <li><strong>Integrations:</strong> Retailer APIs where available.</li>
            </ul>
        </div>

         <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-amber-100 rounded-lg"><Bell className="w-5 h-5 text-amber-600"/></div>
                <h3 className="font-bold text-slate-900">Notifications</h3>
            </div>
             <ul className="list-disc list-inside text-slate-600 space-y-2 text-sm">
                <li><strong>Email:</strong> Nodemailer with Gmail SMTP.</li>
                <li><strong>Push:</strong> Firebase Cloud Messaging (FCM).</li>
                <li><strong>Logic:</strong> Trigger when <code>currentPrice &lt; targetPrice</code>.</li>
            </ul>
        </div>
      </div>

      {/* Code Block */}
      <div className="bg-slate-900 rounded-xl overflow-hidden shadow-lg">
        <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-700">
            <span className="text-slate-200 font-mono text-sm">scraper_module.py</span>
            <div className="flex space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
        </div>
        <div className="p-4 overflow-x-auto">
            <pre className="text-green-400 font-mono text-sm leading-relaxed">
                {PYTHON_SCRAPER_TEMPLATE}
            </pre>
        </div>
      </div>
    </div>
  );
};