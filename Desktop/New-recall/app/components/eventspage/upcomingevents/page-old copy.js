// "use client";

// import Image from "next/image";
// export default function UpcomingEvents() {
//   return (
//     <div className="container_custom mx-auto bg-white rounded-[20px]">
//       <div className="flex flex-col gap-[60px] px-3 md:px-6 py-6 p-6 md:p-[60px]">
//         <div className="flex items-center gap-[10px]">
//           <Image
//             src="/assets/img/image 601.png"
//             alt="image 601"
//             width={40}
//             height={40}
//             className="object-content"
//           />
//           <p className="font-bold text-[28px] md:text-[40px] text-[#625F5F]">
//             Upcoming Events 12
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-6 lg:gap-[120px]">

//           <div className="flex flex-col gap-5 ">
//             <div>
//               <Image
//                 src="/assets/img/Frame 1171281018.png"
//                 alt="Frame 117128"
//                 width={360}
//                 height={200}
//                 className="w-full"
//               />
//             </div>

//             <div className=" ">
//               <div className="mb-5">
//                 <h1 className="font-bold text-[20px] text-black">Sustainability Expo</h1>
//               </div>
//               <div className="flex flex-col gap-3">
//                 <div className="flex gap-3">
//                   <Image
//                     src="/assets/img/mdi_calendar.png"
//                     alt="mdi_calendar"
//                     width={20}
//                     height={20}
//                   />
//                   <p className="font-normal text-black">23 Feb ‘25 - 9:00 AM</p>
//                 </div>
//                 <div className="flex gap-3">
//                   <Image
//                     src="/assets/img/iconamoon_location-bold.png"
//                     alt="iconamoon_location-bold"
//                     width={20}
//                     height={20}
//                   />
//                   <p className="font-normal text-black">City Centre, Dubai</p>
//                 </div>
//                 <div className="flex gap-3">
//                   <Image
//                     src="/assets/img/Screenshot 2024-12-27 at 12.19.26 PM 4.png"
//                     alt="Screenshot 2024-12-27"
//                     width={20}
//                     height={20}
//                   />
//                   <p className="font-medium text-black">Earn 100 Coins</p>
//                 </div>
//               </div>
//               <div className="mb-5 flex justify-end items-end">
//                 <h1 className="font-medium text-[20px] text-[#F53005]">25 spots left!</h1>
//               </div>

//               <div className="flex justify-center items-center rounded-[5px] px-1 py-2 cursor-pointer bg-[#89CEEF]">
//                 <button className="font-bold text-[20px] text-white">RSVP</button>
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-col gap-5 ">
//             <div>
//               <Image
//                 src="/assets/img/Frame 1171281018.png"
//                 alt="Frame 117128"
//                 width={360}
//                 height={200}
//                 className="w-full"
//               />
//             </div>

//             <div className=" ">
//               <div className="mb-5">
//                 <h1 className="font-bold text-[20px] text-black">Sustainability Expo</h1>
//               </div>
//               <div className="flex flex-col gap-3">
//                 <div className="flex gap-3">
//                   <Image
//                     src="/assets/img/mdi_calendar.png"
//                     alt="mdi_calendar"
//                     width={20}
//                     height={20}
//                   />
//                   <p className="font-normal text-black">23 Feb ‘25 - 9:00 AM</p>
//                 </div>
//                 <div className="flex gap-3">
//                   <Image
//                     src="/assets/img/iconamoon_location-bold.png"
//                     alt="iconamoon_location-bold"
//                     width={20}
//                     height={20}
//                   />
//                   <p className="font-normal text-black">City Centre, Dubai</p>
//                 </div>
//                 <div className="flex gap-3">
//                   <Image
//                     src="/assets/img/Screenshot 2024-12-27 at 12.19.26 PM 4.png"
//                     alt="Screenshot 2024-12-27"
//                     width={20}
//                     height={20}
//                   />
//                   <p className="font-medium text-black">Earn 100 Coins</p>
//                 </div>
//               </div>
//               <div className="mb-5 flex justify-end items-end">
//                 <h1 className="font-medium text-[20px] text-[#F53005]">25 spots left!</h1>
//               </div>

//               <div className="flex justify-center items-center rounded-[5px] px-1 py-2 cursor-pointer bg-[#89CEEF]">
//                 <button className="font-bold text-[20px] text-white">RSVP</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }





// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";
// import API_URL from "@/app/services/apiConfig";
// import { toast } from "react-toastify";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// export default function UpcomingEvents() {
//   const [events, setEvents] = useState([]);
//   const [userEvents, setUserEvents] = useState([]);
// console.log("userEvents148:-", userEvents);
//   const [attendingEvents, setAttendingEvents] = useState([]);
//   console.log("attendingEvents150:-", attendingEvents);
//   const [loading, setLoading] = useState(true);
//   // const [selectedEventId, setSelectedEventId] = useState(null);
//   // console.log("selectedEventId152:-", selectedEventId);

//   // useEffect(() => {
//   //   const fetchEvents = async () => {
//   //     try {
//   //       const response = await fetch(
//   //         `${API_URL}/events/get_all_events/`);
//   //       const data = await response.json();
//   //       if (data.status === "success") {
//   //         setEvents(data.data);
//   //         // if (data.data.length > 0) {
//   //         //   setSelectedEventId(data.data[0].id);
//   //         // }
//   //       }
//   //     } catch (error) {
//   //       console.error("Error fetching events:", error);
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };
//   //   fetchEvents();
//   // }, []);


//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         const response = await fetch(`${API_URL}/events/get_all_events/`);
//         const data = await response.json();
//         if (data.status === "success") {
//           setEvents(data.data);
//         }
//       } catch (error) {
//         console.error("Error fetching events:", error);
//       }
//     };

//     const fetchUserEvents = async () => {
//       const token = sessionStorage.getItem("access_token");
//       if (!token) return;

//       try {
//         const response = await fetch(`${API_URL}/events/get_user_events/`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         const data = await response.json();
//         if (data.status === "success") {
//           setUserEvents(data.data.map((item) => item.event));
//           setAttendingEvents(data.data.map((item) => item.event.id)); 
//         }
//       } catch (error) {
//         console.error("Error fetching user events:", error);
//       }
//     };

//     Promise.all([fetchEvents(), fetchUserEvents()]).finally(() => setLoading(false));
//   }, []);


  
//   // const handleButton = async (eventId) => {
    
//   //   setSelectedEventId(eventId);

  
//   //   const token = sessionStorage.getItem("access_token");
//   //   if (!token) {
//   //     alert("Please log in to RSVP for this event.");
//   //     return;
//   //   }
  
//   //   try {
//   //     const response = await fetch(`${API_URL}/events/attend_event/`, {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //         Authorization: `Bearer ${token}`,
//   //       },
//   //       body: JSON.stringify({ event_id: eventId }),
//   //     });
  
//   //     const data = await response.json();
  
//   //     if (response.ok && data.status === "success") {
//   //       // Update attending events
//   //       setAttendingEvents((prev) => [...prev, { id: eventId }]);
  
        
//   //       toast.success(data.data.message, {
//   //         position: "top-right",
//   //         autoClose: 2000, 
//   //       });
//   //     } else {
//   //       console.error("RSVP Failed:", data.message);
//   //       toast.error(data.message || "Something went wrong!");
//   //     }
//   //   } catch (error) {
//   //     console.error("Error attending event:", error);
//   //     toast.error("An error occurred. Please try again!");
//   //   }
//   // };


//   // const handleButton = async (eventId) => {
//   //   const token = sessionStorage.getItem("access_token");
//   //   if (!token) {
//   //     alert("Please log in to RSVP for this event.");
//   //     return;
//   //   }

//   //   try {
//   //     const response = await fetch(`${API_URL}/events/attend_event/`, {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //         Authorization: `Bearer ${token}`,
//   //       },
//   //       body: JSON.stringify({ event_id: eventId }),
//   //     });

//   //     const data = await response.json();
//   //     if (response.ok && data.status === "success") {
//   //       setAttendingEvents((prev) => [...prev, eventId]); 
//   //       toast.success(data.data.message, { position: "top-right", autoClose: 2000 });
//   //     } else {
//   //       toast.error(data.message || "Something went wrong!");
//   //     }
//   //   } catch (error) {
//   //     console.error("Error attending event:", error);
//   //     toast.error("An error occurred. Please try again!");
//   //   }
//   // };





//    // RSVP for an event
//    const handleRSVP = async (eventId) => {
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

//   // Cancel RSVP
//   const handleCancelReservation = async (eventId) => {
//     const token = sessionStorage.getItem("access_token");
//     if (!token) {
//       alert("Please log in to cancel your reservation.");
//       return;
//     }

