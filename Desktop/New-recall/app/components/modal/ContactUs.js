"use client";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import Image from "next/image";
import { useState } from "react";
import API_URL from "@/app/services/apiConfig";

export default function ContactUs({ contactModal, onClose }) {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: `${formData.first_name} ${formData.last_name}`,
      phone: formData.phone,
      email: formData.email,
      message: formData.message,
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
          phone: "",
          email: "",
          message: "",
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
        open={contactModal}
        onClose={onClose}
        center
        classNames={{
          modal: "rounded-[20px]",
        }} 
        styles={{
          modal: {
            maxWidth: "1100px", 
            margin: "0px",
          },
        }}
      >
        <div className="flex flex-col md:flex-row gap-5">
          <div className="hidden md:!inline-block w-[400px]">
            <Image
              src="/assets/img/Frame Contact.png"
              alt="Frame Contact"
              width={400}
              height={640}
              className="h-full rounded-[10px] object-cover"
            />
          </div>

          <div className="inline-block md:hidden">
            <Image
              src="/assets/img/mobileimg.png"
              alt="Frame 1171"
              width={150}
              height={200}
              className="rounded-[10px] w-full h-auto"
            />
          </div>

          <div className="px-6 md:px-20 py-6 md:py-10 pt-5 rounded-[20px] bg-[url('/assets/img/Framecont.png')] bg-cover bg-center bg-opacity-90 p-10 flex flex-col">
            <div className="mb-3">
              <span className="block font-bold sm:text-[2rem] text-white">
                Contact Us
              </span>
              <p className="font-medium text-white whitespace-nowrap overflow-x-auto">
                Reach out to join Recall Revolution
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 rounded-[20px] flex-grow"
            >
              <div className="grid sm:grid-cols-2 grid-cols-1 gap-10">
                <div className="flex flex-col  gap-3">
                  <label
                    htmlFor="first_name"
                    className="font-medium text-white"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    className="font-gotham-book w-full text-black self-stretch outline-none rounded-[5px] border border-white bg-[#FFFFFF4D] shadow-[0px_1px_1px_0px_#00000040] bg-opacity-80  px-3 py-2"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="last_name" className="font-medium text-white">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white bg-[#FFFFFF4D] shadow-[0px_1px_1px_0px_#00000040] bg-opacity-80  px-3 py-2"
                  />
                </div>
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
                  className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white bg-[#FFFFFF4D] shadow-[0px_1px_1px_0px_#00000040] bg-opacity-80 px-3 py-2"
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
                  className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white bg-[#FFFFFF4D] shadow-[0px_1px_1px_0px_#00000040] bg-opacity-80  px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label htmlFor="message" className="font-medium text-white">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-white bg-[#FFFFFF4D] shadow-[0px_1px_1px_0px_#00000040] bg-opacity-80 px-3 py-2 h-24 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 font-medium text-[#625F5F] sm:text-[1.25rem] rounded-[10px] bg-white shadow-md mt-2"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </Modal>
    </>
  );
}
