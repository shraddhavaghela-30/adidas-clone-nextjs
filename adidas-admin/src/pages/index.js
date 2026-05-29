import Link from 'next/link';
import Layout from '../../components/layout';
import api from '../../utils/api';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Boxes,
  Network,
  Info,
  Package,
  Users,
  ShoppingCart,
  Heart,
  Phone,
  HelpCircle,
  KeyRound,
} from 'lucide-react';

export default function Dashboard() {
  const router = useRouter();
  
  const [adminCount,setAdminCount] = useState('');
  const [customerCount,setCustomerCount] = useState('');
  const [categoryCount,setCategoryCount] = useState('');
  const [productCount,setProductCount] = useState('');
  const [orderCount,setOrderCount] = useState('');
  const [cartCount,setCartCount] = useState('');
  const [wishlistCount,setWishlistCount] = useState('');
  const [aboutUsCount,setAboutUsCount] = useState('');
  const [inquiryCount,setInquiryCount] = useState('');

  const [isAuthChecked, setIsAuthChecked] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.replace("/login");
      return;
    }
    else{
      setIsAuthChecked(true);
    }
  }, [router]);

  useEffect(() => {
    getCounts();
  }, []);

  const getCounts = async () => {
    const adminres = await api.get(`/backend/admin`);
    setAdminCount(adminres.data.data.length)
    console.log(adminres.data.data.length)

    const custmerres = await api.get(`/backend/customer`);
    setCustomerCount(custmerres.data.data.length)
    console.log(custmerres.data.data.length)

    const categoryres = await api.get(`/backend/category`);
    setCategoryCount(categoryres.data.data.length)
    console.log(categoryres.data.data.length)

    const productres = await api.get(`/backend/product`);
    setProductCount(productres.data.data.length)
    console.log(productres.data.data.length)

    const orderres = await api.get(`/backend/master`);
    setOrderCount(orderres.data.data.length)
    console.log(orderres.data.data.length)

    const cartres = await api.get(`/backend/cart`);
    setCartCount(cartres.data.data.length)
    console.log(cartres.data.data.length)

    const wishlistres = await api.get(`/backend/wishlist`);
    setWishlistCount(wishlistres.data.data.length)
    console.log(wishlistres.data.data.length)

    const aboutusres = await api.get(`/backend/about_two`);
    setAboutUsCount(aboutusres.data.data.length)
    console.log(aboutusres.data.data.length)

    const inquiryres = await api.get(`/backend/customer_contact`);
    setInquiryCount(inquiryres.data.result.length)
    console.log(inquiryres.data.result.length)
  }

  const dashboardItems = [
    {
      label: 'Admin',
      count: adminCount,
      icon: ShieldCheck,
      iconColor: 'text-blue-500',
      iconBg: 'bg-blue-50',
      href: '/display-admin',
    },
    {
      label: 'Customers',
      count: customerCount,
      icon: Users,
      iconColor: 'text-red-500',
      iconBg: 'bg-red-50',
      href: '/display-customers',
    },
    {
      label: 'Categories',
      count: categoryCount,
      icon: Network,
      iconColor: 'text-green-600',
      iconBg: 'bg-green-50',
      href: '/display-category',
    },
    {
      label: 'Products',
      count: productCount,
      icon: Package,
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-50',
      href: '/display-products',
    },
    {
      label: 'Orders',
      count: orderCount,
      icon: Boxes,
      iconColor: 'text-amber-500',
      iconBg: 'bg-amber-50',
      href: '/display-order',
    },
    {
      label: 'Cart',
      count: cartCount,
      icon: ShoppingCart,
      iconColor: 'text-teal-500',
      iconBg: 'bg-teal-50',
      href: '/display-cart',
    },
    {
      label: 'Wishlist',
      count: wishlistCount,
      icon: Heart,
      iconColor: 'text-pink-500',
      iconBg: 'bg-pink-50',
      href: '/display-wishlist',
    },
    {
      label: 'About Us',
      count: aboutUsCount,
      icon: Info,
      iconColor: 'text-orange-500',
      iconBg: 'bg-orange-50',
      href: '/about-us-section-one',
    },
    {
      label: 'Contact Us',
      count: 1,
      icon: Phone,
      iconColor: 'text-sky-500',
      iconBg: 'bg-sky-50',
      href: '/contact-us',
    },
    {
      label: 'Inquiry',
      count: inquiryCount,
      icon: HelpCircle,
      iconColor: 'text-red-500',
      iconBg: 'bg-red-50',
      href: '/display-inquiry'
    } 
  ];

  if(!isAuthChecked){
    return null;
  }
  return (
    <div className="min-h-screen bg-gray-100 font-sans">

      <main className="md:ml-52 pt-14 min-h-screen">

        <div className="p-4 sm:p-6">

          {/* Page header */}
          <div className="flex items-center justify-between mb-5">
            <h1 className="text-xl font-bold text-gray-800">
              Dashboard
            </h1>
          </div>

          {/* Dashboard Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">

            {dashboardItems.map((item, index) => {

              const Icon = item.icon;

              return (
                <Link
                  href={item.href}
                  key={index}
                  className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-pointer p-4 flex flex-col items-center gap-2.5 hover:-translate-y-0.5"
                >

                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center ${item.iconBg}`}
                  >
                    <Icon
                      size={26}
                      className={item.iconColor}
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* Label + Count */}
                  <div className="text-center">

                    <p className="text-xs text-gray-500 font-medium leading-tight">
                      {item.label}
                    </p>

                    <p className="text-xl font-bold text-gray-800 mt-0.5">
                      {item.count}
                    </p>

                  </div>

                </Link>
              );
            })}

          </div>

        </div>

      </main>

    </div>
  );
}

Dashboard.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
};