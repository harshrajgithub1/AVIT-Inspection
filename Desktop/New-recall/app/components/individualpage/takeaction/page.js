"use client";

import Image from "next/image";
export default function TakeAction() {
  return (
    <div className=" mx-4 lg:mx-10 px-6 lg:px-20 py-10 rounded-[40px] bg-cover bg-center bg-no-repeat shadow-[0px_4px_4px_0px_#00000040] mb-120" style={{
      backgroundImage: "url('/assets/img/Frame background.png')"
    }}>
      <div className="row justify-between items-center gap-6 lg:gap-[120px]">
        <div className="col-md-6">
          <div className="w-full text-center md:text-left">
            <span className="flex justify-center md:justify-start gap-2 font-bold text-[#3C3E3F] mb-10">
              <Image src="/assets/img/Frame.png" alt="Frame" width={17} height={20} /> Recall
            </span>
            <div className=" flex flex-col gap-10">
              <div><p className="font-bold text-[1.5rem] md:text-[2.5rem] text-[#3C3E3F]">Take Action, Make impact!</p></div>
              <div>
                <p className="font-gotham-book font-normal text-[1rem] md:text-[1rem] text-[#3C3E3F] mb-6">Download the Recall app today and become a part of a thriving community dedicated to a brighter, greener future.</p>
                <p className="font-gotham-book font-normal text-[1rem] md:text-[1rem] text-[#3C3E3F]"> With each eco-friendly choice, you’ re not only transforming your life but</p>
                <p className="font-gotham-book font-normal text-[1rem] md:text-[1rem] text-[#3C3E3F]"> also setting the standard for those around you.</p>
                <p className="font-gotham-book font-normal text-[1rem] md:text-[1rem] text-[#3C3E3F]">Together, let’s make sustainability second nature.</p>
              </div>
            </div>

            <div className="border border-[#3C3E3F] w-full sm:max-w-[326px] mx-auto md:mx-0 mt-10 mb-10" />

            <div className="">
              <p className="font-bold text-[1rem] mx-[17px] mb-[3px] text-[#3C3E3F]">
                Download Recall App
              </p>
              <div className="w-full max-w-[252px] m-auto md:m-0 h-[55px] shadow-custom-lg backdrop-blur-custom rounded-[10px] px-5 py-3 flex gap-3 bg-white bg-opacity-50">
                <button className="w-[100px] shadow-custom items-center justify-center relative flex gap-1 font-medium text-black bg-white px-5 py-1 rounded-[20px]">
                  <Image src="/assets/img/ic_baseline-apple.svg" alt="apple" width={16} height={16} />ios
                </button>
                <button className="w-[100px] shadow-custom items-center justify-center relative flex gap-1 font-medium text-black bg-white px-1 py-1 rounded-[20px]">
                  <Image src="/assets/img/uil_android.svg" alt="android" width={16} height={16} />android
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="w-auto mt-7 md:mt-0">
            <Image src="/assets/img/Frame phone.png" alt="Frame phone" width={321} height={408} className="w-auto mx-auto h-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}
