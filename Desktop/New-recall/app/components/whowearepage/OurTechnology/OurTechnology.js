"use client";

import Image from "next/image";
export default function OurTechnology() {
  return (
    <div className="relative flex flex-col gap-[364px] mx-3 md:mx-10 rounded-[40px] overflow-hidden bg-gradient-to-b from-[rgba(98,95,95,0.25)] to-black bg-cover bg-center bg-no-reapeat"
      style={{ backgroundImage: "url('/assets/img/unsplash_Fr6zexbmjmc.png')" }}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black z-0"></div>
      <div className="flex flex-col md:flex-row justify-between items-center md:items-end p-10 md:p-[80px] md:pb-[128px]">
        <div className="relative z-10 flex flex-col gap-5 md:gap-10 max-w-[683px]">
          <h1 className="font-bold text-[28px] md:text-[40px] text-white">Our technology puts the power in your hands.</h1>

          <p className="font-bold text-[16px] md:text-[20px] text-white">
            Born in Dubai, Recall UAE was built for people who want to make a
            difference without compromising convenience, style, or quality. <br/>
            By combining cutting-edge technology with a relentless commitment to
            our planet, we’ve created a unique space where your choices matter
            and your actions count.
          </p>

          <p className="font-bold text-[16px] md:text-[20px] text-white">
            We’re driven by a deep commitment to the environment, innovation,
            and you — Our Community.
          </p>

          <p className="font-bold text-[16px] md:text-[20px] text-white">
            Our team is made up of change makers,
            creators, and dreamers, united by a single goal
          </p>



          <p className="font-bold italic text-[18px] md:text-[28px] text-white md:leading-[42px] tracking-[0%">
            “To make sustainability accessible, effortless, and exciting for
            everyone”.
          </p>
        </div>

        <div className="max-w-[53px] md:max-w-[116px] py-10 md:pt-0">
          <Image
            src="/assets/img/Frame-Recall.svg"
            alt="Frame-Recall"
            width={116}
            height={132}
            className="relative z-10 min-w-[80px] md:win-w-auto"
          />
        </div>
      </div>
    </div>
  );
}
