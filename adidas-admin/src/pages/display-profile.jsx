import Layout from '../../components/layout';
import Link from 'next/link';
import Image from 'next/image';
import Head from 'next/head';
import { useState, useEffect } from 'react';
import { Mail, MapPin, User, Phone, Home } from 'lucide-react';
import api from '../../utils/api';

export default function AdminProfileDisplayPage() {
  const [id, setId] = useState('');
  const [adminData, setAdminData] = useState({}); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  const getAdminData = async () => {
    try {
      const res = await api.get(`/backend/admin/${id}`);
      setAdminData(res.data.data);
    } catch (error) {
      console.log(error.response.data.message);
    }
  }

  useEffect(() => {
    if (typeof window !== "undefined") {
      const userid = localStorage.getItem("user_id");
      setId(userid);
    }
    if(id){
      getAdminData();
    }
  }, [id])

    useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/login");
      return;
    }
  }, []);

  return (
    <>
      <Head><title>View Admin Profile | UBM Infotech</title></Head>
      <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8  mt-15 md:ml-[210px]">
        <div className="max-w-5xl mx-auto">

          {/* Page Header */}
          <div className="flex items-center justify-between mb-6 bg-blue-500 rounded-lg px-5 py-4 shadow">
            <div className="flex items-center gap-2 text-white text-sm">
              <span className="text-lg font-bold">View Profile</span>
            </div>
            <Link href={`/add-admin?id=${id}`}
              className="flex items-center gap-1.5 bg-white text-blue-600 text-sm font-semibold px-4 py-1.5 rounded hover:bg-blue-50 transition-colors">
              Edit Profile
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-5">

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm flex flex-col items-center py-8 px-4 gap-3">
                <div className="w-28 h-28 rounded-full overflow-hidden bg-linear-to-br from-blue-400 to-purple-500 flex items-center justify-center shadow-md shrink-0">
                    <div
                      className="w-28 h-28 rounded-full overflow-hidden cursor-pointer"
                      onClick={() => {
                        setSelectedImage(
                          `http://localhost:8000/images/${adminData.file}`
                        );
                        setIsImageModalOpen(true);
                      }}>
                      <Image
                        src={`http://localhost:8000/images/${adminData.file}`}
                        width={40}
                        height={40}
                        alt="Profile"
                        unoptimized
                        className="w-full h-full object-cover"
                      />
                    </div>
                </div>
                <h2 className="text-base font-semibold text-gray-800 text-center">{adminData.name}</h2>
                <p className="text-sm text-gray-500 text-center">{adminData.email}</p>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-5">
                  <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="px-5 py-3.5 border-b border-gray-100 bg-gray-50">
                        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Personal Information</h3>
                    </div>
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                      {/* Full Name */}
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400 uppercase tracking-widest">
                          <User size={12} className="text-blue-400" /> Full Name
                        </span>
                        <span className="text-sm text-gray-800 font-medium">
                          {adminData.name}
                        </span>
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400 uppercase tracking-widest">
                          <Mail size={12} className="text-blue-400" /> Email Address
                        </span>
                        <span className="text-sm text-gray-800 font-medium">
                          {adminData.email}
                        </span>
                      </div>

                      {/* Mobile */}
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400 uppercase tracking-widest">
                          <Phone size={12} className="text-blue-400" /> Mobile Number
                        </span>
                        <span className="text-sm text-gray-800 font-medium">
                          {adminData.mobile_no}
                        </span>
                      </div>

                      {/* City */}
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400 uppercase tracking-widest">
                          <MapPin size={12} className="text-blue-400" /> City
                        </span>
                        <span className="text-sm text-gray-800 font-medium">
                          {adminData.city}
                        </span>
                      </div>

                      {/* State */}
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400 uppercase tracking-widest">
                          <MapPin size={12} className="text-blue-400" /> State
                        </span>
                        <span className="text-sm text-gray-800 font-medium">
                          {adminData.state}
                        </span>
                      </div>

                      {/* Address (Full Width) */}
                      <div className="flex flex-col gap-1 sm:col-span-2">
                        <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400 uppercase tracking-widest">
                          <Home size={12} className="text-blue-400" /> Address
                        </span>
                        <span className="text-sm text-gray-800 font-medium">
                          {adminData.address}
                        </span>
                      </div>
                    </div>
                  </div>
            </div>
            {isImageModalOpen && (
                      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
            
                        {/* Modal Box */}
                        <div className="relative bg-white rounded-lg shadow-lg p-4">
            
                          {/* Close Button */}
                          <button
                            onClick={() => setIsImageModalOpen(false)}
                            className="absolute top-2 right-2 bg-gray-700 hover:bg-gray-600 text-white px-2 py-1 rounded text-sm"
                          >
                            ✕
                          </button>
            
                          {/* Image */}
                          <Image
                            src={selectedImage}
                            width={200}
                            height={200}
                            unoptimized
                            alt="Preview"
                            className="rounded-lg object-contain w-96 h-96  "
                          />
            
                        </div>
                      </div>
                    )}
            
                    {isModalOpen && (
                      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            
                        {/* Modal Box */}
                        <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md p-5 relative">
            
                          {/* Title */}
                          <h2 className="text-lg font-semibold mb-3 text-gray-800">
                            Address Details
                          </h2>
            
                          {/* Address Content */}
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {highlightText(selectedAddress, search)}
                          </p>
            
                          {/* Footer Button */}
                          <div className="mt-4 text-right">
                            <button
                              onClick={() => setIsModalOpen(false)}
                              className="px-4 py-1.5 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded"
                            >
                              Close
                            </button>
                          </div>
            
                        </div>
                      </div>
                    )}

          </div>

        </div>
      </div>
    </>
  );
}

AdminProfileDisplayPage.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
}