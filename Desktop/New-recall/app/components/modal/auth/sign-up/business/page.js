"use client";

import Image from "next/image";
import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import API_URL from "@/app/services/apiConfig";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { useState } from "react";

export default function BusinessSignUp({ businessSignUp, onClose }) {

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    address: "",
    email: "",
    password: "",
    password2: "",
    is_business: true,
  });

 

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/users/register/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      console.log("result:-", result);
      if (response.ok) {
        setSuccess(result?.data?.message);
        toast.success(result?.data?.message);
        setFormData({
          first_name: "",
          last_name: "",
          phone_number: "",
          address: "",
          email: "",
          password: "",
          password2: "",
          is_individual: true,
        });
      } else {
        const errorMessage =
          result.errors?.message || result.message || "Something went wrong.";
        setError(errorMessage);
        toast.error(errorMessage);
      }
    } catch (error) {
      setError("Network error. Please try again.");
    }

    setLoading(false);
  };


  return (
    <>
     <ToastContainer />
      <Modal
        open={businessSignUp}
        onClose={onClose}
        center
        classNames={{
          modal: "rounded-[20px]",
        }}
        styles={{
          modal: {
            maxWidth: "1100px", 
          },
        }}
      >
        <div className="flex flex-col md:flex-row  gap-5">
          <div className="hidden md:!inline-block w-[440px]">
            <Image
              src="/assets/img/Signupimg.png"
              alt="Frame 117"
              width={440}
              height={802}
              className="h-full w-[440px] rounded-[10px] object-cover"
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

          <div className="px-6 md:px-20 py-6 md:py-10 pt-5 rounded-[20px] bg-[url('/assets/img/Framecont.png')] bg-cover bg-center bg-opacity-90 p-10 flex flex-col">
            <div className="mb-3">
              <span className="block font-bold text-[32px] text-white">
                Business Sign Up
              </span>
              <p className="font-medium text-white whitespace-nowrap overflow-x-auto">
                Already have an account?
                <span className="underline text-white">Login</span>
              </p>
            </div>

            <form
               onSubmit={handleSubmit}
              className="flex flex-col gap-4 rounded-[20px] flex-grow"
            >
              <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
                <div className="flex flex-col gap-3">
                  <label
                    htmlFor="first-name"
                    className="font-medium text-white "
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="first-name"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    className="font-gotham-book w-full text-black self-stretch outline-none rounded-[5px] border border-white bg-white/50 p-2 bg-opacity-80 shadow-md px-3 py-2"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="last-name" className="font-medium text-white">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="last-name"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white bg-white/50 p-2 bg-opacity-80 shadow-md px-3 py-2"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <label htmlFor="number" className="font-medium text-white">
                  Phone
                </label>
                <input
                  type="number"
                  id="number"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white bg-white/50 p-2 bg-opacity-80 shadow-md px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label htmlFor="email" className="font-medium text-white">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                value={formData.email}
                onChange={handleChange}
                  className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white bg-white/50 p-2 bg-opacity-80 shadow-md px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label htmlFor="email" className="font-medium text-white">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                value={formData.password}
                onChange={handleChange}
                  className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white bg-white/50 p-2 bg-opacity-80 shadow-md px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label htmlFor="email" className="font-medium text-white">
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password2"
                  value={formData.password2}
                  onChange={handleChange}
                  className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white bg-white/50 p-2 bg-opacity-80 shadow-md px-3 py-2"
                />
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}
            {success && <p className="text-green-500 text-sm">{success}</p>}


              <button 
              className="w-full h-12 font-medium text-[#625F5F] text-[20px] rounded-[10px] bg-white shadow-md mt-2"
              disabled={loading}
              >
                 {loading ? "Signing Up..." : "Sign Up"}
              </button>
              <p>
                By joining you agree to our <b>Terms of Use</b> and{" "}
                <b>Privacy Policy</b>
              </p>
            </form>
          </div>
        </div>
      </Modal>

      
    </>
  );
}
