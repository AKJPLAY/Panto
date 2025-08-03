"use client";
import { Search } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-white bg-black">
      {/* Background image */}
      <Image
        src="/assets/hero-image.png" // replace with your image path
        alt="Interior Hero"
        layout="fill"
        objectFit="cover"
        objectPosition="center"
        priority
        className="z-0"
      />

      {/* Overlay for dark effect */}
      <div className="absolute inset-0  bg-opacity-60 z-10"></div>

      {/* Main Content */}
      <div className="relative z-20 text-center px-4 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Make Your Interior More <br /> Minimalistic & Modern
        </h1>
        <p className="mt-4 text-lg text-gray-200">
          Turn your room with panto into a lot more minimalist <br />
          and modern with ease and speed
        </p>

        {/* Search Input */}
        <div className="mt-8 flex items-center justify-center">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Search furniture"
              className="w-full py-3 pl-6 pr-12 rounded-full bg-white/20 text-white placeholder-white focus:outline-none backdrop-blur-md border border-white/30"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#E58411] p-2 rounded-full">
              <Search size={20} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
