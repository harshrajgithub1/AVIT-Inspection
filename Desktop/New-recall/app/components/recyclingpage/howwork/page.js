"use client";

import Image from "next/image";

export default function HowWork() {
  return (
    <div className="container_custom mx-auto ">
      <div className="flex flex-col gap-20 px-6 lg:px-[60px] py-10 bg-blue-50 rounded-[20px]">
        <div className="flex flex-col gap-[10px] justify-center items-center text-center">
          <h1 className="font-bold text-[1.75rem] md:text-[2.75rem] text-[#625F5F]">How It Works</h1>
          <p className="font-gotham-book text-center items-center text-black font-normal text-[1.75rem] md:text-[1.25rem] ">
            With Recall’s intuitive app, recycling aluminum cans becomes
            seamless and effortless.
            <br></br>
            Just drop your cans into a Recall bin, and we’ll handle the rest.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-center items-center lg:items-start gap-3">
          <div className="flex flex-col justify-center items-center gap-[38px]">
            
            <Image
              src="/assets/img/Frame 1171280319.png"
              alt="Frame 1171280319"
              width={160}
              height={160}
              className="m-auto"
            />
            <div className=" flex flex-col gap-1 justify-center items-center">
            <span className="font-bold text-[1.75rem] md:text-[1.5rem] text-[#008ED4]">Locate</span>
            <p className="font-gotham-book font-normal text-black text-center">your nearest bin using our APP</p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 relative lg:top-[75px]">
            
            <Image
              src="/assets/img/Ellipse 1325.svg"
              alt="Ellipse 1325"
              width={10}
              height={10}
            />
             <Image
              src="/assets/img/Ellipse 1325.svg"
              alt="Ellipse 1325"
              width={10}
              height={10}
            />
             <Image
              src="/assets/img/Ellipse 1325.svg"
              alt="Ellipse 1325"
              width={10}
              height={10}
            />
           
          </div>

          <div className="flex flex-col gap-[38px]">
            
            <Image
              src="/assets/img/connect.png"
              alt="connect"
              width={160}
              height={160}
              className="m-auto"
            />
            <div className=" flex flex-col gap-1 justify-center items-center">
            <span className="font-bold text-[1.75rem] md:text-[1.5rem] text-[#008ED4]">Connect</span>
            <p className="font-gotham-book font-normal text-black text-center">to the bin to start recycling</p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row  gap-4  relative lg:top-[75px]">
            
            <Image
              src="/assets/img/Ellipse 1325.svg"
              alt="Ellipse 1325"
              width={10}
              height={10}
            />
             <Image
              src="/assets/img/Ellipse 1325.svg"
              alt="Ellipse 1325"
              width={10}
              height={10}
            />
             <Image
              src="/assets/img/Ellipse 1325.svg"
              alt="Ellipse 1325"
              width={10}
              height={10}
            />
           
          </div>

          <div className="flex flex-col gap-[38px]">
            
            <Image
              src="/assets/img/Drop.png"
              alt="Drop"
              width={160}
              height={160}
              className="m-auto"
            />
            <div className=" flex flex-col gap-1 justify-center items-center">
            <span className="font-bold text-[1.75rem] md:text-[1.5rem] text-[#008ED4]">Drop</span>
            <p className="font-gotham-book font-normal text-black text-center">your cans and earn Recoins!</p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row  gap-4  relative lg:top-[75px]">
            
            <Image
              src="/assets/img/Ellipse 1325.svg"
              alt="Ellipse 1325"
              width={10}
              height={10}
            />
             <Image
              src="/assets/img/Ellipse 1325.svg"
              alt="Ellipse 1325"
              width={10}
              height={10}
            />
             <Image
              src="/assets/img/Ellipse 1325.svg"
              alt="Ellipse 1325"
              width={10}
              height={10}
            />
           
          </div>


          <div className="flex flex-col gap-[38px]">
            
            <Image
              src="/assets/img/Shop.png"
              alt="Shop"
              width={160}
              height={160}
              className="m-auto"
            />
            <div className=" flex flex-col gap-1 justify-center items-center">
            <span className="font-bold text-[1.75rem] md:text-[1.5rem] text-[#008ED4]">Shop</span>
            <p className="font-gotham-book font-normal text-black text-center">using your Recoins</p>
            </div>
          </div>
        </div>

        <div className="md:px-6 lg:px-[60px]">
        <div className="md:hidden">
    <p className="font-bold text-[1.75rem] text-center text-[#3C3E3F]">
      No complicated steps—just simple, impactful
    </p>
    <p className="font-bold text-[1.75rem] text-center text-[#3C3E3F]">
      recycling that fits into your day, whether 
    </p>
    <p className="font-bold text-[1.75rem] text-center text-[#3C3E3F]">
    you’re a sustainability enthusiast or just 
    </p>
    <p className="font-bold text-[1.75rem] text-center text-[#3C3E3F]">getting started.</p>
  </div>
  <div className="hidden md:block">
          <p className="font-bold text-[1.75rem] md:text-[1.25rem] text-center items-center text-[#3C3E3F]">
            No complicated steps—just simple, impactful recycling that fits into
            your day, whether you’re a </p>
            <p className="font-bold text-[1.75rem] md:text-[1.25rem] text-center items-center text-[#3C3E3F]">  sustainability enthusiast or just getting started.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