//     // Find the user_event_id to send to the cancel API
//     const userEventToCancel = userEvents.find((userEvent) => userEvent.id === eventId);

//     if (!userEventToCancel) {
//       toast.error("Could not find your reservation for this event.");
//       return;
//     }

//     try {
//       const response = await fetch(`${API_URL}/events/cancel_event/`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ user_event_id: userEventToCancel.id }), // Use the correct user_event_id
//       });

//       const data = await response.json();
//       if (response.ok && data.status === "success") {
//         setAttendingEvents((prev) => prev.filter((id) => id !== eventId));
        
//         setUserEvents((prevUserEvents) =>
//           prevUserEvents.filter((ue) => ue.id !== userEventToCancel.id)
//         );
//         toast.success("Your reservation has been canceled.", {
//           position: "top-right",
//           autoClose: 2000,
//         });
//       } else {
//         toast.error(data.message || "Failed to cancel reservation.");
//       }
//     } catch (error) {
//       console.error("Error canceling event:", error);
//       toast.error("An error occurred. Please try again!");
//     }
//   };



//   if (loading) {
//     return <p className="text-center">Loading events...</p>;
//   }


//   const displayEvents = userEvents.length > 0 ? userEvents : events;
  

  
//   return (
//     <>
//     <ToastContainer />
//     <div className="container_custom mx-auto bg-white rounded-[20px]">
//       <div className="flex flex-col gap-[60px] px-3 md:px-6 py-6 p-6 md:p-[60px]">
//         <div className="flex items-center gap-[10px]">
//           <Image
//             src="/assets/img/image 601.png"
//             alt="image 601"
//             width={40}
//             height={40}
//             className="object-content"
//           />
//           <p className="font-bold text-[28px] md:text-[40px] text-[#625F5F]">
//             Upcoming Events
//           </p>
//         </div>

       


// <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[120px]">
//           {displayEvents.map((event) => (
//             <div key={event.id} className="flex flex-col gap-5">
//               <div className="w-full relative shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] rounded-[10px] ">
//                 <Image
//                   src={event.image}
//                   alt={event.title}
//                   width={360}
//                   height={200}
//                   className="w-full rounded-[10px]"
//                 />

//                 <div className="absolute top-3 left-3 flex gap-[10rem]">
//                   <div className="border border-white px-2 py-2 rounded-md shadow-md text-center">
//                     <p className="text-sm font-bold text-white">{event.date}</p>
//                   </div>

//                   <div className=" border border-white px-2 py-2 rounded-md shadow-md text-center">
//                     <p className="text-sm font-bold text-white">
//                       {event.event_type}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <h1 className="font-bold text-[20px] text-black">
//                   {event.title}
//                 </h1>

//                 <div className="flex flex-col gap-2">
//                   <span className="text-black font-medium text-[20px]">
//                     About Event
//                   </span>
//                   <p className="font-normal text-[16px] text-black w-full">
//                     {event.description}
//                   </p>
//                 </div>

//                 <div className="flex flex-col gap-3">
//                   <div className="flex gap-3">
//                     <Image
//                       src="/assets/img/mdi_calendar.png"
//                       alt="calendar"
//                       width={20}
//                       height={20}
//                     />
//                     <p className="font-normal text-black">
//                       {new Date(event.date).toDateString()} - {event.time}
//                     </p>
//                   </div>
//                   <div className="flex gap-3">
//                     <Image
//                       src="/assets/img/iconamoon_location-bold.png"
//                       alt="location"
//                       width={20}
//                       height={20}
//                     />
//                     <p className="font-normal text-black">{event.location}</p>
//                   </div>
//                   <div className="flex gap-3">
//                     <Image
//                       src="/assets/img/Screenshot Recoin.png"
//                       alt="coins"
//                       width={20}
//                       height={20}
//                     />
//                     <p className="font-medium text-black">
//                       Earn {event.coins_rewarded} Coins
//                     </p>
//                   </div>
//                 </div>
//                 <div className="mb-5 flex justify-end items-end">
//                   <h1 className="font-medium text-[20px] text-[#F53005]">
//                     {event.spots_left} spots left!
//                   </h1>
//                 </div>
//                 {/* <div className="flex justify-center items-center rounded-[5px] px-1 py-2 cursor-pointer bg-[#89CEEF]">
//                 <button
//   className="font-bold text-[20px] text-white cursor-pointer"
//   onClick={() => handleButton(event.id)}  
// >
//   {attendingEvents.some((attending) => attending.id === event.id) ? "Attending" : "RSVP"}
// </button>
// </div> */}


