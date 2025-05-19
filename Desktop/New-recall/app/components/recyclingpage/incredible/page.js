"use client";

import Image from "next/image";
export default function Incredible() {
  return (
    <div className="bg-[#f8f8f8] px-4 lg:px-[60px] py-[60px] lg:pb-0">
      <div className="container_custom mx-auto">
        <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-[60px] lg:gap-[100px]">
          <div className="flex flex-col ">
            <p className="font-bold text-[1.75rem] md:text-[2.5rem] text-[#008ED4]">Incredible Incentives</p>
            <p className="font-gotham-book text-black">
              Your recycling efforts deserve to be celebrated.</p>
             <br/>
              <p className="font-gotham-book text-black"> With every can you recycle, you unlock exclusive rewards that
            
              elevate your everyday.</p>
            <br/>
              <p className="font-gotham-book text-black"> 
              From discounts at your favorite places to one-of-a-kind offers on</p>
              
              <p className="font-gotham-book text-black"> 
              eco-friendly essentials from the Recall Store, your rewards grow as</p>
             
              <p className="font-gotham-book text-black"> 
              your impact deepens.</p>
            
          </div>

          <div className="max-h-[550px]">
            <Image
              src="/assets/img/Frame 1171280316.png"
              alt="Frame 1171280316"
              width={512}
              height={550}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
