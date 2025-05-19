"use client";

import API_URL from "../../../services/apiConfig";
import Image from "next/image";
import { useEffect, useState } from "react";
import BadgesModal from "../../modal/BadgesModal";

export default function Badges() {
  const [badgesModal, setBadgesModal] = useState(false);
  const [pointsTransaction, setPointsTransaction] = useState([]);

  const [showTooltip, setShowTooltip] = useState(false);
  const [userTotalPoints, setUserTotalPoints] = useState(0);

  const [badges, setBadges] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGetBadges = async () => {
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
          setBadges(data?.data || []);
        } else {
          console.error("API call unsuccessful:", data);
        }
      } catch (error) {
        console.error("Error fetching badges:", error);
      }
    };

    const fetchPointTransaction = async () => {
      try {
        const token = sessionStorage.getItem("access_token");
        if (!token) {
          console.error("No token found in SessionStorage");
          return;
        }

        const response = await fetch(`${API_URL}/bins/points_transaction/`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        if (Array.isArray(data.data)) {
          setPointsTransaction(data.data);
        } else {
          setPointsTransaction([]);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching points transaction data:", error);
        setPointsTransaction([]);
        setLoading(false);
      }
    };

    fetchPointTransaction();
    fetchGetBadges();
  }, []);

  const handleBadgesModal = () => {
    setBadgesModal(true);
  };

  // const nextBadge = badges.find((badge) => !badge.user_has);


   // Find the last earned badge (highest order with user_has: true)
   const lastEarnedBadge = [...badges]
   .sort((a, b) => b.order - a.order)
   .find(badge => badge.user_has);

 // Find the next badge to earn (first one with user_has: false)
 const nextBadge = badges.find((badge) => !badge.user_has);


  return (
    <div className="grid grid-cols-1 lg:grid-cols-2  gap-6 lg:gap-[37px] mb-6 lg:mb-0">
      {(badges.filter((badge) => badge.user_has).length > 0 || badges.length > 0) && (
        <div className="flex flex-col gap-5 px-3 md:px-5 py-4 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)] bg-white">
          <div className="flex justify-between gap-3">
            <h1 className="font-medium whitespace-nowrap text-[16px] md:text-[20px] text-black">
              Badges earned
            </h1>

            <button className="flex items-center gap-1 font-medium text-[12px] text-[#3C3E3F]">
              <span
                className="font-medium text-[12px] whitespace-nowrap"
                onClick={() => handleBadgesModal()}
              >
                View all
              </span>
              <Image
                src="/assets/img/formkit_arrowright.svg"
                alt="formkit_arrowright"
                width={16}
                height={16}
              />
            </button>
          </div>

          {/* {badges.filter(badge => badge.user_has).length > 0 ? (
            badges.filter(badge => badge.user_has).map((badge, index) => (
              <div
                key={index}
                className="flex  gap-5 p-5 rounded-[20px] border-[2px] border-[#00A2F0]"
              >
                <div className=" flex justify-start items-start">
                  <Image
                    src={badge.unlocked_image || badge.image}
                    alt={badge.title}
                    unoptimized={true}
                    width={200}
                    height={171}
                  />
                </div>

                <div className="flex items-center">
                  <p className="text-sm text-[#8F8F8F]">
                    {badge.unlocked_description}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="flex gap-5 p-5 rounded-[20px] border-[2px] border-[#f0f0f0]">
              <div className="flex justify-start items-start">
                <Image
                  src={badges[0]?.image || ""}
                  alt={badges[0]?.title || "Next Badge"}
                  unoptimized={true}
                  width={200}
                  height={171}
                />
              </div>
              <div className="flex items-center">
                <p className="text-sm text-[#8F8F8F]">{badges[0]?.description || "Start your recycling journey!"}</p>
              </div>
            </div>
          )} */}



{lastEarnedBadge ? (
  <div className="flex gap-5 p-5 rounded-[20px] border-[2px] border-[#00A2F0]">
    <div className="flex justify-start items-start">
      <Image
        src={lastEarnedBadge.unlocked_image}
        alt={lastEarnedBadge.title}
        unoptimized={true}
        width={200}
        height={171}
      />
    </div>
    <div className="flex items-center">
      <p className="text-sm text-[#8F8F8F]">
        {lastEarnedBadge.unlocked_description}
      </p>
    </div>
  </div>
) : (
  <div className="flex gap-5 p-5 rounded-[20px] border-[2px] border-[#f0f0f0]">
    <div className="flex justify-start items-start">
      <Image
        src={badges[0]?.image || ""}
        alt={badges[0]?.title || "Next Badge"}
        unoptimized={true}
        width={200}
        height={171}
      />
    </div>
    <div className="flex items-center">
      <p className="text-sm text-[#8F8F8F]">
        {badges[0]?.description || "Start your recycling journey!"}
      </p>
    </div>
  </div>
)}



          <div className="flex flex-col gap-[20px] px-0 md:px-[23px] py-5 ">
            <h1 className="font-medium text-[16px] md:text-[20px] text-black">
              Your next badge
            </h1>
            <div className="flex items-center gap-[57px]">
              <div
                className="relative w-[180px] h-[180px] flex items-center justify-center cursor-pointer"
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                <svg
                  className="absolute top-0 left-0 transform -rotate-90"
                  width="180"
                  height="180"
                >
                  <circle
                    cx="90"
                    cy="90"
                    r="75"
                    stroke="#f0f0f0"
                    strokeWidth="15"
                    fill="none"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r="75"
                    stroke="#89CFF0"
                    strokeWidth="15"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="471"
                    strokeDashoffset="188"
                  />
                </svg>

                <div className="text-2xl font-bold text-black z-10">
                  {nextBadge?.cans_required ?? "N/A"}
                </div>

                {showTooltip && (
                  <div className="absolute top-full mt-2 bg-white text-sm text-black px-3 py-1 rounded-lg shadow-md z-20 border border-gray-300 whitespace-nowrap">
                  
               {/* <p className="text-sm mt-2 text-[#8F8F8F]">
                      Items Recycledlorem: {nextBadge?.cans_required ?? "N/A"}
                    </p>  
                    <p className="text-sm text-[#8F8F8F]">
                      Badges Earned: {nextBadge?.order ?? "N/A"}
                    </p>  */}
                  

                  </div>
                )}
              </div>

              <div>
                {/* <p className="text-[#353535e5]">
              You are {Math.max(0, 400 - userTotalPoints)} points away to earn a
                Silver Recall Badge. Keep recycling!
              </p> */}
                <p className="text-sm mt-2 text-[#8F8F8F]">
                  Items Recycled: {nextBadge?.cans_required ?? "N/A"}
                </p>
                <p className="text-sm text-[#8F8F8F]">
                  Badges Earned: {nextBadge?.order ?? "N/A"}
                </p>
                <p className="text-black">You are 400 {nextBadge?.cans_required ?? "N/A"} points away to earn a Silver Recall Badge keep recycling
                    </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="px-3 md:px-6 py-6 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)] bg-white">
        <div className="flex justify-between gap-3 mb-6">
          <h1 className="flex gap-[10px] font-medium text-[16px] md:text-[20px] text-black whitespace-nowrap">
            <Image
              src="/assets/img/Frameyour.svg"
              alt="Frameyour"
              width={22}
              height={22}
            />
            Your Activity
          </h1>

          {/* <button className="flex  items-center gap-1 font-medium text-[12px] text-[#3C3E3F] ">
            <span className="font-medium text-[12px] whitespace-nowrap">View all</span>
            <Image
              src="/assets/img/formkit_arrowright.svg"
              alt="formkit_arrowright"
              width={16}
              height={16}
            />
          </button> */}
        </div>

        <div className="flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar max-h-[400px]">
          <h1
            className="font-medium text-[13px] md:text-[14px] text-[#8F8F8F]
"
          >
            This Month
          </h1>
          {pointsTransaction
            .filter(
              (transaction) =>
                new Date(transaction.created_at).getMonth() ===
                new Date().getMonth()
            )
            .map((transaction, index) => (
              <div
                key={index}
                className="flex justify-between items-start gap-3"
              >
                <div className="flex gap-5">
                  <Image
                    src="/assets/img/Frame 1171280975.svg"
                    alt="Frame 1171280975"
                    width={51}
                    height={51}
                  />
                  <div className="flex flex-col justify-between ">
                    <h2 className="font-medium text-[15px] md:text-[18px] text-black">
                      {transaction.source}
                    </h2>
                    <p className="font-medium text-[13px] md:text-[14px] text-[#8F8F8F]">
                      {new Date(transaction.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex justify-end items-end">
                  <span className="font-medium text-[16px] md:text-[20px] text-[#38CA04]">
                    {transaction.transaction_type === "deposit"
                      ? `+${transaction.points} Pts`
                      : `-${transaction.points} Pts`}
                  </span>
                </div>
              </div>
            ))}

          <div className="flex flex-col gap-7">
            <h1 className="font-medium text-[13px] md:text-[14px] text-[#656565]">
              Last Month
            </h1>
            {pointsTransaction
              .filter(
                (transaction) =>
                  new Date(transaction.created_at).getMonth() ===
                  new Date().getMonth() - 1
              )
              .map((transaction, index) => (
                <div
                  key={index}
                  className="flex justify-between items-start gap-3"
                >
                  <div className="flex gap-5">
                    <Image
                      src="/assets/img/Frame 1171280975.svg"
                      alt="Frame 1171280975"
                      width={51}
                      height={51}
                    />
                    <div className="flex flex-col justify-between ">
                      <h2 className="font-medium text-[15px] md:text-[18px] text-black">
                        {transaction.source}
                      </h2>
                      <p className="font-medium text-[13px] md:text-[14px] text-[#8F8F8F]">
                        {new Date(transaction.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end items-end">
                    <span className="font-medium text-[16px] md:text-[20px] text-[#38CA04]">
                      {transaction.transaction_type === "deposit"
                        ? `+${transaction.points} Pts`
                        : `-${transaction.points} Pts`}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div></div>
      </div>

      <BadgesModal
        badgesModal={badgesModal}
        onClose={() => setBadgesModal(false)}
      />
    </div>
  );
}

{
  /* <div className="flex justify-between items-start gap-3">
              <div className="flex gap-5">
                <Image
                  src="/assets/img/Frame 1171280976.svg"
                  alt="Frame 1171280975"
                  width={51}
                  height={51}
                />
                <div className="flex flex-col justify-between ">
                  <h2 className="font-medium text-[15px] md:text-[18px] text-black">
                    Demo Street, UAE
                  </h2>
                  <p className="font-medium text-[13px] md:text-[14px] text-[#8F8F8F]">
                    23rd July, 2023
                  </p>
                </div>
              </div>

              <div className="flex justify-end items-end">
                <span className="font-medium text-[16px] md:text-[20px] text-[#38CA04]">
                  +30 Pts
                </span>
              </div>
            </div>
            <div className="flex justify-between items-start gap-3">
              <div className="flex gap-5">
                <Image
                  src="/assets/img/Frame 1171280976.svg"
                  alt="Frame 1171280975"
                  width={51}
                  height={51}
                />
                <div className="flex flex-col justify-between ">
                  <h2 className="font-medium text-[15px] md:text-[18px] text-black">
                    Recall Store
                  </h2>
                  <p className="font-medium text-[13px] md:text-[14px] text-[#8F8F8F]">
                    23rd July, 2023
                  </p>
                </div>
              </div>

              <div className="flex justify-end items-end">
                <span className="font-medium text-[16px] md:text-[20px] text-[#F53005]">
                  -30 Pts
                </span>
              </div>
            </div>
            <div className="flex justify-between items-start gap-3">
              <div className="flex gap-5">
              <Image
                src="/assets/img/Frame 1171280976.svg"
                alt="Frame 1171280975"
                width={51}
                height={51}
              />
              <div className="flex flex-col justify-between ">
                <h2 className="font-medium text-[15px] md:text-[18px] text-black">
                  Recall Store
                </h2>
                <p className="font-medium text-[13px] md:text-[14px] text-[#8F8F8F]">
                  23rd July, 2023
                </p>
              </div>
              </div>

              <div className="flex justify-end items-end">
                <span className="font-medium text-[16px] md:text-[20px] text-[#F53005]">
                  -30 Pts
                </span>
              </div>
            </div> */
}