// <div className="flex justify-center items-center rounded-[5px] px-1 py-2 cursor-pointer ">
//   {/* {attendingEvents.some((attending) => attending.id === event.id) ? (
//     <button
//       className="border-[2px] border-[#5E935D] font-bold text-[20px] text-[#5E935D] cursor-pointer shadow-md px-4 py-2 w-full"
//       onClick={() => handleButton(event.id)}
//     >
//       Attending
//     </button>
//   ) : (
//     <button
//       className="font-bold text-[20px] text-white cursor-pointer px-4 py-2 bg-[#89CEEF] w-full"
//       onClick={() => handleButton(event.id)}
//     >
//       RSVP
//     </button>
//   )} */}


// {/* {attendingEvents.includes(event.id) ? (
//                     <button
//                       className="border-[2px] border-[#5E935D] font-bold text-[20px] text-[#5E935D] shadow-md px-4 py-2 w-full"
//                     >
//                       Attending
//                     </button>
//                   ) : (
//                     <button
//                       className="font-bold text-[20px] text-white px-4 py-2 bg-[#89CEEF] w-full"
//                       onClick={() => handleButton(event.id)}
//                     >
//                       RSVP
//                     </button>
//                   )} */}







// {attendingEvents.includes(event.id) ? (
//           <div className="flex flex-col gap-2">
//             <button
//               className="border-[2px] border-[#5E935D] font-bold text-[20px] text-[#5E935D] shadow-md px-4 py-2 w-full"
//             >
//               You are attending this event!
//             </button>
//             <button
//               className="font-bold text-[20px] text-white  py-2 bg-[#89CEEF] w-full px-1"
//               onClick={() => handleCancelReservation(event.id)}
//             >
//               Cancel Reservation
//             </button>
//           </div>
//         ) : (
//           <button
//             className="font-bold text-[20px] text-white px-4 py-2 bg-[#89CEEF] w-full"
//             onClick={() => handleRSVP(event.id)}
//           >
//             RSVP
//           </button>
//         )}




// </div>

//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//     </>
//   );
// }





// <div className="flex flex-col gap-5 ">
// <div>
//   <Image
//     src="/assets/img/Frame 1171281018.png"
//     alt="Frame 117128"
//     width={360}
//     height={200}
//     className="w-full"
//   />
// </div>

// <div className=" ">
//   <div className="mb-5">
//     <h1 className="font-bold text-[20px] text-black">Sustainability Expo</h1>
//   </div>
//   <div className="flex flex-col gap-3">
//     <div className="flex gap-3">
//       <Image
//         src="/assets/img/mdi_calendar.png"
//         alt="mdi_calendar"
//         width={20}
//         height={20}
//       />
//       <p className="font-normal text-black">23 Feb ‘25 - 9:00 AM</p>
//     </div>
//     <div className="flex gap-3">
//       <Image
//         src="/assets/img/iconamoon_location-bold.png"
//         alt="iconamoon_location-bold"
//         width={20}
//         height={20}
//       />
//       <p className="font-normal text-black">City Centre, Dubai</p>
//     </div>
//     <div className="flex gap-3">
//       <Image
//         src="/assets/img/Screenshot 2024-12-27 at 12.19.26 PM 4.png"
//         alt="Screenshot 2024-12-27"
//         width={20}
//         height={20}
//       />
//       <p className="font-medium text-black">Earn 100 Coins</p>
//     </div>
//   </div>
//   <div className="mb-5 flex justify-end items-end">
//     <h1 className="font-medium text-[20px] text-[#F53005]">25 spots left!</h1>
//   </div>

//   <div className="flex justify-center items-center rounded-[5px] px-1 py-2 cursor-pointer bg-[#89CEEF]">
//     <button className="font-bold text-[20px] text-white">RSVP</button>
//   </div>
// </div>
// </div>

// <div className="flex flex-col gap-5 ">
// <div>
//   <Image
//     src="/assets/img/Frame 11712810182.png"
//     alt="Frame 11712810182.png"
//     width={360}
//     height={200}
//     className="w-full"
//   />
// </div>

