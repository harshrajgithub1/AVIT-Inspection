"use client";

import Image from "next/image";
export default function ImpactShopping() {
 
  return (
    <div className="impactShoping shadow-[0px_4px_4px_0px_rgba(145,219,255,0.5)] md:rounded-[20px] bg-[#EDF7FD] mb-120">
      <div className="container_custom mx-auto">
        <div className="gap-20 py-10 relative">
          <div className="mb-20">
            <span className="font-bold text-[2.5rem] text-[#625F5F]">Shift from Impulse Shopping to</span>
            <div className="font-bold text-[2rem] md:text-[3.75rem] text-black">Impact Shopping.</div>
            <p className="font-gotham-book font-normal text-black text-[1.25rem]">
              Unlock exclusive perks and create lasting impact— whether <br />
              you're an
              individual, a business, or corporation.
            </p>
            <div className="flex justify-start md:justify-end text-black font-bold text-[1.25rem]">store.recallearth.ae</div>
          </div>
           
        
          <div className="leftRight-40 row text-center lg:text-left">
            <div className="col-lg-3 col-md-4 col-sm-6 mb-5">
              <Image
                src="/assets/img/Frame 46.png"
                alt="Frame 46"
                width={280}
                height={280}
                className="rotate-1 img_style-img mx-auto"
              />
              <p 
               style={{ transform: 'rotate(-5deg)', whiteSpace: 'nowrap' }}
              className="text-black text-[1.5rem] font-bold pl-5">
                Eco-friendly Home care
              </p>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 mb-5">
              <Image
                src="/assets/img/Frame 47.png"
                alt="Frame 47"
                width={288}
                height={480}
                className="rotate-[1deg] img_style-img mx-auto"
              />
              <p 
               style={{ transform: 'rotate(-1deg)' }}
              className="text-black text-[1.5rem] font-bold pl-5">
                Sustainable Gifts & Stationary
              </p>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 mb-5">
              <Image
                src="/assets/img/Frame 48.png"
                alt="Frame 48"
                width={280}
                height={280}
                className="rotate-1 img_style-img mx-auto"
              />
              <p 
              style={{ transform: 'rotate(-5deg)', whiteSpace: 'nowrap' }}
              className="text-black text-[1.5rem] font-bold pl-5">
                Plastic free Packaging
              </p>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 relative ">
              <Image
                src="/assets/img/Frame 49.png"
                alt="Frame 49"
                width={280}
                height={280}
                className="rotate-[ -5deg ] img_style-img mx-auto"
              />
              <p 
               style={{ transform: 'rotate(5deg)', whiteSpace: 'nowrap'  }}
              className="text-black text-[1.5rem] font-bold pl-5">
                Tree shirts from Recall
              </p>

                <button className="w-full mt-8 lg:mt-0 lg:absolute right-[15%] bottom-[10%]  lg:w-auto bg-[#89CEEF] text-white font-bold text-[1.5rem] rounded-[10px] px-5 py-2"
            onClick={() => window.open("https://store.recallearth.ae/", "_blank")}
            >
              Visit Recall Store
            </button>
            </div>
          </div>
           
      
{/* 
          <div className="flex justify-center md:justify-end mt-5 md:mt-0 absolute bottom-[7%] right-[7%]">
            
          </div> */}
        </div>
      </div>
    </div>
  );
}
