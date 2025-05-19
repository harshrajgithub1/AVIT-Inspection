"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
export default function Memberships() {
  const router = useRouter();

  const handleIndividualClick = () => {
    router.push("/individual"); 
  };

  const handleBusinessClick = () => {
    router.push("/business"); 
  };

  const handleCorporateClick = () => {
    router.push("/corporate"); 
  };


  return (
    <section className="py-0 membership-gradient pb-[120px]">
        <div className="container_custom mx-auto ">
          <div id="membershipSection" className="flex flex-col gap-[50px] md:gap-[103px]">
            <div className="flex items-center flex-col ">
              <h1  className="text-[#625F5F] font-bold text-[24px] md:text-[60px] text-center">Memberships That Matter</h1>
              <p className="p_br font-gotham-book text-black text-[12px] md:text-[20px] px-1 font-normal text-center">
                Unlock exclusive perks and create lasting impact— whether you're<br/>
                an individual, a business, or corporation.
              </p>
            </div>

            <div className="flex flex-col md:flex-row 2lg:flex-wrap justify-center gap-6 md:gap-0">
              <div className="w-full md:max-w-[410px] h-auto md:max-h-[570px] rounded-[20px] border border-[#A7DAF3] shadow-[0px_2px_10px_0px_rgba(145,219,255,0.5),0px_4px_4px_0px_rgba(0,0,0,0.25)]">
                <div className="p-5 md:p-10">
                  <div className="flex flex-col gap-3 mb-10">
                    <span className="font-bold text-[20px] md:text-[28px] text-black">
                      Individual
                    </span>
                    <div className="p-1">
                      <p className="font-gotham-book text-black font-normal text-[16px]">
                        Crafted with the user's ease at heart, this program
                        includes:{" "}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-5">
                    <p className="flex gap-3 text-black font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Access to Recall App
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Smart bin facility
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Recall Points
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Integration with delivery partners
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Exclusive Recall Merchandise
                    </p>
                  </div>
                  <div className=" mt-20">
                    <button className="w-full md:w-[330px] text-white h-auto md:h-[52px] bg-[#89CEEF] rounded-[10px] px-1 py-2 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] font-bold text-[16px] md:text-[20px]"
                      onClick={handleIndividualClick}
                    >
                      Get Started
                    </button>
                  </div>
                </div>
              </div>

              <div className="w-full md:max-w-[410px] h-auto md:max-h-[570px] rounded-[20px] md:relative top-0 md:top-[-60px]  md:mx-[-20px] bg-[#89CEEF] shadow-[0px_2px_10px_0px_rgba(145,219,255,0.5),0px_4px_4px_0px_rgba(0,0,0,0.25)]">
                <div className="p-5 md:p-10">
                  <div className="flex flex-col gap-3 mb-10">
                    <span className="font-bold text-[20px] md:text-[28px] text-white">
                      Business
                    </span>
                    <div className="p-1">
                      <p className="font-gotham-book text-white font-normal text-[16px]">
                        A plan intuitively created for bold, responsible
                        businesses
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-5">
                    <p className="flex gap-3 text-white font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_whitetick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Free consultation
                    </p>
                    <p className="flex gap-3 text-white font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_whitetick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Relationship manager
                    </p>
                    <p className="flex gap-3 text-white font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_whitetick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Custom bin at site
                    </p>
                    <p className="flex gap-3 text-white font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_whitetick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Scheduled pickup
                    </p>
                    <p className="flex gap-3 text-white font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_whitetick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Access to corporate web store
                    </p>
                  </div>
                  <div className=" mt-20">
                    <button className="w-full md:w-[330px] h-auto md:h-[52px] text-[#625F5F] bg-white rounded-[10px] px-1 py-2 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] font-bold text-[16px] md:text-[20px]"
                     onClick={handleBusinessClick}
                    >
                      Join Now
                    </button>
                  </div>
                </div>
              </div>

              <div className="w-full md:max-w-[410px] h-auto md:max-h-[570px] rounded-[20px] border border-[#A7DAF3] shadow-[0px_2px_10px_0px_rgba(145,219,255,0.5),0px_4px_4px_0px_rgba(0,0,0,0.25)]">
                <div className="p-5 md:p-10">
                  <div className="flex flex-col gap-3 mb-10">
                    <span className="font-bold text-[20px] md:text-[28px] text-black whitespace-nowrap">
                      Corporates & Institutions
                    </span>
                    <div className="p-1">
                      <p className="font-gotham-book text-black font-normal text-[16px]">
                        Designed for corporate visionaries, government agencies
                        &educational institutions.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-5">
                    <p className="flex gap-3 text-black font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Enhanced CSR Profile
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Collaborative Projects
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Resources and Support
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Recoginition and Awards
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[14px] md:text-[16px]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Economic Benefits
                    </p>
                  </div>
                  <div className=" mt-20">
                    <button className="w-full md:w-[330px] h-auto md:h-[52px] bg-[#89CEEF] rounded-[10px] px-1 py-2 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] text-white font-bold text-[16px] md:text-[20px]"
                     onClick={handleCorporateClick}
                    >
                      Get Started
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
