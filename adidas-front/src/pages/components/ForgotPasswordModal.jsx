    import { useState, useEffect } from "react"
    import { IoClose } from "react-icons/io5"
    import { HiOutlineArrowLongRight } from "react-icons/hi2";
    import Image from "next/image";
    import axios from "axios";
    import { useRouter } from "next/router";

    import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
    import { auth } from "../../../firebase";

    export default function ChangePasswordModal({ isOpen, onClose }) {

        const router = useRouter();

        const [phoneNumber, setPhoneNumber] = useState("");
        const [email, setEmail] = useState("");
        const [otp, setOtp] = useState("");
        const [password, setPassword] = useState("");
        const [confirmPassword, setConfirmPassword] = useState("");

        const [otpSent, setOtpSent] = useState(false);
        const [verified, setVerified] = useState(false);

        const [emailError, setEmailError] = useState(false);
        const [phoneError, setPhoneError] = useState(false);
        const [otpError, setOtpError] = useState(false);
        const [passwordError, setPasswordError] = useState(false);
        const [confirmPasswordError, setConfirmPasswordError] = useState(false);
        const [confirmPasswordNotMatchError, setConfirmPasswordNotMatchError] = useState(false);

        const [userId, setUserId] = useState("");

        useEffect(() => {
            if(typeof window !== "undefined") {
                const id = localStorage.getItem("customer_id");
                setUserId(id);
            }
        }, []);

        useEffect(() => {
            if (isOpen) {
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = "unset";
            }

            return () => {
                document.body.style.overflow = "unset";
            };
        }, [isOpen]);

        const resetForm = () => {
            setPhoneNumber("");
            setOtp("");
            setPassword("");
            setConfirmPassword("");

            setOtpSent(false);
            setVerified(false);

            setEmailError(false);
            setPhoneError(false);
            setOtpError(false);
            setPasswordError(false);
            setConfirmPasswordError(false);
            setConfirmPasswordNotMatchError(false);
        };

        useEffect(() => {
            if (!isOpen) {
                resetForm();
            }
        }, [isOpen]);

        if (!isOpen) return null;

        // SEND OTP
        const sendOTP = async () => {

            if(!email.trim()){
                setEmailError(true);
                return;
            }

            if (!phoneNumber.trim()) {
                setPhoneError(true);
                return;
            }

            try {

                if (!window.recaptchaVerifier) {

                    window.recaptchaVerifier = new RecaptchaVerifier(
                        auth,
                        "recaptcha-container",
                        {
                            size: "normal"
                        }
                    );
                }

                const appVerifier = window.recaptchaVerifier;

                const formattedPhone = phoneNumber.startsWith("+")
                    ? phoneNumber
                    : `+${phoneNumber}`;

                const confirmationResult = await signInWithPhoneNumber(
                    auth,
                    formattedPhone,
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

            if (!otp.trim()) {
                setOtpError(true);
                return;
            }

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
        const handleChangePassword = async () => {

            let isValid = true;

            if (!password.trim()) {
                setPasswordError(true);
                isValid = false;
            }

            if (!confirmPassword.trim()) {
                setConfirmPasswordError(true);
                isValid = false;
            }

            if (password !== confirmPassword) {
                setConfirmPasswordNotMatchError(true);
                isValid = false;
            } else {
                setConfirmPasswordNotMatchError(false);
            }

            if (!isValid) return;

            try {

                const res = await axios.put(
                    `http://localhost:8000/backend/customer/email/${email}`,
                    {
                        "email": email,
                        "password": password
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );

                alert("Password Updated Successfully");

                // localStorage.removeItem("token");
                // localStorage.removeItem("customer_id");

                onClose();

                router.push("/account-login");

                console.log(res.data.data);

            } catch (error) {

                console.log(error.response.data);

                alert("Something went wrong");

            }
        };

        return (
            <div className="fixed inset-0 z-1000 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">

                <div className="relative w-full h-[calc(100vh-4rem)] max-w-112.5 bg-white p-8 shadow-xl overflow-y-auto">

                    <div className="flex items-center justify-between mt-2 mb-6">

                        <div className="relative w-37.75 h-10">
                            <Image
                                fill
                                className="object-cover"
                                src="/login-image.svg"
                                alt="login-image"
                            />
                        </div>

                        <button
                            onClick={onClose}
                            className="p-2 border border-black hover:border-gray-500 transition-colors"
                        >
                            <IoClose className="text-2xl" />
                        </button>

                    </div>

                    <h2 className="text-3xl font-extrabold mt-3.75 uppercase tracking-wider">
                        FORGOT PASSWORD
                    </h2>

                    {/* EMAIL */}
                    <div className="relative mt-8 border border-black">

                        <label className="absolute left-4 -top-2 bg-white px-1 text-[11px] text-gray-500">
                            EMAIL *
                        </label>

                        <div className="flex items-center px-4 py-3.5">

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setEmailError(false);
                                }}
                                className="flex-1 outline-none bg-transparent text-sm w-full"
                            />

                        </div>

                    </div>

                    {emailError && (
                        <p className="text-red-500 text-xs mt-2 font-semibold">
                            Please enter phone number
                        </p>
                    )}

                    {/* PHONE */}
                    <div className="relative mt-8 border border-black">

                        <label className="absolute left-4 -top-2 bg-white px-1 text-[11px] text-gray-500">
                            PHONE NUMBER *
                        </label>

                        <div className="flex items-center px-4 py-3.5">

                            <input
                                type="tel"
                                value={phoneNumber}
                                onChange={(e) => {
                                    setPhoneNumber(e.target.value);
                                    setPhoneError(false);
                                }}
                                className="flex-1 outline-none bg-transparent text-sm w-full"
                            />

                        </div>

                    </div>

                    {phoneError && (
                        <p className="text-red-500 text-xs mt-2 font-semibold">
                            Please enter phone number
                        </p>
                    )}

                    {/* OTP */}
                    {otpSent && (
                        <>
                            <div className="relative mt-8 border border-black">

                                <label className="absolute left-4 -top-2 bg-white px-1 text-[11px] text-gray-500">
                                    OTP *
                                </label>

                                <div className="flex items-center px-4 py-3.5">

                                    <input
                                        type="text"
                                        value={otp}
                                        onChange={(e) => {
                                            setOtp(e.target.value);
                                            setOtpError(false);
                                        }}
                                        className="flex-1 outline-none bg-transparent text-sm w-full"
                                    />

                                </div>

                            </div>

                            {otpError && (
                                <p className="text-red-500 text-xs mt-2 font-semibold">
                                    Please enter OTP
                                </p>
                            )}
                        </>
                    )}

                    {/* PASSWORD */}
                    {verified && (
                        <>
                            <div className="relative mt-8 border border-black">

                                <label className="absolute left-4 -top-2 bg-white px-1 text-[11px] text-gray-500">
                                    NEW PASSWORD *
                                </label>

                                <div className="flex items-center px-4 py-3.5">

                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => {
                                            setPassword(e.target.value);
                                            setPasswordError(false);
                                        }}
                                        className="flex-1 outline-none bg-transparent text-sm w-full"
                                    />

                                </div>

                            </div>

                            {passwordError && (
                                <p className="text-red-500 text-xs mt-2 font-semibold">
                                    Please enter password
                                </p>
                            )}

                            <div className="relative mt-8 border border-black">

                                <label className="absolute left-4 -top-2 bg-white px-1 text-[11px] text-gray-500">
                                    CONFIRM PASSWORD *
                                </label>

                                <div className="flex items-center px-4 py-3.5">

                                    <input
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => {
                                            setConfirmPassword(e.target.value);
                                            setConfirmPasswordError(false);
                                        }}
                                        className="flex-1 outline-none bg-transparent text-sm w-full"
                                    />

                                </div>

                            </div>

                            {confirmPasswordError && (
                                <p className="text-red-500 text-xs mt-2 font-semibold">
                                    Please enter confirm password
                                </p>
                            )}

                            {confirmPasswordNotMatchError && (
                                <p className="text-red-500 text-xs mt-2 font-semibold">
                                    Confirm Password Not Match
                                </p>
                            )}
                        </>
                    )}

                    {/* RECAPTCHA */}
                    <div className="flex justify-center py-5">
                        <div id="recaptcha-container"></div>
                    </div>

                    {/* BUTTONS */}

                    {!otpSent && (
                        <button
                            type="button"
                            onClick={sendOTP}
                            className="relative z-0 flex w-full items-center justify-between 
                            bg-black mt-5 px-4 py-3 text-white cursor-pointer transition-colors duration-300
                            hover:text-gray-500"
                        >
                            <span className="font-bold text-sm uppercase tracking-widest">
                                SEND OTP
                            </span>

                            <HiOutlineArrowLongRight className="text-3xl" />
                        </button>
                    )}

                    {otpSent && !verified && (
                        <button
                            type="button"
                            onClick={verifyOTP}
                            className="relative z-0 flex w-full items-center justify-between 
                            bg-black mt-5 px-4 py-3 text-white cursor-pointer transition-colors duration-300
                            hover:text-gray-500"
                        >
                            <span className="font-bold text-sm uppercase tracking-widest">
                                VERIFY OTP
                            </span>

                            <HiOutlineArrowLongRight className="text-3xl" />
                        </button>
                    )}

                    {verified && (
                        <button
                            type="button"
                            onClick={handleChangePassword}
                            className="relative z-0 flex w-full items-center justify-between 
                            bg-black mt-5 px-4 py-3 text-white cursor-pointer transition-colors duration-300
                            hover:text-gray-500"
                        >
                            <span className="font-bold text-sm uppercase tracking-widest">
                                UPDATE PASSWORD
                            </span>

                            <HiOutlineArrowLongRight className="text-3xl" />
                        </button>
                    )}

                </div>

            </div>
        )
    }