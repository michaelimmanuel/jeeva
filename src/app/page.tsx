import { gsap } from "gsap";
import { ScrollTrigger} from "gsap/all";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Carousel from "@/components/Carousel";
import ColorBlockParallax from "@/components/Paralax";
import About from "@/components/ScalledImage";
import HotspotSection from "@/components/HotSpots";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  return (
      <main>
        {/* <NavBar /> */}
        <Hero />
                <div className='bg-[#7A6047] h-72'/>
        <Carousel />
        <div className='bg-[#7A6047] h-72'/>
        <div className='bg-[#7A6047] h-72'/>
        <HotspotSection/>
        <div className='bg-[#7A6047] h-72'/>
        <ColorBlockParallax />
        <div className='bg-[#7A6047] h-72'/>
        <About />
      </main>
  );
}
