"use client";
import { useState } from 'react';
import {useSession} from "next-auth/react";
import Link from 'next/link';
import { User, Settings, LogOut, Bell, Search, Menu } from 'lucide-react';

export default function Navbar() {
    const{ data :session , status} = useSession();
    if(status ==="loading") return <div>Loading ...</div>;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="h-16 border-b border-slate-200 bg-white sticky top-0 z-50 px-4 md:px-8 flex items-center justify-between">
      {/* Left side: Brand/Logo */}
      <div className="flex items-center gap-4">
        <div className="bg-blue-600 p-2 rounded-lg text-white font-bold text-xl">
          Φ
        </div>
        <span className="font-bold text-slate-800 hidden md:block">FinDash</span>
      </div>

      {/* Center: Search Bar (Cosmetic for now) */}
      <div className="hidden sm:flex flex-1 max-w-md mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search assets..." 
            className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Right side: Actions & Profile */}
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 p-1 hover:bg-slate-50 rounded-lg transition"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
              JD
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-slate-800 leading-none">{session?.user?.name ? session.user.name : "Guest User"}</p>
              <p className="text-[10px] text-slate-500">Pro Member</p>
            </div>
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-2 animate-in fade-in zoom-in duration-100">
              <Link href="/dashboard/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                <User size={16} /> Profile
              </Link>
              <Link href="/dashboard/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                <Settings size={16} /> Settings
              </Link>
              <hr className="my-1 border-slate-100" />
              <button 
                onClick={() => console.log("Logout logic here")}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}