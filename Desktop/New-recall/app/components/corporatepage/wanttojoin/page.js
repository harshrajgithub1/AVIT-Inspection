"use client";

import Image from "next/image";

export default function WantToJoin() {
  return (
    <div className="container_custom mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-6 lg:gap-[253px] px-6 lg:px-20 py-5 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/assets/img/Frame background.png')" }}>
        <div className="flex flex-col justify-center md:justify-start text-center md:text-left gap-3 md:gap-10 ">
          <span className="font-bold text-[1.75rem] md:text-[2.75rem] text-[#3C3E3F]">
            Want To Join The Alliance?
          </span>
          <p className="font-gotham-book font-normal text-[1.125rem] md:text-[1.25] text-[#3C3E3F] tracking-[0%] leading-none">
            Becoming a member of the Recall Alliance is simple.
            <br />
            Just fill out the Membership Application form and we’ll get in touch
            with
            <br />
            you immediately.
            <br />
            <br />
            For any questions or to learn more about the program,
            <br />
            please contact us at:
            <br />
            <br />
            <br />
            <br />
            <br />
            <span className="font-bold text-[1.125rem] md:text-[1.25] text-[#3C3E3F]">
              info@recalluae.com{" "}
            </span>
            or call us on
            <span className="font-bold text-[1.125rem] md:text-[1.25] text-[#3C3E3F]">
              +971-58-588-ZERO (9376)
            </span>
          </p>
        </div>

        <div className="flex flex-col items-center justify-center  max-w-[188px] max-h-[186px]  gap-3">
          <Image src="/assets/img/Frame 332.svg" alt="Frame 332" width={116} height={132} />
          <div className="py-2 font-bold text-[1.625rem] text-[#3C3E3F]">Recall</div>
        </div>
      </div>
    </div>
  );
}

