// "use client";
// import "react-responsive-modal/styles.css";
// import { Modal } from "react-responsive-modal";
// import { useEffect, useState } from "react";
// import Image from "next/image";
// import API_URL from "@/app/services/apiConfig";
// import { toast } from "react-toastify";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// export default function RSVP({ rsvpModal, onClose, eventId }) {
//   console.log("eventId from props:", eventId, typeof eventId);
//   const [userEventsData, setUserEventsData] = useState([]);
//   const [attendingEvents, setAttendingEvents] = useState([]);
//   const [events, setEvents] = useState([]);
//   console.log("events:-", events);
//   const [loading, setLoading] = useState(true);
//   const [selectedEvent, setSelectedEvent] = useState(null);
//   console.log("selectedEvent", selectedEvent);

//   useEffect(() => {
//     const fetchEvents = async () => {
//       console.log("Calling Events API...");

//       try {
//         const response = await fetch(`${API_URL}/events/get_all_events/`);
//         const data = await response.json();
//         console.log("Raw Event API Response:", data);

//         if (data.status === "success") {
//           console.log("Setting Events:", data.data);
//           setEvents(data.data);
//         } else {
//           console.error("API Error:", data.message);
//         }
//       } catch (error) {
//         console.error("Fetch Error:", error);
//       }
//     };

//     fetchEvents();
//   }, []);

//   // useEffect(() => {
//   //   if (!eventId) return;
//   //   const fetchEvents = async () => {
//   //     try {
//   //       const response = await fetch(`${API_URL}/events/get_all_events/`);
//   //       const data = await response.json();
//   //       console.log("data27:-", data);
//   //       if (data.status === "success") {
//   //         setEvents(data.data);
//   //         if (data.data.length > 0) setSelectedEvent(data.data[0]);
//   //       }
//   //     } catch (error) {
//   //       console.error("Error fetching events:", error);
//   //     }
//   //   };

//   //   const fetchUserEvents = async () => {
//   //     const token = sessionStorage.getItem("access_token");
//   //     if (!token) return;

//   //     try {
//   //       const response = await fetch(`${API_URL}/events/get_user_events/`, {
//   //         headers: { Authorization: `Bearer ${token}` },
//   //       });
//   //       const data = await response.json();
//   //       if (data.status === "success") {
//   //         setUserEventsData(data.data);
//   //         setAttendingEvents(data.data.filter(item => item.is_attending).map((item) => item.event.id));
//   //       }
//   //     } catch (error) {
//   //       console.error("Error fetching user events:", error);
//   //     }
//   //   };

//   //   Promise.all([fetchEvents(), fetchUserEvents()]).finally(() => setLoading(false));
//   // }, []);

//   const handleRSVP = async (eventId) => {
//     const token = sessionStorage.getItem("access_token");
//     if (!token) {
//       alert("Please log in to RSVP for this event.");
//       return;
//     }

//     try {
//       const response = await fetch(`${API_URL}/events/attend_event/`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ event_id: eventId }),
//       });

//       const data = await response.json();
//       if (response.ok && data.status === "success") {
//         setAttendingEvents((prev) => [...prev, eventId]);
//         // Optimistically update userEventsData
//         setUserEventsData(prevData => [
//           ...prevData,
//           {
//             id: Math.random(), // Temporary ID, backend will assign
//             event: events.find(e => e.id === eventId),
//             is_attending: true,
//             user: null // User info might not be immediately available
//           }
//         ]);
//         toast.success(data.data.message || "RSVP successful!", {
//           position: "top-right",
//           autoClose: 2000,
//         });
//       } else {
//         toast.error(data.message || "Something went wrong!");
//       }
//     } catch (error) {
//       console.error("Error attending event:", error);
//       toast.error("An error occurred. Please try again!");
//     }
//   };

//   return (
//     <>
//       <Modal
//         open={rsvpModal}
//         onClose={onClose}
//         center
//         classNames={{
//           modal: "rounded-[20px]",
//         }}
//       >

// {/*
//  {loading ? (
//   <p className="text-center text-black">Loading...</p>
// ) : selectedEvent ? ( */}
//         <div className=" flex flex-col gap-5">
//           <div className="">
//             <Image
//               src="/assets/img/EventsFrame.png"
//               alt="EventsFrame"
//               width={360}
//               height={200}
//               className="w-full rounded-[10px]"
//               style={{ boxShadow: "0px 2px 2px 0px #00000040" }}
//             />
//           </div>

