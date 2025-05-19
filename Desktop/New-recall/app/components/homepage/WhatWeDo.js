"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Whatwedo() {
  const router = useRouter();

  const handleRedirect = (path) => {
    router.push(path);
  };

  return (
    <section className="bg-[#F8F8F8] shadow-md pb-120 pt-120 ">
      <div className="container_custom mx-auto">
        <div className="flex justify-between items-center mb-[3.75rem]">
          <div className="p-1">
            <p className="text-[#625F5F] font-bold text-[1.875rem] sm:text-[3.75rem]">What We Do</p>
            <p className="p_br font-gotham-book font-normal text-[1.25rem] text-black">
              We are here to make your journey towards
              <br></br>
              sustainability effortless
              and exciting
            </p>
          </div>

          <div className="w-[120px] h-[120px] flex justify-end items-center">
            <Image
              src="/assets/img/Group 1.png"
              alt="recall-logo"
              width={120}
              height={120}
              layout="responsive"             
              className="rounded-[22px] object-cover "
            />
          </div>
        </div>

        <div>
          <ul className="whatwedo-box">
            <li>
              <Image
                src="/assets/img/Frame 26.png"
                alt="Frame 26"
                width={280}
                height={280}
                layout="responsive"
                className="img_style-img"
              />
            </li>
            <li>
              <Image
                src="/assets/img/Frame 27.png"
                alt="Frame 27"
                width={280}
                height={280}
                layout="responsive"
                className="img_style-img"
              />
            </li>
            <li>
              <Image
                src="/assets/img/Frame 28.png"
                alt="Frame 28"
                width={280}
                height={280}
                layout="responsive"
                className="img_style-img"
              />
            </li>
            <li
            onClick={() => handleRedirect("/corporate")}
            className="cursor-pointer"
            >
              <Image
                src="/assets/img/Frame 29.png"
                alt="Frame 29"
                width={280}
                height={280}
                layout="responsive"
                className="img_style-img"
              />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
