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
        <div id="membershipSection" className="flex flex-col gap-[3.25rem] md:gap-[6.25rem]">
          <div className="flex items-center flex-col ">
            <h1 className="text-[#625F5F] font-bold text-[1.875rem] sm:text-[3.75rem] text-center">Memberships That Matter</h1>
            <p className="p_br font-gotham-book text-black text-[1.25rem] px-1 font-normal text-center">
              Unlock exclusive perks and create lasting impact— whether you're<br />
              an individual, a business, or corporation.
            </p>
          </div>

          <div className="row justify-center">
            <div className="col-xl-4 col-lg-4 col-md-12">
              <div className="p-5 md:p-7 lg:p-10 h-full rounded-[20px] border border-[#A7DAF3] shadow-[0px_2px_10px_0px_rgba(145,219,255,0.5),0px_4px_4px_0px_rgba(0,0,0,0.25)]">
                <div className="relative h-full">
                  <div className="flex flex-col gap-3 mb-10">
                    <span className="font-bold text-[1.75rem] text-black">
                      Individual
                    </span>
                    <div className="p-1">
                      <p className="font-gotham-book text-black font-normal text-[1rem]">
                        Crafted with the user's ease at heart, this program
                        includes:{" "}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-5 mb-32">
                    <p className="flex gap-3 text-black font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Access to Recall App
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Smart bin facility
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Recall Points
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Integration with delivery partners
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Exclusive Recall Merchandise
                    </p>
                  </div>
                  <div className="absolute left-0 right-0 bottom-0 w-full">
                    <button className="w-full text-white h-auto bg-[#89CEEF] rounded-[10px] px-1 py-2 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] font-bold text-[1rem] md:text-[20px]"
                      onClick={handleIndividualClick}
                    >
                      Get Started
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mobile_margin col-xl-4 col-lg-4 col-md-12">
              <div className="bboxx p-5 md:p-7 lg:p-10 h-full rounded-[20px] bg-[#89CEEF] shadow-[0px_2px_10px_0px_rgba(145,219,255,0.5),0px_4px_4px_0px_rgba(0,0,0,0.25)]">
                <div className="relative h-full">
                  <div className="flex flex-col gap-3 mb-10">
                    <span className="font-bold text-[1.75rem] text-white">
                      Business
                    </span>
                    <div className="p-1">
                      <p className="font-gotham-book text-white font-normal text-[1rem]">
                        A plan intuitively created for bold, responsible
                        businesses
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-5 mb-32">
                    <p className="flex gap-3 text-white font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_whitetick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Free consultation
                    </p>
                    <p className="flex gap-3 text-white font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_whitetick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Relationship manager
                    </p>
                    <p className="flex gap-3 text-white font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_whitetick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Custom bin at site
                    </p>
                    <p className="flex gap-3 text-white font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_whitetick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Scheduled pickup
                    </p>
                    <p className="flex gap-3 text-white font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_whitetick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Access to corporate web store
                    </p>
                  </div>
                  <div className="absolute left-0 right-0 bottom-0 w-full">
                    <button className="w-full h-auto text-[#625F5F] bg-white rounded-[10px] px-1 py-2 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] font-bold text-[1rem] md:text-[20px]"
                      onClick={handleBusinessClick}
                    >
                      Join Now
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-4 col-lg-4 col-md-12">
              <div className="p-5 md:p-7 lg:p-10 h-full rounded-[20px] border border-[#A7DAF3] shadow-[0px_2px_10px_0px_rgba(145,219,255,0.5),0px_4px_4px_0px_rgba(0,0,0,0.25)]">
                <div className="relative h-full">
                  <div className="flex flex-col gap-3 mb-10">
                    <span className="font-bold text-[1.75rem] text-black">
                      Corporates & Institutions
                    </span>
                    <div className="p-1">
                      <p className="font-gotham-book text-black font-normal text-[1rem]">
                        Designed for corporate visionaries, government agencies
                        &educational institutions.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-5 mb-32">
                    <p className="flex gap-3 text-black font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Enhanced CSR Profile
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Collaborative Projects
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Resources and Support
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Recoginition and Awards
                    </p>
                    <p className="flex gap-3 text-black font-medium text-[1rem]">
                      <Image
                        src="/assets/img/charm_tick.svg"
                        alt="tick"
                        width={16}
                        height={16}
                      />
                      Economic Benefits
                    </p>
                  </div>
                  <div className="absolute left-0 right-0 bottom-0 w-full">
                    <button className="w-full h-auto bg-[#89CEEF] rounded-[10px] px-1 py-2 shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] text-white font-bold text-[1rem] md:text-[20px]"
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
      </div>
    </section>
  );
}
