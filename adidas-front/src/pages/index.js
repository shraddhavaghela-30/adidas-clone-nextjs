import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, useContext } from 'react'
import { FaChevronRight } from "react-icons/fa6";
import { HiOutlineArrowLongRight } from "react-icons/hi2";
import { HiOutlineArrowLongLeft } from "react-icons/hi2";
import { IoIosSearch } from "react-icons/io";
import axios from 'axios'
import { WishlistContext } from './components/WishlistContext';
export default function Home() {
  const [menu, setMenu] = useState(false)
  const [showLeft, setShowLeft] = useState(false)
  const [showRight, setShowRight] = useState(true)
  const [dropdownOne, setDropdownOne] = useState(false)
  const [dropdownTwo, setDropdownTwo] = useState(false)
  const [dropdownThree, setDropdownThree] = useState(false)
  const [dropdownFour, setDropdownFour] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [categories, setCategories] = useState([])
  const { wishlistItems, addToWishlist, deleteWishlistItem } = useContext(WishlistContext);
  const [products, setProducts] = useState([])
  const [activeCategory, setActiveCategory] = useState('')



  const scrollRef = useRef(null)
  const scrollRefPopular = useRef(null)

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
    if(menu){
      document.body.style.overflow = 'hidden'
    }
    else{
      document.body.style.overflow = 'auto'
    }

    return () => document.body.style.overflow = 'auto'
  }, [menu])

    useEffect(() => {
    const container = scrollRefPopular.current;
    if(!container) return

    checkScrollPositionPopular()

    container.addEventListener('scroll', checkScrollPositionPopular)
    

    return () => container.removeEventListener('scroll', checkScrollPositionPopular)
  }, [])

  useEffect(() => {
    const container = scrollRef.current;
    if(!container) return

    checkScrollPosition()

    container.addEventListener('scroll', checkScrollPosition)
    

    return () => container.removeEventListener('scroll', checkScrollPosition)
  }, [])

    const checkScrollPositionPopular = () => {
    const container = scrollRefPopular.current;
    if(!container) return

    const {scrollLeft, scrollWidth, clientWidth} = scrollRefPopular.current

    const atStart = scrollLeft <= 0
    const atEnd = scrollLeft + clientWidth >= scrollWidth - 1

    setShowLeft(!atStart)
    setShowRight(!atEnd)
  }

  const checkScrollPosition = () => {
    const container = scrollRef.current;
    if(!container) return

    const {scrollLeft, scrollWidth, clientWidth} = scrollRef.current

    const atStart = scrollLeft <= 0
    const atEnd = scrollLeft + clientWidth >= scrollWidth - 1

    setShowLeft(!atStart)
    setShowRight(!atEnd)
  }

  const handleScrollLeftPopular = () => {
    const container = scrollRefPopular.current
    if(!container) return
      const scrollDistance = container.firstElementChild.clientWidth
      container.scrollBy({
        left: -scrollDistance,
        behavior: 'smooth'
      })
  }

  const handleScrollLeft = () => {
    const container = scrollRef.current
    if(!container) return
      const scrollDistance = container.firstElementChild.clientWidth
      container.scrollBy({
        left: -scrollDistance,
        behavior: 'smooth'
      })
  }

  const handleScrollRightPopular = () => {
    const container = scrollRefPopular.current
    if(!container) return

      const scrollDistance = container.firstElementChild.clientWidth
      container.scrollBy({
        left: scrollDistance,
        behavior: 'smooth'
      })
  }

  const handleScrollRight = () => {
    const container = scrollRef.current
    if(!container) return

      const scrollDistance = container.firstElementChild.clientWidth
      container.scrollBy({
        left: scrollDistance,
        behavior: 'smooth'
      })
  }

  useEffect(() => {
    getCategories()
    getProducts()
  }, [])
  const getCategories = async() => {
    const res = await axios.get("http://localhost:8000/backend/category/public")

    const activeCategories = res.data.data.filter((category) => Number(category.status) === 1)
    setCategories(activeCategories)

    const categoryExists = activeCategories.some((category) => category.category_name?.trim().toLowerCase() === activeCategory.trim().toLowerCase())

    if(!categoryExists && activeCategories.length > 0){
      setActiveCategory(activeCategories[0].category_name)
    }
    // console.log("categories :",res.data.data)
  }

  const getProducts = async() => {
    const res = await axios.get("http://localhost:8000/backend/product/public")
    setProducts(res.data.data)
    // console.log("products :",res.data.data)
  }

  const filteredProducts = products.filter((product) =>  product.category_id?.category_name?.trim().toLowerCase() === activeCategory?.trim().toLowerCase() && Number(product.category_id?.status === 1 && Number(product.status === 1)));

  console.log("filteredProducts :",filteredProducts)


  return (
    <div className='2xl:container 2xl:mx-auto'>
      {/* image */}
      <div className='relative overflow-hidden'>
        <div className='relative w-full h-full sm:h-122.5 md:h-104.25 xl:h-133.25'>
          <Image fill className='md:hidden lg:hidden object-cover' src="/image-1.jpg" alt="image" />
          <Image fill className='hidden md:block lg:hidden object-cover' src="/image-1.3.jpg" alt="image" />
          <Image fill className='hidden lg:block object-cover' src="/image-1.2.jpg" alt="image" />
        </div>

        <div className='absolute bottom-0 w-full mx-3.5 sm:mx-7.5 md:mx-15 2xl:mx-27 py-8.5 flex flex-col gap-5'>
          <div className='flex flex-col gap-1'>
            <span className='uppercase font-bold bg-white w-fit px-1 xl:text-lg font-oswald tracking-widest'>adizero evo sl</span>
            <span className='font-extralight bg-white text-sm xl:text-base w-fit px-1 font-roboto'>Feel Fast in all asptects of life</span>
          </div>

          <div className='flex flex-row gap-2'>
            <button type="button" className='bg-white border border-black font-semibold capitalize px-2 py-1 xl:py-2 flex flex-row items-center gap-2 font-roboto cursor-pointer'>shop men <HiOutlineArrowLongRight className='text-xl'/></button>
            <button type="button" className='bg-white border border-black font-semibold capitalize px-2 py-1 xl:py-2 flex flex-row items-center gap-2 font-roboto cursor-pointer'>shop women <HiOutlineArrowLongRight className='text-xl'/></button>
          </div>
        </div>
      </div>

      {/* popular right now */}
      <div className='mt-10 px-3 sm:px-8 md:px-0 md:mx-15 2xl:mx-27'>
        <div>
          <span className='uppercase font-bold text-lg xl:text-3xl tracking-widest font-oswald'>popular right now</span>

          <div className='overflow-x-auto [&::-webkit-scrollbar]:hidden flex flex-row gap-2 mt-5 mb-5'>

            {categories && categories.filter((category) => Number(category.status) === 1).map((category) => (
              <button key={category._id} className={`px-2 py-1 uppercase text-[15px] border border-black whitespace-nowrap w-full sm:w-fit cursor-pointer transition-all duration-300 ${activeCategory === category.category_name ? "bg-black text-white" : "bg-white text-black"}`} onClick={() => setActiveCategory(category.category_name)}>{category.category_name}</button>
            ))}             
          </div>
        </div>

        <div className='relative group'>
          <div className='grid grid-cols-2 md:flex md:flex-nowrap gap-x-1 gap-y-6 xl:gap-2 md:pb-10 
            [&>*:nth-child(n+7)]:hidden
            md:[&>*:nth-child(n+7)]:block
            md:overflow-x-auto 
            md:[&::-webkit-scrollbar]:w-1
            md:[&::-webkit-scrollbar]:h-1
            md:[&::-webkit-scrollbar-track]:bg-gray-200
            md:[&::-webkit-scrollbar-track]:mr-15
            md:[&::-webkit-scrollbar-thumb]:bg-black
            scroll-smooth snap-x snap-mandatory 
            ' ref={scrollRefPopular} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>

              {filteredProducts.map((product) => (
                <Link href={`/category/${product.category_id?._id}`} className='flex flex-col flex-none gap-0.5 md:w-52 xl:w-72   2xl:w-80 hover:border cursor-pointer snap-center'>
                <div className='relative w-full aspect-square'>
                  <Image fill className='object-cover' unoptimized src={`http://localhost:8000/images/${product.image}`} alt="image" />
                  <Image width={28} height={28} className='absolute right-4 top-4' src={isWishlisted(product._id) ? "/heart-filled.svg" : "/heart.svg"} alt="image" onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    const wishlistItem = getWishlistItem(product._id);
                      if(wishlistItem){
                          deleteWishlistItem(wishlistItem._id);
                      }else{
                          addToWishlist(product);
                      }
                  }}/>
                </div>
                <div className='flex flex-col gap-3 pb-4 pl-2'>
                  <span className='font-semibold text-sm'>₹{product.price}.00</span>
                  <span className='font-light text-xs font-roboto uppercase'>{product.name}</span>
                  <span className='text-neutral-500 text-xs tracking-wider'>{product.category_id?.category_name}</span>
                </div>
              </Link>
              ))}
          </div>
          {showLeft && (
              <button className={`absolute top-[50%] bg-white border border-black py-3 px-4  cursor-pointer opacity-0 group-hover:opacity-100 ${isHovered ? 'opacity-100' : ''}`} onClick={handleScrollLeftPopular}>
                {/* <i class="fa-solid fa-arrow-left"></i> */}
                <HiOutlineArrowLongLeft className='text-2xl'/>
              </button>
            )}
            {showRight && (
              <button className={`absolute right-0 top-[50%] bg-white border border-black py-3 px-4 cursor-pointer opacity-0 group-hover:opacity-100 ${isHovered ? 'opacity-100' : ''}`} onClick={handleScrollRightPopular}>
                {/* <i class="fa-solid fa-arrow-right"></i> */}
                <HiOutlineArrowLongRight className='text-2xl'/>
              </button>   
            )}  
        </div>


        <div className='w-full px-2 py-3 mt-7 mb-20 md:py-0 '>
          <button className='w-full flex flex-row justify-between items-center md:hidden'>
            <span>Shop Now</span>
            {/* <i class="fa-solid fa-arrow-right"></i> */}
            <HiOutlineArrowLongRight className='text-2xl'/>
          </button>
        </div>
      </div>

      {/* image */}
      <div className='relative overflow-hidden'>
        <div className='w-full h-full sm:h-122.5 md:h-[415.33px] lg:h-[329.33px] xl:h-133.25 2xl:h-139'>
          <Image fill className='md:hidden lg:hidden object-cover' src="/image-2.jpg" alt="image" />
          <Image fill className='hidden sm:hidden md:block lg:hidden 2xl:block object-cover' src="/image-2.1.jpg" alt="image" />
          <Image fill className='hidden lg:block 2xl:block object-cover' src="/image-2.2.jpg" alt="image"/>
        </div>

        <div className='absolute bottom-0 w-full mx-3.5 sm:mx-7.5 md:mx-15 2xl:mx-27 py-8.5 flex flex-col gap-5'>
          <div className='flex flex-col gap-1'>
            <span className='font-bold uppercase bg-white w-fit px-1 xl:text-lg font-oswald tracking-widest'>Superstar</span>
            <span className='font-extralight bg-white text-sm xl:text-base w-fit px-1'>The Original Icon</span>
          </div>

          <div className='flex flex-row gap-2'>
            <button type="button" className='bg-white border border-black font-semibold capitalize px-2 py-1 xl:py-2 flex flex-row items-center gap-2 cursor-pointer'>shop men <HiOutlineArrowLongRight className='text-xl'/></button>
            <button type="button" className='bg-white border border-black font-semibold capitalize px-2 py-1 xl:py-2 flex flex-row items-center gap-2 cursor-pointer'>shop women <HiOutlineArrowLongRight className='text-xl'/></button>
          </div>
        </div>
      </div>

      {/* what's hot */}
      <div className='mt-10 px-3 sm:px-8 md:px-15 lg:px-20 2xl:px-27'>
         <span className='uppercase font-semibold text-lg lg:text-3xl tracking-widest font-oswald'>what's hot</span>

         <div className='mt-5 flex flex-col md:flex-row gap-10 md:gap-1.5'>
          <div className='flex flex-col group border border-transparent hover:border-black cursor-pointer w-full'>
            <div className='relative w-full aspect-16/10 sm:aspect-video'>
              <Image fill className='object-cover' src="/whatshot-1.jpg" alt="Adizero Evo SL" />
            </div>
            <div className='flex flex-col gap-2 p-4'>
              <span className='font-bold text-[16px]'>Adizero Evo SL</span>
              <span className='tracking-wide'>Feel Fast in all aspects of life.</span>
              <span className='border-b-2 border-black w-fit font-semibold mt-2'>Shop Now</span>
            </div>
          </div>

          <div className='flex flex-col group border border-transparent hover:border-black cursor-pointer w-full'>
            <div className='relative w-full aspect-16/10 sm:aspect-video'>
              <Image fill className='object-cover' src="/whatshot-1.jpg" alt="adidas x Audi Revoult F1 Team" />
            </div>
            <div className='flex flex-col gap-2 p-4'>
              <span className='font-bold text-[16px]'>adidas x Audi Revolut F1 Team</span>
              <span className='tracking-wide'>On the charge. The first Teamwear collection.</span>
              <span className='border-b-2 border-black w-fit font-semibold mt-2'>Shop Now</span>
            </div>
          </div>
         </div>
      </div>

      {/* carousel */}
      <div className='mt-15 relative'>
        <div className='overflow-x-auto [&::-webkit-scrollbar]:hidden flex flex-row gap-1 lg:gap-2 items-stretch snap-x snap-mandatory relative  mx-3 sm:mx-8 md:mx-15 2xl:mx-27' ref={scrollRef}>

          <div className='w-60 sm:w-80 xl:w-72 2xl:w-80 flex flex-col flex-none gap-3 justify-between hover:border hover:border-black snap-start'>
            <div className='relative w-full aspect-3/4'>
              <Image fill className='block sm:hidden object-cover' src="/image-3.jpg" alt="image" />
              <Image fill className='hidden sm:block object-cover' src="/image-3.1.jpg" alt="image" />
            </div>
            <div className='flex flex-col flex-1 gap-3 px-4 pb-4'>
              <span className='font-semibold text-[16px]'>Hyperboost</span>
              <span className='tracking-wide text-[16px]'>Hyper cushioning. Hyper energy. Hyper light. Coming soon.</span>
              <button className='border-b-2 border-black w-fit font-semibold mt-auto'>Sign up Now</button>
            </div>
          </div>
 
          <div className='w-60 sm:w-80 xl:w-72 2xl:w-80 flex flex-col flex-none gap-3 justify-between hover:border hover:border-black snap-start'>
            <div className='relative w-full aspect-3/4'>
              <Image fill className='block sm:hidden object-cover' src="/image-3.jpg" alt="image" />
              <Image fill className='hidden sm:block object-cover' src="/image-3.1.jpg" alt="image" />
            </div>
            <div className='flex flex-col flex-1 gap-3 px-4 pb-4'>
              <span className='font-semibold text-[16px]'>Marvel's Avengers</span>
              <span className='tracking-wide line-clamp-3 lg:line-clamp-none '>Calling all super Heroes | Mervel's Avengers collection. Rise in style and move with power.</span>
              <button className='border-b-2 border-black w-fit font-semibold mt-auto'>Shop Now</button>
            </div>
          </div>

          <div className='w-60 sm:w-80 xl:w-72 2xl:w-80 flex flex-col flex-none gap-3 justify-between hover:border hover:border-black snap-start'>
            <div className='relative w-full aspect-3/4'>
              <Image fill className='block sm:hidden object-cover' src="/image-3.jpg" alt="image" />
              <Image fill className='hidden sm:block object-cover' src="/image-3.1.jpg" alt="image" />
            </div>
            <div className='flex flex-col flex-1 gap-3 px-4 pb-4'>
              <span className='font-semibold text-[16px]'>It's the Russell Era</span>
              <span className='tracking-wide text-[15px]'>The new adidas x Mercedes- AMG PETRONAS F1 Graphics Pack.</span>
              <button className='border-b-2 border-black w-fit font-semibold mt-auto'>Shop Now</button>
            </div>
          </div>

          <div className='w-60 sm:w-80 xl:w-72 2xl:w-80 flex flex-col flex-none gap-3 justify-between hover:border hover:border-black snap-start'>
            <div className='relative w-full aspect-3/4'>
              <Image fill className='block sm:hidden object-cover' src="/image-3.jpg" alt="image" />
              <Image fill className='hidden sm:block object-cover' src="/image-3.1.jpg" alt="image" />
            </div>
            <div className='flex flex-col flex-1 gap-3 px-4 pb-4'>
              <span className='font-semibold text-[15px]'>Y-3 SPRING SUMMER 2026</span>
              <span className='tracking-wide text-[16px]'>Sporting codes; retold.</span>
              <button className='border-b-2 border-black w-fit font-semibold mt-auto'>Shop Now</button>
            </div>
          </div>

          <div className='w-60 sm:w-80 xl:w-72 2xl:w-80 flex flex-col flex-none gap-3 justify-between hover:border hover:border-black snap-start mr-3 sm:mr-8 md:mr-15 2xl:mr-27'>
            <div className='relative w-full aspect-3/4'>
              <Image fill className='block sm:hidden object-cover' src="/image-3.jpg" alt="image" />
              <Image fill className='hidden sm:block object-cover' src="/image-3.1.jpg" alt="image" />
            </div>
            <div className='flex flex-col flex-1 gap-3 px-4 pb-4'>
              <span className='font-semibold text-[16px]'>Dropset 4</span>
              <span className='tracking-wide text-[16px]'>For controlled stability.</span>
              <button className='border-b-2 border-black w-fit font-semibold mt-auto'>Shop Dropset</button>
            </div>
          
          
          </div>
        </div>   

        {showLeft && (
          <button className='absolute left-3 sm:left-8 md:left-15 top-[50%] bg-white border border-black py-3 px-4' onClick={handleScrollLeft}>
            {/* <i class="fa-solid fa-arrow-left"></i> */}
            <HiOutlineArrowLongLeft className='text-2xl'/>
          </button>
        )}
        {showRight && (
          <button className='absolute right-3 sm:right-8 md:right-15 2xl:right-27 top-[50%] bg-white border border-black py-3 px-4' onClick={handleScrollRight}>
            {/* <i class="fa-solid fa-arrow-right"></i> */}
            <HiOutlineArrowLongRight className='text-2xl'/>
          </button>   
        )}  
      </div>

      {/* your style */}
      <div className='mt-10 px-3 sm:px-8 md:px-15 2xl:px-27'>
        <span className='uppercase font-extrabold text-lg lg:text-3xl tracking-widest font-oswald'>Your Style. Your Sneakers. 👟</span>

        <div className='grid grid-cols-2 gap-1 lg:flex lg:flex-row lg:gap-2 mt-5'>
          <div className='relative md:w-full md:h-full'>
            <Image width={600} height={600} className='w-full h-auto md:h-full md:object-cover hover:outline hover:outline-offset-2' src="/style-1.jpg" alt="image" />
            <div className='absolute bottom-3 left-3'>
              <span className='font-semibold bg-white py-1 px-2 text-sm'>Running</span>
            </div>
          </div>

          <div className='relative md:w-full md:h-full'>
            <Image width={600} height={600} className='w-full h-auto md:h-full md:object-cover hover:outline hover:outline-offset-2' src="/style-2.jpg" alt="image" />
            <div className='absolute bottom-3 left-3'>
              <span className='font-semibold bg-white py-1 px-2 text-sm'>Football</span>
            </div>
          </div>

          <div className='relative md:w-full md:h-full'>
            <Image width={600} height={600} className='w-full h-auto md:h-full md:object-cover hover:outline hover:outline-offset-2' src="/style-3.jpg" alt="image" />
            <div className='absolute bottom-3 left-3'>
              <span className='font-semibold bg-white py-1 px-2 text-sm'>Originals</span>
            </div>
          </div>

          <div className='relative md:w-full md:h-full'>
            <Image width={600} height={600} className='w-full h-auto md:h-full md:object-cover hover:outline hover:outline-offset-2' src="/style-4.jpg" alt="image" />
            <div className='absolute bottom-3 left-3'>
              <span className='font-semibold bg-white py-1 px-2 text-sm'>Training</span>
            </div>
          </div>

        </div>
      </div>

      {/* find your team */}
      <div className='mt-30'>
        <div className='px-3 sm:px-8 md:px-15 2xl:px-27'>
          <span className='uppercase font-extrabold text-lg lg:text-3xl tracking-widest font-oswald'>find your team</span>
        </div>

        <div className='my-5 flex flex-row gap-2 px-3 sm:px-8 md:px-15 2xl:px-27'>
            <button className='px-3 py-1 text-[15px] border border-black bg-black text-white tracking-wider'>National Teams</button>
            <button className='px-3 py-1 text-[15px] border border-black '>Clubs</button>
        </div>

        <div className='overflow-x-auto flex flex-row gap-1 lg:gap-2 mb-5 pb-6
          [&::-webkit-scrollbar]:w-1 
          [&::-webkit-scrollbar]:h-1
        [&::-webkit-scrollbar-track]:bg-gray-200
          [&::-webkit-scrollbar-track]:mr-3
          sm:[&::-webkit-scrollbar-track]:mr-8
          md:[&::-webkit-scrollbar-track]:mr-15
        [&::-webkit-scrollbar-thumb]:bg-black 
          mx-3 sm:mx-8 md:mx-15 2xl:mx-27' >


          <div className='relative pt-5 sm:pt-9 lg:pt-6 xl:pt-8 2xl:pt-9 pb-12 sm:pb-18 lg:pb-12 xl:pb-15 2xl:pb-18 px-8 sm:px-14 lg:px-9 xl:px-12 2xl:px-14 bg-[#eceff1] flex-none hover:border hover:border-black'>
            <div className='relative w-18 sm:w-28 lg:w-18 xl:w-24 2xl:w-28 aspect-square'>
              <Image fill className='object-cover' src="/spain.png" alt="spain" />
            </div>
            <div className='absolute bottom-4 left-4'>
              <span className='px-2 py-1 bg-white font-semibold text-sm'>Spain</span>
            </div>
          </div>

          <div className='relative pt-5 sm:pt-9 lg:pt-6 xl:pt-8 2xl:pt-9 pb-12 sm:pb-18 lg:pb-12 xl:pb-15 2xl:pb-18 px-8 sm:px-14 lg:px-9 xl:px-12 2xl:px-14 bg-[#eceff1] flex-none hover:border hover:border-black'>
            <div className='relative w-18 sm:w-28 lg:w-18 xl:w-24 2xl:w-28 aspect-square'>
              <Image fill className='object-cover' src="/italy.png" alt="italy" />
            </div>
            <div className='absolute bottom-3 left-3'>
              <span className='px-2 py-1 bg-white font-semibold text-sm'>Italy</span>
            </div>
          </div>

          <div className='relative pt-5 sm:pt-9 lg:pt-6 xl:pt-8 2xl:pt-9 pb-12 sm:pb-18 lg:pb-12 xl:pb-15 2xl:pb-18 px-8 sm:px-14 lg:px-9 xl:px-12 2xl:px-14 bg-[#eceff1] flex-none hover:border hover:border-black'>
            <div className='relative w-18 sm:w-28 lg:w-18 xl:w-24 2xl:w-28 aspect-square'>
              <Image fill className='object-cover' src="/germany.png" alt="germany" />
            </div>
            <div className='absolute bottom-3 left-3'>
              <span className='px-2 py-1 bg-white font-semibold text-sm'>Germany</span>
            </div>
          </div>

          <div className='relative pt-5 sm:pt-9 lg:pt-6 xl:pt-8 2xl:pt-9 pb-12 sm:pb-18 lg:pb-12 xl:pb-15 2xl:pb-18 px-8 sm:px-14 lg:px-9 xl:px-12 2xl:px-14 bg-[#eceff1] flex-none hover:border hover:border-black'>
            <div className='relative w-18 sm:w-28 lg:w-18 xl:w-24 2xl:w-28 aspect-square'>
              <Image fill className='object-cover' src="/argentina.png" alt="argentina" />
            </div>
            <div className='absolute bottom-3 left-3'>
              <span className='px-2 py-1 bg-white font-semibold text-sm'>Argentina</span>
            </div>
          </div>

          <div className='relative pt-5 sm:pt-9 lg:pt-6 xl:pt-8 2xl:pt-9 pb-12 sm:pb-18 lg:pb-12 xl:pb-15 2xl:pb-18 px-8 sm:px-14 lg:px-9 xl:px-12 2xl:px-14 bg-[#eceff1] flex-none mr-3 sm:mr-8 md:mr-15 hover:border hover:border-black'>
            <div className='relative w-18 sm:w-28 lg:w-18 xl:w-24 2xl:w-28 aspect-square'>
              <Image fill className='object-cover' src="/mexico.png" alt="mexico" />
            </div>
            <div className='absolute bottom-3 left-3'>
              <span className='px-2 py-1 bg-white font-semibold text-sm'>Mexico</span>
            </div>
          </div>
        </div>
      </div>

      {/* sport carousel */}
      <div className='mt-10'>
        <div className=' md:mx-15 2xl:mx-27'>
          <span className='uppercase font-extrabold text-[19px] lg:text-3xl tracking-widest font-oswald'>select your sport, find your gear and get in the game!</span>
        </div>

        <div className='overflow-x-auto [&::-webkit-scrollbar]:hidden flex flex-row gap-2 mt-10 ml-3 sm:ml-8 md:mx-15 2xl:mx-27'>

          <div className='flex flex-col flex-none hover:border hover:border-black'>
            <div className='w-60 sm:w-80 aspect-3/4 pb-10'>
              <div className='relative w-full h-full'>
                <Image className='object-cover' fill src="/sport-1.jpg" alt="image" />
              </div>
            </div>
            <span className='font-semibold uppercase underline px-3'>cricket</span>
          </div>

          <div className='flex flex-col flex-none hover:border hover:border-black'>
            <div className='w-60 sm:w-80 aspect-3/4 pb-10'>
              <div className='relative w-full h-full'>
                <Image className='object-cover' fill src="/sport-2.jpg" alt="image" />
              </div>
            </div>
            <span className='font-semibold uppercase underline px-3'>running</span>
          </div>

          <div className='flex flex-col flex-none hover:border hover:border-black'>
            <div className='w-60 sm:w-80 aspect-3/4 pb-10'>
              <div className='relative w-full h-full'>
                <Image className='object-cover' fill src="/sport-3.jpg" alt="image" />
              </div>
            </div>
            <span className='font-semibold uppercase underline px-3'>training</span>
          </div>

          <div className='flex flex-col flex-none hover:border hover:border-black'>
            <div className='w-60 sm:w-80 aspect-3/4 pb-10'>
              <div className='relative w-full h-full'>
                <Image className='object-cover' fill src="/sport-4.jpg" alt="image" />
              </div>
            </div>
            <span className='font-semibold uppercase underline px-3'>football</span>
          </div>

          <div className='flex flex-col flex-none hover:border hover:border-black'>
            <div className='w-60 sm:w-80 aspect-3/4 pb-10'>
              <div className='relative w-full h-full'>
                <Image className='object-cover' fill src="/sport-5.jpg" alt="image" />
              </div>
            </div>
            <span className='font-semibold uppercase underline px-3'>basketball</span>
          </div>

          <div className='flex flex-col flex-none hover:border hover:border-black'>
            <div className='w-60 sm:w-80 aspect-3/4 pb-10'>
              <div className='relative w-full h-full'>
                <Image className='object-cover' fill src="/sport-6.jpg" alt="image" />
              </div>
            </div>
            <span className='font-semibold uppercase underline px-3'>tennis</span>
          </div>

          <div className='flex flex-col flex-none hover:border hover:border-black'>
            <div className='w-60 sm:w-80 aspect-3/4 pb-10'>
              <div className='relative w-full h-full'>
                <Image className='object-cover' fill src="/sport-7.jpg" alt="image" />
              </div>
            </div>
            <span className='font-semibold uppercase underline px-3'>golf</span>
          </div>

          <div className='flex flex-col flex-none hover:border hover:border-black mr-3 sm:mr-8 md:mr-15 2xl:mr-27'>
            <div className='w-60 sm:w-80 aspect-3/4 pb-10'>
              <div className='relative w-full h-full'>
                <Image className='object-cover' fill src="/sport-8.jpg" alt="image" />
              </div>
            </div>
            <span className='font-semibold uppercase underline px-3'>swimming</span>
          </div>
        </div>
      </div>

      {/* dropdowns */}
      <div className='mt-20 grid grid-cols-1 sm:grid-cols-2 md:gird-cols-2 lg:flex lg:flex-row md:mx-15 2xl:mx-27'>

        <div className='py-2 lg:pr-16 xl:pr-32.5 2xl:pr-45'>
          <div className='px-8 md:px-0 py-3 flex flex-row justify-between uppercase texl-lg font-bold border-b border-neutral-200 md:border-0' onClick={() => setDropdownOne(prev => !prev)}>
            <span>let's move</span>
            {dropdownOne ? (
              <i className='fa-solid fa-chevron-up text-lg'></i>
            ) : (
              <div className='md:hidden'>
                <i className='fa-solid fa-chevron-down text-lg'></i>
              </div>
            )}
          </div>  
          <div className={`px-8 md:px-0 py-2 pb-10 md:pb-3 ${dropdownOne ? 'block' : 'hidden'} md:block`}>
              <ul className='flex flex-col gap-5 text-sm lg:pt-2 lg:pr-8 text-neutral-800 whitespace-nowrap'>
                <li className='cursor-pointer hover:underline'>Football Shoes</li>
                <li className='cursor-pointer hover:underline'>Running Shoes</li>
                <li className='cursor-pointer hover:underline'>Gym Training Shoes</li>
                <li className='cursor-pointer hover:underline'>Cricket Shoes</li>
                <li className='cursor-pointer hover:underline'>Originals Shoes</li>
              </ul>
          </div>
        </div>

        <div className='py-2 lg:pr-16 xl:pr-32.5 2xl:pr-45'>
          <div className='px-8 md:px-0 py-3 flex flex-row justify-between uppercase texl-lg font-bold border-b border-neutral-200 md:border-0' onClick={() => setDropdownTwo(prev => !prev)}>
            <span>sprots clothing</span>
            {dropdownTwo ? (
              <i className='fa-solid fa-chevron-up text-lg'></i>
            ) : (
              <div className='md:hidden'>
                <i className='fa-solid fa-chevron-down text-lg'></i>
              </div>
            )}
          </div>
          <div className={`px-8 md:px-0 py-2 pb-10 md:pb-3 ${dropdownTwo ? 'block' : 'hidden'} md:block`}>
              <ul className='flex flex-col gap-5 text-sm lg:pt-2 lg:pr-8 text-neutral-800 whitespace-nowrap'>
                <li className='cursor-pointer hover:underline'>Football Jerseys</li>
                <li className='cursor-pointer hover:underline'>Running Clothes</li>
                <li className='cursor-pointer hover:underline'>Gym Training Clothes</li>
                <li className='cursor-pointer hover:underline'>Cricket Jerseys</li>
                <li className='cursor-pointer hover:underline'>Motorsport Jerseys</li>
              </ul>
          </div>
        </div>

        <div className='py-2 lg:pr-16 xl:pr-32.5 2xl:pr-45'>
          <div className='px-8 md:px-0 py-3 flex flex-row justify-between uppercase texl-lg font-bold border-b border-neutral-200 md:border-0' onClick={() => setDropdownThree(prev => !prev)}>
            <span>street icons</span>
            {dropdownThree ? (
              <i className='fa-solid fa-chevron-up text-lg'></i>
            ) : (
              <div className=' md:hidden'>
                <i className='fa-solid fa-chevron-down text-lg'></i>
              </div>
            )}
          </div>
          <div className={`px-8 md:px-0 py-2 pb-10 md:pb-3 ${dropdownThree ? 'block' : 'hidden'} md:block`}>
              <ul className='flex flex-col gap-5 text-sm lg:pt-2 lg:pr-8 text-neutral-800 whitespace-nowrap'>
                <li className='cursor-pointer hover:underline'>Samba</li>
                <li className='cursor-pointer hover:underline'>Gazelle</li>
                <li className='cursor-pointer hover:underline'>Forum Originals</li>
                <li className='cursor-pointer hover:underline'>Stan Smith</li>
                <li className='cursor-pointer hover:underline'>SL 72</li>
              </ul>
          </div>
        </div>

        <div className='py-2 lg:pr-16 xl:pr-32.5 2xl:pr-45'>
          <div className='px-8 md:px-0 py-3 flex flex-row justify-between uppercase texl-lg font-bold border-b border-neutral-200 md:border-0' onClick={() => setDropdownFour(prev => !prev)}>
            <span>season collection</span>
            {dropdownFour ? (
              <i className='fa-solid fa-chevron-up text-lg'></i>
            ) : (
              <div className='md:hidden'>
                <i className='fa-solid fa-chevron-down text-lg'></i>
              </div>
            )}
          </div>
          <div className={`px-8 md:px-0 py-2 pb-10 md:pb-3 ${dropdownFour ? 'block' : 'hidden'} md:block`}>
              <ul className='flex flex-col gap-5 text-sm lg:pt-2 lg:pr-8 text-neutral-800 whitespace-nowrap'>
                <li className='cursor-pointer hover:underline'>Never out of Style</li>
                <li className='cursor-pointer hover:underline'>Men's Winter Wear</li>
                <li className='cursor-pointer hover:underline'>Women's Winter Wear</li>
                <li className='cursor-pointer hover:underline'>Kid's Winter Wear</li>
                <li className='cursor-pointer hover:underline'>Daily Activewear Shoes</li>
              </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
