"use client";
import Image from "next/image";

export default function ReadyToMake() {
  return (
    <div
      className="flex flex-col lg:flex-row justify-center md:justify-between items-center gap-6 lg:gap-[120px] mx-4 lg:mx-10 px-6 lg:px-20 py-10 rounded-[40px] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/assets/img/Frame background.png')",
      }}
    >
      <div className="w-full text-center md:text-left">
        <span className="flex justify-center md:justify-start gap-2 font-bold text-[#3C3E3F] mb-10">
          <Image
            src="/assets/img/Frame.png"
            alt="Frame"
            width={17}
            height={20}
          />{" "}
          Recall
        </span>
        <div className="flex flex-col gap-10">
          <h1 className="font-bold text-[1.75rem] md:text-[2.5rem] text-[#3C3E3F]">
            Ready to make a difference?
          </h1>
          <p className="font-gotham-book font-normal text-[1.75rem] md:text-[1.5rem] text-[#3C3E3F]">
            With Recall, we’re redefining recycling as something that’s as
            powerful as it is exciting. Download the app, join us, and start
            making an impact today. Together, let’s build a world where every
            can has purpose.
          </p>

          <div className="">
            <p className="font-bold text-[1.25rem] mx-[17px] mb-[3px] text-[#3C3E3F]">
              Download Recall App
            </p>
            <div className="w-[252px] m-auto md:m-0 h-[55px] shadow-custom-lg backdrop-blur-custom rounded-[10px] px-5 py-3 flex gap-3 bg-white bg-opacity-50">
              <button className="w-[100px] shadow-custom items-center justify-center relative flex gap-1 font-medium text-black bg-white px-5 py-1 rounded-[20px]">
                <Image
                  src="/assets/img/ic_baseline-apple.svg"
                  alt="apple"
                  width={16}
                  height={16}
                />
                ios
              </button>
              <button className="w-[100px] shadow-custom items-center justify-center relative flex gap-1 font-medium text-black bg-white px-1 py-1 rounded-[20px]">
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
      </div>

      <div className="min-w-[250px] w-[250px] md:w-[321px] lg:h-[408px] my-10">
        <Image
          src="/assets/img/Frame phone.png"
          alt="Frame phone"
          width={100}
          height={100}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
