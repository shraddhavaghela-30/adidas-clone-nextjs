import { useState, useContext, useEffect, useMemo } from "react"
import { FaChevronRight } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";
import { IoIosSearch } from "react-icons/io";
import LoginModal from "./LoginModal";
import EditProfileModal from "./EditProfileModal";
import ChangePasswordModal from "./ChangePasswordModal";
import { CartContext } from "./CartContext";
import { WishlistContext } from "./WishlistContext";
import axios from "axios";

export default function Header(){
    const [menu, setMenu] = useState(false)
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
    const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false)
    const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false)
    const [userId, setUserId] = useState("");
    const [query, setQuery] = useState("");
    const [productData, setProductData] = useState([]);
    const [categoryData, setCategoryData] = useState([]);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    useEffect(() => {
        if(typeof window !== "undefined") {
          const id = localStorage.getItem('customer_id');
          setUserId(id);
        }
      }, []);

    const handleLogout = () => {
        localStorage.removeItem('customer_id');
        setUserId("");
        window.location.reload();
    }
    
    useEffect(() => {
        const handleClickOutside = () => {
            setIsSearchOpen(false);
        };
        window.addEventListener("click", handleClickOutside);
        return () => {
            window.removeEventListener("click", handleClickOutside);
        };
    }, []);
    
    const{cartItems , setCartItems} = useContext(CartContext);
    const{wishlistItems , setWishlistItems} = useContext(WishlistContext);

    console.log("cartItems",cartItems.length);
    console.log("wishlistItems",wishlistItems.length);

    const getSearchData = async() => {

    try{

        // categories
        const categoryRes = await axios.get(
            "http://localhost:8000/backend/category/public", 
        );

        setCategoryData(categoryRes.data.data);

        // products
        const productRes = await axios.get(
            "http://localhost:8000/backend/product/public"
        );

        setProductData(productRes.data.data);

    }catch(error){
        console.log("Search Error:", error.response?.data || error.message);
    }
    }
    useEffect(() => {
        getSearchData();
    }, []);
    
    const filteredItems = useMemo(() => {

    if (!query.trim()) return [];

    const searchQuery = query.toLowerCase().trim();

    const filteredProducts = productData.filter((item) => {

        return (
            item.name?.toLowerCase().includes(searchQuery)
            || item.color?.toLowerCase().includes(searchQuery)
            || item.description?.some((item) => item.toLowerCase().includes(searchQuery))
            || item.price?.toString().includes(searchQuery)
            || item.discount?.toString().includes(searchQuery)
            || item.category_id?.category_name?.toLowerCase().includes(searchQuery)
        );
    });

    const filteredCategories = categoryData.filter((item) => {
        return (
            item.category_name?.toLowerCase().includes(searchQuery)
        );
    });
    return [...filteredProducts, ...filteredCategories];
    }, [query, productData, categoryData]);
    

    return(
        <div className="font-roboto relative z-9999">
            {/* top div */}
            <div className='w-full h-11.25 bg-black text-white font-bold relative '>
                <div className='absolute inset-0 uppercase text-xs tracking-tight animate-text1 flex items-center justify-center'>Sign up and get 10% off</div>
                <div className='absolute inset-0 uppercase text-xs tracking-tight animate-text2 flex items-center justify-center'>Free delivery, return and exchange</div>
                <div className='absolute inset-0 uppercase text-xs tracking-tight animate-text3 flex items-center justify-center'>important adiclub terms and conditions update</div>
            </div>
            <div className="grid grid-cols-[1fr_1fr_2fr] sm:grid-cols-[2fr_1fr_2fr] items-center px-5 py-1  lg:hidden">

                <div className="flex items-center gap-5">
                <img className={`w-7 h-7 cursor-pointer  ${menu ? 'hidden' : 'block'}`} src="/bars.svg" alt="menu" onClick={() => setMenu(prev => !prev)}/>

                    <div className={`fixed top-0 left-0 overflow-y-auto w-full h-screen bg-white z-999 transform transition-transform duration-500 ease-in-out ${menu ? 'translate-x-0' : '-translate-x-full'}`}>
                        <div className='flex flex-row justify-between items-center pl-[45%] pr-8 border-b border-neutral-300'>
                            <img className="w-12" src="/adidas.svg" alt="adidas" />

                            <img className={`w-5 h-5 cursor-pointer text-end ${menu ? 'block' : 'hidden'}`} src="/xmark.svg" alt="image" onClick={() => setMenu(prev => !prev)}/>
                        </div>

                        <ul className='flex flex-col border-b border-neutral-300 py-2'>
                        <li className='py-3 pl-9 pr-10 text-[17px] flex flex-row justify-between items-center'>
                            <span className='uppercase'>just launched</span>
                            {/* <i className='fa-solid fa-chevron-right'></i> */}
                            <FaChevronRight />
                        </li>
                        <li className='py-3 pl-9 pr-10 text-[17px] flex flex-row justify-between items-center'>
                            <span className='uppercase'>shoes</span>
                            {/* <i className='fa-solid fa-chevron-right'></i> */}
                            <FaChevronRight />
                        </li>
                        <li className='py-3 pl-9 pr-10 text-[17px] flex flex-row justify-between items-center'>
                            <span className='uppercase'>men</span>
                            {/* <i className='fa-solid fa-chevron-right'></i> */}
                            <FaChevronRight />
                        </li>
                        <li className='py-3 pl-9 pr-10 text-[17px] flex flex-row justify-between items-center'>
                            <span className='uppercase'>women</span>
                            {/* <i className='fa-solid fa-chevron-right'></i> */}
                            <FaChevronRight />
                        </li>
                        <li className='py-3 pl-9 pr-10 text-[17px] flex flex-row justify-between items-center'>
                            <span className='uppercase'>kids</span>
                            {/* <i className='fa-solid fa-chevron-right'></i> */}
                            <FaChevronRight />
                        </li>
                        <li className='py-3 pl-9 pr-10 text-[17px] flex flex-row justify-between items-center'>
                            <span className='uppercase'>sports & lifestyle</span>
                            {/* <i className='fa-solid fa-chevron-right'></i> */}
                            <FaChevronRight />
                        </li>
                        <li className='py-3 pl-9 pr-10 text-[17px] flex flex-row justify-between items-center'>
                            <span className='uppercase'>outlet</span>
                            {/* <i className='fa-solid fa-chevron-right'></i> */}
                            <FaChevronRight />
                        </li>
                        </ul>

                        <ul className='flex flex-col py-2'>
                        <li className='py-2 px-8 cursor-pointer'>Order Tracker</li>
                        <li onClick={() => { setIsEditProfileModalOpen(true); setMenu(false); }} className='py-2 px-8 cursor-pointer'>Edit Profile</li>
                        <li onClick={() => { setIsChangePasswordModalOpen(true); setMenu(false); }} className='py-2 px-8 cursor-pointer'>Change Password</li>
                        <li className='py-2 px-8 cursor-pointer'>Store finder</li>
                        <li className='py-2 px-8 cursor-pointer'>Help & Customer Service</li>
                        <li className='py-2 px-8 cursor-pointer'>Returns</li>
                        <li onClick={() => { setIsLoginModalOpen(true); setMenu(false); }} className='py-2 px-8 cursor-pointer'>Login</li>
                        <li onClick={() => { setIsLoginModalOpen(true); setMenu(false); }} className='py-2 px-8 cursor-pointer'>Signup</li>
                        </ul>

                        <div className='flex flex-row items-center px-16 sticky bottom-0 z-999 bg-white border-t border-neutral-300'>
                        <div className='mr-4'>
                            <img className='w-6 h-3.25 outline' src="/in.svg" alt="image" />
                        </div>
                        <span>India</span>
                        </div>
                    </div>
                
                
                <div className="relative">
                    <Link href="/wishlist"><img className="w-7 h-7 cursor-pointer" src="/heart.svg" alt="wishlist" /></Link>
                    <span className="absolute -top-2 -right-2 bg-[#408267] opacity-90 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center jump-animation">
                        {wishlistItems.length}
                    </span>
                </div>
                </div>

                <Link href="/" className="flex justify-end sm:justify-center">
                <Image className="w-12" src="/adidas.svg" width={48} height={48} alt="adidas" />
                </Link>

                <div className="flex items-center justify-end gap-5">
                <img className="w-7 h-7 cursor-pointer" src="/user.svg" alt="user" />

                <img className="w-8 h-8 cursor-pointer" src="/search.svg" alt="search" />
                <div className="relative">
                    <Link href="/cart"><img className="w-7 h-7 cursor-pointer" src="/shopping-bag.svg" alt="bag" /></Link>
                    <span className="absolute -top-2 -right-2 bg-[#408267] opacity-90 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center jump-animation">
                    {cartItems.length}
                    </span>
                </div>
                </div>

            </div>
            <div className='hidden lg:block bg-white pl-6 pr-2 min-h-[80.96px] border-b border-gray-300 z-10'>
                <ul className='flex flex-row justify-end text-xs translate-y-2'>
                <li onClick={() => setIsChangePasswordModalOpen(true)} className={`px-2 cursor-pointer hover:underline ${userId ? 'block' : 'hidden'}`}>change password</li>
                <li className='px-2 cursor-pointer hover:underline'>orders and returns</li>
                {userId ? (
                    <li onClick={handleLogout} className='px-2 cursor-pointer hover:underline'>log out</li>
                ) : (
                    <li onClick={() => setIsLoginModalOpen(true)} className='px-2 cursor-pointer hover:underline'>sign up</li>
                )}
                {userId ? (
                    <div><li className='px-2'>Welcome back!</li></div>
                ) : (
                     <Link href="/account-login"><li className='px-2 cursor-pointer hover:underline'>Login</li></Link>
                )}
                </ul>

                <div className=' flex flex-row lg:justify-between xl:justify-between 2xl:grid 2xl:grid-cols-[2fr_5fr_2fr] xl:pr-5'>
                <Link href="/" className='w-17.5 h-12.5'>
                    <img className='h-full w-full object-cover' src="/adidas.svg" alt="image" />
                </Link>

                <ul className='flex flex-row items-end 2xl:justify-center'>
                    <li className='px-4 xl:px-5 2xl:px-3 uppercase cursor-pointer'>shoes</li>
                    <li className='px-4 xl:px-5 2xl:px-3 uppercase cursor-pointer'>men</li>
                    <li className='px-4 xl:px-5 2xl:px-3 uppercase cursor-pointer'>women</li>
                    <li className='px-4 xl:px-5 2xl:px-3 uppercase cursor-pointer'>kids</li>
                    <li className='px-1 xl:px-5 2xl:px-3 uppercase font-semibold cursor-pointer'>sports & lifestyle</li>
                    <li className='px-4 xl:px-5 2xl:px-3 uppercase cursor-pointer'>outlet</li>
                </ul>


                <div className='flex flex-row gap-4 translate-y-6 pl-2'>
                    <div className='max-w-45 h-8 bg-[#e9ecef] text-black flex items-center relative px-2' onClick={(e) => e.stopPropagation()}>
                        <input
                            type="search"
                            name="search"
                            id="search"
                            placeholder='Search'
                            value={query}
                            onChange={(e) => {
                                setQuery(e.target.value);
                                setIsSearchOpen(true);
                            }}
                            className='placeholder:text-sm w-[170px] bg-transparent outline-none'
                        />
                        {!query && <IoIosSearch className='absolute right-2 text-2xl'/>}
                        {/* SEARCH DROPDOWN */}
                        {isSearchOpen && query && (
                            <ul className="absolute top-10 right-0 w-[340px] bg-white shadow-xl z-9999 max-h-[400px] overflow-y-auto border border-gray-200">
                                {filteredItems.length > 0 ? (
                                    filteredItems.map((item, index) => {
                                        const isProduct = !!item.name;
                                        return (
                                            <Link key={index} href={isProduct ? `/singleProduct/${item._id}` : `/category/${item._id}`}
                                                onClick={() => {
                                                    setQuery("");
                                                    setIsSearchOpen(false);
                                                }}
                                            >
                                                <li className="px-4 py-3 border-b border-gray-100 hover:bg-gray-100 cursor-pointer transition">
                                                    <div className="flex items-center gap-3">
                                                        {/* IMAGE */}
                                                        {isProduct && (
                                                            <img
                                                                src={`http://localhost:8000/images/${item.image}`}
                                                                alt={item.name}
                                                                className="w-12 h-12 object-cover"
                                                            />
                                                        )}
                                                        <div>
                                                            {/* NAME */}
                                                            <p className="text-sm font-semibold text-black">
                                                                {isProduct ? item.name : item.category_name}
                                                            </p>
                                                            {/* EXTRA */}
                                                            {isProduct && (
                                                                <div className="text-xs text-gray-500 mt-1">
                                                                    <p>Color: {item.color}</p>
                                                                    <p>₹{item.price}</p>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </li>
                                            </Link>
                                        )
                                    })
                                ) : (
                                    <li className="px-4 py-3 text-sm">
                                        No Results Found
                                    </li>
                                )}
                            </ul>
                        )}
                    </div>

                    <div className="relative">
                    <img onClick={() => setIsEditProfileModalOpen(true)} className="w-7 h-7 cursor-pointer" src="/user.svg" alt="user" /> 
                    </div>

                    <div className="relative">
                    <Link href="/wishlist"><img className="w-7 h-7 cursor-pointer" src="/heart.svg" alt="wishlist" /></Link>
                    <span className="absolute -top-2 -right-3 bg-[#408267] opacity-90 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center jump-animation">
                        {wishlistItems.length}
                    </span>
                    </div>

                    <div className="relative">
                    <Link href="/cart"><img className="w-7 h-7 cursor-pointer" src="/shopping-bag.svg" alt="bag" /></Link>
                    <span className="absolute -top-2 -right-2 bg-[#408267] opacity-90 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center jump-animation">
                        {cartItems.length}
                    </span>
                    </div>
                </div>
                </div>
            </div>
            <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
            <EditProfileModal isOpen={isEditProfileModalOpen} onClose={() => setIsEditProfileModalOpen(false)} />

            <ChangePasswordModal isOpen={isChangePasswordModalOpen} onClose={() => setIsChangePasswordModalOpen(false)} />
        </div>
    )
}