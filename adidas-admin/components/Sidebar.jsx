import { useState,useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import api from '../utils/api';
import {
  Home, Settings, Info, Phone, HelpCircle,
  LogIn, KeyRound, ChevronDown, ChevronRight, X, ShoppingCart, Heart
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: Home, href: '/' },
  {
    label: 'Manage', icon: Settings, dropdown: [
      { label: 'Admins', href: '/display-admin' },
      { label: 'Customers', href: '/display-customers' },
      { label: 'Categories', href: '/display-category' },
      { label: 'Products', href: '/display-products' },
      { label: 'Orders', href: '/display-order' }, 
    ]
  },
  { label: 'Cart', icon: ShoppingCart, href: '/display-cart' },
  { label: 'Wishlist', icon: Heart, href: '/display-wishlist' },
  { 
    label: 'About Us', icon: Info, dropdown: [
      {label: 'Section One', href: '/about-us-section-one'},
      {label: 'Section Two', href: '/about-us-section-two'},
      {label: 'Section Three', href: '/about-us-section-three'},
    ] 
  },
  { label: 'Contact Us', icon: Phone, href: '/contact-us' },
  { label: 'Inquiry', icon: HelpCircle, href: '/display-inquiry' }
];

const manageHrefs = navItems.find(i => i.label === 'Manage').dropdown.map(s => s.href);
const aboutUsHrefs = navItems.find(i => i.label === 'About Us').dropdown.map(s => s.href);



export default function Sidebar({ isOpen, onClose }) {
  const [activeHref, setActiveHref] = useState('/');
  const [manageOpen, setManageOpen] = useState(false);
  const [aboutUsOpen, setAboutUsOpen] = useState(false);
  const [adminData,setAdminData]=useState({});
  const [userId, setUserId] = useState("");

  const isManageActive = manageHrefs.includes(activeHref);
  const isAboutUsActive = aboutUsHrefs.includes(activeHref);


  const handleNavClick = (href) => {
    setActiveHref(href);
    if (!manageHrefs.includes(href)) setManageOpen(false);
    if (!aboutUsHrefs.includes(href)) setAboutUsOpen(false);
  };

  

  useEffect(() => {
      if(typeof window !== "undefined") {
          const id = localStorage.getItem("user_id");
          setUserId(id);
      }
  }, []);



  const getData = async(userId) => {
      try {
      
      const res = await api.get(`/backend/admin/${userId}`);
        setAdminData(res.data.data);
      } catch (error) {
        console.log(error.response);
      }
  }

  useEffect(() => {
      if(userId) {
      getData(userId);
      }
  }, [userId]);

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 md:hidden" onClick={onClose} />
      )}

      <aside className={`
        fixed left-0 top-0 h-full w-52 bg-slate-700 flex flex-col z-30 transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
      `}>
        {/* Logo / Welcome */}
        <div className="relative flex flex-col items-center py-5 px-4 border-b border-slate-600">
          <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white absolute right-3 top-3">
            <X size={18} />
          </button>
          <Image src={`/${adminData.file}`} unoptimized alt="Profile" width={64} height={64} className="rounded-full ring-2 ring-slate-500" />
          <p className="text-white text-sm font-medium text-center mt-2">Welcome, {adminData.name}!</p>
        </div>

        {/* Search */}
        {/* <div className="px-2 py-2.5">
          <div className="flex items-center bg-white rounded px-2 py-1.5 gap-1">
            <input
              type="text"
              placeholder="Search something..."
              className="bg-transparent text-xs text-slate-600 placeholder-slate-400 outline-none flex-1 min-w-0"
            />
            <button className="bg-blue-500 hover:bg-blue-600 text-white rounded px-1.5 py-0.5 text-xs shrink-0">✕</button>
          </div>
        </div> */}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 pb-4 pt-2 space-y-0.5">
          {navItems.map((item) => {
            if (item.dropdown) {
              const isManage = item.label === 'Manage';
              const isAbout = item.label === 'About Us';
              const isOpen = isManage ? (manageOpen || isManageActive) : isAbout ? (aboutUsOpen || isAboutUsActive) : false;

              const toggleOpen = () => {
                if (isManage) setManageOpen(prev => !prev);
                if (isAbout) setAboutUsOpen(prev => !prev);
              };

              return (
                <div key={item.label}>
                  <button
                    onClick={toggleOpen}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded transition-colors
                      ${isOpen ? 'text-white' : 'text-slate-200 hover:bg-slate-600 hover:text-white'}`}
                  >
                    <item.icon size={16} className="shrink-0" />
                    <span className="flex-1 text-left text-xs font-medium">{item.label}</span>
                    {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                  </button>

                  {isOpen && (
                    <div className="ml-5 mt-0.5 space-y-0.5 border-l border-slate-500 pl-2">
                      {item.dropdown.map(sub => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => { handleNavClick(sub.href); }}
                          className={`block px-2 py-1.5 text-xs rounded transition-colors
                            ${activeHref === sub.href
                              ? 'bg-white text-black font-medium'
                              : 'text-slate-400 hover:text-white hover:bg-slate-600'}`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => {handleNavClick(item.href); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded text-xs font-medium transition-colors
                  ${activeHref === item.href
                    ? 'bg-white text-black'
                    : 'text-slate-200 hover:bg-slate-600 hover:text-white'}`}
              >
                <item.icon size={16} className="shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}