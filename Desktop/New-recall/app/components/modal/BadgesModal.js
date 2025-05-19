"use client";
import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaLock } from "react-icons/fa";

import API_URL from "../../services/apiConfig"

export default function BadgesModal({badgesModal, onClose}){
    const [allBadges, setAllBadges] = useState([]);

    const customModalStyles = {
        modal: {
            border: 'none',
            borderRadius: '10px',
            padding: '0',
            maxWidth: 'none',
            background: 'transparent'
        },
        overlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.5)'
        }
    };


    useEffect(() => {
        const fetchGetAllBadges = async () => {
          try {
            const token = sessionStorage.getItem("access_token");
            if (!token) {
              console.error("No token found in SessionStorage");
              return;
            }
    
            const response = await fetch(`${API_URL}/users/profile/get_badges`, {
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            });
    
            const data = await response.json();
    
            if (
              data?.status === "success" ||
              data?.message === "Request successful"
            ) {
                setAllBadges(data?.data || []);
            } else {
              console.error("API call unsuccessful:", data);
            }
          } catch (error) {
            console.error("Error fetching badges:", error);
          }
        };
    
     
        fetchGetAllBadges();
      }, []);

    return(
        <>
          <Modal
            open={badgesModal}
            onClose={onClose}
            styles={customModalStyles} // Apply custom styles here
            classNames={{
                modal: 'custom-modal' // Additional class name if needed
            }}
      >
        <div className="">
          <div className="flex flex-col gap-[10px] bg-white rounded-[10px] p-5">
            <p className="text-black">Your Badge</p>
            <div className="h-[500px] flex flex-col gap-[10px] overflow-y-auto hide-scrollbar">

            {allBadges.map((badge, index) => (
            <div className="flex gap-[10px] p-2 border border-[#89CFF0] rounded-[10px]">
           
                <div className="relative pl-2 pt-2">
                    
                    <Image
                    src={badge.user_has ? badge.unlocked_image : badge.image}
                    alt={badge.alt_text || badge.title}
                    width={100}
                    height={100}
                    className={!badge.user_has ? "opacity-70" : ""}
                    />
 {!badge.user_has && (
                        <div className="absolute top-2 left-2 text-2xl">
                          <FaLock size={15} className="text-gray-500"/>
                          
                        </div>
                      )}
                </div>
               
                <div>
                    <p className="text-black  max-w-sm">
                    {badge.user_has ? badge.unlocked_description : badge.description}
                    </p>
                </div>
                <div>

                </div>

            </div>
             ))}


            </div>
          </div>
        </div>
      
      </Modal>
        </>
    )
}