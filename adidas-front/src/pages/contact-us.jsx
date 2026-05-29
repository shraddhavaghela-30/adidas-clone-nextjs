import { useState, useEffect } from "react";
import axios from "axios";
import { ArrowLeft,Undo2, ArrowRight, Smartphone, PersonStanding } from "lucide-react";
import { MdOutlineDirectionsRun } from "react-icons/md";
import { HiOutlineArrowLongRight } from "react-icons/hi2";
import { BsArrow90DegLeft } from "react-icons/bs";

export default function ContactHero() {

  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [contactData, setContactData] = useState([]);
  const [userId, setUserId] = useState('');

  const fetchContactData = async () => {
    const response = await axios.get('http://localhost:8000/backend/contact');
    setContactData(response.data.result);
    console.log("contact data", response.data.result);
  };

  useEffect(() => {
    if(typeof window !== "undefined"){
      const id = localStorage.getItem("customer_id");
      if(id){
        setUserId(id);
      }
    }
  },[])

  useEffect(() => {
    fetchContactData();
  }, []);

  const handleSubmit = async(e) => {
    e.preventDefault();
    if(!firstname){
      alert("First name is required");
      return;
    }
    if(!lastname){
      alert("Last name is required");
      return;
    }
    if(!email){
      alert("Email is required");
      return;
    }
    if(!phone){
      alert("Phone is required");
      return;
    }
    if(!message){
      alert("Message is required");
      return;
    }
    try{
      const res = await axios.post('http://localhost:8000/backend/customer_contact',{
      "first_name":firstname,
      "last_name":lastname,
      "email":email,
      "phone":phone,
      "message":message,
      "entry_by": userId
    });

    console.log("inquiry data", res.data);
    alert("Message sent successfully");
    setFirstname('');
    setLastname('');
    setEmail('');
    setPhone('');
    setMessage('');
      
    }catch(err){
      console.log("error",err.response.data);
    }
  };
  return (
    <section className="w-full bg-white 2xl:container 2xl:mx-auto">
      <div className=" px-4 sm:px-6 lg:px-15 pt-10 pb-16">

        {/* BACK */}
        <a
          href="/help"
          className="inline-flex items-center gap-2 text-sm underline font-black uppercase text-black mb-14 sm:mb-20"
        >
          <BsArrow90DegLeft size={20} strokeWidth={0} />
          BACK
        </a>

        {/* Heading */}
        <div className="mb-10 sm:mb-14">
          <h1 className="text-2xl font-black uppercase text-black tracking-wider mb-2">
            ASK OUR CUSTOMER SERVICE
          </h1>
          <p className="text-sm text-gray-700">
            Monday - Sunday: 8:00 AM to 8:00 PM
          </p>
        </div>

        {/* Cards grid — 1px gap via bg-gray-300 trick */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ">

          {/* Card 1 — Customer Service Email */}
          <div className="bg-white p-8 sm:p-10 flex flex-col border border-gray-300">
            <Smartphone size={24} strokeWidth={1.4} className="text-black mb-5" />
            <h3 className="text-lg font-black uppercase tracking-wide text-black mb-4">
              CUSTOMER SERVICE EMAIL
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Use the{" "}
              <a href="#" className="underline hover:no-underline">
                {contactData.email1}
              </a>{" "}
              to contact our support team
            </p>
          </div>

          {/* Card 2 — Call */}
          <div className="bg-white p-8 sm:p-10 flex flex-col border border-gray-300">
            <Smartphone size={24} strokeWidth={1.4} className="text-black mb-5" />
            <h3 className="text-lg font-black uppercase tracking-wide text-black mb-4">
              CALL {contactData.phone1}
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              {contactData.phone_desc}
            </p>
          </div>

          {/* Card 3 — Grievance Officer */}
          <div className="bg-white p-8 sm:p-10 flex flex-col border border-gray-300">
            <Smartphone size={24} strokeWidth={1.4} className="text-black mb-5" />
            <h3 className="text-lg font-black uppercase tracking-wide text-black mb-4">
              GRIEVANCE OFFICER
            </h3>
            <div className="text-sm text-gray-700 leading-relaxed space-y-0.5">
              <p>Name: {contactData.name}</p>
              <p>Designation: {contactData.designation}</p>
              <p>Address: {contactData.address}</p>
              <p>Email: {contactData.email2}</p>
              <p>Tel: {contactData.phone1}</p>
            </div>
          </div>

          {/* Card 5 — Running App Support */}
          <div className="bg-white p-8 sm:p-10 flex flex-col border border-gray-300">
            <MdOutlineDirectionsRun size={30} strokeWidth={0} className="text-black mb-5" />
            <h3 className="text-lg font-black uppercase tracking-wide text-black mb-4">
              ADIDAS RUNNING APP SUPPORT
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              {contactData.app_desc}
            </p>
            <p className="mt-5 text-sm font-bold text-black">
              Only for Running app support.
            </p>
            <div className="mt-8">
              <button className="inline-flex items-center gap-3 border border-black px-5 py-3 text-base font-black tracking-widest uppercase hover:bg-black hover:text-white transition-colors duration-150">
                OPEN RUNNING SUPPORT
                <ArrowRight size={14} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* Empty cell to keep 2-col grid balanced on desktop */}
          <div className="hidden sm:block bg-white" />

        </div>

        {/* contact form */}

        <div className="border border-gray-300 p-8 col-span-1 md:col-span-2">
          <h2 className="font-bold text-lg uppercase tracking-wide mb-1">Send Us a Message</h2>
          <p className="text-sm text-gray-500 mb-6">Fill in the form and our team will respond within 72 hours.</p>
    
          <form onSubmit={handleSubmit}  className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {/* Row 1: Username + Email */}
              <div className="w-full flex flex-col gap-1">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="firstname"
                  value={firstname}
                  onChange={(e) => setFirstname(e.target.value)}
                  placeholder="abc"
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black transition-colors placeholder-gray-400"
                />
              </div>
              <div className="w-full flex flex-col gap-1">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="lastname"
                  value={lastname}
                  onChange={(e) => setLastname(e.target.value)}
                  placeholder="xyz"
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black transition-colors placeholder-gray-400"
                />
              </div>
              <div className="w-full flex flex-col gap-1">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="abc@example.com"
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black transition-colors placeholder-gray-400"
                />
              </div>
              <div className="w-full flex flex-col gap-1">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="mobile"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black transition-colors placeholder-gray-400"
                />
              </div>
              <div className="col-span-1 sm:col-span-2 w-full flex flex-col gap-1">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black transition-colors placeholder-gray-400 resize-none"
                />
              </div>
    
            <div className="col-span-1 sm:col-span-2 mt-2">
              <button 
                type="submit" 
                className="relative z-0 flex w-fit items-center justify-between gap-10
                bg-black mt-5 px-4 py-3 text-white cursor-pointer transition-colors duration-300
                hover:text-gray-500
                after:absolute
                after:inset-0
                after:translate-x-[3px]
                after:translate-y-[3px]
                after:border
                after:border-black
                after:z-[-1]"
              >
                <span className="font-bold text-sm uppercase tracking-widest ">send message</span>
                <HiOutlineArrowLongRight className="text-3xl" />
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}