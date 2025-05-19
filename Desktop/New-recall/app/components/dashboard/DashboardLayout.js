"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import API_URL from "@/app/services/apiConfig";
import Badges from "./individual/Badges";

import Profile from "./individual/Profile";
import YourAnalytics from "./individual/yourAnalytics";

// import UpcomingEvents from "../eventspage/upcomingevents/page";

const  DashboardLayout = ({ type }) => {
  const [userEventsData, setUserEventsData] = useState([]);
  const [attendingEvents, setAttendingEvents] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {

    const fetchEvents = async () => {
      try {
        const response = await fetch(`${API_URL}/events/get_all_events/`);
        const data = await response.json();
        if (data.status === "success") {
          setEvents(data.data);
        }
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };
    
    const fetchUserEvents = async () => {
      const token = sessionStorage.getItem("access_token");
      if (!token) return;

      try {
        const response = await fetch(`${API_URL}/events/get_user_events/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (data.status === "success") {
          setUserEventsData(data.data); // Store the array of user event objects
          setAttendingEvents(
            data.data
              .filter((item) => item.is_attending)
              .map((item) => item.event.id)
          );
        }
      } catch (error) {
        console.error("Error fetching user events:", error);
      }

    };
    fetchEvents();
    fetchUserEvents();
  }, []);


  const formatDateWithTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short", 
      year: "numeric",
    }) + " " + date.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="mt-[120px]">
      {/* Header */}
      <div className="flex gap-3 px-3 lg:px-[83px] py-5">
        <Image
          src="/assets/img/Rectangle 164112.png"
          alt="Rectangle"
          width={12}
          height={40}
        />
        <p className="font-bold text-[1.75rem] lg:text-[2.5rem] text-black">
          Your Dashboard
        </p>
      </div>

      {/* Dashboard Content */}
      <div className="flex flex-col lg:gap-10 mx-0 lg:mx-[86px] px-3 lg:px-20 py-10 md:rounded-[30px] bg-[#89CFF0] shadow-[0px_4px_4px_0px_rgba(145,219,255,0.5)]">
        <Profile type={type} />
        <Badges />
        <YourAnalytics />
        {/* Show Upcoming Events only for individual dashboard */}
        {/* {type === "individual" && <UpcomingEvents />} */}

        <div className="flex flex-col gap-10 bg-white p-10 rounded-[20px]">
          <div className="flex items-center gap-[10px]">
            <Image
              src="/assets/img/youranalytics.png"
              alt="youranalytics"
              width={40}
              height={40}
            />
            <p className="font-medium text-[1.25rem] lg:text-[2.5rem] text-black">
              Your Upcoming Events
            </p>
          </div>

          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {userEventsData.filter((eventObj) => eventObj.is_attending)
                .length === 0 ? (
                <p className="text-black text-lg">No upcoming events found.</p>
              ) : (
                userEventsData
                  .filter((eventObj) => eventObj.is_attending)
                  .map((eventObj, index) => {
                    const { event } = eventObj;
                    const matchedEvent = events.find((e) => e.id === event.id);
                    return (
                      <div
                        key={event.id}
                        className="flex flex-col gap-5 bg-white py-5"
                      >
                        {/* Event Image */}
                        <div className="relative w-[360px] h-[200px] rounded-[10px] overflow-hidden">
                          <Image
                            src={event.image}
                            alt={event.title || "Event Image"}
                            unoptimized={true}
                            fill
                            className="object-cover shadow-sm rounded-[10px]"
                          />

                          <div className="absolute top-3 left-3 right-3 flex justify-between px-3">
                            <div className="bg-opacity-60 border border-white px-2 py-1 rounded-md shadow-md text-center">
                            <p className="text-sm font-bold text-white">
    {new Date(event.start_date).toLocaleDateString()} 
  </p>
                            </div>

                            <div className="bg-opacity-60 border border-white px-2 py-1 rounded-md shadow-md text-center">
                              <p className="text-sm font-bold text-white">
                                {event.event_type === "Paid"
                                  ? `AED ${event.price?.toFixed(1) ?? "0.0"}`
                                  : event.event_type}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Event Info */}
                        <div className="flex flex-col w-[360px] h-[200px] gap-5">
                          <p className="font-bold text-[1.25rem] text-black">
                          {matchedEvent?.title || "No title found"}
                          </p>

                          <div className="flex flex-col gap-3">
                            <div className="flex gap-3">
                              <Image
                                src="/assets/img/mdi_calendar.png"
                                alt="calendar"
                                width={20}
                                height={20}
                              />
                              <p className="font-gotham-book font-normal text-[1rem] text-black">
                                {formatDateWithTime(event.start_date)}
                              </p>
                            </div>

                            <div className="flex gap-3">
                              <Image
                                src="/assets/img/iconamoon_location-bold.png"
                                alt="location"
                                width={20}
                                height={20}
                              />
                              <p className="font-gotham-book font-normal text-[1rem] text-black">
                                {event.location}
                              </p>
                            </div>

                            <div className="flex gap-3">
                              <Image
                                src="/assets/img/Screenshot Recoin.png"
                                alt="coins"
                                width={20}
                                height={20}
                              />
                              <p className="font-normal text-[1rem] text-black">
                                Earn {event.coins_rewarded || 100} Coins
                              </p>
                            </div>
                          </div>

                          <div className="border-[2px] rounded-[5px] px-1 py-2 border-[#5E935D]">
                            <p className="text-[#5E935D] font-medium text-[20px] text-center">
                              Attending
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })
              )}
            </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;

{
  /* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[120px]">
              <div className="flex flex-col gap-5 bg-white py-5 ">
                <div className="rounded-[10px]">
                  <Image
                    src="/assets/img/Frame Events.png"
                    alt="Frame Events"
                    width={360}
                    height={200}
                    className="shadow-sm"
                  />
                </div>
                <div className="flex flex-col gap-5">
                  <div className="">
                    <p className="font-bold text-[20px] text-black">Go Green Workshop</p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/mdi_calendar.png"
                        alt="calendar"
                        width={20}
                        height={20}
                      />
                      <p className="font-normal text-[16px] text-black">
                        03 March ‘25 - 9:00 AM
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/iconamoon_location-bold.png"
                        alt="location"
                        width={20}
                        height={20}
                      />
                      <p className="font-normal text-[16px] text-black">
                        City Centre, Dubai
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/Screenshot Recoin.png"
                        alt="coins"
                        width={20}
                        height={20}
                      />
                      <p className="font-normal text-[16px] text-black">Earn 100 Coins</p>
                    </div>
                  </div>

                  <div className="border-[2px] rounded-[5px] px-1 py-2 border-[#5E935D]">
                    <p className="text-[#5E935D] font-medium text-[20px] text-center">
                      Attending
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 bg-white py-5 ">
                <div className="rounded-[10px]">
                  <Image
                    src="/assets/img/Frame Events.png"
                    alt="Frame Events"
                    width={360}
                    height={200}
                    className="shadow-sm"
                  />
                </div>
                <div className="flex flex-col gap-5">
                  <div className="">
                    <p className="font-bold text-[20px] text-black">Go Green Workshop</p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/mdi_calendar.png"
                        alt="calendar"
                        width={20}
                        height={20}
                      />
                      <p className="font-normal text-[16px] text-black">
                        03 March ‘25 - 9:00 AM
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/iconamoon_location-bold.png"
                        alt="location"
                        width={20}
                        height={20}
                      />
                      <p className="font-normal text-[16px] text-black">
                        City Centre, Dubai
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/Screenshot Recoin.png"
                        alt="coins"
                        width={20}
                        height={20}
                      />
                      <p className="font-normal text-[16px] text-black">Earn 100 Coins</p>
                    </div>
                  </div>

                  <div className="border-[2px] rounded-[5px] px-1 py-2 border-[#5E935D]">
                    <p className="text-[#5E935D] font-medium text-[20px] text-center">
                      Attending
                    </p>
                  </div>
                </div>
              </div>


              <div className="flex flex-col gap-5 bg-white py-5 ">
                <div className="rounded-[10px]">
                  <Image
                    src="/assets/img/Frame Events.png"
                    alt="Frame Events"
                    width={360}
                    height={200}
                    className="shadow-sm"
                  />
                </div>
                <div className="flex flex-col gap-5">
                  <div className="">
                    <p className="font-bold text-[20px] text-black">Go Green Workshop</p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/mdi_calendar.png"
                        alt="calendar"
                        width={20}
                        height={20}
                      />
                      <p className="font-normal text-[16px] text-black">
                        03 March ‘25 - 9:00 AM
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/iconamoon_location-bold.png"
                        alt="location"
                        width={20}
                        height={20}
                      />
                      <p className="font-normal text-[16px] text-black">
                        City Centre, Dubai
                      </p>
                    </div>
                    <div className="flex gap-3"> 
                      <Image
                        src="/assets/img/Screenshot Recoin.png"
                        alt="coins"
                        width={20}
                        height={20}
                      />
                      <p className="font-normal text-[16px] text-black">Earn 100 Coins</p>
                    </div>
                  </div>

                  <div className="border-[2px] rounded-[5px] px-1 py-2 border-[#5E935D]">
                    <p className="text-[#5E935D] font-medium text-[20px] text-center">
                      Attending
                    </p>
                  </div>
                </div>
              </div>
            </div> */
}
