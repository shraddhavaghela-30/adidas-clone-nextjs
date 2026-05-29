import { useState, useEffect } from "react"
import { IoClose } from "react-icons/io5"
import { HiOutlineArrowLongRight } from "react-icons/hi2";
import Image from "next/image";
import axios from "axios";

export default function EditProfileModal({ isOpen, onClose }) {

  const [username, setUsername] = useState("")
  const [usernameFocused, setUsernameFocused] = useState(false)
  const [usernameError, setUsernameError] = useState(false)
  
  const [email, setEmail] = useState("")
  const [emailFocused, setEmailFocused] = useState(false)
  const [emailError, setEmailError] = useState(false)

  const [phone, setPhone] = useState("")
  const [phoneFocused, setPhoneFocused] = useState(false)
  const [phoneError, setPhoneError] = useState(false)

  const [city, setCity] = useState("")
  const [cityFocused, setCityFocused] = useState(false)
  const [cityError, setCityError] = useState(false)

  const [state, setState] = useState("")
  const [stateFocused, setStateFocused] = useState(false)
  const [stateError, setStateError] = useState(false)

  const [address, setAddress] = useState("")
  const [addressFocused, setAddressFocused] = useState(false)
  const [addressError, setAddressError] = useState(false)

  const [userId, setUserId] = useState("");

  const getEditData = async(id) => {
    try{
       const res = await axios.get(`http://localhost:8000/backend/customer/${id}`);
       setUsername(res.data.data.name);
       setEmail(res.data.data.email);
       setPhone(res.data.data.mobile_no);
       setCity(res.data.data.city);
       setState(res.data.data.state);
       setAddress(res.data.data.address);
       console.log("DATA:", res.data.data);
    }catch(err){
      console.log("Error fetching user data:", err.response);
    }
  };

  useEffect(() => {
    if(typeof window !== "undefined"){
      
      const id = window.localStorage.getItem("customer_id");
      console.log("LOCAL STORAGE ID:", id);
      setUserId(id);
    }
  }, []);

  useEffect(() => {
    if(userId){
      getEditData(userId);
    }
  }, [userId]);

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

  const handleUsernameBlur = () => {
    setUsernameFocused(false)
    if (!username) setUsernameError(true)
    else setUsernameError(false)
  }

  const handleEmailBlur = () => {
    setEmailFocused(false)
    if (!email) setEmailError(true)
    else setEmailError(false)
  }

  const handlePhoneBlur = () => {
    setPhoneFocused(false)
    if (!phone) setPhoneError(true)
    else setPhoneError(false)
  }

  const handleCityBlur = () => {
    setCityFocused(false)
    if (!city) setCityError(true)
    else setCityError(false)
  }

  const handleStateBlur = () => {
    setStateFocused(false)
    if (!state) setStateError(true)
    else setStateError(false)
  }

  const handleAddressBlur = () => {
    setAddressFocused(false)
    if (!address) setAddressError(true)
    else setAddressError(false)
  }

  const handleUpdate = async(id) => {
    try{
      const res = await axios.put(`http://localhost:8000/backend/customer/${id}`, {
        name: username,
        email: email,
        mobile_no: phone,
        city: city,
        state: state,
        address: address,
        update_by: userId
      },{
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      alert("Details Updated successfully");
      onClose();
      console.log("UPDATED DATA:", res.data.data);
    }catch(err){
      console.log("Error updating user data:", err.response.data);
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

        <h2 className="text-3xl font-extrabold mt-[15px] uppercase tracking-wider">EDIT YOUR DETAILS</h2>

        <div
          className="relative mt-8"
          style={{
            border: "1px solid",
            borderColor: usernameError ? "#000" : usernameFocused ? "black" : "#000",
            borderBottom: usernameError ? "2px solid red" : "1px solid " + (usernameFocused ? "black" : "#000"),
          }}
        >
          <label
            className="absolute left-4 transition-all duration-200 pointer-events-none bg-white px-1 text-gray-500"
            style={{
              top: usernameFocused || (username && !usernameError) ? "-10px" : "50%",
              transform: usernameFocused || (username && !usernameError) ? "translateY(0)" : "translateY(-50%)",
              fontSize: usernameFocused || (username && !usernameError) ? "11px" : "14px",
              letterSpacing: "0.05em",
            }}
          >
            USERNAME *
          </label>

          <div className="flex items-center px-4 py-3.5">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onFocus={() => { setUsernameFocused(true); setUsernameError(false) }}
              onBlur={handleUsernameBlur}
              className="flex-1 outline-none bg-transparent text-sm w-full"
            />
            {usernameError && (
              <IoClose className="text-red-500 text-xl shrink-0" />
            )}
          </div>
        </div>
        {usernameError && (
          <p className="text-red-500 text-xs mt-2 font-semibold">Please enter a value</p>
        )}

        <div
          className="relative mt-8"
          style={{
            border: "1px solid",
            borderColor: emailError ? "#000" : emailFocused ? "black" : "#000",
            borderBottom: emailError ? "2px solid red" : "1px solid " + (emailFocused ? "black" : "#000"),
          }}
        >
          <label
            className="absolute left-4 transition-all duration-200 pointer-events-none bg-white px-1 text-gray-500"
            style={{
              top: emailFocused || (email && !emailError) ? "-10px" : "50%",
              transform: emailFocused || (email && !emailError) ? "translateY(0)" : "translateY(-50%)",
              fontSize: emailFocused || (email && !emailError) ? "11px" : "14px",
              letterSpacing: "0.05em",
            }}
          >
            EMAIL ADDRESS *
          </label>

          <div className="flex items-center px-4 py-3.5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => { setEmailFocused(true); setEmailError(false) }}
              onBlur={handleEmailBlur}
              className="flex-1 outline-none bg-transparent text-sm w-full"
            />
            {emailError && (
              <IoClose className="text-red-500 text-xl shrink-0" />
            )}
          </div>
        </div>
        {emailError && (
          <p className="text-red-500 text-xs mt-2 font-semibold">Please enter a value</p>
        )}

        <div
          className="relative mt-8"
          style={{
            border: "1px solid",
            borderColor: phoneError ? "#000" : phoneFocused ? "black" : "#000",
            borderBottom: phoneError ? "2px solid red" : "1px solid " + (phoneFocused ? "black" : "#000"),
          }}
        >
          <label
            className="absolute left-4 transition-all duration-200 pointer-events-none bg-white px-1 text-gray-500"
            style={{
              top: phoneFocused || (phone && !phoneError) ? "-10px" : "50%",
              transform: phoneFocused || (phone && !phoneError) ? "translateY(0)" : "translateY(-50%)",
              fontSize: phoneFocused || (phone && !phoneError) ? "11px" : "14px",
              letterSpacing: "0.05em",
            }}
          >
            PHONE NUMBER *
          </label>

          <div className="flex items-center px-4 py-3.5">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onFocus={() => { setPhoneFocused(true); setPhoneError(false) }}
              onBlur={handlePhoneBlur}
              className="flex-1 outline-none bg-transparent text-sm w-full"
            />
            {phoneError && (
              <IoClose className="text-red-500 text-xl shrink-0" />
            )}
          </div>
        </div>
        {phoneError && (
          <p className="text-red-500 text-xs mt-2 font-semibold">Please enter a value</p>
        )}

        <div
          className="relative mt-8"
          style={{
            border: "1px solid",
            borderColor: cityError ? "#000" : cityFocused ? "black" : "#000",
            borderBottom: cityError ? "2px solid red" : "1px solid " + (cityFocused ? "black" : "#000"),
          }}
        >
          <label
            className="absolute left-4 transition-all duration-200 pointer-events-none bg-white px-1 text-gray-500"
            style={{
              top: cityFocused || (city && !cityError) ? "-10px" : "50%",
              transform: cityFocused || (city && !cityError) ? "translateY(0)" : "translateY(-50%)",
              fontSize: cityFocused || (city && !cityError) ? "11px" : "14px",
              letterSpacing: "0.05em",
            }}
          >
            CITY *
          </label>

          <div className="flex items-center px-4 py-3.5">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onFocus={() => { setCityFocused(true); setCityError(false) }}
              onBlur={handleCityBlur}
              className="flex-1 outline-none bg-transparent text-sm w-full"
            />
            {cityError && (
              <IoClose className="text-red-500 text-xl shrink-0" />
            )}
          </div>
        </div>
        {cityError && (
          <p className="text-red-500 text-xs mt-2 font-semibold">Please enter a value</p>
        )}

        <div
          className="relative mt-8"
          style={{
            border: "1px solid",
            borderColor: stateError ? "#000" : stateFocused ? "black" : "#000",
            borderBottom: stateError ? "2px solid red" : "1px solid " + (stateFocused ? "black" : "#000"),
          }}
        >
          <label
            className="absolute left-4 transition-all duration-200 pointer-events-none bg-white px-1 text-gray-500"
            style={{
              top: stateFocused || (state && !stateError) ? "-10px" : "50%",
              transform: stateFocused || (state && !stateError) ? "translateY(0)" : "translateY(-50%)",
              fontSize: stateFocused || (state && !stateError) ? "11px" : "14px",
              letterSpacing: "0.05em",
            }}
          >
            STATE *
          </label>

          <div className="flex items-center px-4 py-3.5">
            <input
              type="text"
              value={state}
              onChange={(e) => setState(e.target.value)}
              onFocus={() => { setStateFocused(true); setStateError(false) }}
              onBlur={handleStateBlur}
              className="flex-1 outline-none bg-transparent text-sm w-full"
            />
            {stateError && (
              <IoClose className="text-red-500 text-xl shrink-0" />
            )}
          </div>
        </div>
        {stateError && (
          <p className="text-red-500 text-xs mt-2 font-semibold">Please enter a value</p>
        )}

        <div
          className="relative mt-8"
          style={{
            border: "1px solid",
            borderColor: addressError ? "#000" : addressFocused ? "black" : "#000",
            borderBottom: addressError ? "2px solid red" : "1px solid " + (addressFocused ? "black" : "#000"),
          }}
        >
          <label
            className="absolute left-4 transition-all duration-200 pointer-events-none bg-white px-1 text-gray-500"
            style={{
              top: addressFocused || (address && !addressError) ? "-10px" : "50%",
              transform: addressFocused || (address && !addressError) ? "translateY(0)" : "translateY(-50%)",
              fontSize: addressFocused || (address && !addressError) ? "11px" : "14px",
              letterSpacing: "0.05em",
            }}
          >
            ADDRESS *
          </label>

          <div className="flex items-center px-4 py-3.5">
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              onFocus={() => { setAddressFocused(true); setAddressError(false) }}
              onBlur={handleAddressBlur}
              className="flex-1 outline-none bg-transparent text-sm w-full"
            />
            {addressError && (
              <IoClose className="text-red-500 text-xl shrink-0" />
            )}
          </div>
        </div>
        {addressError && (
          <p className="text-red-500 text-xs mt-2 font-semibold">Please enter a value</p>
        )}
        <button 
          type="button" 
          onClick={() => handleUpdate(userId)}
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
          <span className="font-bold text-sm uppercase tracking-widest ">update details</span>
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
