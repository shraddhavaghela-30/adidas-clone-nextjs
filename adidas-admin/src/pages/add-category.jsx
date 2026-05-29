import { useState, useEffect } from 'react';
import Layout from '../../components/layout';
import { useRouter } from 'next/router';
import api from '../../utils/api';

export default function AddCategory() {

  const router = useRouter();
  const { id } = router.query;

  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [adminId, setAdminId] = useState('');

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Category name is required.';
    return errs;
  };

  const getEditData = async (id) => {
    const res = await api.get(`/backend/category/${id}`);
    setName(res.data.data.category_name)
    setStatus(res.data.data.status)
  }

  useEffect(() => {
    if(typeof window !== 'undefined'){
      const userId = localStorage.getItem("user_id")
      setAdminId(userId) 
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
    if (Object.keys(errs).length > 0) {
      return;
    }
    try{
      if(id){
        const res = await api.put(`/backend/category/${id}`,{
          "category_name":name,
          "update_by":adminId,
        });
        alert("Category Updated Successfully");
        router.push('/display-category');
      }else{
        const res = await api.post(`/backend/category`,{
          "category_name":name,
          "status": 1,
          "entry_by":adminId
        });
        console.log(res.data.data)
        alert("Category Added Successfully");
        router.push('/display-category');
      }
    }catch(error){
      console.log(error);
    }
  };

  return (
    <div className="md:ml-52 mt-15 pt-14 min-h-screen bg-gray-100 p-4 sm:p-6">

      {/* Page header bar */}
      <div className="flex items-center justify-between bg-blue-500 rounded-t-sm px-4 py-2">
        <h1 className="text-white text-lg font-bold">Add Category</h1>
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
          Category Information
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">

          {/* Row 1: Name | Image | Email */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

            {/* Admin Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Category Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                placeholder="Enter Category Name"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${errors.name ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>

            {/* Status */}
            {/* <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Status
              </label>
              <select
                name="status"
                value={status}
                onChange={(e)=>setStatus(e.target.value)}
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

AddCategory.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
}