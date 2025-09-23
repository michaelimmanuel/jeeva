"use client"
import Image from "next/image"
import React from "react"
import { SplitText } from "gsap/all"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, SplitText)

const Hero = () => {
  useGSAP(() => {
    const heroSplit = new SplitText(".title", { type: "chars, words" })
    const paragraphSplit = new SplitText(".subtitle", { type: "lines" })

    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1,
      ease: "expo.out",
      stagger: 0.06,
    })

    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.1,
      delay: 1,
    })
  }, [])

  return (
    <section id="hero" className="relative z-10 w-full">
      {/* Hero Image + Text container */}
      <div className="relative w-full h-screen">
        <Image
          src="/img/hero1.jpg"
          alt="Hero Image"
          fill
          priority
          className="hero-img object-cover w-full h-full"
        />

        {/* Text overlays (mobile + desktop) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center px-6 text-center space-y-6 z-10">
          <h1 className="title font-title text-3xl sm:text-4xl md:text-[8vw] text-white leading-tight">
            Beauty In Every Detail
          </h1>
          <p className="subtitle font-body text-base sm:text-lg md:text-2xl text-white/90 leading-relaxed max-w-md md:max-w-none">
            Your beauty is celebrated through <br /> every precise touch.
          </p>
        </div>

        {/* Dots layer (desktop only) */}
        <div className="hidden md:block dots-layer absolute inset-0 z-20">
          <div className="absolute inset-0 flex flex-wrap justify-center items-center gap-8 pointer-events-none">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="dot w-6 h-6 bg-white rounded-full opacity-0"
              />
            ))}
          </div>
        </div>

        {/* Gradient overlay (always on bottom) */}
        <div className="absolute bottom-0 left-0 w-full h-40 md:h-64 bg-gradient-to-b from-transparent to-[#7A6047]" />
      </div>
    </section>
  )
}

export default Hero
