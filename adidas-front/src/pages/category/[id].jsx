import { useState, useEffect, useContext } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/router";
import { WishlistContext } from "../components/WishlistContext";

export default function WomensTShirtsPage() {
  
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState({})
  const { wishlistItems, addToWishlist, deleteWishlistItem } = useContext(WishlistContext);
  const router = useRouter()
  const { id } = router.query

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

  useEffect(() => {

    if (id) {
      getProductsByCategory(id)
      getCategory(id)
    }
  }, [id])

  const getProductsByCategory = async(id) => {
    try {
      console.log(id)
      const res = await axios.get(`http://localhost:8000/backend/product/category/${id}`)
      setProducts(res.data.data)
      console.log(res.data.data)
    } catch (error) {
      console.log(error.response.data.message)
    }
  }

  const getCategory = async(id) => {
    try {
      const res = await axios.get(`http://localhost:8000/backend/category/public/${id}`)
      setCategory(res.data.data)
    } catch (error) {
      console.log(error.response)
    }
  }
  return (
    <div className="bg-white">

      {/* ── Page Header ── */}
      <div className="px-6 py-6 mt-5 2xl:container 2xl:mx-auto">
        <div className="flex items-baseline gap-[10px] mb-2">
          <h1 className="text-[clamp(24px,4vw,38px)] font-black uppercase tracking-wider text-[#111] m-0 font-oswald">
           {category.category_name}
          </h1>
        </div>
      </div>

      {/* ── Product Grid ── */}
      <div className="px-6 py-6 2xl:container 2xl:mx-auto">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {products.map((product) => (
            <Link href={`/singleProduct/${product._id}`} className="flex flex-col cursor-pointer relative hover:border border-black">

            {/* Image container — 3:4 aspect ratio */}
            <div className="relative w-full overflow-hidden bg-[#f0f0f0]" >
                <div className="relative w-full aspect-square">
                    <Image
                    fill
                    src={`http://localhost:8000/images/${product.image}`}
                    alt={product.name}
                    unoptimized
                    className=" object-cover transition-transform duration-400 ease-in-out hover:scale-[1.04]"
                />
                <Image width={28} height={28} className='absolute right-4 top-4' src={isWishlisted(product._id) ? "/heart-filled.svg" : "/heart.svg"} alt="image" onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const wishlistItem = getWishlistItem(product._id);
                    if(wishlistItem){
                          deleteWishlistItem(wishlistItem._id);
                    }else{
                        addToWishlist(product);
                    }
                }}/>
                </div>

                
            </div>

            {/* Product info */}
            <div className="py-[10px] pl-[10px]">
                <div className="flex items-baseline gap-2 flex-wrap mb-[2px]">
                <span className="text-sm font-bold pb-4">
                      ₹{product.price}.00
                </span>
                </div>
                <p className="font-light text-sm font-roboto uppercase pb-4">
                {product.name}
                </p>
                <p className="text-neutral-500 text-xs tracking-wider">{product.category_id?.category_name}</p>
            </div>

            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}