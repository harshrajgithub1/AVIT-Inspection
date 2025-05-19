"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
// import Slider from "react-slick";
import dynamic from "next/dynamic";
import API_URL from "@/app/services/apiConfig";
import { useEffect, useState } from "react";

const Slider = dynamic(() => import("react-slick"), { ssr: false });

const settings = {
  dots: false,
  infinite: true,
  speed: 400,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true, // Auto-slide
  autoplaySpeed: 6000, // Slide every 3 seconds
  arrows: false, // Hide prev/next arrows if not needed
};

export default function HeadBanner() {
  const [pageImage, setPageImage] = useState([]);

  // const images = [
  //   { src: "/assets/img/Children.jpg", alt: "Slide 1" },
  //   { src: "/assets/img/Plant.jpg", alt: "Slide 2" },
  //   { src: "/assets/img/Frame 18.png", alt: "Slide 3" },
  // ];

  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  // const [images, setImages] = useState([
  //   "/assets/img/Frame 18.png",
  //   "/assets/img/Children.jpg",
  //   "/assets/img/Frame 18.png"
  // ]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          `${API_URL}/advertisements/page_images/get_page_images/?page_name=home`
        );
        const data = await response.json();
        if (data.status === "success") {
          const fetchedImages = data.data.map((img) => img.image);
          setImages(fetchedImages);
        }
      } catch (error) {
        console.error("Error fetching images:", error);
      }
    };

    fetchEvents();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
        setFade(true);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [images]);

  return (
    <div className="rounded-bl-[50px] rounded-br-[50px] border bg-gradient-to-b from-white/25 to-[#89CEF0]/45 bg-cover bg-center"
      style={{ backgroundImage: "linear-gradient(180deg, rgba(255, 255, 255, 0.225) 0%, rgba(137, 206, 240, 0.45) 100%), url('/assets/img/Frame 10.png')", }}>
      <div className="mx-auto mx-3 md:mx-[2.5rem]">
        <div className="mt-[9.25rem] md:mb-[46px] rounded-[24px] bg-[linear-gradient(176.38deg,_rgba(255,255,255,0.06)_2.9%,_rgba(167,218,243,0.06)_39.81%,_rgba(255,255,255,0.2)_97.02%)] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] backdrop-blur-[16px]">
          <div className="row items-center">
            <div className="col-md-7 order-last md:order-first">
              <div className="px-5 md:px-10 py-10 text-white">
                <h1 className="font-bold text-[2.75rem] text-white [text-shadow:0px_2px_4px_#00000040] mb-30">
                      The sustainable way to an<br className="hidden min-[1199px]:block"/> eco-responsible lifestyle.
                </h1>
                <p className="font-medium text-[1.25rem] [text-shadow:0px_2px_4px_#00000040] mb-30">
                  We are here to make your journey towards sustainability <br className="hidden min-[1199px]:block"/>effortless
                  and exciting
                </p>

                <div className="">
                  <p className="font-medium text-[1.25rem] mx-[17px] mb-[3px] [text-shadow:0px_2px_4px_#00000040]">
                    Download Recall App
                  </p>
                  <div className="w-[252px] h-[55px] shadow-custom-lg backdrop-blur-custom rounded-[10px] px-5 py-3 flex gap-3 bg-white bg-opacity-50">
                    <button className="w-[100px] shadow-custom items-center justify-center relative flex gap-1 font-medium text-black bg-white px-5 py-1 rounded-[4px]"
                      onClick={() => window.location.href = "https://apps.apple.com/in/app/recall/id6739862678"}
                    >
                      <Image
                        src="/assets/img/ic_baseline-apple.svg"
                        alt="apple"
                        width={16}
                        height={16}

                      />
                      ios
                    </button>
                    <button className="w-[100px] shadow-custom items-center justify-center relative flex gap-1 font-medium text-black bg-white px-1 py-0.5 rounded-[4px]"
                      onClick={() => window.location.href = "https://play.google.com/store/apps/details?id=com.recallfzco.recall"}
                    >
                      <Image
                        src="/assets/img/uil_android.svg"
                        alt="android"
                        width={16}
                        height={16}
                      />
                      android
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-5">
              <div className="overflow-hidden w-full h-full p-3 flex justify-center items-center">
                {images.length > 0 && (
                  <div className="w-full h-full order-1 md:order-3 p-[14.4px] border-gray-400/50 border-[0.973px] rounded-[24px] bg-white/50 shadow-[0px_3.891px_3.891px_rgba(0,0,0,0.25)] backdrop-blur-[12px]">
                    <div className="w-full h-auto md:h-[29.563rem] relative rounded-[24px] overflow-hidden">
                      <Image
                        src={images[currentIndex]}
                        fill
                        unoptimized={true}
                        alt="img"

                        className={`!relative w-full h-full z transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-50"
                          } object-cover rounded-[24px]`}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
