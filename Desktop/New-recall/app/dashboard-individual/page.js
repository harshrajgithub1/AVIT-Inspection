// "use client";

// import Image from "next/image";
// import Badges from "../components/dashboard/individual/Badges";
// import Profile from "../components/dashboard/individual/Profile";
// import YourAnalytics from "../components/dashboard/individual/yourAnalytics";
// import UpcomingEvents from "../components/eventspage/upcomingevents/page";

// export default function DashboardIndividual() {
//   return (
//     <>
//       <div className="">
//         <div className="flex gap-3 px-[83px] py-5">
//           <Image
//             src="/assets/img/Rectangle 164112.png"
//             alt="Rectangle"
//             width={12}
//             height={40}
//           />
//           <h1 className="font-bold text-[40px] text-black">Your Dashboard </h1>
//         </div>

//         <div className="flex flex-col gap-10 mx-[86px] px-20 py-10 rounded-[30px] bg-[#89CFF0] shadow-[0px_4px_4px_0px_rgba(145,219,255,0.5)]">
//           <Profile />
//           <Badges />
//           <YourAnalytics />
//           <UpcomingEvents />
//         </div>
//       </div>
//     </>
//   );
// }



import DashboardLayout from "../components/dashboard/DashboardLayout";

export default function DashboardIndividual() {
  return <DashboardLayout type="individual" />;
}
