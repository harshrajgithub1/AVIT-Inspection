"use client";

import Image from "next/image";

export default function Whoare() {
  return (
    <div className="bg-[linear-gradient(176.38deg,rgba(255,255,255,0.3)_2.9%,rgba(167,218,243,0.3)_39.81%,#FFFFFF_97.02%)]">
      <div className="container_custom mx-auto">
        <div className="mt-[120px] lg:mt-[198px] mb-[82px]">
          <div className="row items-center justify-between">
            <div className="col-lg-5 mobile_br">
              <div className="bg-white rounded-[20px] p-3 shadow-[0px_4px_4px_0px_#00000040] backdrop-blur-[40px] mb-10">
                <Image
                  src="/assets/img/Frame 117128878.png"
                  alt="Frame 117128878"
                  width={520}
                  height={520}
                  className="w-full h-auto"
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="whoWeAre">
                <h1 className="font-bold text-[28px] md:text-[40px] text-[#625F5F] mb-10">Who We Are</h1>
                <p className="font-gotham-book font-normal text-[18px] md:text-[20px] text-black">
                  At Recall, we believe in creating change. </p>
                <p className="font-gotham-book font-normal text-[18px] md:text-[20px] text-black mb-10">
                  Our mission is simple but bold: to empower urban communities to<br className="hidden min-[1400px]:block"/> embrace eco-conscious living through seamless, innovative solutions.
                </p>
               
                <p className="font-gotham-book font-normal text-[18px] md:text-[20px] text-black">
                  We’re here to make sustainability part of every day, bringing together<br className="hidden min-[1400px]:block"/> purpose and passion to redefine what it means to live responsibly in<br className="hidden min-[1199px]:block"/> the modern world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
