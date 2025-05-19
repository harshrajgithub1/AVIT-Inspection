"use client";
import Image from "next/image";
export default function SmartBin() {
  return (
    <div className="container_custom mx-auto">
      <div className="flex flex-col gap-6 md:gap-[120px] mx-0 md:mx-4  p-6 lg:p-20 bg-[#EDF7FD] shadow-[0px_2px_2px_0px_#00000040] md:rounded-[40px]">
        <div className="flex flex-col-reverse gap-6 md:gap-0 lg:flex-row items-center justify-between ">
          <div className="w-full lg:w-1/2 flex flex-col items-center text-center">
            <div className="items-center">
              <div className="flex justify-center items-center gap-3 ">
                <div className="w-12 h-12 bg-[#965452] p-[7px] rounded-[8px] shadow-[0px_1.66px_1.66px_0px_#00000040]">
                  <Image
                    src="/assets/img/trash (1) 1.png"
                    alt="trash"
                    width={33}
                    height={33}
                    className=""
                  />
                </div>
                <span className="font-bold text-[1.5rem] md:text-[1.75rem] lg:text-[2.5rem] text-[#625F5F] ">Smart Bin Access</span>
              </div>
              <div className="mt-10">
                <p className="font-gotham-book font-normal item-center  text-[0.875rem] md:text-[1rem] text-center text-black">Ready to recycle?<br />Access Recall’s smart bins and responsibly<br />recycle your aluminium cans with ease</p>
              </div>
            </div>
          </div>

          <div className="bg-white/50 p-3 rounded-[20px] shadow-[0px_4px_4px_0px_#00000040]">
            <Image
              src="/assets/img/Frame Bin.png"
              alt="Frame Bin"
              width={596}
              height={336}
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="bg-white/50  p-3 rounded-[20px] shadow-[0px_4px_4px_0px_#00000040]">
            <Image src="/assets/img/Frame Events.png" alt="Frame Bin" width={596} height={336} />
          </div>

          <div className="w-full lg:w-1/2 flex flex-col items-center text-center mt-[27px] mb-[27px]">
            <div className="items-center">
              <div className="flex justify-center items-center gap-3 ">
                <div className="w-12 h-12 bg-[#263D26] p-[7px] rounded-[8px] shadow-[0px_1.38px_1.38px_0px_rgba(98,95,95,0.25)] flex items-center justify-center">
                  <Image src="/assets/img/event (1) 1.png" alt="trash" width={33} height={33} className="" />
                </div>
                <span className="font-bold text-[1.375rem] md:text-[1.5rem] lg:text-[2.5rem] text-[#625F5F] md:whitespace-wrap">Events And Workshops</span>
              </div>

              <div className="mt-10">
                <p className="font-gotham-book font-normal  text-[0.875rem] md:text-[1rem] text-black mb-10">Connect with like-minded individuals through exclusive events, workshops, and community programs designed to inspire and educate.</p>
                <p className="font-gotham-book font-normal  text-[0.875rem] md:text-[1rem] text-black">Earn points for participating in these activities and redeem them for exciting goodies from the Recall Store.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse lg:flex-row items-center justify-between  gap-6">
          <div className="w-full lg:w-1/2 flex flex-col items-center text-center">
            <div className="items-center">
              <div className="flex justify-center items-center gap-3 ">
                <div className="w-12 h-12 bg-[#8F7710] p-[6px] rounded-[8px] shadow-[0px_1.38px_1.38px_0px_rgba(0,0,0,0.25)] flex items-center justify-center">
                  <Image src="/assets/img/market-research (1) 1.png" alt="trash" width={33} height={33} className="" />
                </div>
                <span className="font-bold text-[1.5rem] md:text-[1.75rem] lg:text-[2.5rem] text-[#625F5F]">Track Your Progress</span>
              </div>
              <div className="mt-10">
                <p className="font-normal item-center text-center text-[0.875rem] md:text-[1rem] text-black mb-10 font-gotham-book">Monitor your eco-responsible activities. Earn points, unlock badges, and watch your impact grow!</p>
                <p className="ont-normal item-center text-center text-[0.875rem] md:text-[1rem] text-black font-gotham-book">Your journey deserves to be celebrated!</p>
              </div>
            </div>
          </div>

          <div className="bg-white/50  p-3 rounded-[20px] shadow-[0px_1.38px_1.38px_0px_rgba(98,95,95,0.25)] ">
            <Image src="/assets/img/Frame Track.png" alt="Frame Bin" width={596} height={336} />
          </div>
        </div>
      </div>
    </div>
  );
}
