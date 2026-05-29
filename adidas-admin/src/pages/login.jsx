import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import api from '../../utils/api';
import { Mail, Lock, AlertCircle } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      if(!email || !password){
        setError("All fields are required");
        return;
      }
      const data = await api.post("/backend/admin/login", {
        email: email,
        password: password
      });

       if (data.data.success) {
        localStorage.setItem("adminToken", data.data.token);
        localStorage.setItem("user_id", data.data.data._id);
        router.push("/");
      }
    }catch(error){
      
      if(error.response?.data?.message){
        setError(error.response.data.message);
      }else{
        setError(error.message);
      }
    }
  };

  return (
    <>
      <Head><title>Admin Login | UBM Infotech</title></Head>

      <div className="min-h-screen bg-gray-100 flex">

        {/* ── Right Panel (Form) ── */}
        <div className="flex-1 flex flex-col items-center justify-center px-5 py-10 sm:px-10">

          {/* Mobile logo */}
          <div className="lg:hidden flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-full bg-linear-to-br from-purple-400 via-pink-400 to-blue-400 mb-3 shadow-lg" />
            <h2 className="text-xl font-bold text-gray-800">UBM Infotech</h2>
          </div>

          <div className="w-full max-w-md bg-white rounded-lg shadow-sm overflow-hidden">

            {/* Card header — matches the blue header bar from your panel */}
            <div className="bg-blue-500 px-6 py-4">
              <h2 className="text-white text-lg font-bold">Admin Login</h2>
              <p className="text-blue-100 text-xs mt-0.5">Sign in to continue to your dashboard</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">

              {/* Error banner */}
              {error && (
                <div className="flex items-center gap-2.5 bg-red-50 border border-red-200 rounded px-4 py-3 text-sm text-red-600">
                  <AlertCircle size={15} className="shrink-0" />
                  {error}
                </div>
              )}

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e)=>{
                        setEmail(e.target.value);
                    }}
                    placeholder="Enter your email"
                    autoComplete="email"
                    className="w-full border border-gray-300 rounded pl-9 pr-4 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 transition-colors"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <Link href="/forgot-password" className="text-xs text-blue-500 hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e)=>{
                        setPassword(e.target.value);
                    }}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full border border-gray-300 rounded pl-9 pr-10 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 transition-colors"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-semibold py-2.5 rounded text-sm transition-colors flex items-center justify-center gap-2"
              >Sign In
              </button>

            </form>

          </div>
        </div>

      </div>
    </>
  );
}