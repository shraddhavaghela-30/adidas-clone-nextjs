        import Image from "next/image"
        import { MdStarRate } from "react-icons/md";
        import { TfiBag } from "react-icons/tfi";
        import { AiOutlineRollback } from "react-icons/ai";
        import { IoCheckmark } from "react-icons/io5";
        import ParallaxImage from "../components/ParallaxImage"
        import { useState , useEffect, useContext} from "react";
        import axios from "axios";
        import { useRouter } from "next/router";
        import { CartContext } from "../components/CartContext";
        import { WishlistContext } from "../components/WishlistContext";
        import Link from "next/link";

        export default function SingleProduct() {
            const { addToCart, cartItems } =   useContext(CartContext);
            const { addToWishlist, wishlistItems } = useContext(WishlistContext);
            const [product, setProduct] = useState({})
            const router = useRouter()
            const { id } = router.query
            const getProduct = async(id) => {
                try {
                    const res = await axios.get(`http://localhost:8000/backend/product/public/${id}`)
                    setProduct(res.data.data)
                    console.log("single product:",res.data.data);
                } catch (error) {
                    console.log(error.response.data.message)
                }
            }

            useEffect(() => {
                if(id)
                    {getProduct(id)}
            }, [id])

            const isWishlisted = wishlistItems.some((item) => item.product_id?._id === product._id);

            const isAddedToBag = cartItems.some((item) => item.product_id?._id === product._id);

            return (
                <div className="flex flex-col lg:flex-row lg:items-start relative 2xl:container 2xl:mx-auto">
                    <div className="px-8 py-2 lg:px-0 lg:py-0 lg:absolute left-8 z-10 flex flex-row lg:mt-8">
                        <div className="hidden lg:flex flex-row items-center mx-3 cursor-pointer not-odd:" onClick={() => router.back()}>
                            <AiOutlineRollback className="text-2xl font-light"/>
                            <span className="text-base underline font-oswald uppercase">Back</span>
                        </div>
                        <Link href="/"><span className="text-sm lg:text-base underline cursor-pointer font-oswald uppercase">Home</span></Link>
                        <Link href={`/category/${product?.category_id?._id}`}>
                            <div className="flex flex-row items-center">
                                <div className="text-sm lg:text-base mx-1 w-fit">/</div>
                                <span className="text-sm lg:text-base underline cursor-pointer font-oswald">{product.category_id?.category_name}</span>
                            </div>
                        </Link>
                        <div className="flex flex-row items-center">
                            <div className="text-sm lg:text-base mx-1 w-fit">/</div>
                            <span className="text-sm lg:text-base underline cursor-pointer font-oswald uppercase">{product.name}</span>
                        </div>
                    </div>
                    <div
                    className="relative w-full lg:flex-2 aspect-square shrink-0"
                    >
                    {product.image && (
                        <ParallaxImage
                            src={`http://localhost:8000/images/${product.image}`}
                            fill
                            className="object-cover"
                            alt="product"
                            unoptimized
                        />
                    )}
                    </div>

                    <div className="flex-1">
                        <div className="flex flex-col">
                            <div className="flex flex-col px-8 pt-8 pb-2">
                                <div className="pb-8 uppercase font-semibold lg:text-[20px] lg:tracking-widest font-oswald">{product.category_id?.category_name}</div>
                                <div className="flex flex-row items-center pb-2 transition-colors hover:bg-black hover:text-white w-fit cursor-pointer group">
                                    <span className="text-xs hover:text-white">4.9</span>
                                    <ul className="flex flex-row px-1">
                                        <li className="text-xs mr-[3px] hover:text-white"><MdStarRate /></li>
                                        <li className="text-xs mr-[3px] hover:text-white"><MdStarRate /></li>
                                        <li className="text-xs mr-[3px] hover:text-white"><MdStarRate /></li>
                                        <li className="text-xs mr-[3px] hover:text-white"><MdStarRate /></li>
                                        <li className="text-xs mr-[3px] hover:text-white"><MdStarRate /></li>
                                    </ul>
                                    <span className="text-xs underline decoration-black hover:text-white group-hover:decoration-white">(1277)</span>
                                </div>
                                <div className="mb-2">
                                    <span className="uppercase font-semibold lg:text-[20px] lg:tracking-widest font-oswald">{product.name}</span>
                                </div>
                                <span className="font-bold text-base ">₹{product.price}.00</span>
                                <span className="text-sm">MRP in Indian currency per pair</span>
                                <span className="text-sm text-[#767677]">Inclusive of all taxes</span>
                            </div>
                            <div className="mt-5 px-8">
                                <span className="font-bold underline">Color</span>
                                <div className=" text-base mt-2 font-roboto">{product.color}</div>
                            </div>
                            
                        </div>

                        <div className="mt-5 px-8">
                            <div>
                                <span className="font-bold underline">Discount</span>
                                <div className="font-bold text-base text-green-600 mt-2">{product.discount}%</div>
                            </div>

                            <div className="mt-4 underline decoration-black font-bold text-base hover:bg-black hover:text-white hover:decoration-white cursor-pointer w-fit">Description</div>
                            <div className="mt-6 p-4 flex flex-col gap-1 border border-black">
                                {product.description?.map((desc, index) => (
                                    <p key={index} className="text-sm">• {desc}</p>
                                ))}
                            </div>

                            <div className="mt-10 mb-16 flex flex-row gap-4 shrink-0 items-start">
                                <button
                                    type="button"
                                    disabled={isAddedToBag}
                                    className={`relative flex w-full items-center justify-between px-4 py-4 text-white transition-transform after:absolute after:inset-0 after:-z-10 after:translate-x-[5px] after:translate-y-[5px] after:border
                                    ${
                                        isAddedToBag
                                        ? "bg-black  cursor-not-allowed after:border-black"
                                        : "bg-black cursor-pointer hover:after:border-gray-500 after:border-black"
                                    }`}
                                    onClick={() => {
                                        addToCart(product);
                                    }}
                                >
                                    <span className="font-bold text-base">
                                        {isAddedToBag ? "Added to bag" : "Add to bag"}
                                    </span>

                                    {isAddedToBag
                                        ? <IoCheckmark className="text-2xl" />
                                        : <TfiBag className="text-2xl" />
                                    }
                                </button>
                                <div
                                    className={`w-14 aspect-square border border-black flex justify-center items-center shrink-0 mt-1
                                    ${
                                        isWishlisted    
                                        ? "bg-gray-100 cursor-not-allowed"
                                        : "hover:bg-gray-100 cursor-pointer"
                                    }`}
                                    onClick={() => {
                                        if (!isWishlisted) {
                                            addToWishlist(product);
                                        }
                                    }}
                                >
                                    <div className="relative w-7 h-7 p-3">
                                        <Image
                                            src={isWishlisted ? "/heart-filled.svg" : "/heart.svg"}
                                            fill
                                            className="object-cover"
                                            alt="heart"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>   
                </div>
            )
        }