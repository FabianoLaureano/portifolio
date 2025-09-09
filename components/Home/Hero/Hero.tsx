"use client";

import Image from "next/image";
import React from "react";
import Typewriter from "typewriter-effect";
import ParticlesBackground from "./ParticleBackground";

const Hero = () => {
  return (
    <div className="relative h-screen flex items-center justify-center text-white overflow-hidden flex-col">
      <ParticlesBackground />
      <div className="relative z-10 flex flex-col items-center">
        <div
          className="relative w-[250px] h-[250px] rounded-full border-8 border-[#0c0c48aa] overflow-hidden"
          data-aos="fade-up"
        >
          <Image
            src="/images/s2.jpg"
            alt="heroimage"
            width={300}
            height={300}
            className="absolute -top-8 left-1/2 -translate-x-1/2"
          />
        </div>
        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl mt-6 text-center font-bold tracking-wide"
        >
          Olá, <br /> meu nome é <span className="text-cyan-200">Fabiano</span>
        </h1>

        <h2
          data-aos="fade-up"
          data-aos-delay="400"
          className="mt-5 text-sm px-2 text-center sm:text-2xl font-medium flex items-center"
        >
          <span className="text-cyan-200 font-bold">
            <Typewriter
              options={{
                strings: ["Sou bacharel em ciência da computação, pela UFCG."],
                autoStart: true,
                loop: true,
                delay: 30,
                deleteSpeed: 45,
                wrapperClassName: "pl-2",
              }}
            />
          </span>
        </h2>
      </div>
    </div>
  );
};

export default Hero;
