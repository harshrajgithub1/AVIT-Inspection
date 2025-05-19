"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Image from "next/image";
import React, { useEffect, useState } from "react";
// import API_URL from "../../../services/apiConfig"

export default function HeaderSlider() {
  const [sliderImages, setSliderImages] = useState([]);
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true, // Auto-slide
    autoplaySpeed: 3000, // Slide every 3 seconds
    arrows: false, // Hide prev/next arrows if not needed
  };

  useEffect(() => {
    async function fetchSliderImages() {
      try {
        const response = await fetch(
          "https://api.recallearth.ae/api/advertisements/page_images/get_page_images/?page_name=event"
        );
        const result = await response.json();
        if (result.status === "success") {
          setSliderImages(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch slider images:", error);
      }
    }

    fetchSliderImages();
  }, []);


  return (
    <div className="slick__slider-flex mt-[130px] mx-10  overflow-hidden">
      <Slider {...settings}>
        {sliderImages.map((img) => (
          <div key={img.id} className="slide">
            <Image
              src={img.image}
              alt={`Slide ${img.id}`}
              width={1320}
              height={400}
              unoptimized={true}
              className="w-full h-auto m-auto object-cover rounded-[20px] shadow-[0px_4px_4px_0px_#00000040] outline-none"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
