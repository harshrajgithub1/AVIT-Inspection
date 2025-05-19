"use client";

import Image from "next/image";
export default function ThisBeginning() {
  return (
    <div className="bg-[linear-gradient(176.38deg,rgba(255,255,255,0.3)_2.9%,rgba(167,218,243,0.3)_39.81%,#FFFFFF_97.02%)] px-4 lg:px-0">
      <div className="container_custom mx-auto">
        <div className="flex flex-col-reverse md:flex-row items-center flex-col lg:flex-row gap-5 lg:gap-[208px] lg:mt-[198px] lg:mb-[82px]">
          <div className="row items-center justify-between">
            <div className="col-lg-5 mobile_br">
              <div className="bg-white rounded-[20px] p-3 shadow-[0px_4px_4px_0px_#00000040] backdrop-blur-[40px] mb-10">
                <Image
                  src="/assets/img/Frame 1171280318.png"
                  alt="Frame 1171280318"
                  width={520}
                  height={520}
                className="w-full h-auto"
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="whoWeAre">
                <h1 className="font-bold text-[28px] md:text-[40px] text-[#625F5F] mb-10">This Is Just The Beginning.</h1>
                <p className="font-gotham-book font-normal text-[18px] md:text-[20px] text-black">
                  We’re on a mission to inspire change, ignite ideas, and empower a
                  new generation of urban eco- warriors.</p>

                <p className="font-gotham-book font-normal text-[18px] md:text-[20px] text-black my-10">With Recall, small steps lead to bigger impact.</p>
                <p className="font-bold text-[18px] md:text-[20px] text-black">Join us on our journey. Together, let’s change the world!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
