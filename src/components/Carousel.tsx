"use client";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import CarouselCard from "./CarouselCard";

const cards = [
  { overlayText: "Hair" },
  { overlayText: "Face" },
  { overlayText: "Body" },
];

const Carousel = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <section className="bg-[#7A6047] py-12 px-4 md:px-12">
      {isMobile ? (
        // 👉 Mobile: Swiper Carousel
        <Swiper
          loop={true}
          spaceBetween={16}
          centeredSlides={true}
          slidesPerView={1.2}
          style={{ overflow: "visible" }}
        >
          {cards.map((card, idx) => (
            <SwiperSlide key={idx} className="flex justify-center">
              <CarouselCard overlayText={card.overlayText} imageSrc="" />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        // 👉 Desktop: Static layout
        <div className="grid grid-cols-3 gap-8 justify-items-center">
          {cards.map((card, idx) => (
            <div key={idx} className="w-64 md:-rotate-2 md:translate-y-5">
              <CarouselCard overlayText={card.overlayText} imageSrc="" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Carousel;