// <div className=" ">
//   <div className="mb-5">
//     <h1 className="font-bold text-[20px] text-black">Go Green Workshop</h1>
//   </div>
//   <div className="flex flex-col gap-3">
//     <div className="flex gap-3">
//       <Image
//         src="/assets/img/mdi_calendar.png"
//         alt="mdi_calendar"
//         width={20}
//         height={20}
//       />
//       <p className="font-normal text-black">03 March ‘25 - 9:00 AM</p>
//     </div>
//     <div className="flex gap-3">
//       <Image
//         src="/assets/img/iconamoon_location-bold.png"
//         alt="iconamoon_location-bold"
//         width={20}
//         height={20}
//       />
//       <p className="font-normal text-black">City Centre, Dubai</p>
//     </div>
//     <div className="flex gap-3">
//       <Image
//         src="/assets/img/Screenshot 2024-12-27 at 12.19.26 PM 4.png"
//         alt="Screenshot 2024-12-27"
//         width={20}
//         height={20}
//       />
//       <p className="font-normal text-black">Earn 100 Coins</p>
//     </div>
//   </div>
//   <div className="mb-5 flex justify-end items-end">
//     <h1 className="font-medium text-[20px] text-[#F53005]">.</h1>
//   </div>

//   {/* <div className="flex justify-center items-center rounded-[5px] px-1 py-2 cursor-pointer border-[2px] border-[#5E935D]">
//     <button className="font-bold text-[20px] text-[#5E935D]">Attending</button>
//   </div> */}
//   <div className="flex justify-center items-center gap-4">
// <div className="flex justify-center items-center rounded-[5px] px-4 py-2 cursor-pointer border-[2px] border-[#5E935D]">
// <button className="font-bold text-[20px] text-[#5E935D]">Attending</button>
// </div>

// <div className="flex justify-center items-center rounded-[5px] px-4 py-2 cursor-pointer border-[2px] border-[#F53005]">
// <button className="font-bold text-[20px] text-[#F53005]">Cancel</button>
// </div>
// </div>
// </div>
// </div>

// <div className="flex flex-col gap-5 ">
// <div>
//   <Image
//     src="/assets/img/Frame 1171281018.png"
//     alt="Frame 117128"
//     width={360}
//     height={200}
//     className="w-full"
//   />
// </div>

// <div className=" ">
//   <div className="mb-5">
//     <h1 className="font-bold text-[20px] text-black">Sustainability Expo</h1>
//   </div>
//   <div className="flex flex-col gap-3">
//     <div className="flex gap-3">
//       <Image
//         src="/assets/img/mdi_calendar.png"
//         alt="mdi_calendar"
//         width={20}
//         height={20}
//       />
//       <p className="font-normal text-black">23 Feb ‘25 - 9:00 AM</p>
//     </div>
//     <div className="flex gap-3">
//       <Image
//         src="/assets/img/iconamoon_location-bold.png"
//         alt="iconamoon_location-bold"
//         width={20}
//         height={20}
//       />
//       <p className="font-normal text-black">City Centre, Dubai</p>
//     </div>
//     <div className="flex gap-3">
//       <Image
//         src="/assets/img/Screenshot 2024-12-27 at 12.19.26 PM 4.png"
//         alt="Screenshot 2024-12-27"
//         width={20}
//         height={20}
//       />
//       <p className="font-medium text-black">Earn 100 Coins</p>
//     </div>
//   </div>
//   <div className="mb-5 flex justify-end items-end">
//     <h1 className="font-medium text-[20px] text-[#F53005]">25 spots left!</h1>
//   </div>

//   <div className="flex justify-center items-center rounded-[5px] px-1 py-2 cursor-pointer bg-[#89CEEF]">
//     <button className="font-bold text-[20px] text-white">RSVP</button>
//   </div>
// </div>
// </div>

// <div className="flex flex-col gap-5 ">
// <div>
//   <Image
//     src="/assets/img/Frame 1171281018.png"
//     alt="Frame 117128"
//     width={360}
//     height={200}
//     className="w-full"
//   />
// </div>

