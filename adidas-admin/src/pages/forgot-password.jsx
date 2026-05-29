import { useState, useEffect } from 'react';
import api from '../../utils/api';

import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../firebase";
import { useRouter } from 'next/router';

export default function ForgotPassword() {

  const [errors, setErrors] = useState({});
  const [id, setId] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  // const [email, setEmail] = useState('')

  const [otpSent, setOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);

  const router = useRouter()

  useEffect(() => {

    if(typeof window !== "undefined") {
      const userId = localStorage.getItem("user_id");
      setId(userId);
    }

  }, []);

  const validate = () => {

    const errs = {};

    // if (!email.trim()) {
    //   errs.email = 'Email is required.';
    // }

    if (!phoneNumber.trim()) {
      errs.phoneNumber = 'Phone number is required.';
    }

    if (otpSent && !otp.trim()) {
      errs.otp = 'OTP is required.';
    }

    if (verified && !newPassword.trim()) {
      errs.newPassword = 'New password is required.';
    }

    return errs;
  };

  // SEND OTP
  const sendOTP = async () => {

    const errs = validate();

    setErrors(errs);

    if (errs.phoneNumber) return;

    try {

        if (window.recaptchaVerifier) {
            window.recaptchaVerifier.clear();
        }

        const recaptchaContainer = document.getElementById("recaptcha-container");

        if (!recaptchaContainer) {
            return alert("Recaptcha container missing");
        }

        window.recaptchaVerifier = new RecaptchaVerifier(
            auth,
          "recaptcha-container",
          {
            size: "normal"
          }
        );

      

      const appVerifier = window.recaptchaVerifier;

      // TEST NUMBER
      // const formattedPhone = phoneNumber.startsWith("+")
      //   ? phoneNumber
      //   : `+${phoneNumber}`;

      const confirmationResult = await signInWithPhoneNumber(
        auth,
        `+1${phoneNumber}`,
        appVerifier
      );

      window.confirmationResult = confirmationResult;

      setOtpSent(true);

      alert("OTP Sent Successfully");

    } catch (error) {

      console.log(error);

      alert(error.message);

    }

  };

  // VERIFY OTP
  const verifyOTP = async () => {

    const errs = validate();

    setErrors(errs);

    if (errs.otp) return;

    try {

      await window.confirmationResult.confirm(otp);

      setVerified(true);

      alert("OTP Verified Successfully");

    } catch (error) {

      console.log(error);

      alert("Invalid OTP");

    }

  };

  // UPDATE PASSWORD
  const handleSubmit = async (e) => {

    e.preventDefault();

    const errs = validate();

    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      return;
    }

    if (!verified) {

      alert("Please verify OTP first");

      return;

    }

    try {

      const res = await api.put(`/backend/admin/phone/${phoneNumber}`, {
        "mobile_no": phoneNumber,
        "password": newPassword
      });

      alert("Password Updated Successfully");
      router.push('/login')
      console.log(res.data);
      // setEmail('')
      setPhoneNumber('');
      setOtp('');
      setNewPassword('');

      setOtpSent(false);
      setVerified(false);

    } catch (err) {

      console.log(err.response.data);

      alert("Something went wrong");

    }

  };

  return (
    <div className=" pt-14 min-h-screen bg-gray-100 p-4 sm:p-6">

      {/* Header */}
      <div className="flex items-center justify-between bg-blue-500 rounded-t-sm px-4 py-2">
        <h1 className="text-white text-lg font-bold">
          Forgot Password
        </h1>
      </div>

      {/* Form */}
      <div className="bg-white rounded-b-lg border border-gray-200 shadow-sm p-5 sm:p-6">

        <p className="text-xs font-extrabold text-gray-600 uppercase tracking-widest mb-5">
          Forgot Password
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

            {/* EMAIL */}
            {/* <div className="flex flex-col gap-1.5">

              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Email <span className="text-red-500">*</span>
              </label>

              <input
                type="tel"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                ${errors.email
                    ? 'border-red-400 focus:ring-red-300'
                    : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'
                  }`}
              />

              {errors.email && (
                <p className="text-xs text-red-500">
                  {errors.rmail}
                </p>
              )}

            </div> */}

            {/* PHONE NUMBER */}
            <div className="flex flex-col gap-1.5">

              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Phone Number <span className="text-red-500">*</span>
              </label>

              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Enter Phone Number"
                className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                ${errors.phoneNumber
                    ? 'border-red-400 focus:ring-red-300'
                    : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'
                  }`}
              />

              {errors.phoneNumber && (
                <p className="text-xs text-red-500">
                  {errors.phoneNumber}
                </p>
              )}

            </div>

            {/* OTP */}
            {otpSent && (

              <div className="flex flex-col gap-1.5">

                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                  OTP <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${errors.otp
                      ? 'border-red-400 focus:ring-red-300'
                      : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'
                    }`}
                />

                {errors.otp && (
                  <p className="text-xs text-red-500">
                    {errors.otp}
                  </p>
                )}

              </div>

            )}

            {/* NEW PASSWORD */}
            {verified && (

              <div className="flex flex-col gap-1.5">

                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                  New Password <span className="text-red-500">*</span>
                </label>

                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter New Password"
                  className={`border rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-1 transition
                  ${errors.newPassword
                      ? 'border-red-400 focus:ring-red-300'
                      : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'
                    }`}
                />

                {errors.newPassword && (
                  <p className="text-xs text-red-500">
                    {errors.newPassword}
                  </p>
                )}

              </div>

            )}

          </div>

          {/* RECAPTCHA */}
          <div className="flex justify-center py-1.5">
            <div id="recaptcha-container"></div>
          </div>

          <hr className="border-gray-200" />

          {/* BUTTONS */}
          <div className="flex gap-3 justify-center flex-wrap">

            {!otpSent && (

              <button
                type="button"
                onClick={sendOTP}
                className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold px-8 py-2 rounded transition-colors"
              >
                Send OTP
              </button>

            )}

            {otpSent && !verified && (

              <button
                type="button"
                onClick={verifyOTP}
                className="bg-green-500 hover:bg-green-600 text-white text-sm font-bold px-8 py-2 rounded transition-colors"
              >
                Verify OTP
              </button>

            )}

            {verified && (

              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold px-8 py-2 rounded transition-colors"
              >
                Update Password
              </button>

            )}

          </div>

        </form>

      </div>

    </div>
  );
}