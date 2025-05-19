"use client";

import Image from "next/image";
export default function () {
  return (
    <section className="bg-cover bg-center bg-no-repeat bg-gradient-to-b from-transparent to-[#bae1f8] rounded-[40px] pb-[30px] shadow-[1px_3px_5px_#ababab]">
      <div className="container_custom mx-auto">
        <div className="flex flex-col-reverse lg:flex-row pt-[100px] lg:pt-[186px] md:pb-3 lg:pb-[50px]  rounded-bl-[50px] rounded-br-[50px] justify-between">
          <div className="w-full lg:w-1/2 flex flex-col gap-4 lg:gap-7">
            <div className="p-5">
              <span className="text-[#625F5F] font-bold text-[1.75rem] md:text-[2.75rem]">Recall For Businesses</span>
              <p className="font-gotham-book text-black">Make a lasting impact on the environment and your brand </p>
                
                <p className="font-gotham-book text-black">by joining Recall’s Business 
                Membership.</p>
                <br/>
                <p className="font-gotham-book text-black">
                Together, we’ll drive a
                future where sustainability is a shared commitment, with your
                business leading the way.</p>
             
            </div>

            <div className="p-5">
              <div className="font-medium text-[1.25rem] ">
                Download Recall App
              </div>
              <div className="w-[252px] h-[55px] shadow-custom-lg backdrop-blur-custom rounded-[10px] px-5 py-3 flex gap-3 bg-white bg-opacity-50">
                <button className="w-[100px] shadow-custom items-center justify-center relative flex gap-1 font-medium text-black bg-white px-5 py-1 rounded-[4px]"
                  onClick={() => window.location.href = "https://apps.apple.com/in/app/recall/id6739862678"}
                >
                  <Image
                    src="/assets/img/ic_baseline-apple.svg"
                    alt="apple"
                    width={16}
                    height={16}
                  />
                  ios
                </button>
                <button className="w-[100px] shadow-custom items-center justify-center relative flex gap-1 font-medium text-black bg-white px-1 py-0.5 rounded-[4px]"
                  onClick={() => window.location.href = "https://play.google.com/store/apps/details?id=com.recallfzco.recall"}
                >
                  <Image
                    src="/assets/img/uil_android.svg"
                    alt="android"
                    width={16}
                    height={16}
                  />
                  android
                </button>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-[612px] backdrop-blur-[40px]">
            <Image src="/assets/img/Frame 1171280262.png" alt="Frame 1171280262" width={588} height={400} className="rounded-[20px] w-full p-3 h-auto shadow-[0px_4px_4px_0px_#00000040]" />
          </div>
        </div>
      </div>
    </section>
  );
}
