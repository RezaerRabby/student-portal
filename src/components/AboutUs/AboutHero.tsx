import React from "react";
import Image from "next/image";
import sliderImage from "@/assets/HomePageAssets/heroSlider/slider.jpg";

export default function AboutHero() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden text-white bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src={sliderImage}
          alt="About Us Hero Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center select-none"
        />
        {/* Modern dark gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-black/85 via-black/65 to-black/40" />
      </div>

      <div className="container relative mx-auto px-4 z-10">
        <div className="max-w-3xl space-y-6">
          <span className="inline-block bg-ec-accent text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight animate-in fade-in slide-in-from-bottom-6 duration-1000">
            About Our <span className="text-ec-accent bg-clip-text text-transparent bg-gradient-to-r from-ec-accent to-amber-400">Student Portal</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
            We are dedicated to providing a seamless, efficient, and empowering digital experience for students and faculty alike. Our mission is to bridge the gap between academic resources and student success.
          </p>
        </div>
      </div>
    </section>
  );
}
