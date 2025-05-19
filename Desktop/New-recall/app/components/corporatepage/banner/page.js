"use client";
import Image from "next/image";

export default function Banner() {
  return (
    <div className="pt-[175px] lg:pt-[274px] pb-[173px] h-auto lg:max-h-[695px] bg-gradient-to-b from-transparent to-[rgba(219,243,255,0.25)] bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/assets/img/BG Corp.jpg')" }}>
      <div className="container_custom mx-auto">
        <div className="flex flex-col md:flex-row gap-6 lg:gap-[200px] justify-center items-center p-5 ">
          <div>
            <Image src="/assets/img/Frame white.svg" alt="Frame white" width={116} height={132} />
          </div>

          <div className="flex flex-col gap-4 md:gap-7 text-center md:text-left">
            <h1 className="font-bold text-[1.75rem] md:text-[2.5rem] md:text-[5rem] text-white shadow-none [text-shadow:0px_2px_2px_rgba(0,0,0,1)]">The Recall Alliance</h1>
            <p className="font-normal text-[1.75rem] md:text-[1.75rem] md:text-[2.5rem] text-white shadow-none [text-shadow:0px_2px_2px_rgba(0,0,0,0.25)]">Corporate Membership Program</p>
          </div>
        </div>
      </div>
    </div>
  );
}


// pt-[30px] pr-[20px] pb-[173px] pl-[20px]

