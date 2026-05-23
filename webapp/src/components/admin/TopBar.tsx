import React from 'react';
import { Search, Bell, User } from 'lucide-react';

export default function TopBar() {
    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
            {/* Search Input */}
            <div className="flex-1 flex text-slate-500 max-w-md">
                <div className="relative w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search subscribers..."
                        className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-full text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 bg-slate-50 hover:bg-white"
                    />
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-6 ml-4">
                {/* Notifications */}
                <button className="relative text-slate-500 hover:text-slate-700 transition-colors">
                    <Bell size={20} />
                    <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-white">
                        3
                    </span>
                </button>

                {/* Profile */}
                <div className="flex items-center space-x-3 border-l border-slate-200 pl-6 cursor-pointer group">
                    <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 group-hover:bg-cyan-200 transition-colors">
                        <User size={16} />
                    </div>
                    <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors hidden sm:block">
                        Admin Portal
                    </span>
                </div>
            </div>
        </header>
    );
}
