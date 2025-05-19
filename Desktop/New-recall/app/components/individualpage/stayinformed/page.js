"use client";
import Image from "next/image";
export default function StayInformed() {
  return (
    <div className="container_custom mx-auto">
      <div className="md:px-3 pt-120 pb-120">
        <div className="row gap-10 justify-between items-center">
          <div className="col-md-6">
            <div className="relative w-full xl:w-4/5">
              <div className="flex justify-start items-center gap-3 ">
                <div className="w-12 h-12 bg-[#7F8841] p-1 rounded-[8px] shadow-[0px_1.66px_1.66px_0px_#00000040] flex items-center justify-center">
                  <Image src="/assets/img/megaphone (2) 1.png" alt="trash" width={28} height={28} className="!w-[1.75rem] !h-[1.75rem]" />
                </div>
                <span className="font-bold text-[1.5rem] text-[#625F5F] whitespace-nowrap">Stay Informed</span>
              </div>

              <p className="font-bold text-[1.75rem] md:text-[2.75rem] text-black">Our app brings the world of eco-conscious living directly to you.</p>
              <p className="font-normal text-[1rem] md:text-[1.25rem] text-black mt-4 font-gotham-book"> Discover the latest insights and practical tips on sustainable practices right at your fingertips.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="relative overflow-hidden mb-10 lg:mb-0">
              <div className="absolute bottom-0 left-0 w-full h-[50%] bg-[#89CEEF] rounded-tl-[12px] rounded-tr-[120px] rounded-br-[12px] rounded-bl-[12px]"></div>
              <Image src="/assets/img/Frame StayInformed.png" alt="Frame StayInformed" width={408} height={480} className="relative z-10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
