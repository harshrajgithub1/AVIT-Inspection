"use client";

import Image from "next/image";
export default function RecyclingWas() {
  return (
    <>
      <div className="bg-gradient-custom">
      <div className="container mx-auto">
            <div className="relative flex items-center justify-between flex-col lg:flex-row gap-5 lg:gap-[208px] mt-[198px]">
              <div className="flex flex-col gap-7">
                <p className="font-bold text-[1.75rem] md:text-[2.5rem] text-[#625F5F] whitespace-nowrap">Recycling Was Never This Exciting!</p>
                <p className="font-gotham-book font-normal text-[1.125rem] md:text-[1.25rem] text-black">
                  At Recall, we’re transforming sustainability into an adventure,making
                  <br></br>
                  every can count while bringing a spark of joy to your
                  everyday
                  <br></br>
                  routine.
                </p>
              </div>

              <div className="max-h-[460px] relative">
                {/* <Image
                  src="/assets/img/Screenshot 2024-12-27 at 11.45.32 AM 1.svg"
                  alt="Recycling Icon"
                  width={241}
                  height={240}
                  className="absolute right-[18%] bottom-[-15%] z-10"
                /> */}
                <Image
                  src="/assets/img/Frame 1171280317.png"
                  alt="Frame 1171280317"
                  width={429}
                  height={460}
                />
                {/* <Image
                src="/assets/img/Arrow 1.svg"
                alt="Arrow 1"
                width={152}
                height={19}
                /> */}

<Image
                  src="/assets/img/item_image2.png"
                  alt="item_image.png"
                  width={429}
                  height={460}
                 className="absolute translate-x-1/2 w-[80%] sm:translate-x-0 sm:w-auto right-[50%] md:right-[68%] bottom-[-20%] z-10"
                />
              </div>
            </div>
          </div>
      </div>
      

      <div className="w-ful md:w-11/12 px-3 md:px-6 md:px0 mx-auto mr-0">
        <div className="flex flex-col-reverse pt-12 md:pt-0 md:flex-row justify-between items-center">
          <div className="flex flex-col gap-5 w-full md:w-2/3 bg-[#89CEEF] rounded-[30px] p-10 shadow-[0px_4px_4px_0px_#89CEEF]">
            <div>
            <h2 className="text-white text-[1.75rem] md:text-[2.063rem] font-bold">Why Aluminium Cans?</h2>
            </div>
            
<div>
  <p className="font-gotham-book font-normal text-white text-[1.125rem] md:text-[1.25rem] mt-2 text-sm">
    We’ve chosen Aluminium cans because they’re a game-changer in 
    <span className="font-gotham-book block font-normal text-white text-[1.125rem] md:text-[1.25rem] mt-2 text-sm">recycling.</span>
    Aluminium is infinitely recyclable, meaning each can you recycle can 
    <span className="font-gotham-book block font-normal text-white text-[1.125rem] md:text-[1.25rem] mt-2 text-sm">
      come back in its original form again and again, with zero loss in
    </span>
    <span className="font-gotham-book block font-normal text-white text-[1.125rem] md:text-[1.25rem] mt-2 text-sm">quality.</span>
  </p>

  <p className="font-gotham-book text-white text-[1.125rem] md:text-[1.25rem] mt-2 text-sm">
    By recycling Aluminium, we save up to 95% of the energy it would 
    <span className="block text-white text-[1.125rem] md:text-[1.25rem] mt-2 text-sm">
      take to produce new materials—this is sustainability at its finest!
    </span>
  </p>
</div>
          </div>

          <div className="img-style md:w-[150px]">
            <Image
              src="/assets/img/Group 1.png"
              alt="Frame 1171280317"
              width={169}
              height={169}
              className="w-full h-auto hidden md:block"
            />
          </div>
        </div>
      </div>
    </>
  );
}