// <div className=" ">
//   <div className="mb-5">
//     <h1 className="font-bold text-[20px] text-black">Sustainability Expo</h1>
//   </div>
//   <div className="flex flex-col gap-3">
//     <div className="flex gap-3">
//       <Image
//         src="/assets/img/mdi_calendar.png"
//         alt="mdi_calendar"
//         width={20}
//         height={20}
//       />
//       <p className="font-normal text-black">23 Feb ‘25 - 9:00 AM</p>
//     </div>
//     <div className="flex gap-3">
//       <Image
//         src="/assets/img/iconamoon_location-bold.png"
//         alt="iconamoon_location-bold"
//         width={20}
//         height={20}
//       />
//       <p className="font-normal text-black">City Centre, Dubai</p>
//     </div>
//     <div className="flex gap-3">
//       <Image
//         src="/assets/img/Screenshot 2024-12-27 at 12.19.26 PM 4.png"
//         alt="Screenshot 2024-12-27"
//         width={20}
//         height={20}
//       />
//       <p className="font-medium text-black">Earn 100 Coins</p>
//     </div>
//   </div>
//   <div className="mb-5 flex justify-end items-end">
//     <h1 className="font-medium text-[20px] text-[#F53005]">25 spots left!</h1>
//   </div>

//   <div className="flex justify-center items-center rounded-[5px] px-1 py-2 cursor-pointer bg-[#89CEEF]">
//     <button className="font-bold text-[20px] text-white">RSVP</button>
//   </div>
// </div>
// </div>





















"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import API_URL from "@/app/services/apiConfig";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import RSVP from "../../modal/RSVP";