//           <div className="flex flex-col gap-4">
//             <h1 className="text-black text-[32px] font-bold">
//             {selectedEvent.title}
//             </h1>
//             <span className="text-black text-[20px]">About Event</span>
//             <p className="font-normal text-[20px] text-black">
//             {selectedEvent.description}
//             </p>
//           </div>

//           <div className="flex flex-col gap-3">
//             <div className="flex gap-3">
//               <Image
//                 src="/assets/img/mdi_calendar.png"
//                 alt="calendar"
//                 width={20}
//                 height={20}
//               />
//               <p className="font-normal text-black">
//               {new Date(selectedEvent.date).toDateString()} - {selectedEvent.time}
//               </p>
//             </div>
//             <div className="flex gap-3">
//               <Image
//                 src="/assets/img/iconamoon_location-bold.png"
//                 alt="location"
//                 width={20}
//                 height={20}
//               />
//               <p className="font-normal text-black">{selectedEvent.location}</p>
//             </div>
//             <div className="flex gap-3">
//               <Image
//                 src="/assets/img/Screenshot Recoin.png"
//                 alt="coins"
//                 width={20}
//                 height={20}
//               />
//               <p className="font-medium text-black">{selectedEvent.coins_rewarded} Coins</p>
//             </div>
//             <div className="flex justify-end">
//               <p className="text-[#F53005] text-[20px] font-medium">
//               {selectedEvent.spots_left} spots left!
//               </p>
//             </div>

//             <div className="">
//               <button
//                 style={{ boxShadow: "0px 2px 2px 0px #91DBFF80" }}
//                 className="text-white bg-[#89CEEF] px-1 py-2 gap-[10px] w-[720px] rounded-[10px]"
//                 onClick={() => handleRSVP(selectedEvent.id)}
//                 disabled={attendingEvents.includes(selectedEvent.id)}
//               >
//                 {attendingEvents.includes(selectedEvent.id) ? "You're Attending" : "Save My Spot"}
//               </button>
//             </div>
//           </div>
//         </div>
//        {/* ) : (
//         <p className="text-center text-red-500">No Event Found</p>
//         )}  */}
//       </Modal>
//     </>
//   );
// }

