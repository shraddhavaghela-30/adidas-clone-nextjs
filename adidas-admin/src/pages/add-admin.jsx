import { useState, useEffect } from 'react';
import Layout from '../../components/layout';
import { useRouter } from 'next/router';
import api from '../../utils/api';

export default function AddAdmin() {

  const router = useRouter();
  const { id } = router.query;

  const [adminId, setAdminId] = useState('');

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState('');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [address, setAddress] = useState('');


  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Admin name is required.';
    if (!email.trim()) errs.email = 'Email is required.';
    if (!String(mobile).trim()) errs.mobile = 'Mobile number is required.';
    if (!id && !password.trim()) errs.password = 'Password is required.';
    if (!city.trim()) errs.city = 'City is required.';
    if (!state.trim()) errs.state = 'State is required.';
    if (!address.trim()) errs.address = 'Address is required.';
    if (!image && !previewImage) {
      errs.image = 'Admin image is required.';
    }
    return errs;
  };

  const getEditData = async (id) => {
    const data = await api.get(`/backend/admin/${id}`);
    setPreviewImage(data.data.data.file)
    setAddress(data.data.data.address)
    setCity(data.data.data.city)
    setMobile(data.data.data.mobile_no)
    setName(data.data.data.name)
    setEmail(data.data.data.email)
    setState(data.data.data.state)
  }

  useEffect(() => {
    if (typeof window !== "undefined") {
      const userId = localStorage.getItem("user_id");
      setAdminId(userId);
    }

    if (id) {
      getEditData(id)
    }
  }, [id])

    useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/login");
      return;
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate();
    setErrors(errs);
    // stop submit if errors exist
    if (Object.keys(errs).length > 0) {
      return;
    }
    try {

      const formdata = new FormData();

      formdata.append('file', image);
      formdata.append('name', name);
      formdata.append('mobile_no', mobile);
      formdata.append('email', email);
      formdata.append('password', password);
      formdata.append('city', city);
      formdata.append('state', state);
      formdata.append('address', address);
      formdata.append("entry_by",adminId)
      formdata.append("updated_by",adminId)  

      if (id) {

        const res = await api.put(`/backend/admin/${id}`,formdata);

        console.log("update admin", res.data);

        alert("Admin Updated Successfully");
        router.push('/display-admin');

      } else {

        const res = await api.post(`/backend/admin`, formdata);

        console.log("res.data.data", res.data.data);

        alert("Admin Added Successfully");
        router.push('/display-admin');

      }

    } catch (error) {
      console.log(error.response);
    }
  };



  return (
    <div className="md:ml-52 mt-15 pt-14 min-h-screen bg-gray-100 p-4 sm:p-6">

      {/* Page header bar */}
      <div className="flex items-center justify-between bg-blue-500 rounded-t-sm px-4 py-2">
        <h1 className="text-white text-lg font-bold">Add Admin</h1>
        <button
          onClick={() => window.history.back()}
          className="bg-white hover:bg-gray-2 b00 text-blue-500 text-xs font-bold px-4 py-2 rounded transition-colors cursor-pointer"
        >
          BACK
        </button>
      </div>

      {/* Form card */}
      <div className="bg-white rounded-b-lg border border-gray-200 shadow-sm p-5 sm:p-6">

        <p className="text-xs font-extrabold text-gray-600 uppercase tracking-widest mb-5">
          Admin Information
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">

          {/* Row 1: Name | Image | Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

            {/* Admin Image */}
            <div className="flex flex-col gap-1.5">

              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Admin Image
              </label>

              <label
                className={`border rounded px-3 py-2 text-sm cursor-pointer outline-none focus:ring-1 transition
                ${errors.image
                  ? 'border-red-400'
                  : 'border-gray-300'
                }`}
              >

                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setImage(e.target.files[0])}
                />

                <span className="text-gray-500">
                  {image?.name || previewImage || "No file chosen"}
                </span>

              </label>

              {errors.image && (
                <p className="text-xs text-red-500">
                  {errors.image}
                </p>
              )}

            </div>

            {/* Admin Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Admin Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Admin Name"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.name ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Email ID <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Admin Email"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.email ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
            </div>

            {/* Password */}
            {!id && (
              <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Admin Password"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.password ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
            </div>
            )}

            {/* Mobile No */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Mobile No <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="mobile"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="Enter Admin Mobile No"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.mobile ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.mobile && <p className="text-xs text-red-500">{errors.mobile}</p>}
            </div>

            {/* city */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                City <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter City"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.city ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.city && <p className="text-xs text-red-500">{errors.city}</p>}
            </div>

            {/* state */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                State <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="state"
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="Enter State"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.state ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.state && <p className="text-xs text-red-500">{errors.state}</p>}
            </div>

            {/* Address */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Address <span className="text-red-500">*</span>
              </label>
              <textarea
                name="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter Address"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                    ${errors.address ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
            </div>

            {/* Status */}
            {/* <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                  Status
                </label>
                <select
                  name="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition bg-white"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div> */}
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

AddAdmin.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
}