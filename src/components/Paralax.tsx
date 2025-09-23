"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScatteredParallax() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const layers = gsap.utils.toArray<HTMLDivElement>(".parallax-layer");

    const speeds = [800, 1000, 2000]; // adjust per layer

    // Animate layers
    layers.forEach((layer, i) => {
      gsap.to(layer, {
        y: speeds[i],
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    // Pin the text wrapper
    if (textWrapperRef.current) {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "center top",
        pin: textWrapperRef.current,
        pinSpacing: true, // keep space so layout doesn’t collapse
      });
    }
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-[300vh] overflow-hidden bg-[#7A6047]"
    >
<div className="parallax-layer absolute inset-0">
  {/* Left side */}
  <div className="absolute top-[5%] left-[4%] w-36 aspect-[9/16] bg-red-500" />
  <div className="absolute top-[45%] left-[10%] w-64 aspect-[9/16] bg-red-600" />

  {/* Right side */}
  <div className="absolute top-[25%] right-[6%] w-52 aspect-[9/16] bg-red-400" />
</div>

{/* Layer 2 (green, midground) */}
<div className="parallax-layer absolute inset-0">
  {/* Left side */}
  <div className="absolute top-[15%] left-[7%] w-72 aspect-[9/16] bg-green-500" />

  {/* Right side */}
  <div className="absolute top-[55%] right-[5%] w-48 aspect-[9/16] bg-green-600" />
  <div className="absolute top-[80%] right-[12%] w-64 aspect-[9/16] bg-green-400" />
</div>

{/* Layer 3 (blue, foreground, fastest) */}
<div className="parallax-layer absolute inset-0">
  {/* Left side */}
  <div className="absolute top-[35%] left-[8%] w-80 aspect-[9/16] bg-blue-500" />

  {/* Right side */}
  <div className="absolute top-[10%] right-[10%] w-60 aspect-[9/16] bg-blue-600" />
  <div className="absolute top-[70%] right-[6%] w-72 aspect-[9/16] bg-blue-400" />
</div>

      {/* Pinned Text Overlay */}
      <div
        ref={textWrapperRef}
        className="relative z-10 flex h-screen items-center justify-center"
      >
        <h1 className="text-5xl font-bold text-white capitalize text-center">the art of <br />Understated Beauty</h1>
      </div>
    </section>
  );
}
