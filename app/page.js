"use client";

import { useEffect, useState } from "react";
import Hero from "@/src/Hero";
import Lenis from "@studio-freight/lenis";
import About from "@/src/About";
import Nav from "@/src/Nav";
import Workin from "@/src/Workin";
import Footer from "@/src/Footer";
import localFont from "next/font/local";

const helvetica_Extra = localFont({
  src: "../public/fonts/helvetica/Helvetica-Extra-Compressed-Regular.otf",
});

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  // Smooth Scroll Init
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: false });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Preloader Logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false); 
    }, 150); 

    return () => clearTimeout(timer);
  }, []);
  

    const socialLinks = [
    { text: "About", href: "https://www.youtube.com/@heiadnan" },
    { text: "Location", href: "https://discord.gg/" },
    { text: "Help", href: "https://github.com/cleanbuildstudio" },
  ];


  return (
    
    <div className="">
{/*
    {isLoading && (
      <Preloader />
    )}
*/}
      <Hero />
      {/* Sticky Navbar */}
      <div className="sticky top-0 z-50 @3xs:px-4 md:px-12 py-4  text-black">
        <div className="flex justify-between items-center">
          <div className={`tracking-wider @3xs:text-[18px] md:text-[32px] ${helvetica_Extra.className}`}>
            <img src="/Munched.png" className="w-[10rem]" />
          </div>
          <nav className="flex @3xs:gap-3 md:gap-8 @3xs:text-[14px] md:text-[20px] ">
            {socialLinks.map(({ text, href }, index) => (
            <a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-block h-[28px] overflow-hidden mix-blend-difference "
            >
              <span className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                {text}
              </span>
              <span className="absolute top-full left-0 block transition-transform duration-300 ease-in-out group-hover:-translate-y-[100%]">
                {text}
              </span>
            </a>
          ))}
          </nav>
        </div>
      </div>

      {/* Content to Scroll */}
      <div className="">
         <About />
        <Workin />
        <Footer />
      </div>
    </div>
  );
}
