"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPolaroid() {
  const clipRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const polaroidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!clipRef.current || !maskRef.current || !polaroidRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: clipRef.current,
        start: "center center",
        end: "+=900 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    tl.to(maskRef.current, {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });

    tl.fromTo(
      polaroidRef.current,
      { autoAlpha: 0, scale: 0.8, y: 60 },
      { autoAlpha: 1, scale: 1, y: 0, duration: 0.8, ease: "power2.out" },
      0.75
    );

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((s) => s.kill());
      gsap.killTweensOf([maskRef.current, polaroidRef.current]);
    };
  }, []);

  return (
    <div id="about" className="min-h-screen w-screen bg-[#7A6047]">
      {/* <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <div className="about-subtext !w-3/4">
          <p className="font-extrabold">WE ARE VALORANT</p>
          <p>Blend your style and experience on a global, competitive stage.</p>
          <p>
            Take on foes across Competitive and Unranked modes as well as
            Deathmatch and Spike Rush.
          </p>
        </div>
      </div> */}

      <div ref={clipRef} className="relative h-dvh w-screen" id="clip">
        {/* Expanding background image */}
        <div
          ref={maskRef}
          className="mask-clip-path about-image absolute left-1/2 top-0 z-10 h-[60vh] w-96 origin-center -translate-x-1/2 overflow-hidden md:w-[30vw]"
        >
          <img
            src="/img/hero1.jpg"
            alt="about"
            className="absolute left-0 top-0 h-full w-full object-cover"
          />
        </div>

        {/* Polaroid frame with 4 divs */}
        <div
          ref={polaroidRef}
          className="polaroid-frame absolute left-1/2 top-1/2 z-20 flex flex-col -translate-x-1/2 -translate-y-1/2"
          style={{ width: "680px", height: "560px", pointerEvents: "none" }}
        >
          {/* Top bar */}
          <div className="h-6 bg-[#96846F]"></div>

          <div className="flex flex-1">
            {/* Left vertical bar */}
            <div className="w-6 bg-[#96846F]"></div>

            {/* Transparent middle */}
            <div className="flex-1 bg-transparent"></div>

            {/* Right vertical bar */}
            <div className="w-6 bg-[#96846F]"></div>
          </div>

          {/* Bottom caption area */}
          <div className="bg-[#96846F] py-6 px-4 text-center">
            <p className="text-4xl font-light text-white ">
              Your Moment of Glow
              <br />
              Begins Here.
            </p>
            <p className="text-base font-light text-white mt-5">
               Let’s make this about you. A quiet moment for thoughtful <br />
               treatments designed to restore balance and highlight your natural charm. <br />
               Because feeling good starts here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