export default function UpcomingEvents() {
  const [events, setEvents] = useState([]);
  const [userEventsData, setUserEventsData] = useState([]);
  const [attendingEvents, setAttendingEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rsvpModal, setRsvpModal] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState(null);

  const [refreshData, setRefreshData] = useState(false);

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
          setAttendingEvents(data.data.filter(item => item.is_attending).map((item) => item.event.id));
        }
      } catch (error) {
        console.error("Error fetching user events:", error);
      }
    };

    Promise.all([fetchEvents(), fetchUserEvents()]).finally(() => setLoading(false));
  }, [refreshData]);

  // const handleRSVP = async (eventId) => {
  //   const token = sessionStorage.getItem("access_token");
  //   if (!token) {
  //     alert("Please log in to RSVP for this event.");
  //     return;
  //   }

  //   try {
  //     const response = await fetch(`${API_URL}/events/attend_event/`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`,
  //       },
  //       body: JSON.stringify({ event_id: eventId }),
  //     });

  //     const data = await response.json();
  //     if (response.ok && data.status === "success") {
  //       setAttendingEvents((prev) => [...prev, eventId]);
  //       // Optimistically update userEventsData
  //       setUserEventsData(prevData => [
  //         ...prevData,
  //         {
  //           id: Math.random(), // Temporary ID, backend will assign
  //           event: events.find(e => e.id === eventId),
  //           is_attending: true,
  //           user: null // User info might not be immediately available
  //         }
  //       ]);
  //       toast.success(data.data.message || "RSVP successful!", {
  //         position: "top-right",
  //         autoClose: 2000,
  //       });
  //     } else {
  //       toast.error(data.message || "Something went wrong!");
  //     }
  //   } catch (error) {
  //     console.error("Error attending event:", error);
  //     toast.error("An error occurred. Please try again!");
  //   }
  // };

  // const handleCancelReservation = async (eventId) => {
  //   const token = sessionStorage.getItem("access_token");
  //   if (!token) {
  //     alert("Please log in to cancel your reservation.");
  //     return;
  //   }

  //   // Find the user_event data for the event to be canceled
  //   const userEventToCancel = userEventsData.find(
  //     (userEvent) => userEvent.event.id === eventId && userEvent.is_attending
  //   );

  //   if (!userEventToCancel) {
  //     toast.error("Could not find your reservation for this event.");
  //     return;
  //   }

  //   try {
  //     const response = await fetch(`${API_URL}/events/cancel_event/`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`,
  //       },
  //       body: JSON.stringify({ user_event_id: userEventToCancel.id }), // Use the 'id' from the user event data
  //     });

  //     const data = await response.json();
  //     if (response.ok && data.status === "success") {
  //       setAttendingEvents((prev) => prev.filter((id) => id !== eventId));
  //       // Optimistically update userEventsData
  //       setUserEventsData((prevData) =>
  //         prevData.map((item) =>
  //           item.id === userEventToCancel.id ? { ...item, is_attending: false } : item
  //         )
  //       );
  //       toast.success("Your reservation has been canceled.", {
  //         position: "top-right",
  //         autoClose: 2000,
  //       });
  //     } else {
  //       toast.error(data.message || "Failed to cancel reservation.");
  //     }
  //   } catch (error) {
  //     console.error("Error canceling event:", error);
  //     toast.error("An error occurred. Please try again!");
  //   }
  // };

  if (loading) {
    return <p className="text-center">Loading events...</p>;
  }

  const attendingEventsList = events.filter(event => attendingEvents.includes(event.id));

  const handleRsvpModal = (eventId) => {
    setSelectedEventId(eventId);
    setRsvpModal(true);
  };

  const handleModalClose = () => {
    setRsvpModal(false);
    setRefreshData(prev => !prev); // Toggle the refreshData state to trigger re-fetch
  };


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
    <>
      <ToastContainer />
      <div className="container mx-auto bg-white rounded-[20px]">
        <div className="flex flex-col gap-[60px] py-6">
          <div className="flex items-center gap-[10px]">
            <Image
              src="/assets/img/image 601.png"
              alt="image 601"
              width={40}
              height={40}
              className="object-content"
            />
            <p className="font-bold text-[1.75rem] md:text-[2.5rem] text-[#625F5F]">
              Upcoming Events
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[120px]">
            {events.map((event) => (
              <div key={event.id} className="flex flex-col gap-5">
<div>
{attendingEvents.includes(event.id) && (
<h1 className="text-center text-white bg-[#89CEEF] font-medium text-[1.25rem] rounded-t-md">You're going to this event!</h1>
 )}
                <div className="w-full relative shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] rounded-[10px] ">

                  <Image
                    src={event.image}
                    alt={event.title}
                    unoptimized={true}
                    width={360}
                    height={200}
                    className="w-[360px] h-[200px] rounded-[10px] object-cover"
                  />


                  <div className="absolute top-3 left-3 right-3 flex justify-between">
                    <div className="border border-white px-2 py-2 rounded-md shadow-md text-center">
                    <p className="text-sm font-bold text-white">
    {new Date(event.start_date).toLocaleDateString()} 
  </p>
                    </div>

                    <div className=" border border-white px-2 py-2 rounded-md shadow-md text-center">
                    <p className="text-sm font-bold text-white">
                                {event.event_type === "Paid"
                                  ? `AED ${event.price?.toFixed(1) ?? "0.0"}`
                                  : event.event_type}
                              </p>
                    </div>
                  </div>
                </div>
                </div>

                <div className="flex flex-col gap-[20px]">
                  <h1 className="font-bold text-[1.25rem] text-black">
                    {event.title}
                  </h1>

                  {/* <div className="flex flex-col gap-2">
                    <span className="text-black font-medium text-[20px]">
                      About Event
                    </span>
                    <p className="font-normal text-[16px] text-black w-full line-clamp-2 min-h-[48px] mb-3">
                      {event.description}
                    </p>
                  </div> */}

                  <div className="flex flex-col gap-3"> 
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/mdi_calendar.png"
                        alt="calendar"
                        width={20}
                        height={20}
                        className="h-[20px] w-[20px] self-start"
                      />

                      <p className="font-gotham-book font-normal text-black text-[0.875rem]">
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
                      <p className="font-gotham-book font-normal text-black">{event.location}</p>
                    </div>
                    <div className="flex gap-3">
                      <Image
                        src="/assets/img/GoldCoin.png"
                        alt="coins"
                        width={20}
                        height={20}
                        className="rounded-full object-cover"
                      />
                      <p className="font-medium text-black">
                        Earn {event.coins_rewarded} Coins
                      </p>
                    </div>
                  </div>
                  <div className=" flex justify-end items-end">
                    <p className="font-medium text-[1.25rem] text-[#F53005]">
                      {event.spots_left} spots left!
                    </p>
                  </div>
                
                  <div className="flex flex-col gap-2 w-full">
  {/* {attendingEvents.includes(event.id) && (
    <p className="font-medium text-[20px] text-[#5E935D] text-center">
      Attending
    </p>
  )} */}

  <div className="flex gap-2 w-full">
    

    <button
      className="font-bold text-[1.25rem] text-white px-4 py-2 rounded-[5px] bg-[#89CEEF] w-full"
      onClick={() => handleRsvpModal(event.id)}
    >
     {attendingEvents.includes(event.id) ? "Edit RSVP" : "RSVP"}
    </button>
  </div>
</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <RSVP
        rsvpModal={rsvpModal}
        // onClose={() => setRsvpModal(false)}
        onClose={handleModalClose} 
        eventId={selectedEventId}
        />
    </>
  );
}