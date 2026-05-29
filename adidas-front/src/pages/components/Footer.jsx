import { HiOutlineArrowLongRight } from "react-icons/hi2";
import { FaInstagram } from "react-icons/fa";
import Link from "next/link";
export default function Footer(){
    return(
        <div className='mt-10 font-roboto'>
        
                <div className='py-10 px-10 flex flex-col lg:flex-row gap-10 bg-[#408267] items-center justify-center'>
                  <span className='text-white uppercase font-bold text-[22px] tracking-wide text-center'>join adidas and get 10% off</span>
                  <div className='py-3'>
                    <span className='uppercase lg:bg-white lg:text-black lg:font-bold lg:p-4 flex flex-row items-center gap-2'>Sign up for free <HiOutlineArrowLongRight className='text-xl'/></span>
                  </div>
                </div>
        
                <ul className='grid grid-cols-2 md:grid-cols-3 lg:hidden px-16 pt-4.5 pb-12.5 md:py-4.5 bg-black text-white text-sm'>
                  <li className='py-4 pr-6'>Delivery</li>
                  <li className='py-4 pr-6'>Order Tracker</li>
                  <li className='py-4 pr-6'>Store Finder</li>
                  <li className='py-4 pr-6'>adiclub Terms and conditions</li>
                  <li className='py-4 pr-6'>Returns & Refunds</li>
                  <li className='py-4 pr-6'>Help</li>
                  <li className='py-4 pr-6'>UNiDAYS</li>
                  <li className='py-4 pr-6'>adiClub</li>
                </ul>
        
                <div className='hidden lg:flex lg:flex-row gap-12 xl:gap-10 2xl:gap-15 px-20 xl:px-55 2xl:px-67 py-5 bg-black text-white'>
                  <ul className='flex flex-col'>
                    <li className='font-semibold'>PRODUCTS</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Footwear</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Clothing</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Accessories</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Outlet-Sale</li>
                    <li className='py-2 pr-6 text-sm tracking-wide whitespace-nowrap cursor-pointer hover:underline'>New Arrivals</li>
                    <li className='py-2 pr-6 text-sm tracking-wide whitespace-nowrap cursor-pointer hover:underline'>Flat 50% Off!</li>
                  </ul>
        
                  <ul className='flex flex-col'>
                    <li className='font-semibold'>SPORTS</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Running</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Football</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Cricket</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Gym/Training</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Tennis</li>
                    <li className='py-2 pr-6 text-sm tracking-wide whitespace-nowrap cursor-pointer hover:underline'>Hiking & Outdoor</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Basketball</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Swimming</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Skateboarding</li>
                  </ul>
        
                  <ul className='flex flex-col'>
                    <li className='font-semibold'>COLLECTIONS</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Ultraboost</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Superstar</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>NMD</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Stan Smith</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Sustainability</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Predator</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Parley</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Adicolor</li>
                  </ul>
        
                  <ul className='flex flex-col'>
                    <li className='font-semibold'>SUPPORT</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Help</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>UNiDAYS</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Customer Services</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Return & Exchanges</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Shipping</li>
                    <li className='py-2 pr-6 text-sm tracking-wide whitespace-nowrap cursor-pointer hover:underline'>Order Tracker</li>
                    <li className='py-2 pr-6 text-sm tracking-wide whitespace-nowrap cursor-pointer hover:underline'>Store Finder</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>adiClub</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>adiclub terms and conditions</li>
                    <li className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Sitemap</li>
                  </ul>
        
                  <ul className='flex flex-col'>
                    <li className='font-semibold'>COMPANY INFO</li>
                    <Link href='/about-us' className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>About Us</Link>
                    <Link href='/contact-us' className='py-2 pr-6 text-sm tracking-wide cursor-pointer hover:underline'>Contact Us</Link>
                    <li className='py-2 pr-6 text-sm tracking-wide whitespace-nowrap cursor-pointer hover:underline'>adidas stories</li>
                    <li className='py-2 pr-6 text-sm tracking-wide whitespace-nowrap cursor-pointer hover:underline'>adidas Apps</li>
                    <li className='py-2 pr-6 text-sm tracking-wide whitespace-nowrap cursor-pointer hover:underline'>Entity Details</li>
                    <li className='py-2 pr-6 text-sm tracking-wide whitespace-nowrap cursor-pointer hover:underline'>Press</li>
                    <li className='py-2 pr-6 text-sm tracking-wide whitespace-nowrap cursor-pointer hover:underline'>Careers</li>
                  </ul>
        
                  <ul className='flex flex-col'>
                    <li className='font-semibold whitespace-nowrap'>FOLLOW US</li>
                    <li className='py-2 pr-6 text-3xl tracking-wide'> <FaInstagram /></li>
                  </ul>
                </div>
        
                <ul className='grid grid-cols-2 lg:hidden py-4.5 px-16 bg-black text-white text-sm border-y-2 border-neutral-700'>
                  <li className='py-4 pr-6 cursor-pointer hover:underline'>Cookie Settings</li>
                  <li className='py-4 pr-6 cursor-pointer hover:underline'>Privacy Policy</li>
                  <li className='py-4 pr-6 cursor-pointer hover:underline'>Terms and Conditions</li>
                  <li className='py-4 pr-6 cursor-pointer hover:underline'>Cookies</li>
                </ul>
        
                <div className='py-4.5 px-16 bg-black text-white text-sm text-center lg:hidden'>
                  <span>©2026 adidas India Marketing Pvt. Ltd</span>
                </div>
        
                <div className='hidden lg:flex lg:flex-col lg:items-center lg:bg-black '>
                  <ul className='flex flex-row py-4.5 px-16 bg-black text-white text-sm border-t-2 border-b border-neutral-700 w-full justify-center items-center'>
                    <li className='py-4 pr-4 cursor-pointer hover:underline'>Cookie Settings</li>
                    <span className='pr-4 text-2xl'>|</span>
                    <li className='py-4 pr-4 cursor-pointer hover:underline'>Privacy Policy</li>
                    <span className='pr-4 text-2xl'>|</span>
                    <li className='py-4 pr-4 cursor-pointer hover:underline'>Terms and Conditions</li>
                    <span className='pr-4 text-2xl'>|</span>
                    <li className='py-4 pr-4 cursor-pointer hover:underline'>Cookies</li>
                  </ul>
        
                  <div className='py-4.5 2xl:pb-4.5 2xl:pt-0 px-16 bg-black text-white text-sm text-center border-t border-neutral-700 2xl:border-none w-full'>
                    <span>©2026 adidas India Marketing Pvt. Ltd</span>
                  </div>
                </div>
              </div>
    )
}