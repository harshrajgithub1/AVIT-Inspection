"use client";

import Image from "next/image";
export default function Technology() {
  return (
    <div className="px-4 md:px-10  bg-[linear-gradient(176.38deg,rgba(255,255,255,0.3)_2.9%,rgba(167,218,243,0.3)_39.81%,#FFFFFF_97.02%)]">
      <div className="container_custom mx-auto">
        <div className="flex flex-col-reverse lg:flex-row gap-6 lg:gap-0 justify-between items-center lg:items-end">
          <div className="flex flex-col gap-10 items-center justify-center">
            <p className="font-bold text-[1.75rem] md:text-[2.5rem] text-[#008ED4]">
              Our technology puts the power
              <br></br>
              in your hands.
            </p>
            <p className="font-gotham-book font-normal text-[1.75rem] md:text-[1.25rem] text-black">
              Track every activity in real-time, watching your personal impact
              <br></br>
              grow as you recycle more.
              <br></br>
              <br></br>
              Each recycled can adds up to incredible energy savings and a
              <br></br>
              cleaner world—all visible on your screen, with instant insights that
              <br></br>
              make a difference you can see.
            </p>
          </div>

          <div className="relative lg:max-w-[540px] w-[90%] after:content-[''] after:h-[60%] after:w-full after:bg-[#89ceef] after:rounded-[112px_20px_20px_20px] after:absolute after:bottom-0 after:left-0 after:right-0 after:-z-0">
            <Image
              src="/assets/img/techno.svg"
              alt="Screenshot"
              width={440}
              height={551}
              className="relative z-10 m-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
