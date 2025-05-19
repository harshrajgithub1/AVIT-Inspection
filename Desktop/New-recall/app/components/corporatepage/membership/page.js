"use client";
import { useState } from "react";
import Image from "next/image";
import ContactCorporate from "../../modal/ContactCorporate";
 
export default function Membership() {
  const [contactCorporateModal, setContactCorporateModal] = useState(false);

  const handleContactCorporateModal = () => {
    setContactCorporateModal(true);
  };

  return (
    <>
    <div className="container mx-auto">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col items-center">
          <h1 className="font-bold text-[1.125rem] md:text-[1.75rem] md:text-[3.75rem] text-[#625F5F]">Membership Tiers</h1>
          <p className="font-gotham-book font-normal text-[1.125rem] md:text-[1.25rem] text-center text-black">
            Unlock exclusive perks and create lasting impact— whether you're
            <br></br>
            an individual, a business, or corporation.
          </p>
        </div>

        <div className="flex flex-wrap lg:flex-nowrap justify-center gap-4 lg:gap-[39px]">
          <div className="w-full relative max-w-[410px] h-auto 2xl:max-h-[515px] p-3 md:p-10 !pb-36 border border-[#E5C2A8] rounded-[20px]  bg-gradient-to-b from-[#FFF2EA] via-[#FFDAC5] to-[#FFF2EA]  drop-shadow-[0px_2px_4px_rgba(0,0,0,0.15)] overflow-hidden">
            <div className="flex flex-col gap-3 md:gap-10">
              <div className="flex items-center gap-3">
                <Image
                  src="/assets/img/image 605.png"
                  alt="image 605"
                  width={40}
                  height={40}
                />

                <p className="font-bold text-[1.125rem] md:text-[28px] text-[#C26D2D] whitespace-nowrap">
                  Bronze Member
                </p>
              </div>

              <div className="flex flex-col gap-5">
                <p className="flex items-start gap-3 text-[#625F5F] font-bold">
                  <Image
                    src="/assets/img/charm_tick.svg"
                    alt="tick"
                    width={10}
                    height={7}
                    className="min-w-[10px] relative top-[3px]"
                  />
                  Entry-level access to resources and participation in community
                  projects.
                </p>
                <p className="flex items-start gap-3 text-[#625F5F] font-bold">
                  <Image
                    src="/assets/img/charm_tick.svg"
                    alt="tick"
                    width={10}
                    height={7}
                    className="min-w-[10px] relative top-[3px]"
                  />
                  Recognition on our website and newsletters.
                </p>
                <p className="flex items-start gap-3 text-[#625F5F] font-bold">
                  <Image
                    src="/assets/img/charm_tick.svg"
                    alt="tick"
                    width={10}
                    height={7}
                    className="min-w-[10px] relative top-[3px]"
                  />
                  Access to workshops and training sessions.
                </p>
              </div>

              <button className="absolute bottom-[25px] left-3 md:left-10 right-3 md:right-10 px-1 py-2 rounded-[10px] bg-[#E5C2A8] font-normal text-[1.5rem] text-[#C26D2D] flex justify-center items-center"
               onClick={() => handleContactCorporateModal()}
              >
                Get Started
              </button>
            </div>
          </div>

          <div className="w-full max-w-[410px] h-auto 2xl:max-h-[515px] p-3 md:p-10 !pb-36 border border-[#ECCF90] rounded-[20px] drop-shadow-[0px_2px_4px_rgba(0,0,0,0.25)]"
            style={{ background: "linear-gradient(180deg, #FBF5E9 0%, #FFE4BD 50%, #FBF5E9 100%)" }}
          >
            <div className="flex flex-col gap-10">
              <div className="flex items-center gap-3">
                <Image
                  src="/assets/img/image 606 gold.png"
                  alt="image 605"
                  width={40}
                  height={40}
                />

                <p className="font-bold text-[1.125rem] md:text-[1.75rem] text-[#BF8E24] whitespace-nowrap">
                  Gold Member
                </p>
              </div>

              <div className="flex flex-col gap-5">
                <p className="flex items-start gap-3 text-[#625F5F] font-bold">
                  <Image
                    src="/assets/img/charm_tick.svg"
                    alt="tick"
                    width={10}
                    height={7}
                    className="min-w-[10px] relative top-[3px]"
                  />
                  All Bronze benefits.
                </p>
                <p className="flex items-start gap-3 text-[#625F5F] font-bold">
                  <Image
                    src="/assets/img/charm_tick.svg"
                    alt="tick"
                    width={10}
                    height={7}
                    className="min-w-[10px] relative top-[3px]"
                  />
                  Featured case studies on your sustainability efforts.
                </p>
                <p className="flex items-start gap-3 text-[#625F5F] font-bold">
                  <Image
                    src="/assets/img/charm_tick.svg"
                    alt="tick"
                    width={10}
                    height={7}
                    className="min-w-[10px] relative top-[3px]"
                  />
                  Customizable co-branded marketing
                  campaigns.
                </p>
                <p className="flex items-start gap-3 text-[#625F5F] font-bold">
                  <Image
                    src="/assets/img/charm_tick.svg"
                    alt="tick"
                    width={10}
                    height={7}
                    className="min-w-[10px] relative top-[3px]"
                  />
                  Eligibility for the highest level of our Eco-Responsibility Awards.
                </p>
              </div>

              <button 
              onClick={() => handleContactCorporateModal()}
              className="absolute bottom-[25px] left-3 md:left-10 right-3 md:right-10 px-1 py-2 rounded-[10px] bg-[#E5C2A8] font-normal text-[1.5rem] text-[#C26D2D] flex justify-center items-center">
                Get Started
              </button>
            </div>
          </div>

          <div className="w-full max-w-[410px] h-auto 2xl:max-h-[515px] p-3 md:p-10 !pb-36 border border-[#D1D1D2] rounded-[20px]  bg-gradient-to-b from-[#F5F6F8] via-[#D1D1D2] to-[#F2F3F5] drop-shadow-[0px_2px_4px_rgba(0,0,0,0.25)] overflow-hidden">
            <div className="flex flex-col gap-10">
              <div className="flex items-center gap-3">
                <Image
                  src="/assets/img/image 607 platinum.png"
                  alt="image 605 platinum"
                  width={40}
                  height={40}
                />

                <p className="font-bold text-[1.125rem] md:text-[1.75rem] text-[#C26D2D] whitespace-nowrap">
                  Platinum Member
                </p>
              </div>

              <div className="flex flex-col gap-5">
                <p className="flex items-start gap-3 text-black font-bold">
                  <Image
                    src="/assets/img/charm_tick.svg"
                    alt="tick"
                    width={10}
                    height={7}
                    className="min-w-[10px] relative top-[3px]"
                  />
                  All Gold benefits.
                </p>
                <p className="flex items-start gap-3 text-black font-bold">
                  <Image
                    src="/assets/img/charm_tick.svg"
                    alt="tick"
                    width={10}
                    height={7}
                    className="min-w-[10px] relative top-[3px]"
                  />
                  Leadership role in the steering committee for large-scale projects.
                </p>
                <p className="flex items-start gap-3 text-black font-bold">
                  <Image
                    src="/assets/img/charm_tick.svg"
                    alt="tick"
                    width={10}
                    height={7}
                    className="min-w-[10px] relative top-[3px]"
                  />
                  Premium media exposure and press release support.
                </p>
              </div>

              <button 
              onClick={() => handleContactCorporateModal()}
              className="absolute bottom-[25px] left-3 md:left-10 right-3 md:right-10 px-1 py-2 rounded-[10px] bg-[#E5C2A8] font-normal text-[1.5rem] text-[#C26D2D] flex justify-center items-center">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>


    <ContactCorporate
        contactCorporateModal={contactCorporateModal}
        onClose={() => setContactCorporateModal(false)}
      />
    </>
  );
}
