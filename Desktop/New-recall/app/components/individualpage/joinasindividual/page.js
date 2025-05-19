"use client";
import Image from "next/image";
export default function JoinAsIndividual() {
  return (
    <section className="bg-cover bg-center bg-no-repeat bg-gradient-to-b from-transparent to-[#bae1f8] rounded-[40px] rounded-tl rounded-tr-none pb-[30px] shadow-[1px_3px_5px_#ababab] relative z-1">
      <div className="container mx-auto">
        <div className="flex flex-col-reverse  gap-[100px] lg:flex-row pt-[100px] lg:pt-[186px] rounded-bl-[50px] rounded-br-[50px] justify-between ">
          <div className="w-full lg:w-1/2 flex flex-col gap-7 ">
            <div className="relative"> 
              <span className="text-[#625F5F] font-bold text-[1.5rem] md:text-[2.75rem]">
                Join As An Individual
              </span>
              <p className="font-gotham-book text-[0.875rem] md:text-[1rem] text-black mb-6">Unlock a better way to live sustainably with Recall’s<br></br>Individual Membership.</p>
              <p className="font-gotham-book text-black">This is more than a membership—it's your personal gateway to
                eco-conscious living, crafted for those who want to make a real
                difference.</p>
            </div>

            <div className="relative">
              <div className="font-medium text-[1.25rem] text-black">Download Recall App</div>
              <div className="w-full sm:w-[252px] h-[55px] shadow-custom-lg backdrop-blur-custom rounded-[10px] px-5 py-3 flex gap-3 bg-white bg-opacity-50">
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
            <Image
              src="/assets/img/Frame Join.png"
              alt="Frame Join"
              width={588}
              height={400}
              className=" w-full p-3 h-auto rounded-[20px] bg-white shadow-[0px_4px_4px_0px_#00000040]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
