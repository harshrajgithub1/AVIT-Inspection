"use client";

import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import BusinessSignUp from "../../sign-up/business/page";
import API_URL from "@/app/services/apiConfig";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";

export default function Business({ logInModal, onClose, onOpenSignUp }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [businessSignUp, setBusinessSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [individualSignUp, setIndividualSignUp] = useState(false);



  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
  
    try {
  
      const response = await fetch(`${API_URL}/users/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
  
      const data = await response.json();
      
      
      if (!response.ok) {
        console.error("HTTP Status:", response.status, data);
        throw new Error(data.message || "Login failed");
      }
  
      
      if (data?.data?.access) {
        sessionStorage.setItem("access_token", data?.data?.access);
        toast.success("Login Successful");
        setTimeout(() => {
          onClose();
          router.push("/");
        }, 3000);
      } else {
        console.error("Access token missing in response:", data);
        throw new Error("Access token not received from API");
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Login failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <>
    <ToastContainer />
      <Modal
        open={logInModal}
        onClose={onClose}
        center
        classNames={{
          modal: "rounded-[20px]",
        }}
      >
        <div className="flex flex-col md:flex-row gap-3">
          <div className="hidden md:!inline-block">
            <Image
              src="/assets/img/Loginimg.png"
              alt="Frame 1171"
              width={280}
              height={483}
              className="rounded-[10px]"
            />
          </div>

          <div className="inline-block md:hidden">
            <Image
              src="/assets/img/mobileimg.png"
              alt="Frame 1171"
              width={280}
              height={483}
              className="rounded-[10px] w-full h-auto"
            /> 
          </div>

          <div className="px-6 md:px-20 py-6 md:py-10 bg-[url('/assets/img/Framecont.png')] bg-cover bg-center  rounded-[10px]">
            <div className="mb-6">
              <span className="font-bold text-[32px] text-white">Business Login</span>
              <p className="font-normal text-[20px] whitespace-nowrap overflow-x-auto text-white">
                Don’t have an account?{" "}
                <span className="underline cursor-pointer text-white"
                  onClick={() => {
                    setBusinessSignUp(true);
                  }}
                >Sign Up</span>
              </p>
            </div>
            <form  
            onSubmit={handleLogin}
            >
              <div className="mb-4">
                <label htmlFor="name">Username</label>
                <div>
                  <input
                    type="text"
                    id="name"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white bg-white/50 p-2 bg-opacity-80  shadow-[0px_1px_1px_0px_#00000040] "
                  required
                  />
                </div>
              </div>
              <div className="mb-8">
                <label htmlFor="name">Password</label>
                <div>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white bg-white/50 p-2 bg-opacity-80  shadow-[0px_1px_1px_0px_#00000040] "
                    required
                  />
                </div>
              </div>
              <button className="w-full rounded-[10px] bg-white border border-white shadow-[0px_2px_2px_0px_#00000040] px-5  font-medium text-[#625F5F] text-[20px]">
                Login
              </button>
            </form>
          </div>
        </div>
      </Modal>

      <BusinessSignUp
        businessSignUp={businessSignUp}
        onClose={() => setBusinessSignUp(false)}
      />
    </>
  );
}
