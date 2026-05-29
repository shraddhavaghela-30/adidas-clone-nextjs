import Image from "next/image"
import Link from "next/link";
import { TfiClose, TfiBag } from "react-icons/tfi";
import { IoCheckmark } from "react-icons/io5";
import { useState, useContext, useEffect } from "react";
import { WishlistContext } from "./components/WishlistContext";
import { CartContext } from "./components/CartContext";

export default function Wishlist() {
    const { wishlistItems, deleteWishlistItem } = useContext(WishlistContext);
    const { addToCart, cartItems  } = useContext(CartContext);
    const [userId, setUserId] = useState("");

    useEffect(() => {
        if(typeof window !== "undefined"){
            const id = localStorage.getItem("customer_id");
            if(id){
                setUserId(id);
            }
        }
    },[])

    const isAddedToBag = (productId) => {
        return cartItems.some(
            (item) => item.product_id._id === productId
        );
    };

    return (
        <div className="2xl:container 2xl:mx-auto">
            <div className="p-10 md:px-20 lg:px-15">
                <div className="flex flex-row items-center gap-3 mb-10">
                    <span className="text-2xl lg:text-4xl font-bold uppercase lg:tracking-widest font-oswald">my wishlist</span>
                    <span className="text-neutral-500 font-semibold lg:font-bold">({wishlistItems?.length} items)</span>
                </div>
                {/* <span className="text-left">You haven't saved any items to your wishlist yet. Start shopping and add your favorite items to your wishlist.</span> */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20 md:gap-x-2 md:gap-y-20">
                    {wishlistItems.map((wishlistItem) => (
                        
                        <div key={wishlistItem._id} className="flex flex-col gap-6 h-full">
                        <div className="relative w-full aspect-square cursor-pointer">
                            <Link href={`/singleProduct/${wishlistItem.product_id?._id}`}>
                                <Image fill className="object-cover" src={`http://localhost:8000/images/${wishlistItem.file}`} alt="adidas-shoes" unoptimized />
                            </Link>
                            <div className="absolute top-0 right-0 bg-white border border-black hover:bg-gray-100 hover:border-gray-400 p-4" onClick={() => deleteWishlistItem(wishlistItem._id)}>
                                <TfiClose className="text-black cursor-pointer" />
                            </div>
                        </div>

                        <div className="flex flex-col grow">
                            <span className="cursor-pointer hover:underline">{wishlistItem.product_id.name}</span>
                            <div className="my-2 font-semibold">
                                <span>₹{wishlistItem.product_id.price}.00</span>
                            </div>
                            <span className="text-[rgb(118,118,119)]">Colour: {wishlistItem.product_id.color}</span>
                        </div>

                        <button
                            type="button"
                            disabled={isAddedToBag(wishlistItem.product_id?._id)}
                            className={`relative flex w-full items-center justify-between px-4 py-4 text-white transition-transform after:absolute after:inset-0 after:-z-10 after:translate-x-[5px] after:translate-y-[5px] after:border
                            ${isAddedToBag(wishlistItem.product_id?._id) ? "bg-black cursor-not-allowed after:border-black" : "bg-black cursor-pointer hover:after:border-gray-500 after:border-black"}`}
                            onClick={() => {
                                if (!isAddedToBag(wishlistItem.product_id?._id)) {
                                    addToCart(wishlistItem.product_id);
                                }
                            }}
                        >
                            <span className="font-bold text-base">  
                                {isAddedToBag(wishlistItem.product_id?._id) ? "Added to bag" : "Add to bag"}
                            </span>
                            {isAddedToBag(wishlistItem.product_id?._id) ? <IoCheckmark className="text-2xl" /> : <TfiBag className="text-2xl" />}
                        </button>
                    </div>
                    ))}
                    
                </div>
            </div>
        </div>
    )
}