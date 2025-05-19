"use client";

import Image from "next/image";
export default function HowItWorks() {
  return (
    <div className="container_custom mx-auto">
      <div className="px-4 lg:px-[60px] flex flex-col-reverse lg:flex-row justify-between">
        <div className="p-3 lg:px-5 gap-7 ">
          <h1 className="text-[#625F5F] font-bold text-[1.75rem] md:text-[2.75rem]">How It Works</h1>
          <p className="font-gotham-book text-[1.125rem] md:text-[1.5rem] text-black">
            With a custom-branded aluminum can recycling  </p>
           
            <p className="font-gotham-book text-[1.125rem] md:text-[1.5rem] text-black">
            bin at your facility, you’ll empower your customers </p>
            
            <p className="font-gotham-book text-[1.125rem] md:text-[1.5rem] text-black">
            to make eco-conscious choices while enjoying </p>
           
            
            <p className="font-gotham-book text-[1.125rem] md:text-[1.5rem] text-black">their favorite beverages.</p>
            <br/>
            <p className="font-gotham-book text-[1.125rem] md:text-[1.5rem] text-black">Your business gains visibility as a sustainability </p>
            <p className="font-gotham-book text-[1.125rem] md:text-[1.5rem] text-black"> champion, while you play an essential role in  </p>
            <p className="font-gotham-book text-[1.125rem] md:text-[1.5rem] text-black">
            building a cleaner, greener community.</p>
         
        </div>

        <div className="relative w-full lg:w-[612px] h-auto lg:h-[400px] ">
          <Image src="/assets/img/Frame Works.png" alt="Frame Works" width={612} height={400} className="w-full h-auto object-cover" />
        </div>
      </div>
    </div>
  );
}
