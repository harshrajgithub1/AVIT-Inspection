"use client";

import Image from "next/image";
export default function WhatYouGet() {
  return (
    <div className="container_custom mx-auto px-3 lg:px-0 bg-[#F8F8F8]   shadow-[0px_1px_10px_0px_rgba(0,0,0,0.1)] pt-120 pb-120">
      <div className="flex flex-col gap-[99px]">
        <div className="flex flex-col items-center">
          <span className="font-bold text-[1.5rem] md:text-[2.75rem] text-[#625F5F]">
            What You’ll Get?
          </span>
          <p className="font-gotham-book font-normal text-center text-[0.75rem] md:text-[1.25rem] text-black">
            As a member, you’ll gain exclusive access to an ecosystem designed to <br/> empower, inform, and reward your commitment to sustainability.
          </p>
        </div>

        <div className="flex gap-10 flex-wrap xl:flex-nowrap justify-center 2xl:flex-wrap">
          <div className="relative max-w-[240px] max-h-[240px] bg-[#F8FCDB] shadow-[0px_2px_5px_0px_#0000001A] pt-5 pb-[28px] px-5 rounded-[30px] mb-16">
            <div className="absolute top-[-60px] left-1/2 -translate-x-1/2  bg-[#7F8841] p-[18px] rounded-[30px] flex justify-center items-center shadow-[0px_4px_4px_0px_#00000040]">
              <Image
                src="/assets/img/megaphone (2) 1.png"
                alt="trash"
                width={80}
                height={80}
                className=""
              />
            </div>
            <div className=" flex flex-col gap-6 mt-[50px]">
              <span className="flex justify-center items-center text-center text-[#7F8841] font-bold text-[1.25rem]">
                Stay informed
              </span>
              <p className="font-gotham-book flex justify-center items-center text-center font-normal text-black text-[1rem]">
                Our app brings the world of eco conscious living directly to you
              </p>
            </div>
          </div>

          <div className="relative max-w-[240px] max-h-[240px] bg-[#F4AEAC] shadow-[0px_2px_5px_0px_#0000001A] pt-5 pb-[28px] px-5 rounded-[30px] mb-16">
            <div className="absolute top-[-60px] left-1/2 -translate-x-1/2  bg-[#965452] p-[18px] rounded-[30px] flex justify-center items-center shadow-[0px_4px_4px_0px_#00000040]">
              <Image
                src="/assets/img/trash (1) 1.png"
                alt="trash"
                width={80}
                height={80}
                className=""
              />
            </div>
            <div className=" flex flex-col gap-6 mt-[50px]">
              <span className="flex justify-center items-center text-center text-[#965452] font-bold text-[1.25rem]">
                Smart bin access
              </span>
              <p className="font-gotham-book flex justify-center items-center text-center font-normal text-black text-[1rem]">
                Access Recall’s smart bins and recycle your aluminium cans with
                ease
              </p>
            </div>
          </div>

          <div className="relative max-w-[240px] max-h-[240px] bg-[#5E935D] shadow-[0px_2px_5px_0px_#0000001A] pt-5 pb-[28px] px-5 rounded-[30px] mb-16">
            <div className="absolute top-[-60px] left-1/2 -translate-x-1/2  bg-[#263D26] p-4 rounded-[30px] flex justify-center items-center shadow-[0px_4px_4px_0px_#00000040]">
              <Image
                src="/assets/img/event (1) 1.png"
                alt="trash"
                width={80}
                height={80}
                className=""
              />
            </div>
            <div className=" flex flex-col gap-6 mt-[50px]">
              <span className="flex justify-center items-center text-center text-[#263D26] font-bold text-[1.25rem] whitespace-nowrap">
                Events & Workshops
              </span>
              <p className="font-gotham-book flex justify-center items-center text-center font-normal  text-black text-[1rem]">
                Connect with like-minded individuals through exclusive events
              </p>
            </div>
          </div>

          <div className="relative max-w-[240px] max-h-[240px] bg-[#F9DC5C] shadow-[0px_2px_5px_0px_#0000001A] pt-5 pb-[28px] px-5 rounded-[30px] mb-16">
            <div className="absolute top-[-60px] left-1/2 -translate-x-1/2  bg-[#8F7710] p-[18px] rounded-[30px] flex justify-center items-center shadow-[0px_4px_4px_0px_#00000040]">
              <Image
                src="/assets/img/market-research (1) 1.png"
                alt="trash"
                width={80}
                height={80}
                className=""
              />
            </div>
            <div className=" flex flex-col gap-6 mt-[50px]">
              <span className="flex justify-center items-center text-center text-[#8F7710] font-bold text-[1.25rem] whitespace-nowrap">
                Track Progress
              </span>
              <p className="font-gotham-book flex justify-center items-center text-center font-normal text-black text-[1rem]">
                Earn points, unlock badges, and watch your impact grow
              </p>
            </div>
          </div>

          <div className="relative max-w-[240px] max-h-[240px] bg-[#89CEEF] shadow-[0px_2px_5px_0px_#0000001A] pt-5 pb-[28px] px-5 rounded-[30px] mb-16">
            <div className="absolute top-[-60px] left-1/2 -translate-x-1/2  bg-[#2E7191] p-[18px] rounded-[30px] flex justify-center items-center shadow-[0px_4px_4px_0px_#00000040]">
              <Image
                src="/assets/img/share (2) 1.png"
                alt="trash"
                width={80}
                height={80}
                className=""
              />
            </div>
            <div className=" flex flex-col gap-6 mt-[50px]">
              <span className="flex justify-center items-center text-center text-[#2E7191] font-bold text-[1.25rem]">
                Smart bin access
              </span>
              <p className="font-gotham-book flex justify-center items-center text-center font-normal  text-black text-[1rem]">
                Access Recall’s smart bins and recycle your aluminium cans with
                ease
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
