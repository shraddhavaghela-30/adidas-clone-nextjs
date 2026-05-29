import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Menu, Bell, Home, ChevronDown, User, KeyRound, LogOut, Settings } from 'lucide-react';
import api from '../utils/api';
import Image from 'next/image';

export default function TopNav({ onMenuClick }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  const [userId, setUserId] = useState("");
  const[adminData,setAdminData]=useState({});

  useEffect(() => {
    if(typeof window !== "undefined") {
      const id = localStorage.getItem("user_id");
      setUserId(id);
    }
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getData = async(userId) => {
    try {
      
      const res = await api.get(`/backend/admin/${userId}`);
      setAdminData(res.data.data);
      console.log("in header", res.data);
      console.log("in header ID", userId);
    } catch (error) {
      console.log(error.response);
      console.log("in header ID", userId);
    }
  }

  useEffect(() => {
    if(userId) {
      getData(userId);
    }
  }, [userId]);

  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("user_id");
    router.push("/login");
  };

  return (
    <header className="fixed top-0 left-0 right-0 md:left-52 h-14 bg-slate-800 border-b border-slate-700 z-10 flex items-center justify-end  px-4 gap-3">
      {/* Hamburger - mobile only */}
      <button
        onClick={onMenuClick}
        className="md:hidden text-slate-300 hover:text-white"
      >
        <Menu size={22} />
      </button>

      {/* Announcement banner */}
      <div className="flex-1 text-slate-200 text-xs sm:text-base font-medium truncate">
        Adidas Admin
      </div>

      {/* Right icons */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Bell */}
        <button className="w-8 h-8 flex items-center justify-center rounded-full bg-white hover:bg-slate-300 text-black transition-colors">
          <Bell size={16} />
        </button>

        {/* Home */}
        <Link href="/" className="w-8 h-8 flex items-center justify-center rounded-xl bg-white hover:bg-slate-300 text-black transition-colors">
          <Home size={16} />
        </Link>

        {/* Company name */}
        <span className="hidden sm:block text-slate-200 text-sm font-medium">{adminData.name}</span>

        {/* Profile dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
          >
            {/* <div className="w-8 h-8 rounded-full bg-linear-to-br from-purple-400 via-pink-300 to-blue-400 ring-2 ring-slate-500" /> */}
            <Image src={`/${adminData.file}`} unoptimized alt="Profile" width={32} height={32} className="rounded-full ring-2 ring-slate-500" />
            <ChevronDown size={14} className="text-slate-300" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-10 w-48 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50">
              {/* Profile header */}
              <div className="px-4 py-3 bg-slate-50 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-800">{adminData.name}</p>
                <p className="text-xs text-gray-500">{adminData.email}</p>
              </div>

              <div className="py-1">
                <Link href="/display-profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2 text-sm cursor-pointer text-gray-700 hover:bg-gray-50 transition-colors">
                  <User size={15} className="text-gray-400" />
                  My Profile
                </Link>
                <Link href="/" onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2 text-sm cursor-pointer text-gray-700 hover:bg-gray-50 transition-colors">
                  <Settings size={15} className="text-gray-400" />
                  Settings
                </Link>
                <Link href="/change-password" onClick={() => setProfileOpen(false)} className="flex items-center gap-2.5 px-4 py-2 text-sm cursor-pointer text-gray-700 hover:bg-gray-50 transition-colors">
                  <KeyRound size={15} className="text-gray-400" />
                  Change Password
                </Link>
                <hr className="my-1 border-gray-100" />
                <li className="flex items-center gap-2.5 px-4 py-2 text-sm cursor-pointer text-red-600 hover:bg-red-50 transition-colors" onClick={handleLogout}>
                  <LogOut size={15} className="text-red-500" />
                  Logout
                </li>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}