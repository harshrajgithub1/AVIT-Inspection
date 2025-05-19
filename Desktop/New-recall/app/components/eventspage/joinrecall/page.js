"use client";

import Image from "next/image";

export default function JoinRecall() {
  return (
    <div className="container_custom mx-auto">
      <div className="flex flex-col lg:flex-row justify-between gap-[100px]">
        <div className="flex flex-col gap-6 lg:w-2/4">
          <h1 className="font-bold text-[2rem] md:text-[2.75rem] text-[#625F5F]">
            Join Recall Events & Workshops: Act, Learn, and Earn!
          </h1>
          <p className="font-gotham-book font-normal text-[1.125rem] md:text-[1.25rem] text-black">
            Step into a world of eco-inspiration with Recall’s events and
            workshops. Designed to educate and empower, they’re your gateway to
            meaningful change and a greener lifestyle.{" "}
          </p>

<div>
          <p className="font-normal text-[1.125rem] md:text-[1.25rem] text-black">
            Why Participate?
            <br />
            <br />
            Learn & Act: Gain practical tips and hands-on experience in
            sustainability.
            <br />
            <br />
            Earn Rewards: Collect Recoins for attending and redeem them for
            eco-friendly perks.
            <br />
            <br />
            Connect: Meet like-minded individuals and grow a community
            passionate about the planet.
            <br />
            <br />
            Create Impact: Turn small steps today into big changes for tomorrow.
            <br />
            <br />
            Explore upcoming events and join the movement for a brighter,
            greener future. Sign up now and start earning rewards for making a
            difference!
          </p>

          </div>
        </div>

        <div className="relative w-full lg:w-[612px] h-auto">
          <Image
            src="/assets/img/Group 1.png"
            alt="recall-logo"
            width={120}
            height={120}
            className="rounded-[22px] absolute right-0 lg:right-0"
          />
          <div className="text-right">
            <Image
              src="/assets/img/Ellipse 1334.svg"
              alt="Ellipse 1334"
              width={612}
              height={400}
              className="w-full md:w-3/4 lg:w-2/3 h-auto object-cover m-auto lg:mr-0 block"
            /></div>

          <div className="box_withIMG flex flex-col w-3/4 lg:w-1/2 mt-[-80px] lg:mt-[-130px] ml-0">
            <div className="relative z-10">
              <Image
                src="/assets/img/Rectangle164115.png"
                alt="Frame 1171281016.png"
                width={612}
                height={400}
                className="w-full h-auto object-cover"
              />
              <Image
                src="/assets/img/Rectangle 1.png"
                alt="Rectangle 164115.svg"
                width={612}
                height={400}
                className="w-full h-auto object-cover"
              />
              <Image
                src="/assets/img/Rectangle164119.png"
                alt="Rectangle 164119"
                width={612}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
