    import Image from "next/image";
    import Link from "next/link";
    import { BsDashLg } from "react-icons/bs";
    import { PiTrashThin } from "react-icons/pi";
    import { IoChevronDownOutline } from "react-icons/io5";
    import { HiArrowLongRight } from "react-icons/hi2";
    import { IoCheckmark } from "react-icons/io5";
    import { useState, useContext, useEffect } from "react";
    import { CartContext } from "./components/CartContext";
    import { WishlistContext } from "./components/WishlistContext";
    import axios from "axios";
    export default function Cart() {
        const [open, setOpen] = useState(false);
        const [value, setValue] = useState(1);
        const [openDropdown, setOpenDropdown] = useState(null);
        const [checkout, setCheckout] = useState(false);
        const options = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

        const { cartItems, updateCartItem,deleteCartItem, getCartItems, clearCart } = useContext(CartContext)
        const { wishlistItems,addToWishlist,deleteWishlistItem } = useContext(WishlistContext);
        const [userId, setUserId] = useState("");

        useEffect(() => {
            if(typeof window !== "undefined"){
                const id = localStorage.getItem("customer_id");
                if(id){
                    setUserId(id);
                }
            }
        },[])

        const isWishlisted = (productId) => {
            return wishlistItems.some(
            (item) => item.product_id?._id === productId
            );
        };

        const getWishlistItem = (productId) => {
            return wishlistItems.find(
                (item) => item.product_id?._id === productId
            );
        };

        const totalItems = cartItems.reduce((total, item) => {
            return total + item.quantity;
        }, 0);

        const totalAmount = cartItems.reduce((total, item) => {
            return total + item.product_id?.price * item.quantity;
        }, 0);

        const subtotal = cartItems.reduce((total, item) => {

            const price = item.product_id?.price || 0;

            const discount = item.product_id?.discount || 0;

            const discountedPrice =
                price - (price * discount / 100);

            return total + (discountedPrice * item.quantity);

        }, 0);

        const totalDiscount = cartItems.reduce((total, item) => {

            const price = item.product_id?.price || 0;

            const discount = item.product_id?.discount || 0;

            const discountAmount =
                (price * discount / 100) * item.quantity;

            return total + discountAmount;

        }, 0);

        const deliveryCharges = 0;

        const finalAmount =
            subtotal + deliveryCharges;


        const placeOrder = async() =>
        {

            if(!userId){
            alert("Please login to place order");
            router.push('/account-login');
            return;
            }
            try{
                const payload={
                    customer_id:userId,
                    total_items:totalItems,
                    amount:totalAmount,
                    discount:totalDiscount,
                    coupons:0,
                    delivery_charges:deliveryCharges,
                    total_discount:totalDiscount,
                    total_amount:finalAmount,
                    products: cartItems.map((item) => ({
                        product_id: item.product_id?._id,
                        name: item.product_id?.name,
                        price: item.product_id?.price,
                        quantity: item.quantity
                    }))
                }
                const response = await axios.post("http://localhost:8000/backend/master/place-order",payload, {
                    headers:{
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                });
                console.log("Response: ",response.data);
                alert("Order placed successfully");

                clearCart(userId);
                getCartItems(userId);
            }catch(error){
                console.log("Error: ",error.response.data);
            }
        }
        return (
            <div className="px-8 xl:pl-16 xl:pr-8 2xl:container 2xl:mx-auto">
                <div className="flex flex-col lg:flex-row lg:gap-16 xl:gap-[96px]">
                    <div className="flex-2">
                        <div className="my-10">
                            <div className="flex flex-row items-center gap-4">
                                <span className="text-2xl lg:text-4xl font-bold uppercase lg:tracking-widest font-oswald">Your Bag</span>
                                <span className="text-neutral-500 font-semibold lg:font-bold">({totalItems} items)</span>
                            </div>

                            <div className="lg:mt-1">
                                Items in your bag are not reserved <BsDashLg className="inline-block"/> check out now to make them yours.
                            </div>
                        </div>
                        
                        {cartItems.length === 0 ? (
                            <div className="mt-20">
                                <h2 className="text-2xl lg:text-4xl font-bold uppercase lg:tracking-widest font-oswald">
                                    Your bag is empty
                                </h2>
                            </div>
                        ) : (
                            cartItems.map((cart) => (
                            <div className="flex flex-row mb-6 sm:border sm:border-black" >
                            <div className=" relative w-[151px] h-[151px] sm:h-[238px] sm:w-[238px] aspect-square">
                                <Link href="/singleProduct">
                                    <Image src={`http://localhost:8000/images/${cart.image}`} unoptimized  fill className="object-cover cursor-pointer" alt="cart-image" />
                                </Link>
                            </div>
                            <div className="flex-1 pl-2 sm:p-4 flex flex-col justify-between">
                                <div className="flex flex-row justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-sm lg:text-base cursor-pointer hover:underline font-roboto">{cart.product_name}</span>
                                        <div className="line-clamp-1 lg:mt-2">
                                            <span className="text-xs lg:text-sm">{cart.product_id?.color}</span>
                                        </div>
                                        <div>
                                            <span className="text-xs lg:text-sm">Offer: {cart.product_id?.discount}%</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <div className="p-2 mb-4 cursor-pointer border border-transparent hover:border-black hover:bg-gray-100" onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            deleteCartItem(cart._id);
                                        }}  >
                                            <PiTrashThin className="text-2xl" />
                                        </div>
                                        <div className="group">
                                            <Image src={isWishlisted(cart.product_id?._id) ? "/heart-filled.svg" : "/heart.svg"} width={18} height={18} alt="wishlist" className=" block cursor-pointer"onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                const wishlistItem = getWishlistItem(cart.product_id?._id);
                                                    if(wishlistItem){
                                                        deleteWishlistItem(wishlistItem._id);
                                                    }else{
                                                        addToWishlist(cart.product_id);
                                                    }
                                            }}/>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-row justify-between items-end">
                                    <div className="flex flex-row items-center gap-2 sm:border sm:border-black sm:w-[100px] sm:px-[14px] sm:py-[11px]">
                                        <span className="text-xs sm:hidden">Qty:</span>
                                        <div className="relative w-full">
                                            
                                            {/* Trigger */}
                                            <div
                                                onClick={() => setOpenDropdown(openDropdown === cart.product_id?._id ? null : cart.product_id?._id)}
                                                className="flex items-center justify-between cursor-pointer"
                                            >
                                                <span>{cart.quantity}</span>
                                                <IoChevronDownOutline
                                                className={`text-xl transition-transform ${openDropdown === cart.product_id?._id ? "rotate-180" : ""}`}
                                                />
                                            </div>

                                            {/* Dropdown */}
                                            {openDropdown === cart.product_id?._id && (
                                                <ul className="absolute left-[-15px] top-9 w-[100px] border border-black bg-white z-10 max-h-40 overflow-y-auto">
                                                {options.map((item) => (
                                                    <li
                                                    key={item}
                                                    onClick={() => {
                                                        updateCartItem(cart._id, item);
                                                        setOpenDropdown(null);
                                                    }}
                                                    className={`px-3 py-4 cursor-pointer border-b border-black
                                                        ${cart.quantity === item ? "bg-gray-200" : "hover:bg-gray-100"}`}
                                                    >
                                                    {item}
                                                    </li>
                                                ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                    <div className="ml-auto text-sm lg:text-base font-bold whitespace-nowrap">₹{cart?.product_id?.price}.00</div>
                                </div>
                            </div>
                        </div>
                        ))  
                        )}
                    </div>

                    {cartItems.length > 0 && (
                        <div className="mt-15 lg:mt-10 pt-15 lg:pt-0 border-t border-gray-300 lg:border-none w-full lg:flex-1">
                        <div className="mb-6">
                            <span className="text-2xl lg:text-4xl font-bold uppercase lg:tracking-widest font-oswald">Order Summary</span>
                        </div>
                        <div>
                            <div className="flex flex-row justify-between mb-2">
                                <span className="text-sm lg:text-base">{totalItems} items</span>
                                <span className="text-sm lg:text-base">₹{totalAmount.toFixed(2)}</span>
                            </div>
                            <div className="flex flex-row justify-between mb-2">
                                <span className="text-sm lg:text-base">Discount</span>
                                <span className="text-sm lg:text-base">- ₹{totalDiscount.toFixed(2)}</span>
                            </div>
                            <div className="flex flex-row justify-between mb-2">
                                <span className="text-sm lg:text-base">Delivery</span>
                                <span className="text-sm lg:text-base">Free</span>
                            </div>
                            <div>
                                <div className="flex flex-row justify-between mt-7">
                                    <span className="text-sm lg:text-base font-bold">Total</span>
                                    <span className="text-sm lg:text-base font-bold">₹{finalAmount.toFixed(2)}</span>
                                </div>
                                <span className="text-xs lg:text-sm text-neutral-500">(Inclusive of all taxes)</span>
                            </div>
                            <div className="flex flex-row items-center mt-8">
                                <div className="relative w-12 h-12">
                                    <Image src="/coupon copy.svg" fill className="object-cover" alt="coupon" />
                                </div>
                                <div className="text-md font-bold underline decoration-2 underline-offset-8 transition-colors duration-300 hover:bg-black hover:text-white">Use a promo code</div>
                            </div>
                            <button 
                                type="button" 
                                className="mt-8 relative flex w-full items-center justify-between bg-black px-4 py-4 text-white cursor-pointer transition-transform after:absolute after:inset-0 after:-z-10 after:translate-x-[5px] after:translate-y-[5px] after:border after:border-black
                                hover:after:border-gray-500"
                                onClick={placeOrder}
                            >
                                {checkout?
                                <>
                                    <span className="font-bold text-base">Order placed!!</span>
                                    <IoCheckmark className="text-2xl" />
                                </>
                                :
                                <>
                                    <span className="font-bold text-base">Checkout</span>
                                    <HiArrowLongRight className="text-2xl" />
                                </>}
                            </button>
                            <div className="hidden lg:block mt-10">
                                <div className="uppercase tracking-widest font-bold text-xs">accepted payment methods</div>
                                <div className="flex flex-row">
                                    <Image src="/visa.svg" width={42} height={30} className="my-2 mr-2" />
                                    <Image src="/master.svg" width={42} height={30} className="my-2 mr-2" />
                                    <Image src="/rupay.svg" width={42} height={30} className="my-2 mr-2" />
                                    <Image src="/online.svg" width={30} height={30} className="my-2 mr-2" />
                                    <Image src="/upi.svg" width={55} height={30} className="my-2 mr-2" />
                                </div>
                            </div>
                        </div>
                    </div>
                    )}
                </div>
            </div>
        )
    }