"use client";
import Image from "next/image";

export default function BannerFooterTop() {
  return (
    <div className="px-[1.25rem] md:px-[5rem] mx-[1.25rem] md:mx-[2.5rem] rounded-[40px] h-auto mb-120 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/assets/img/Frame background.png')" }}>
      <div className="row items-center">
        <div className="col-xl-9 col-lg-8">
          <div className="flex flex-col gap-3 pt-10 md:py-0 md:mt-[126px] md:mb-[141px]">
            <span className="flex gap-2 font-bold text-[#3C3E3F]">
              <Image
                src="/assets/img/Frame.png"
                alt="Frame"
                width={17}
                height={20}
              />

              Recall
            </span>

            <div className="text-center md:text-left">
              <h1 className="font-bold text-[24px] md:text-[40px] text-[#3C3E3F] md:whitespace-nowrap mb-6 md:mb-3">Join the Recall Revolution</h1>
              <p className="font-bold text-[16px] md:text-[24px] text-[#3C3E3F] md:whitespace-nowrap">Download the App and Drive the Change!</p>
              
            </div>

            <div className="flex flex-col justify-center lg:justify-start items-center lg:items-start mt-5">
            <p className="text-[16px] md:text-[22px] text-[#3C3E3F] md:whitespace-nowrap">Download Recall App</p>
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
        </div>

        <div className="col-xl-3 col-lg-4">
          <div className="flex justify-center w-full md:w-auto">
            <div className="w-full h-auto my-10 mx-auto">
              <Image
                src="/assets/img/Frame phone.png"
                alt="Frame phone"
                width={321}
                height={488}
                layout="intrinsic"
                className="img_style-img1 block mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


