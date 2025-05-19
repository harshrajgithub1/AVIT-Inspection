"use client";
import Image from "next/image";
import Link from "next/link";
export default function Footer() {
  return (
    <footer className="footer bg-[#F7F9FC] pb-0 xl:pb-16 py-16 mt-[120px]">
      <div className="container_custom mx-auto">
        <div className="flex flex-col-reverse md:flex-row justify-between px-3 lg:px-12 xl:px-24">
          <div className="flex flex-col justify-center items-center">
            <div className="flex flex-col gap-3 justify-center items-center">
              <div className="">
                <Image
                  src="/assets/img/Frame.svg"
                  alt=""
                  width={143}
                  height={161}
                  className="cursor-pointer"
                />
              </div>
              <div className="py-2">
                <Image
                  src="/assets/img/Frame 1171281082.svg"
                  alt=""
                  width={143}
                  height={26}
                  className="cursor-pointer"
                />
              </div>
              <p className="text-black font-gotham-book">An S2Loop.inc initiative</p>
            </div>

            <div className="flex flex-col gap-10 mt-10">
              <ul className="flex gap-4">
                <li className="border border-black px-[10px] py-[10px] rounded-full cursor-pointer">
                  <Image
                    src="/assets/img/icon-park-solid_instagram.svg"
                    alt=""
                    width={19}
                    height={19}
                  />
                </li>
                <li className="border border-black px-[10px] py-[10px] rounded-full cursor-pointer">
                  <Image
                    src="/assets/img/entypo-social_facebook.svg"
                    alt=""
                    width={19}
                    height={19}
                  />
                </li>
                <li className="border border-black px-[10px] py-[10px] rounded-full cursor-pointer">
                  <Image
                    src="/assets/img/prime_twitter.svg"
                    alt=""
                    width={19}
                    height={19}
                  />
                </li>
                <li className="border border-black px-[10px] py-[10px] rounded-full cursor-pointer">
                  <Image
                    src="/assets/img/mdi_linkedin.svg"
                    alt=""
                    width={19}
                    height={19}
                  />
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-center md:justify-between gap-10 md:gap-24">

            <div>
              <ul className="text-center md:text-left">
                <li className="text-black font-gotham-book cursor-pointer pb-6">
                <Link href="/">Home</Link></li>
                <li className="text-black font-gotham-book cursor-pointer pb-6">
                <Link href="https://store.recallearth.ae/">The Recall Store</Link>
                </li>
                <li className="text-black font-gotham-book cursor-pointer pb-6">
                <Link href="/recycling">Recycling with Recall</Link>
                </li>
                <li className="text-black font-gotham-book cursor-pointer pb-6">
                <Link href="/">Contact Us
                </Link></li>
              </ul>
            </div>
            <div>
              <ul className="text-center md:text-left">
                <li className="text-black font-gotham-book cursor-pointer pb-6">
                <Link href="/privacy-policy">Privacy Policy</Link>
                </li>
                <li className="text-black font-gotham-book cursor-pointer pb-6">Terms of Use</li>

                <li className="hidden md:block text-black font-gotham-book cursor-pointer pb-6">Recall - FZCO <br/>
                Building A1, Dubai Digital Park, <br/>
                Dubai Silicon Oasis, <br/>
                Dubai, UAE
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-center lg:justify-end text-center md:text-left px-3 md:px-24 mt-10 xl:mt-0">
          <ul className="flex flex-col md:flex-row gap-3 lg:gap-24">
          <li className="block md:hidden   text-black font-gotham-book cursor-pointer pb-6">Recall - FZCO <br/>
                Building A1, Dubai Digital Park, <br/>
                Dubai Silicon Oasis, <br/>
                Dubai, UAE
                </li>
            <li className="text-black font-gotham-book flex justify-center gap-2">
              <Image
              src="/assets/img/material-symbols_call.png"
              alt="call"
              width={20}
              height={20}
              />
              <Link href="#">+971-58-588-ZERO (9376)</Link></li>
            <li className="text-black font-gotham-book flex justify-center gap-2">
            <Image
              src="/assets/img/ic_baseline-email.png"
              alt="call"
              width={20}
              height={20}
              />
              <Link href="#">info@recallearth.ae</Link></li>
          </ul>
        </div>

        <div className="border-t border-[#625F5F] flex justify-center md:justify-start mt-10">
          <p className="my-10 text-black font-gotham-book text-center md:text-left">
            © 2025 All rights reserved by RecallFZCO
          </p>
        </div>
      </div>
    </footer>
  );
}


















  {/* <div>
              <p className="font-gotham-book text-black font-gotham-book cursor-pointer ">Recall - FZCO</p>
              <p className="font-gotham-book text-black font-gotham-book cursor-pointer ">Building A1, Dubai Digital Park,</p>
              <p className="font-gotham-book text-black font-gotham-book cursor-pointer ">Dubai Silicon Oasis,</p>
              <p className="font-gotham-book text-black font-gotham-book cursor-pointer ">Dubai, UAE</p>
            </div> */}

