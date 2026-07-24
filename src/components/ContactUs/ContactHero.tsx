import React from "react";
import Image from "next/image";
import academyImage from "@/assets/HomePageAssets/Acadamy/acadamy.jpg";

export default function ContactHero() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden text-white bg-black">
      {/* Background Image with Mask */}
      <div className="absolute inset-0">
        <Image
          src={academyImage}
          alt="Contact Us Hero Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center select-none"
        />
        {/* Dark overlay mask */}
        <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-black/85 via-black/65 to-black/40" />
      </div>

      <div className="container relative mx-auto px-4 z-10 text-center">
        <span className="inline-block bg-ec-primary text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Support Desk
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          Get in Touch With Us
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
          Have questions about admissions, tuition, or campus life? Our dedicated team is here to support your academic journey every step of the way.
        </p>
      </div>
    </section>
  );
}
