import Link from 'next/link';
import { useEffect, useState } from 'react';
import Layout from '../../components/layout';
import { useRouter } from 'next/router';
import api from '../../utils/api';

export default function ContactUs() {
  const router = useRouter()
  const [email1, setEmail1] = useState("");
  const [phone1, setPhone1] = useState("");
  const [phone_desc, setPhone_desc] = useState("");
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [address, setAddress] = useState("");
  const [email2, setEmail2] = useState("");
  const [app_desc, setApp_desc] = useState("");
  const [adminId,setAdminId] = useState("")
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [contactId, setContactId] = useState("");
  const { id} = router.query;

  const validate = () => {
    const errs = {};
    if (!email1.trim()) errs.email1 = 'Email is required.';
    if (!phone1.trim()) errs.phone1 = 'Phone is required.';
    if (!phone_desc.trim()) errs.phone_desc = 'Phone description is required.';
    if (!name.trim()) errs.name = 'Name is required.';
    if (!designation.trim()) errs.designation = 'Designation is required.';
    if (!address.trim()) errs.address = 'Address is required.';
    if (!email2.trim()) errs.email2 = 'Email is required.';
    if (!app_desc.trim()) errs.app_desc = 'App description is required.';
    return errs;
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const userId = localStorage.getItem("user_id");
      setAdminId(userId);
    }

    getContactData()
  }, []);

    useEffect(() => {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        router.push("/login");
        return;
      }
    }, []);

  const getContactData = async () => {

  try {

    const res = await api.get(`/backend/contact`);

    const data = res.data.result;

    console.log("data from contact api",res.data)

    if (data) {

      setContactId(data._id);

      setEmail1(data.email1 || "");
      setPhone1(data.phone1 || "");
      setPhone_desc(data.phone_desc || "");
      setName(data.name || "");
      setDesignation(data.designation || "");
      setAddress(data.address || "");
      setEmail2(data.email2 || "");
      setApp_desc(data.app_desc || "");

    }

  } catch (error) {

    console.log(error.data);

  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate();
    setErrors(errs);

    try{
      const payload = {
        email1,
        phone1,
        phone_desc,
        name,
        designation,
        address,
        email2,
        app_desc,
        "entry_by":adminId,
        "update_by":adminId
      }

      if(contactId){
        const response = await api.put(`/backend/contact/${contactId}`,payload);
        console.log(response.data.message)
        alert(response.data.message)
        getContactData()
      }else{
        const response = await api.post(`/backend/contact`,payload);
        console.log(response.data.message)
        alert(response.data.message)
        getContactData()
      }

      
    }catch(error){
      console.log(error.message)
    }
  };

  return (
    <div className="md:ml-52 mt-15 pt-14 min-h-screen bg-gray-100 p-4 sm:p-6">

      {/* Page header bar */}
      <div className="flex items-center justify-between bg-blue-500 rounded-t-sm px-4 py-2">
        <h1 className="text-white text-lg font-bold">Contact Us</h1>
        <Link href="/"
          className="bg-white hover:bg-gray-2 b00 text-blue-500 text-xs font-bold px-4 py-2 rounded transition-colors cursor-pointer"
        >
          BACK
        </Link>
      </div>

      {/* Form card */}
      <div className="bg-white rounded-b-lg border border-gray-200 shadow-sm p-5 sm:p-6">

        <p className="text-xs font-extrabold text-gray-600 uppercase tracking-widest mb-5">
          Contact Information
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">

            {/* Row 1: Name | Image | Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

                {/* Email 1 */}
                <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Email 1 <span className="text-red-500">*</span>
                </label>
                <input
                    type="email"
                    name="email1"
                    value={email1}
                    onChange={(e)=>setEmail1(e.target.value)}
                    placeholder="Enter Email 1"
                    className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.email1 ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
                />
                {errors.email1 && <p className="text-xs text-red-500">{errors.email1}</p>}
                </div>

                {/* Phone 1 */}
                <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Phone 1 <span className="text-red-500">*</span>
                </label>
                <input
                    type="tel"
                    name="phone1"
                    value={phone1}
                    onChange={(e)=>setPhone1(e.target.value)}
                    placeholder="Enter Phone 1"
                    className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.phone1 ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
                />
                {errors.phone1 && <p className="text-xs text-red-500">{errors.phone1}</p>}
                </div>

                {/* phone_desc */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                        Phone Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        name="phone_desc"
                        value={phone_desc}
                        onChange={(e)=>setPhone_desc(e.target.value)}
                        placeholder="Enter Phone Description"
                        className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                        ${errors.phone_desc ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
                    />
                    {errors.phone_desc && <p className="text-xs text-red-500">{errors.phone_desc}</p>}
                </div>

                {/* name */}
                <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Name<span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                    placeholder="Enter Name"
                    className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.name ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
                />
                {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                </div>

                {/*  designation */}
                <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Designation <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    name="designation"
                    value={designation}
                    onChange={(e)=>setDesignation(e.target.value)}
                    placeholder="Enter Designation"
                    className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.designation ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
                />
                {errors.designation && <p className="text-xs text-red-500">{errors.designation}</p>}
                </div>

                {/* address */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                        Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        name="address"
                        value={address}
                        onChange={(e)=>setAddress(e.target.value)}
                        placeholder="Enter Address"
                        className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                        ${errors.address ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
                    />
                    {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
                </div>

                {/* email */}
                <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Email2<span className="text-red-500">*</span>
                </label>
                <input
                    type="email"
                    name="email2"
                    value={email2}
                    onChange={(e)=>setEmail2(e.target.value)}
                    placeholder="Enter Email2"
                    className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.email2 ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
                />
                {errors.email2 && <p className="text-xs text-red-500">{errors.email2}</p>}
                </div>

                {/*  app_desc */}
                <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    App Description <span className="text-red-500">*</span>
                </label>
                <textarea
                    name="app_desc"
                    value={app_desc}
                    onChange={(e)=>setApp_desc(e.target.value)}
                    placeholder="Enter App Description"
                    className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.app_desc ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
                />
                {errors.app_desc && <p className="text-xs text-red-500">{errors.app_desc}</p>}
                </div>
            </div>
          


          {/* Divider */}
          <hr className="border-gray-200" />

          {/* Submit */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold px-8 py-2 rounded transition-colors"
            >
              SUBMIT
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

ContactUs.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
}