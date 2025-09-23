"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CarouselCardProps {
  imageSrc: string;
  overlayText: string;
}

const CarouselCard: React.FC<CarouselCardProps> = ({ imageSrc, overlayText }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      // entry animation
      gsap.fromTo(
        cardRef.current,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  // mouse move tilt (desktop only)
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current || window.innerWidth < 768) return; // disable tilt on mobile

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -20;
    const rotateY = ((x / rect.width) - 0.5) * 20;

    gsap.to(cardRef.current, {
      rotateX,
      rotateY,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 1000,
    });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current || window.innerWidth < 768) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power3.out",
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="
        relative w-full max-w-sm aspect-[4/5] 
        mx-auto flex items-center justify-center 
        overflow-hidden shadow-lg 
        bg-neutral-900 rounded-xl 
        will-change-transform
      "
    >
      {/* Overlay text */}
      <div className="
        absolute inset-0 flex items-center justify-center 
        w-full h-full bg-black/50 text-white 
        text-xl sm:text-2xl md:text-4xl 
        font-semibold z-10 text-center px-4 
        pointer-events-none
      ">
        {overlayText}
      </div>

      {/* Background image */}
      <div
        className="w-full h-full bg-white bg-cover bg-center"
        style={{ backgroundImage: `url(${imageSrc})` }}
      />
    </div>
  );
};

export default CarouselCard;
