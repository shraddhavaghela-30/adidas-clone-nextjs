import { useState } from "react"
import { IoClose } from "react-icons/io5"
import { HiOutlineArrowLongRight } from "react-icons/hi2";
import Image from "next/image";
import { useRouter } from "next/router";
import axios from "axios";
import Link from "next/link";
import ForgotPasswordModal from "./components/ForgotPasswordModal";

export default function AccountLogin() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [emailFocused, setEmailFocused] = useState(false)
    const [passwordFocused, setPasswordFocused] = useState(false)
    const [emailError, setEmailError] = useState(false)
    const [passwordError, setPasswordError] = useState(false)
    const [forgotPasswordModal, setForgotPasswordModal] = useState(false)
    const [invalidPasswordError, setInvalidPasswordError] = useState(false)

    const handleEmailBlur = () => {
        setEmailFocused(false)
        if (!email) setEmailError(true)
        else setEmailError(false)
    }
    const handlePasswordBlur = () => {
        setPasswordFocused(false)
        if (!password) setPasswordError(true)
        else setPasswordError(false)
    }

    const handleLogin = async() => {
      let isValid = true;
        try{
            if (!email.trim()) {setEmailError(true); isValid = false;}
            if (!password.trim()) {setPasswordError(true); isValid = false;}
            
            
            if (!isValid) return;

            const response = await axios.post("http://localhost:8000/backend/customer/login", {
              "email": email,
              "password": password,
            })
            if(response.status == 200){
                localStorage.setItem('customer_id', response.data.data._id);
                localStorage.setItem('token', response.data.token);
                alert("Login successful");
                window.location.href = "/";
                console.log("Sign in:", response.data);
            }
        }catch(error){
            console.error("Error logging in:", error.response);
            if(error.response?.status === 401){
                setInvalidPasswordError(true)
            }
        }
    }
    return (
        <div className="px-3.75 sm:px-27.5 sm:pb-10 lg:mt-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center lg:gap-5 max-w-200 mx-auto">
              <div className="hidden sm:block px-3.75 mb-10">
                  <div className="relative w-full aspect-2/1">
                    <Image fill className="object-cover" src="/login-image-2.jpeg" alt="login-image" />
                  </div>
                  <div className="text-[40px] leading-12 font-extrabold mt-3.75 uppercase tracking-wide">join adiclub to unlock more rewards</div>
              </div>
              <div className="flex flex-col p-5 lg:px-3.75 lg:mt-5">
                <div className="relative w-37.75 h-10">
                    <Image fill className="object-cover" src="/login-image.svg" alt="login-image" />
                </div>
                <div className="text-3xl font-bold mt-3.75 uppercase tracking-wider font-roboto">log in</div>
                <div className="text-sm mt-3.75 font-light font-roboto">Enjoy members-only access to exclusive products, experiences, offers and more.</div>

                <div className="flex flex-row gap-2 mt-3.75">
                    <div className="h-12.5 px-3.75 border border-black flex items-center justify-center">
                        <div className="relative w-6 h-6">
                            <Image fill className="object-cover" src="/facebook.svg" alt="facebook" />
                        </div>
                    </div>
                    <div className="h-12.5 px-3.75 border border-black flex items-center justify-center">
                        <div className="relative w-5 h-5">
                            <Image fill className="object-cover" src="/google.svg" alt="google" />
                        </div>
                    </div>
                    <div className="h-12.5 px-3.75 border border-black flex items-center justify-center">
                        <div className="relative w-5 h-5">
                            <Image fill className="object-cover" src="/apple.svg" alt="apple" />
                        </div>
                    </div>
                    

                </div>

                <div
                  className="relative mt-6"
                  style={{
                    border: "1px solid",
                    borderColor: emailError ? "#000" : emailFocused ? "black" : "#000",
                    borderBottom: emailError ? "2px solid red" : "1px solid " + (emailFocused ? "black" : "#000"),
                  }}
                >
                  <label
                    className="absolute left-3 transition-all duration-200 pointer-events-none bg-white px-1 text-gray-500"
                    style={{
                      top: emailFocused || (email && !emailError) ? "-10px" : "50%",
                      transform: emailFocused || (email && !emailError) ? "translateY(0)" : "translateY(-50%)",
                      fontSize: emailFocused || (email && !emailError) ? "11px" : "14px",
                      letterSpacing: "0.05em",
                    }}
                  >
                    EMAIL ADDRESS *
                  </label>

                  <div className="flex items-center px-3 py-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => { setEmailFocused(true); setEmailError(false) }}
                      onBlur={handleEmailBlur}
                      className="flex-1 outline-none bg-transparent text-sm"
                    />
                    {emailError && (
                      <IoClose className="text-red-500 text-xl shrink-0" />
                    )}
                  </div>
                </div>
                {emailError && (
                  <p className="text-red-500 text-xs mt-1 ml-1">Please enter a value</p>
                )}

                <div
                  className="relative mt-6"
                  style={{
                    border: "1px solid",
                    borderColor: passwordError ? "#000" : passwordFocused ? "black" : "#000",
                    borderBottom: passwordError ? "2px solid red" : "1px solid " + (passwordFocused ? "black" : "#000"),
                  }}
                >
                  <label
                    className="absolute left-3 transition-all duration-200 pointer-events-none bg-white px-1 text-gray-500"
                    style={{
                      top: passwordFocused || (password && !passwordError) ? "-10px" : "50%",
                      transform: passwordFocused || (password && !passwordError) ? "translateY(0)" : "translateY(-50%)",
                      fontSize: passwordFocused || (password && !passwordError) ? "11px" : "14px",
                      letterSpacing: "0.05em",
                    }}
                  >
                    PASSWORD *
                  </label>

                  <div className="flex items-center px-3 py-3">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value)
                        setInvalidPasswordError(false)
                      }}
                      onFocus={() => { setPasswordFocused(true); setPasswordError(false) }}
                      onBlur={handlePasswordBlur}
                      className="flex-1 outline-none bg-transparent text-sm"
                    />
                    {passwordError && (
                      <IoClose className="text-red-500 text-xl shrink-0" />
                    )}
                    
                  </div>
                  
                </div>
                
                {passwordError && (
                  <p className="text-red-500 text-xs mt-1 ml-1">Please enter correct password</p>
                )}
                {invalidPasswordError && (<p className="text-red-500 text-xs mt-1 ml-1">Invalid password</p>)}
                <div className="flex justify-end">
                  <button onClick={() => setForgotPasswordModal(true)} className="text-sm text-black hover:underline mt-2 ml-1">
                      Forgot password?
                  </button>
                </div>

                <button onClick={handleLogin}
                  type="button" 
                  className=" relative flex w-full items-center justify-between bg-black mt-5 px-4 py-3 text-white cursor-pointer transition-transform after:absolute after:inset-0 after:-z-10 after:translate-x-0.75 after:translate-y-0.75 after:border after:border-black hover:after:border-gray-500"
                >
                  <span className="font-bold text-sm uppercase tracking-widest">Continue</span>
                  <HiOutlineArrowLongRight className="text-3xl" />
                </button>
              </div>
            </div>
            <ForgotPasswordModal
              isOpen={forgotPasswordModal}
              onClose={() => setForgotPasswordModal(false)}
            />
        </div>
    );
}