"use client";
import Image from "next/image";
export default function ShareImpact() {
  return (
    <div className="container mx-auto bg-[linear-gradient(176.38deg,rgba(255,255,255,0.3)_2.9%,rgba(167,218,243,0.3)_39.81%,#FFFFFF_97.02%)] mb-120">
      <div className="md:px-4 lg:px-10 py-[60px]">
        <div className="row justify-between items-center">
          <div className="col-xl-6">
            <div className="relative w-full lg:max-w-[497px] h-[434px] px-4 overflow-hidden mb-10">
              <div className="absolute bottom-0 left-0 w-full h-[50%] bg-[#89CEEF] shadow-[0px_2px_10px_0px_#008ED480] rounded-tl-[12px] rounded-tr-[120px] rounded-br-[12px] rounded-bl-[12px] px-4"></div>

              <Image src="/assets/img/arabic-man-with-kandora-in-dubai-2023-11-27-05-37-02-utc 1.png" alt="arabic-man" width={497} height={434} className="absolute bottom-0 z-10" />
            </div>
          </div>

          <div className="col-xl-6">
            <div className="px-1 lg:px-12">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-12 h-12 bg-[#2E7191] p-[7px] rounded-[8px] shadow-[0px_1.52px_1.52px_0px_rgba(0,0,0,0.25)] flex items-center justify-center">
                  <Image src="/assets/img/share (4) 1.png" alt="trash" width={33} height={33} className="" />
                </div>
                <span className="font-bold text-[1.5rem] md:text-[2.5rem] text-[#625F5F] lg:whitespace-nowrap">Share Your Impact</span>
              </div>

              <p className="font-gotham-book text-black text-[1rem] mb-10">Let your community see the change your’e driving. Share your achievements on social media, motivate friends to take action.</p>
              <p className="font-gotham-book text-black text-[1rem]">Your journey becomes an invitation for others to join, transforming individual actions into a collective movement for a greener tomorrow.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
