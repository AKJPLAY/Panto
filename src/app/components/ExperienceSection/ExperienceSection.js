"use client";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
export default function ExperienceSection() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Left Column - Image */}
        <div>
          
          <Image
            src="/assets/left-image.png"
            alt="Experience"
            width={600}
            height={400}
            className="w-full h-auto object-cover rounded-lg"
          />
        </div>

        {/* Right Column - Text Content */}
        <div className="px-2 sm:px-20">
          <p className="text-sm font-semibold text-[#E58411] uppercase mb-2">
            Experiences
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            We provide you the best experience
          </h2>
          <p className="text-gray-600 mb-6">
            You don’t have to worry about the result because all of these interiors
            are made by people who are professionals in their fields with an elegant
            and luxurious style and with premium quality materials.
          </p>
          <a href="#" className="flex items-center text-sm font-medium text-[#E58411] group">
              More Info
              <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={16} />
            </a>
        </div>
      </div>
    </section>
  );
}