"use client";
import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import { useEffect, useState } from "react";
import Image from "next/image";
import API_URL from "@/app/services/apiConfig";
import { toast } from "react-toastify"; 
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function RSVP({ rsvpModal, onClose, eventId }) {
  const [userEventsData, setUserEventsData] = useState([]);
  const [attendingEvents, setAttendingEvents] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(`${API_URL}/events/get_all_events/`);
        const data = await response.json();
        if (data.status === "success") {
          setEvents(data.data);
        } else {
          console.error("API Error:", data.message);
        }
      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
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

          // setAttendingEvents((prev) => prev.filter((id) => id !== Number(eventId)));
        }
      } catch (error) {
        console.error("Error fetching user events:", error);
      }
    };

    Promise.all([fetchEvents(), fetchUserEvents()]).finally(() =>
      setLoading(false)
    );
  }, []);

  // Select specific event from props
  useEffect(() => {
    if (events.length > 0 && eventId) {
      const foundEvent = events.find((e) => e.id === eventId);
      setSelectedEvent(foundEvent || null);
    }
  }, [events, eventId]);

  const handleRSVP = async (eventId) => {
    const token = sessionStorage.getItem("access_token");
    if (!token) {
      toast.error("Please LogIn", {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }

    try {
      const response = await fetch(`${API_URL}/events/attend_event/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ event_id: eventId }),
      });

      const data = await response.json();
      if (response.ok && data.status === "success") {
        setAttendingEvents((prev) => [...prev, eventId]);
        setUserEventsData((prevData) => [
          ...prevData,
          {
            id: Math.random(),
            event: events.find((e) => e.id === eventId),
            is_attending: true,
            user: null,
          },
        ]);
        toast.success(data.data.message || "RSVP successful!", {
          position: "top-right",
          autoClose: 2000,
        });

        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        const errorMsg =
          data?.errors?.message || data?.message || "Something went wrong!";
        toast.error(errorMsg, {
          position: "top-right",
          autoClose: 2000,
        });
      }
    } catch (error) {
      console.error("Error attending event:", error);
      toast.error("An error occurred. Please try again!");
    }
  };

  const handleCancelReservation = async (eventId) => {
    const token = sessionStorage.getItem("access_token");
    if (!token) {
      alert("Please log in to cancel your reservation.");
      return;
    }

    // Find the user_event data for the event to be canceled
    const userEventToCancel = userEventsData.find(
      (userEvent) => userEvent.event.id === eventId && userEvent.is_attending
    );

    if (!userEventToCancel) {
      toast.error("Could not find your reservation for this event.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/events/cancel_event/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ user_event_id: userEventToCancel.id }), // Use the 'id' from the user event data
      });

      const data = await response.json();
      if (response.ok && data.status === "success") {
        setAttendingEvents((prev) => prev.filter((id) => id !== eventId));
        // Optimistically update userEventsData
        setUserEventsData((prevData) =>
          prevData.map((item) =>
            item.id === userEventToCancel.id
              ? { ...item, is_attending: false }
              : item
          )
        );
        toast.success("Your reservation has been canceled.", {
          position: "top-right",
          // autoClose: 2000,
        });
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        const errorMsg =
          data?.errors?.message || data?.message || "Failed to cancel reservation.";
        toast.error(errorMsg, {
          position: "top-right",
          autoClose: 2000,
        });
      }
    } catch (error) {
      console.error("Error canceling event:", error);
      toast.error("An error occurred. Please try again!");
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatDateWithTime = (dateStr) => {
    const date = new Date(dateStr);
    return (
      date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }) +
      " " +
      date.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    );
  };

  // const getEventDuration = (start, end) => {
  //   const startTime = new Date(start);
  //   console.log("Start:", start);
  //   const endTime = new Date(end);
  //   console.log("End:", end);
  
  //   const diffInMs = endTime - startTime;
  
  //   if (isNaN(diffInMs) || diffInMs < 0) return "Invalid duration";
  
  //   const totalMinutes = Math.floor(diffInMs / (1000 * 60));
  //   const days = Math.floor(totalMinutes / (60 * 24));
  //   const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  //   const minutes = totalMinutes % 60;
  
  //   const parts = [];
  //   if (days > 0) parts.push(`${days} day${days > 1 ? "s" : ""}`);
  //   if (hours > 0) parts.push(`${hours} hour${hours > 1 ? "s" : ""}`);
  //   if (minutes > 0 || parts.length === 0)
  //     parts.push(`${minutes} minute${minutes !== 1 ? "s" : ""}`);
  
  //   return parts.join(" ");
  // };
  
  
  

  return (
    <>
      <ToastContainer />
      <Modal
        open={rsvpModal}
        onClose={onClose}
        center
        classNames={{
          modal: "rounded-[20px] w-full max-w-[800px]",
        }}
      >
        {loading ? (
          <p className="text-center text-black">Loading...</p>
        ) : selectedEvent ? (
          <div className="flex flex-col gap-5">
            <div className="relative">
              <Image
                src={selectedEvent.image}
                alt="EventsFrame"
                unoptimized={true}
                height={200}
                width={720}
                className="w-full xl:w-[800px] h-[200px] rounded-[10px] object-cover"
                style={{ boxShadow: "0px 2px 2px 0px #00000040" }}
              />

              <div className="absolute top-3 left-3 right-3 flex justify-between w-[720px]">
                <div className="border border-white px-2 py-2 rounded-md shadow-md text-center">
                  <p className="text-sm font-bold text-white">
                    {formatDate(selectedEvent.start_date)}
                  </p>
                </div>

                <div className=" border border-white px-2 py-2 rounded-md shadow-md text-center">
                  <p className="text-sm font-bold text-white">
                    {selectedEvent.event_type === "Paid"
                      ? `AED ${selectedEvent.price.toFixed(1)}`
                      : selectedEvent.event_type}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-black text-[32px] font-bold">
                {selectedEvent.title}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex gap-3">
                <Image
                  src="/assets/img/mdi_calendar.png"
                  alt="calendar"
                  width={20}
                  height={20}
                />
                <p className="font-normal text-black">
                  {/* {new Date(selectedEvent.date).toDateString()} -{" "}
                  {selectedEvent.time} */}
                  {formatDateWithTime(selectedEvent.start_date)} -{" "}
                  {formatDateWithTime(selectedEvent.end_date)}
                </p>
              </div>




              {/* <div className="flex gap-3">
                <Image
                  src="/assets/img/mdi_calendar.png"
                  alt="calendar"
                  width={20}
                  height={20}
                />
                <p className="font-normal text-black">
                 
                  Duration: {getEventDuration(selectedEvent.start_date, selectedEvent.end_date)}
                </p>
              </div> */}


              <div className="flex gap-3">
                <Image
                  src="/assets/img/iconamoon_location-bold.png"
                  alt="location"
                  width={20}
                  height={20}
                />
                <p className="font-normal text-black">
                  {selectedEvent.location}
                </p>
              </div>
              <div className="flex gap-3">
                <Image
                  src="/assets/img/Screenshot Recoin.png"
                  alt="coins"
                  width={20}
                  height={20}
                />
                <p className="font-medium text-black">
                  {selectedEvent.coins_rewarded} Coins
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-black text-[20px]">About Event</span>
                <p className="font-gotham-book font-normal text-[18px] text-black">
                  {selectedEvent.description}
                </p>
              </div>
              <div className="flex justify-end">
                <p className="text-[#F53005] text-[20px] font-medium">
                  {selectedEvent.spots_left} spots left!
                </p>
              </div>
              {attendingEvents.includes(selectedEvent.id) && (
                <div className="flex items-center justify-center">
                  <p className="text-[#5E935D] font-medium">
                    You are attending this event!
                  </p>
                </div>
              )}

              <button
                style={{ boxShadow: "0px 2px 2px 0px #91DBFF80" }}
                className="font-bold text-[20px] text-white bg-[#89CEEF] px-1 py-2 gap-[10px] w-full rounded-[10px]"
                onClick={() =>
                  attendingEvents.includes(selectedEvent.id)
                    ? handleCancelReservation(selectedEvent.id)
                    : handleRSVP(selectedEvent.id)
                }
              >
                {attendingEvents.includes(selectedEvent.id)
                  ? "Cancel Reservation"
                  : "Save My Spot"}
              </button>
            </div>
          </div>
        ) : (
          <p className="text-center text-red-500">No Event Found</p>
        )}
      </Modal>
    </>
  );
}

{
  /* <div  className="flex flex-col gap-5">
                <div className="w-full relative shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] rounded-[10px] ">
                  <Image
                    src="/assets/img/EventsFrame.png"
                    alt="EventsFrame"
                    width={360}
                    height={200}
                    className="w-full rounded-[10px]"
                  />

                  <div className="absolute top-3 left-3 flex gap-[10rem]">
                    <div className="border border-white px-2 py-2 rounded-md shadow-md text-center">
                      <p className="text-sm font-bold text-black">Sustainability Expo</p>
                    </div>

                    <div className=" border border-white px-2 py-2 rounded-md shadow-md text-center">
                      <p className="text-sm font-bold text-white">
                        
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h1 className="font-bold text-[20px] text-black">
                    
                  </h1>

                  <div className="flex flex-col gap-2">
                    <span className="text-black font-medium text-[20px]">
                      About Event
                    </span>
                    <p className="font-normal text-[16px] text-black w-full line-clamp-2 min-h-[48px] mb-3">
                     
                    </p>
                  </div>

                  <div className="flex flex-col gap-3"> 
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/mdi_calendar.png"
                        alt="calendar"
                        width={20}
                        height={20}
                      />
                      <p className="font-normal text-black">
                        
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/iconamoon_location-bold.png"
                        alt="location"
                        width={20}
                        height={20}
                      />
                      <p className="font-normal text-black">
                     
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/Screenshot Recoin.png"
                        alt="coins"
                        width={20}
                        height={20}
                      />
                      <p className="font-medium text-black">
                        Earn  Coins
                      </p>
                    </div>
                  </div>
                  <div className="mb-5 flex justify-end items-end">
                    <h1 className="font-medium text-[20px] text-[#F53005]">
                      spots left!
                    </h1>
                  </div>

                
                </div>
              </div>  */
}
