"use client";
import Image from "next/image";
export default function Whowe() {
  return (
    <section className="relative bg-gradient-to-b from-white/30 via-[#A7DAF3]/30 to-white pt-120 pb-120">
      <div className="container_custom container_coustom_right0">
        <div className="row me-0">
          <div className="col-lg-7 mobile_br">
            <div className="grid grid-cols-2">
              <div className="w-full h-auto img_style-img overflow-hidden">
                <Image
                  src="/assets/img/Rectangle1.png"
                  alt="Rectangle 1"
                  width={425}
                  height={316}
                  className="border bg-[#D9D9D9] object-cover h-full w-full"
                />
              </div>
              
              <div className="w-full h-auto img_style-img overflow-hidden">
                <Image
                  src="/assets/img/Rectangle6.png"
                  alt="Rectangle 2"
                  width={425}
                  height={316}
                  className="border bg-[#D9D9D9]  object-cover h-full w-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-4">
              <div className="w-full h-auto 2xl:h-[316px] img_style-img overflow-hidden">
                <Image
                  src="/assets/img/Rectangle3.png"
                  alt="Rectangle 3"
                  width={217}
                  height={316}
                  className="border bg-[#D9D9D9]  object-cover h-full w-full"
                />
              </div>
              <div className="w-full h-auto 2xl:h-[316px] img_style-img overflow-hidden">
                <Image
                  src="/assets/img/Rectangle4.png"
                  alt="Rectangle 4"
                  width={217}
                  height={316}
                  className="border bg-[#D9D9D9]  object-cover h-full w-full"
                />
              </div>
              <div className="w-full h-auto 2xl:h-[316px] img_style-img overflow-hidden">
                <Image
                  src="/assets/img/Rectangle5.png"
                  alt="Rectangle 5"
                  width={217}
                  height={316}
                  className="border bg-[#D9D9D9]  object-cover h-full w-full"
                />
              </div>
              <div className="w-full h-auto 2xl:h-[316px] img_style-img overflow-hidden">
                <Image
                  src="/assets/img/Rectangle2.png"
                  alt="Rectangle 6"
                  width={217}
                  height={316}
                  className="border bg-[#D9D9D9]  object-cover h-full w-full"
                />
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="mobileView_padding">
            <div className="py-10">
              <h1 className="text-[#625F5F] font-bold text-[1.875rem] sm:text-[3.75rem]">Who We Are</h1>
              <p className="font-gotham-book text-black text-[1.25rem]">At Recall, we are a bold collective of friends <br/>              
              driven by a powerful vision:</p>
            </div>

            <div className="mb-5 md:mb-10 ">
              <div className="mb-[60px]">
                <Image
                  src="/assets/img/Vector.svg"
                  alt="Vector"
                  width={31}
                  height={24}
                  className="mb-5"
                />

                <Image
                  src="/assets/img/Line 1.svg"
                  alt=""
                  width={100}
                  height={0}
                />
              </div>
              <p className="text-black font-bold text-[1.25rem]">
                “To make sustainable living effortless   </p>
                <p className="text-black font-bold text-[1.25rem]"> and accessible for
                all.”
                </p> 
           
            </div>

            <div>
              <p className="font-gotham-book text-black text-[1.25rem] sx-br">
                Founded in the heart of the Middle East, our <br />
                mission is to inspire and empower individuals <br />
                and businesses alike, providing the knowledge <br />
                and tools to seamlessly embrace eco-<br />
                responsibility.
              </p>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


















// "use client";
// import Image from "next/image";
// export default function Whowe() {
//   return (
//     <section className="relative bg-gradient-to-b from-white/30 via-[#A7DAF3]/30 to-white pt-120 pb-120">
//       <div className="container_custom ">
//         <div className="md:pl-[60px] flex justify-between flex-col-reverse md:flex-row px-1 gap-[30px] md:gap-[63px] mx-10"
        
//         >
//           <div className="mobile_br px-5 md:px-0">
//             <div className="py-10">
//               <h1 className="text-[#625F5F] font-bold text-[38px] md:text-[60px]">Who We Are</h1>
//               <p className="font-gotham-book text-black">At Recall, we are a bold collective of friends <br />driven by a powerful vision:</p>
//             </div>

//             <div className="mb-5 md:mb-10 ">
//               <div className="mb-[60px]">
//                 <Image
//                   src="/assets/img/Vector.svg"
//                   alt="Vector"
//                   width={31}
//                   height={24}
//                   className="mb-5"
//                 />

//                 <Image
//                   src="/assets/img/Line 1.svg"
//                   alt=""
//                   width={100}
//                   height={0}
//                 />
//               </div>
//               <p className="text-black font-bold">
//                 “To make sustainable living effortless and accessible for
//                 all.”
//               </p>
//             </div>

//             <div>
//               <p className="font-gotham-book text-black">
//                 Founded in the heart of the Middle East, our <br />
//                 mission is to inspire and empower individuals <br />
//                 and businesses alike, providing the knowledge <br />
//                 and tools to seamlessly embrace eco-responsibility.
//               </p>
//             </div>
//           </div>

//           <div className="max-w-screen-lg ">
//             <div className="grid grid-cols-2">
//               <div className="w-[425px] h-[316px] overflow-hidden">
//                 <Image
//                   src="/assets/img/Rectangle1.png"
//                   alt="Rectangle 1"
//                   width={425}
//                   height={316}
//                   className="border bg-[#D9D9D9] object-cover h-full w-full"
//                 />
//               </div>
              
//               <div className="w-full h-auto img_style-img overflow-hidden">
//                 <Image
//                   src="/assets/img/Rectangle6.png"
//                   alt="Rectangle 2"
//                   width={425}
//                   height={316}
//                   className="border bg-[#D9D9D9]  object-cover h-full w-full"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-4">
//               <div className="w-full h-auto 2xl:h-[316px] img_style-img overflow-hidden">
//                 <Image
//                   src="/assets/img/Rectangle3.png"
//                   alt="Rectangle 3"
//                   width={217}
//                   height={316}
//                   className="border bg-[#D9D9D9]  object-cover h-full w-full"
//                 />
//               </div>
//               <div className="w-full h-auto 2xl:h-[316px] img_style-img overflow-hidden">
//                 <Image
//                   src="/assets/img/Rectangle4.png"
//                   alt="Rectangle 4"
//                   width={217}
//                   height={316}
//                   className="border bg-[#D9D9D9]  object-cover h-full w-full"
//                 />
//               </div>
//               <div className="w-full h-auto 2xl:h-[316px] img_style-img overflow-hidden">
//                 <Image
//                   src="/assets/img/Rectangle5.png"
//                   alt="Rectangle 5"
//                   width={217}
//                   height={316}
//                   className="border bg-[#D9D9D9]  object-cover h-full w-full"
//                 />
//               </div>
//               <div className="w-full h-auto 2xl:h-[316px] img_style-img overflow-hidden">
//                 <Image
//                   src="/assets/img/Rectangle2.png"
//                   alt="Rectangle 6"
//                   width={217}
//                   height={316}
//                   className="border bg-[#D9D9D9]  object-cover h-full w-full"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


