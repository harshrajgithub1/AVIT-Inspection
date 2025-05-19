"use client";

import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";

export default function EditProfile({ editProfileModal, onClose }) {
  const fileInputRef = useRef(null);
  const [profileData, setProfileData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    email: "",
    profile_image: "/assets/img/Ellipse 1333.svg",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updateSuccess, setUpdateSuccess] = useState(false);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const accessToken = sessionStorage.getItem("access_token");

        if (!accessToken) {
          setError("Access token not found in session storage.");
          setLoading(false);
          return;
        }

        const response = await fetch(
          "https://api.recallearth.ae/api/users/profile/get_user_total_points/",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        if (data.status === "success" && data.data && data.data.user) {
          setProfileData({
            first_name: data.data.user.first_name,
            last_name: data.data.user.last_name,
            phone_number: data.data.user.phone_number,
            email: data.data.user.email,
            profile_image:
              data.data.user.profile_image || "/assets/img/Ellipse 1333.svg",
          });
        } else {
          setError("Failed to fetch user profile data.");
        }
      } catch (e) {
        setError("An error occurred while fetching user profile data.");
        console.error("Fetch error:", e);
      } finally {
        setLoading(false);
      }
    };

    if (editProfileModal) {
      fetchUserProfile();
    }
  }, [editProfileModal]);

  const handleInputChange = (event) => {
    const { id, value } = event.target;
    setProfileData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
    setUpdateSuccess(false); // Reset success message on input change
    setError(null); // Clear any previous errors
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log("Selected file:", file);
      // TODO: Handle image upload separately if needed
      // For now, we're not directly sending the image in this update API call
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setUpdateSuccess(false);
  
    try {
      const accessToken = sessionStorage.getItem("access_token");
  
      if (!accessToken) {
        setError("Access token not found in session storage.");
        setLoading(false);
        return;
      }
  
      const formData = new FormData();
      formData.append("first_name", profileData.first_name);
      formData.append("last_name", profileData.last_name);
      formData.append("phone_number", profileData.phone_number);
      formData.append("email", profileData.email);
  
      // if image selected, add that too
      const file = fileInputRef.current?.files?.[0];
      if (file) {
        formData.append("profile_image", file);
      }
  
      const response = await fetch(
        "https://api.recallearth.ae/api/users/profile/update_user_details/",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            // ⚠️ DO NOT set Content-Type header manually for FormData
          },
          body: formData,
        }
      );
  
      if (!response.ok) {
        const errorData = await response.json();
        setError(
          `Failed to update profile. Status: ${response.status} - ${
            errorData?.message || "Something went wrong."
          }`
        );
      } else {
        const data = await response.json();
        if (data.status === "success") {
          setUpdateSuccess(true);
        } else {
          setError(data?.message || "Failed to update profile.");
        }
      }
    } catch (e) {
      setError("An error occurred while updating the profile.");
      console.error("Update error:", e);
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <>
      <Modal
        open={editProfileModal}
        onClose={onClose}
        center
        classNames={{
          modal: "rounded-[20px]",
        }}
      >
        <div>
          <div className="p-3 md:p-6 rounded-[20px] bg-white shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)]">
            <p className="font-medium text-[2rem] text-black">Edit Profile</p>

            <div className="flex gap-[14px] py-2">
              <div className="">
                <Image
                  src={profileData.profile_image}
                  alt="Profile Image"
                  width={80}
                  height={80}
                  className="rounded-full border-[2px] border-[#89CFF0]"
                  onError={(e) => {
                    e.currentTarget.src = "/assets/img/Ellipse 1333.svg";
                  }}
                />
              </div>

              <div
                className="flex items-center gap-1 cursor-pointer"
                onClick={handleImageClick}
              >
                <Image
                  src="/assets/img/material-symbols_edit.svg"
                  alt="material-symbols_edit"
                  width={18}
                  height={18}
                  className=""
                />
                <span className="py-[3px] font-gotham-book font-normal text-[#625F5F] underline">
                  Change image
                </span>
              </div>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 rounded-[20px] flex-grow"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-[45px]">
                <div className="flex flex-col gap-3">
                  <label
                    htmlFor="first_name"
                    className="font-medium text-[#625F5F]"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="first_name"
                    placeholder="John"
                    value={profileData.first_name}
                    onChange={handleInputChange}
                    className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-[#DADADA] bg-white bg-opacity-80 shadow-md px-3 py-2"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label
                    htmlFor="last_name"
                    className="font-medium text-[#625F5F]"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="last_name"
                    placeholder="Doe"
                    value={profileData.last_name}
                    onChange={handleInputChange}
                    className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-[#DADADA] bg-white bg-opacity-80 shadow-md px-3 py-2"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <label
                  htmlFor="phone_number"
                  className="font-medium text-[#625F5F]"
                >
                  Phone
                </label>
                <input
                  type="number"
                  id="phone_number"
                  placeholder="+971 99999 99999"
                  value={profileData.phone_number}
                  onChange={handleInputChange}
                  className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-[#DADADA] bg-white bg-opacity-80 shadow-md px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label htmlFor="email" className="font-medium text-[#625F5F]">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="info@recallearth.ae"
                  value={profileData.email}
                  onChange={handleInputChange}
                  className="font-gotham-book w-full text-black outline-none rounded-[5px] border border-[#DADADA] bg-white bg-opacity-80 shadow-md px-3 py-2"
                />
              </div>

              {error && <p className="text-red-500">{error}</p>}
              {updateSuccess && (
                <p className="text-green-500">Profile updated successfully!</p>
              )}

              <button
                type="submit"
                className={`w-full py-1 rounded-[10px] bg-[#89CFF0] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] px-5 font-medium text-white text-[20px] ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
                disabled={loading}
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </form>
          </div>  
        </div>
      </Modal>
    </>
  );
}