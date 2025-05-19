"use client";
import Image from "next/image";
export default function Sustainable() {
  return (
    <div className="container_custom">
    <div className="md:rounded-[20px] bg-[#EDF7FD] shadow-[0px_2px_2px_0px_#00000040]">
      <div className="gap-20 rounded-[20px] p-3 md:p-6 mx-[15px]">
        <div className="flex flex-col lg:flex-row justify-center md:justify-between gap-3 items-start md:items-end mb-20">
          <div className="font-bold text-[1.75rem] md:text-[3.75rem] text-black">Sustainable Supplies
            <p className="font-normal font-gotham-book text-black text-[1.125rem] md:text-[1.25rem]">Unlock exclusive perks and create lasting impact as a business</p>
          </div>

          <div className="flex justify-end text-black font-bold text-[1.25rem]">store.recallearth.ae</div>
        </div>

        <div className="flex flex-wrap xl:flex-nowrap justify-center gap-6">
          <div className="">
            <Image src="/assets/img/Frame 48.png" alt="Frame 48" width={280} height={280} className="rotate-1" />
            <p className="rotate-[ -5deg ] text-black text-[1.125rem] md:text-[1.5rem] font-bold">Plastic free Packaging</p>
          </div>

          <div className="">
            <Image src="/assets/img/Frame 47.png" alt="Frame 47" width={288} height={480} className="rotate-[1deg]" />
            <p className="rotate-[1deg] text-black text-[1.125rem] md:text-[1.5rem] font-bold">Sustainable Gifts & Stationary</p>
          </div>

          <div className="">
            <Image src="/assets/img/Frame 46.png" alt="Frame 46" width={280} height={280} className="rotate-1" />
            <p className="rotate-[ -5deg ] text-black text-[1.125rem]  md:text-[1.5rem] font-bold">Eco-friendly Home care</p>
          </div>
          <div className="">
            <Image src="/assets/img/Frame 49.png" alt="Frame 49" width={280} height={280} className="rotate-[ -5deg ]" />
            <p className="rotate-[ -5deg ] text-black text-[1.125rem] md:text-[1.5rem] font-bold">Tree shirts from Recall</p>
          </div>
        </div>

        <div className="flex justify-center md:justify-end mt-10 md:mt-0">
          <button className="bg-[#89CEEF] text-white font-bold text-[1.375rem] md:text-[2rem] rounded-[10px] px-3 py-2">
            Visit Recall Store
          </button>
        </div>
      </div>
    </div>
    </div>
  )
}



