"use client";

import Image from "next/image";

export default function WantToJoin2() {
  return (
    <div className="mx-10">
      <div
        className="flex flex-col md:flex-row justify-between items-center gap-6 lg:gap-[253px] px-6 lg:px-20 py-5 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/img/Frame background.png')" }}
      >
        <div className="w-full flex flex-col justify-center md:justify-start text-center md:text-left gap-3 md:gap-10 ">
          <span className="font-bold text-[1.75rem] md:text-[2.75rem] text-[#3C3E3F] pt-5">
            Make Every Can Count.
          </span>
          <p className="font-gotham-book font-normal text-[1.125rem] md:text-[1.25rem] text-[#3C3E3F] tracking-[0%] leading-none">
            Become a Recall Business Member and show your
            <br />
            customers that ervery can counts and ervery choice matters.
            <br />
            <br />
            Together, let's redefine what's possible for a sustainable
            <br />
            future.
            <br />
            
            <br />
          </p>
          <div className="border border-[#FFFFFF] w-full sm:w-[326px] mt-10 mb-10" />

          <div className="mb-5`">
            <div className="w-[200px] m-auto md:m-0 h-[55px] shadow-custom-lg backdrop-blur-custom rounded-[10px] px-5 py-3 flex gap-3 bg-white bg-opacity-50">
              <button className="shadow-custom items-center justify-center relative flex gap-1 font-medium text-black bg-white px-5 py-1 rounded-[20px]">
                Contact Us
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center  max-w-[188px] max-h-[186px]  gap-3">
          <Image
            src="/assets/img/Frame 332.svg"
            alt="Frame 332"
            width={188}
            height={186}
            className="pt-10 w-[116px] h-[132px] sm:w-[188px] sm:h-[186px] sm:pt-0"
          />
          <div className="py-2 font-bold text-[2.5rem]  sm:text-[1.625rem] text-[#3C3E3F]">
            Recall
          </div>
        </div>
      </div>
    </div>
  );
}
