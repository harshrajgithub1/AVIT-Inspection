"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import EditProfile from "../../modal/EditProfile";
import ContactInfo from "../../modal/ContactInfo";
import { jwtDecode } from "jwt-decode";


export default function Profile({ type }) {
  const [editProfileModal, setEditProfileModal] = useState(false);
const [contactInfoModal, setContactInfoModal] = useState(false);
const [userName, setUserName] = useState("");
const [userPoints, setUserPoints] = useState(0);
const [profileImage, setProfileImage] = useState("");



useEffect(() => {
  const token = typeof window !== "undefined" ? sessionStorage.getItem("access_token") : null;

  if (token) {
    try {
      const decoded = jwtDecode(token);
     
      setUserName(decoded.first_name);
      setUserPoints(decoded.user_points);
      setProfileImage(decoded.profile_image);
    } catch (error) {
      console.error("Invalid token:", error);
    }
  }
}, []);




  const handleEditProfileModal = () => {
    setEditProfileModal(true);
  };

  const handleContactInfoModal = () => {
    setContactInfoModal(true);
  };


  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 mb-6 lg:mb-0">
      <div className="flex col-span-2 flex-col gap-10 px-3 md:px-6 py-4 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)] bg-white">
        <div className="flex gap-3 pl-2">
        {/* <Image
  src={profileImage || "/assets/img/Ellipse 1333.svg"} 
  alt="Profile Image"
  width={80}
  height={80}
  unoptimized={true}
  className="rounded-full object-cover"
/> */}
<div className="w-[80px] h-[80px] rounded-full overflow-hidden">
  <Image
    src={profileImage || "/assets/img/Ellipse 1333.svg"} 
    alt="Profile Image"
    width={80}
    height={80}
    unoptimized={true}
    className="object-cover"
  />
</div>
          <div className="flex flex-col gap-1">
            <p className="font-medium text-[18px] md:text-[28px] text-black">
              Hi, {userName} 👋
            </p>
           <span
              className="font-gotham-book text-[#625F5F] font-normal underline cursor-pointer"
              onClick={() => handleEditProfileModal()}
            >
              Edit Profile
            </span> 
          </div>
        </div>

        <div className="flex justify-between items-center gap-1 px-3 md:px-[26px] py-4 border border-[#89CFF0] rounded-[20px]">
          <div className="flex gap-2 items-center">
            {/* <Image
              src="/assets/img/GoldCoin.png"
              alt="Screenshot"
              width={24}
              height={24}
              // className="shadow-[0px_2px_1px_0px_rgba(0,0,0,0.25)] w-[26px] h-[26px] relative top-2"
              className="rounded-full object-cover"
            /> */}
<div className="w-[28px] h-[28px] overflow-hidden rounded-full">
  <Image
    src="/assets/img/GoldCoin.png"
    alt="Screenshot"
    width={28}
    height={28}
    className="object-cover"
  />
</div>
            <div className="flex flex-col gap-1">
              <p className="font-medium text-[18px] md:text-[28px] text-black">
                Recoins earned
              </p>
              <div className="font-gotham-book flex text-[#625F5F] font-normal underline cursor-pointer"
              onClick={() => window.open("https://store.recallearth.ae/", "_blank")}
              >
                Redeem now
                <Image
                  src="/assets/img/material-symbols_arrow-insert.svg"
                  alt="arrow"
                  width={18}
                  height={18}
                />
              </div>
            </div>
          </div>

          <p className="font-bold text-[18px] md:text-[24px] py-1 text-black">
          {userPoints ||120000}
          </p>
        </div>
      </div>

      <div className="px-3 md:px-6 py-6 rounded-[20px] bg-white shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)] hidden">
        {type === "individual" ? (
          // Individual Dashboard
          <form
            action="#"
            className="flex flex-col gap-4 rounded-[20px] flex-grow"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-[45px]">
              <div className="flex flex-col">
                <label
                  htmlFor="first-name"
                  className="font-medium text-black text-[12px]"
                >
                  First Name
                </label>
                <input
                  type="text"
                  id="first-name"
                  placeholder="John"
                  className="w-full text-black outline-none rounded-[5px] border border-[#DADADA] bg-white bg-opacity-80 shadow-md px-3 py-2"
                />
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="last-name"
                  className="font-medium text-black text-[12px]"
                >
                  Last Name
                </label>
                <input
                  type="text"
                  id="last-name"
                  placeholder="Doe"
                  className="w-full text-black outline-none rounded-[5px] border border-[#DADADA] bg-white bg-opacity-80 shadow-md px-3 py-2"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="number"
                className="font-medium text-black text-[12px]"
              >
                Phone
              </label>
              <input
                type="number"
                id="number"
                placeholder="+971 99999 99999"
                className="w-full text-black outline-none rounded-[5px] border border-[#DADADA] bg-white bg-opacity-80 shadow-md px-3 py-2"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="font-medium text-black text-[12px]"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="info@recallearth.ae"
                className="w-full text-black outline-none rounded-[5px] border border-[#DADADA] bg-white bg-opacity-80 shadow-md px-3 py-2"
              />
            </div>
          </form>
        ) : type === "business" ? (
          // Business Dashboard
          <div className="px-6 py-5 rounded-[20px] bg-[#F8F8F8] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)]">
            <div className="flex gap-2">
              <Image
                src="/assets/img/Vectorpick.svg"
                alt="Vectorpick"
                width={28}
                height={28}
              />
              <span className="font-medium text-[20px] text-black whitespace-nowrap">
                Next Pickup Scheduled
              </span>
            </div>
            <div className="flex flex-col gap-3 justify-center items-center px-2 py-6">
              <div className="flex gap-3">
                <Image
                  src="/assets/img/mdi_calendar.svg"
                  alt="mdi_calendar"
                  width={32}
                  height={32}
                />
                <span className="font-medium text-[24px] text-black whitespace-nowrap">
                  12/11/2025, Monday
                </span>
              </div>
              <div>
                <button className="font-normal text-black underline"
                 onClick={() => handleContactInfoModal()}
                >
                  Request Pickup
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <EditProfile
        editProfileModal={editProfileModal}
        onClose={() => setEditProfileModal(false)}
      />
      <ContactInfo
      contactInfoModal={contactInfoModal}
      onClose={() => setContactInfoModal(false)}
      />
    </div>
  );
}
