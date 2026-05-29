import { useState, useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import axios from "axios";

// const carouselItems = [
//   {
//     id: 1,
//     src: "/about-carousel-1.jpg",
//     alt: "Runners",
//     heading: "JOIN OUR TEAM",
//     description:
//       "At adidas, we believe that sport has the power to change lives. We are always looking for passionate, driven individuals who want to be part of a team that pushes the boundaries of innovation, creativity, and performance. Whether you are in design, marketing, engineering, or sports science — there is a place for you here. Join over 59,000 employees across 160 countries who share one mission: to be the best sports brand in the world. Explore our open roles and take the first step toward a career that moves you.",
//   },
//   {
//     id: 2,
//     src: "/about-carousel-2.png",
//     alt: "Jerseys",
//     heading: "JOIN OUR TEAM",
//     description:
//       "We foster a culture of inclusion, creativity, and relentless curiosity. Our teams are made up of the world's most talented people — athletes, designers, coders, marketers, and dreamers — all united by a love for sport. At adidas, you don't just build a career; you help shape the future of sport and culture. Our work environment encourages bold ideas, celebrates diversity, and rewards initiative. If you're ready to challenge the status quo and work alongside people who share your ambition, adidas is your arena.",
//   },
//   {
//     id: 3,
//     src: "/about-carousel-3.jpg",
//     alt: "Runway",
//     heading: "JOIN OUR TEAM",
//     description:
//       "adidas is more than a brand — it's a movement. From the Herzogenaurach headquarters to our global hubs in New York, Shanghai, and Amsterdam, our people are creating the next generation of sportswear, technology, and storytelling. We invest in our employees through world-class training programs, mentorship opportunities, and a commitment to personal growth. Be part of a legacy that began in a laundry room and now reaches every corner of the world. Your potential is limitless here. Start your journey with us.",
//   },
// ];

export default function PressAndLegacy() {
  const [activeItem, setActiveItem] = useState(null);

  const [aboutOneData, setAboutOneData] = useState([]);
  const [aboutTwoData, setAboutTwoData] = useState([]);
  const [aboutThreeData, setAboutThreeData] = useState([]);

  useEffect(() => {
    getAboutOne();
    getAboutTwo();
    getAboutThree();
  }, []);

  const getAboutOne = async () => {
    const response = await axios.get("http://localhost:8000/backend/about_one/public");
    setAboutOneData(response.data.result);
    console.log("about one data",response.data);
  };

  const getAboutTwo = async () => {
    const response = await axios.get("http://localhost:8000/backend/about_two/public");
    setAboutTwoData(response.data.data);
    console.log("about two data",response.data);
  };

  const getAboutThree = async () => {
    const response = await axios.get("http://localhost:8000/backend/about_three/public");
    setAboutThreeData(response.data.result);
    console.log("about three data",response.data.result);
  };

  return (

    

    <div className="w-full bg-white mt-10 px-10 2xl:container 2xl:mx-auto">

      {/* Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 py-8"
          onClick={() => setActiveItem(null)}
        >

          {/* Panel */}
          <div
            className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close button */}
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-10 p-1 hover:bg-gray-100 transition-colors"
              aria-label="Close"
            >
              <X size={20} strokeWidth={1.5} />
            </button>

            {/* LEFT — image + heading */}
            <div className="w-full lg:w-[45%] shrink-0 flex flex-col">

              <div className="relative w-full aspect-4/3 lg:aspect-4/5 lg:flex-1 min-h-[260px]">

                <Image
                  src={`http://localhost:8000/images/${activeItem.file}`}
                  alt={activeItem.heading}
                  fill
                  className="object-cover"
                  unoptimized
                />

              </div>

              <div className="p-4 lg:px-8 bg-white">

                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-widest text-black">
                  {activeItem.heading}
                </h2>

              </div>
            </div>

            {/* RIGHT — description */}
            <div className="w-full lg:w-[55%] p-6 lg:p-10 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-gray-200">

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {activeItem.description}
              </p>

            </div>
          </div>
        </div>
)}

      {/* section 1 */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">

        {aboutOneData.map((item) => (
          <div key={item._id} className="flex-1 flex flex-col shrink-0 pb-4 ">
            <div className="relative aspect-3/4 md:aspect-4/5 mb-4">
              <Image src={`http://localhost:8000/images/${item.file}`} alt={item.heading} unoptimized fill className="object-cover" />
            </div>
            <h3 className="text-xl font-bold uppercase text-black mb-3 font-oswald tracking-widest">
              {item.heading}
            </h3>
            <button
              onClick={() => setActiveItem(item)}
              className="text-base font-bold uppercase tracking-wide text-black underline decoration-2 w-fit cursor-pointer"
            >
              {item.btn_text}
            </button>
          </div>
        ))}

      </div>

      {/* SECTION 1 — PRESS RELEASES */}
      {aboutTwoData.map((item)=>(
        <div className="w-full flex flex-col lg:flex-row gap-10 lg:gap-35">

        {/* Left — article list */}
        <div className="w-full lg:w-[40%] py-12 lg:py-20 flex flex-col justify-center pr-5 sm:pr-10 lg:pr-0">
          <h2 className="text-3xl sm:text-[32px] font-extrabold uppercase tracking-widest text-black mb-8 font-oswald">
            {item.heading}
          </h2>

          {/* Article 1 */}
          {item.description.map((item)=>(
            <div className="pb-7 border-b border-gray-300">
            <p className="text-sm sm:text-[15px] mb-2 text-black">
              {item.date} &bull; {item.subtitle}
            </p>
            <h3 className="text-xl font-semibold uppercase text-black leading-snug mb-4 tracking-widest font-oswald">
              {item.description}
            </h3>
            <a href="#" className="inline-flex items-center gap-1 text-base font-bold uppercase tracking-widest text-black underline decoration-2 hover:no-underline">
              READ MORE
            </a>
          </div>
          ))}

          {/* See All */}
          <div className="mt-6 flex justify-end">
            <a href="#" className="inline-flex items-center gap-1 text-base font-bold uppercase tracking-widest text-black underline underline-offset-4 decoration-2 hover:no-underline">
              SEE ALL
            </a>
          </div>
        </div>

        {/* Right — full-bleed image */}
        <div className="w-full lg:w-[55%] min-h-[400px] sm:min-h-[500px] lg:min-h-auto relative overflow-hidden">
          <Image
            src={`http://localhost:8000/images/${item.file}`}
            alt="Athletes in action"
            fill
            className="object-cover object-center"
            priority
            unoptimized
          />
        </div>
        </div>
      ))}

      {/* SECTION 2 — LEGACY QUOTE */}
      {aboutThreeData.map((item) => (
        <div className="w-full flex flex-col lg:flex-row items-center py-16 lg:py-24 gap-12 lg:gap-20 ">

        {/* Left — black & white photo */}
        <div className="w-full lg:w-[42%] relative aspect-3/4 h-auto shrink-0 overflow-hidden">
          <Image
            src={`http://localhost:8000/images/${item.file}`}
            alt="Adidas founder"
            fill
            unoptimized
            className="object-cover object-top grayscale"
          />
        </div>

        {/* Right — quote + CTA */}
        <div className="w-full lg:w-[55%]">
          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal text-black leading-snug mb-6">
           {item.heading}
          </blockquote>
          <p className="text-base leading-relaxed mb-8 max-w-lg">
            {item.description}
          </p>
          <a href="#" className="inline-flex items-center gap-1 text-base font-black uppercase tracking-widest text-black underline hover:no-underline">
            {item.btn_text}
          </a>
        </div>
      </div>
      ))}

    </div>
  );
}