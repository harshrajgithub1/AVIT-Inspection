"use client";
import { useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import API_URL from "@/app/services/apiConfig";

export default function ContactCorporate({ contactCorporateModal, onClose }) {
 
    const [formData, setFormData] = useState({
        first_name: "",
      last_name: "",
      business_name:"",
      membership:"",
      phone: "",
      email: "",
     
      });


      const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
      };
    

      const handleSubmit = async (e) => {
        e.preventDefault();
    
        const payload = {
          name: `${formData.first_name} ${formData.last_name}`,
          business_name:formData.business_name,
          membership:formData.membership,
          phone: formData.phone,
          email: formData.email,
        
          secret: "qwertypoiu@123!M",
        };
    
        try {
          const response = await fetch(`${API_URL}/report/contact/`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              // Add token here if required
            },
            body: JSON.stringify(payload),
          });
    
          const data = await response.json();
    
          if (response.ok) {
            toast.success("Your message has been sent!");
            setFormData({
                first_name: "",
                last_name: "",
                business_name:"",
                membership:"",
                phone: "",
                email: "",
            });
            onClose(); 
          } else {
            toast.error(data.message || "Something went wrong!");
          }
        } catch (error) {
          console.error("Error sending message:", error);
          toast.error("An error occurred. Please try again!");
        }
      };


  return (
    <>
      <Modal
        open={contactCorporateModal}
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
        <div className="flex gap-5">
        <div className="hidden md:!inline-block w-[400px]">
  <Image
    src="/assets/img/Contactcorporate.png"
    alt="Contactcorporate"
    width={400}
    height={705}
    className="h-full w-full rounded-[10px] object-cover"
  />
</div>
          <div className="flex flex-col gap-5 max-w-[836px] px-[20px] pt-5 pb-10 bg-[url('/assets/img/Framecont.png')] bg-cover bg-center  rounded-[20px]">
            <div className="flex flex-col gap-3">
              <span className="text-white font-bold text-[36px]">
                Contact Us
              </span>
              <p className="font-medium text-[20px] text-white whitespace-nowrap overflow-x-auto">
                Reach out to Join Recall Revolution
              </p>
            </div>

            <div>
              <form 
             
              className=" flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 grid-cols-1 gap-10">
                  <div className="flex flex-col gap-3">
                    <label
                      htmlFor="first-name"
                      className="font-medium text-white"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      id="first_name"
                      value={formData.first_name}
                      onChange={handleChange}
                      className="font-gotham-book w-full text-black self-stretch outline-none rounded-[5px] border border-white bg-[#FFFFFF4D] shadow-[0px_1px_1px_0px_#00000040]  bg-opacity-80 shadow-inset px-3 py-2"
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <label
                      htmlFor="last-name"
                      className="font-medium text-white"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="last_name"
                    value={formData.last_name}
  onChange={handleChange}
                      className="font-gotham-book w-full text-black outline-none rounded-[5px] bg-[#FFFFFF4D] shadow-[0px_1px_1px_0px_#00000040] border border-white  bg-opacity-80  px-3 py-2"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="business" className="font-medium text-white">
                    Business Name
                  </label>
                  <input
                    type="name"
                    id="business_name"
                    value={formData.business_name}
  onChange={handleChange}
                    className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white  bg-opacity-80 bg-[#FFFFFF4D] shadow-[0px_1px_1px_0px_#00000040] px-3 py-2"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="business" className="font-medium text-white">
                    Membership Tier
                  </label>
                  <input
                    type="name"
                    id="membership"
                    value={formData.membership}
  onChange={handleChange}
                    className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white  bg-opacity-80 bg-[#FFFFFF4D] shadow-[0px_1px_1px_0px_#00000040] px-3 py-2"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="number" className="font-medium text-white">
                    Phone
                  </label>
                  <input
                    type="number"
                    id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                    className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white  bg-opacity-80 bg-[#FFFFFF4D] shadow-[0px_1px_1px_0px_#00000040] px-3 py-2"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="email" className="font-medium text-white">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white  bg-opacity-80 bg-[#FFFFFF4D] shadow-[0px_1px_1px_0px_#00000040] px-3 py-2"
                  />
                </div>
              </form>
            </div>

            <div>
              <button 
              onClick={handleSubmit}
              className="w-full h-12 font-medium text-[#625F5F] text-[20px] rounded-[10px] bg-white shadow-md mt-2">
                Submit
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
