import { useState, useEffect } from "react"
import { IoClose } from "react-icons/io5"
import { HiOutlineArrowLongRight } from "react-icons/hi2";
import Image from "next/image";
import axios from "axios";  
import { useRouter } from "next/router";

export default function ChangePasswordModal({ isOpen, onClose }) {

      const router = useRouter();
      const [currentPassword, setCurrentPassword] = useState("")
      const [currentPasswordFocused, setCurrentPasswordFocused] = useState(false)
      const [currentPasswordError, setCurrentPasswordError] = useState(false)  
      const [currentPasswordNotMatchError, setCurrentPasswordNotMatchError] = useState(false) 

      const [password, setPassword] = useState("")
      const [passwordFocused, setPasswordFocused] = useState(false)
      const [passwordError, setPasswordError] = useState(false)
    
      const [confirmPassword, setConfirmPassword] = useState("")
      const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false)
      const [confirmPasswordError, setConfirmPasswordError] = useState(false)
      const [newPasswordMatchError, setNewPasswordMatchError] = useState(false)
      const [confirmPasswordNotMatchError, setConfirmPasswordNotMatchError] = useState(false)

      const [userId, setUserId] = useState("");

      useEffect(() => {
        if(typeof window !== "undefined") {
          const id = localStorage.getItem('customer_id');
          setUserId(id);
        }
      }, []);
      
      const resetForm = () => {

      setCurrentPassword("");
      setPassword("");
      setConfirmPassword("");

      setCurrentPasswordNotMatchError(false);   
      setCurrentPasswordError(false);
      setPasswordError(false);
      setConfirmPasswordError(false);

      setNewPasswordMatchError(false);
      setConfirmPasswordNotMatchError(false);

      setCurrentPasswordFocused(false);
      setPasswordFocused(false);
      setConfirmPasswordFocused(false);
    };

      useEffect(() => {
        if (!isOpen) {
            resetForm();
        }
    }, [isOpen]);
    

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

  if (!isOpen) return null;

  
  const handleCurrentPasswordBlur = () => {
    setCurrentPasswordFocused(false)
    if (!currentPassword) setCurrentPasswordError(true)
    else setCurrentPasswordError(false)
  }

  const handlePasswordBlur = () => {
    setPasswordFocused(false)
    if (!password) setPasswordError(true)
    else setPasswordError(false)
  }

  const handleConfirmPasswordBlur = () => {
    setConfirmPasswordFocused(false)
    if (!confirmPassword) setConfirmPasswordError(true)
    else setConfirmPasswordError(false)
  }



    const handleChangePassword = async(id) => {
      let isValid = true;
      if (!currentPassword.trim()) {setCurrentPasswordError(true); isValid = false;}
      if (!password.trim()) {setPasswordError(true); isValid = false;}
      if (!confirmPassword.trim()) {setConfirmPasswordError(true); isValid = false;}

      if (password.trim() && confirmPassword.trim() && password !== confirmPassword) {
        setConfirmPasswordNotMatchError(true)
        isValid = false
      } else {
        setConfirmPasswordNotMatchError(false)
      }

      if (currentPassword.trim() && password.trim() && currentPassword === password) {
        setNewPasswordMatchError(true)
        isValid = false
      } else {
        setNewPasswordMatchError(false)
      }

      if (!isValid) return;

    try{
      const res = await axios.put(`http://localhost:8000/backend/customer/${id}`, {
        currentPassword,
        password: password,
        updated_by: userId
      },{
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      alert("Password Updated successfully");
      onClose();
      localStorage.removeItem("token");
      localStorage.removeItem("customer_id");
      router.push("/account-login");
      console.log("UPDATED DATA:", res.data.data);
    }catch(err){
      console.log("Error updating user data:", err.response);
      if(err.response?.status === 401){
        setCurrentPasswordNotMatchError(true)
      }
    }
  }


  return (
    <div className="fixed inset-0 z-1000 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="relative w-full h-[calc(100vh-4rem)] max-w-[450px] bg-white p-8 shadow-xl overflow-y-auto">
        <div className="flex items-center justify-between mt-2 mb-6">
          <div className="relative w-[151px] h-10">
            <Image fill className="object-cover" src="/login-image.svg" alt="login-image" />
          </div>
          <button onClick={onClose} className="p-2 border border-black hover:border-gray-500 transition-colors">
            <IoClose className="text-2xl" />
          </button>
        </div>

        <h2 className="text-3xl font-extrabold mt-[15px] uppercase tracking-wider">CHANGE PASSWORD</h2>

        <div
          className="relative mt-8"
          style={{
            border: "1px solid",
            borderColor: currentPasswordError ? "#000" : currentPasswordFocused ? "black" : "#000",
            borderBottom: currentPasswordError ? "2px solid red" : "1px solid " + (currentPasswordFocused ? "black" : "#000"),
          }}
        >
          <label
            className="absolute left-4 transition-all duration-200 pointer-events-none bg-white px-1 text-gray-500"
            style={{
              top: currentPasswordFocused || (currentPassword && !currentPasswordError) ? "-10px" : "50%",
              transform: currentPasswordFocused || (currentPassword && !currentPasswordError) ? "translateY(0)" : "translateY(-50%)",
              fontSize: currentPasswordFocused || (currentPassword && !currentPasswordError) ? "11px" : "14px",
              letterSpacing: "0.05em",
            }}
          >
            CURRENT PASSWORD *
          </label>

          <div className="flex items-center px-4 py-3.5">
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              onFocus={() => { setCurrentPasswordFocused(true); setCurrentPasswordError(false);  }}
              onBlur={handleCurrentPasswordBlur}
              className="flex-1 outline-none bg-transparent text-sm w-full"
            />
            {currentPasswordError && (
              <IoClose className="text-red-500 text-xl shrink-0" />
            )}
          </div>
        </div>
        {currentPasswordError && (
          <p className="text-red-500 text-xs mt-2 font-semibold">Please enter a value</p>
        )}
        {currentPasswordNotMatchError && (
          <p className="text-red-500 text-xs mt-2 font-semibold">Enter correct password</p>
        )}
        
        {/* new passowrd */}

        <div
          className="relative mt-8"
          style={{
            border: "1px solid",
            borderColor: passwordError ? "#000" : passwordFocused ? "black" : "#000",
            borderBottom: passwordError ? "2px solid red" : "1px solid " + (passwordFocused ? "black" : "#000"),
          }}
        >
          <label
            className="absolute left-4 transition-all duration-200 pointer-events-none bg-white px-1 text-gray-500"
            style={{
              top: passwordFocused || (password && !passwordError) ? "-10px" : "50%",
              transform: passwordFocused || (password && !passwordError) ? "translateY(0)" : "translateY(-50%)",
              fontSize: passwordFocused || (password && !passwordError) ? "11px" : "14px",
              letterSpacing: "0.05em",
            }}
          >
           NEW PASSWORD *
          </label>

          <div className="flex items-center px-4 py-3.5">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => { setPasswordFocused(true); setPasswordError(false) }}
              onBlur={handlePasswordBlur}
              className="flex-1 outline-none bg-transparent text-sm w-full"
            />
            {passwordError && (
              <IoClose className="text-red-500 text-xl shrink-0" />
            )}
          </div>
        </div>
        {passwordError && (
          <p className="text-red-500 text-xs mt-2 font-semibold">Please enter a value</p>
        )}
        {newPasswordMatchError && (
          <p className="text-red-500 text-xs mt-2 font-semibold">New Password should be different</p>
        )}

        <div
          className="relative mt-8"
          style={{
            border: "1px solid",
            borderColor: confirmPasswordError ? "#000" : confirmPasswordFocused ? "black" : "#000",
            borderBottom: confirmPasswordError ? "2px solid red" : "1px solid " + (confirmPasswordFocused ? "black" : "#000"),
          }}
        >
          <label
            className="absolute left-4 transition-all duration-200 pointer-events-none bg-white px-1 text-gray-500"
            style={{
              top: confirmPasswordFocused || (confirmPassword && !confirmPasswordError) ? "-10px" : "50%",
              transform: confirmPasswordFocused || (confirmPassword && !confirmPasswordError) ? "translateY(0)" : "translateY(-50%)",
              fontSize: confirmPasswordFocused || (confirmPassword && !confirmPasswordError) ? "11px" : "14px",
              letterSpacing: "0.05em",
            }}
          >
            CONFIRM PASSWORD *
          </label>

          <div className="flex items-center px-4 py-3.5">
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onFocus={() => { setConfirmPasswordFocused(true); setConfirmPasswordError(false) }}
              onBlur={handleConfirmPasswordBlur}
              className="flex-1 outline-none bg-transparent text-sm w-full"
            />
            {confirmPasswordError && (
              <IoClose className="text-red-500 text-xl shrink-0" />
            )}

          </div>
        </div>
        {confirmPasswordError && (
          <p className="text-red-500 text-xs mt-2 font-semibold">Please enter a value</p>
        )}
        
        {confirmPasswordNotMatchError && (
          <p className="text-red-500 text-xs mt-2 font-semibold">Confirm Password Not Match</p>
        )}

        <button 
          type="button" 
          onClick={() => handleChangePassword(userId)}
          className="relative z-0 flex w-full items-center justify-between 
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
          <span className="font-bold text-sm uppercase tracking-widest ">update password</span>
          <HiOutlineArrowLongRight className="text-3xl" />
        </button>

        <button 
          type="button" 
          onClick={onClose}
          className="relative z-0 flex w-full items-center justify-between border border-black  
          bg-white mt-5 px-4 py-3 text-black cursor-pointer transition-colors duration-300 hover:text-gray-500">
          <span className="font-bold text-sm uppercase tracking-widest ">CANCEL</span>
          <HiOutlineArrowLongRight className="text-3xl" />
        </button>
      </div>
    </div>
  )
}
