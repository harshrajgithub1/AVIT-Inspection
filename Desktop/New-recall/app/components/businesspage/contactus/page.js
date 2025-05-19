"use client";
import Image from "next/image";
import { useState } from "react";
import API_URL from "@/app/services/apiConfig";

export default function Contact() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    business_name: "",
    phone: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/report/contact/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Add token here if required
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Your message has been sent!");
        setFormData({
          first_name: "",
          last_name: "",
          business_name: "",
          phone: "",
          email: "",
        });
      } else {
        toast.error(data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("An error occurred. Please try again!");
    }
  };


  return (
    <div className="container_custom mx-auto bg-white">
      <div className="row border rounded-2xl p-3">
        <div className="col-xl-3">
          <div className="hidden min-[1199px]:contents h-full ">
            <Image src="/assets/img/Frame Contact.png" alt="Frame Contact" width={388} height={653} className="h-full min-h-[600px]  w-auto rounded-[10px] object-cover" />
          </div>
        </div>

        <div className="col-xl-9 min-[1199px]:pl-5">
          <div className="flex flex-col gap-6 px-10 lg:px-[100px] xl:px-[150px] pt-10 pb-[40px] w-full h-full  bg-[url('/assets/img/Framecont.png')] bg-cover bg-center bg-no-repeat rounded-[20px]">
            <div className="flex flex-col gap-3 ">
              <span className="font-bold text-[1.75rem] md:text-[2.25] text-white">Contact Us</span>
              <p className="font-medium text-[1.125rem] md:text-[1.25rem] text-white">
                Reach out to join Recall Revolution
              </p>
            </div>

            <form action="#" onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[20px]  flex-grow">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label htmlFor="first-name" className="font-medium text-white pb-3" >First Name</label>
                  <input type="text" id="first_name" className="w-full  max-h-10 text-black self-stretch outline-none rounded-[5px] border border-white bg-white/30 bg-opacity-80 shadow-md px-3 py-2"
                    value={formData.first_name}
                    onChange={handleChange}
                  />
                </div>

                <div className="flex flex-col">
                  <label htmlFor="last-name" className="font-medium text-white pb-3" >Last Name</label>
                  <input type="text" id="last_name" className=" max-h-10 text-black outline-none rounded-[5px] border border-white bg-white/30 bg-opacity-80 shadow-md px-3 py-2"
                    value={formData.last_name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <label htmlFor="email" className="font-medium text-white pb-3"> Business Name </label>
                <input type="text" id="business_name" className="w-full text-black outline-none rounded-[5px] border border-white bg-white/30 bg-opacity-80 shadow-md px-3 py-2"

                  value={formData.business_name}
                  onChange={handleChange} />
              </div>

              <div className="flex flex-col">
                <label htmlFor="number" className="font-medium text-white pb-3"> Phone </label>
                <input type="number" id="phone" className="w-full text-black outline-none rounded-[5px] border border-white bg-white/30 bg-opacity-80 shadow-md px-3 py-2"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="email" className="font-medium text-white pb-3"> Email </label>
                <input type="email" id="email" className="w-full text-black outline-none rounded-[5px] border border-white bg-white/30 bg-opacity-80 shadow-md px-3 py-2"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="w-full h-12 font-medium text-[#625F5F] text-[1.25rem] rounded-[10px] bg-white shadow-md mt-6"> Submit </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
