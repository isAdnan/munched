"use client";

import React, { useEffect, useRef } from "react";
import localFont from "next/font/local";
import { gsap } from "gsap";

const helvetica_condensed = localFont({
  src: '../public/fonts/helvetica/helvetica_condensed.ttf',
});


const Hero = () => {
  const textRef = useRef(null);

  useEffect(() => {
    const animatedLetters = textRef.current.querySelectorAll(".rotate");
    gsap.to(animatedLetters, {
      rotate: -20,
      duration: 1.5,
      yoyo: true,
      repeat: -1,
      ease: "power1.inOut",
    });
  }, []);

  return (
    <div className="hero @3xs:p-4 md:p-8 h-[92\vh] relative">
      <div className="w-full h-[80vh] relative z-0">
      {/* Background Image */}
      <img src="/12.jpg" className="w-full h-full rounded-[4px] object-cover" />

      

      {/* Text Block */}
      <div className="absolute bottom-0 @3xs:left-[20%] md:left-[18%] lg:left-[12%] xl:left-[8%] transform -translate-x-1/2 z-30">
        <div
          ref={textRef}
          className={`text-[1.5rem] flex font-bold  text-white p-12 ${helvetica_condensed.className}`}
        >
          Welcome to self-dining <br />
          No queues. No calling staff <br />
          Just walk in and eat.
        </div>
      </div>
    </div>

    </div>
  );
};

export default Hero;
