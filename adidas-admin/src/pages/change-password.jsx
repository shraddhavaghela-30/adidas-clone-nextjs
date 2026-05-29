import { useState, useEffect } from 'react';
import Layout from '../../components/layout';
import api from '../../utils/api';
import { useRouter } from 'next/router';

export default function ChangePassword() {
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [oldPwdNotMatch, setOldPwdNotMatch] = useState(false);

  const [id, setId] = useState('');

  const validate = () => {
    const errs = {};
    if (!oldPwd.trim()) errs.oldPwd = 'Old password is required.';
    if (!newPwd.trim()) errs.newPwd = 'New password is required.';
    if (!confirmPwd.trim()) errs.confirmPwd = 'Confirm password is required.';
    if (newPwd && confirmPwd && newPwd !== confirmPwd) errs.confirmPwd = 'Passwords do not match.';
    if (oldPwd && newPwd && oldPwd === newPwd) errs.newPwd = 'New password must be different from old password.';
    return errs;
  };

  useEffect(() => {
    if(typeof window !== undefined) {
      const id = localStorage.getItem('user_id');
      setId(id);
    }
  }, []);

    useEffect(() => {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        router.push("/login");
        return;
      }
    }, []);


  const handleSubmit = async(e) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      return;
    }
    try{
      const res = await api.put(`/backend/admin/${id}`,{
        oldPwd,
        password: newPwd
      });
      alert("Password Changed Successfully")
      localStorage.removeItem("adminToken");
      localStorage.removeItem("user_id");
      console.log(res)
      setOldPwd('');
      setNewPwd('');
      setConfirmPwd('');

      router.push('/login');
    }catch(err){
      console.log(err.response.data)
      if(err.response?.status === 400){
        setOldPwdNotMatch(true)
      }
    }
  };

  return (
    <div className="md:ml-52 mt-15 pt-14 min-h-screen bg-gray-100 p-4 sm:p-6">

      {/* Page header bar */}
      <div className="flex items-center justify-between bg-blue-500 rounded-t-sm px-4 py-2">
        <h1 className="text-white text-lg font-bold">Change Password</h1>
      </div>

      {/* Form card */}
      <div className="bg-white rounded-b-lg border border-gray-200 shadow-sm p-5 sm:p-6">

        <p className="text-xs font-extrabold text-gray-600 uppercase tracking-widest mb-5">
          Password Information
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">

          {/* Row 1: Name | Image | Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

            {/* old password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Old Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                name="oldPwd"
                value={oldPwd}
                onChange={(e) => setOldPwd(e.target.value)}
                placeholder="Enter Old Password"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${errors.oldPwd ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.oldPwd && <p className="text-xs text-red-500">{errors.oldPwd}</p>}
              {oldPwdNotMatch && <p className="text-xs text-red-500">Enter correct password</p>}
            </div>

            {/* new password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                New Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                name="newPwd"
                value={newPwd}
                onChange={(e) => setNewPwd(e.target.value)}
                placeholder="Enter New Password"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${errors.newPwd ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.newPwd && <p className="text-xs text-red-500">{errors.newPwd}</p>}
            </div>

            {/* confirm password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                name="confirmPwd"
                value={confirmPwd}
                onChange={(e) => setConfirmPwd(e.target.value)}
                placeholder="Enter Confirm Password"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${errors.confirmPwd ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'}`}
              />
              {errors.confirmPwd && <p className="text-xs text-red-500">{errors.confirmPwd}</p>}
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

ChangePassword.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  );
}