"use client";

import React from "react";
import Image from "next/image";
import { GraduationCap, Award, Sparkles, Users, ArrowUpRight } from "lucide-react";

// Import local graduation assets
import carasol1 from "@/assets/HomePageAssets/carasol/carasol1.jpg";
import carasol2 from "@/assets/HomePageAssets/carasol/carasol2.jpg";
import carasol3 from "@/assets/HomePageAssets/carasol/carasol3.jpg";
import carasol4 from "@/assets/HomePageAssets/carasol/carasol4.jpg";

const galleryData = [
  {
    image: carasol1,
    title: "The Grand Convocation",
    subtitle: "Honoring the dedication, resilience, and success of our graduates as they mark their academic milestone.",
    tag: "Ceremony 2026",
    icon: GraduationCap,
    gridClass: "lg:col-span-2 lg:row-span-2 md:col-span-2 h-[350px] md:h-[400px] lg:h-[500px]",
  },
  {
    image: carasol2,
    title: "Moments of Pride & Joy",
    subtitle: "Caps tossed high, representing limitless dreams and the beginning of new professional journeys.",
    tag: "Celebration",
    icon: Sparkles,
    gridClass: "lg:col-span-2 lg:row-span-1 md:col-span-1 h-[250px] md:h-[280px] lg:h-[238px]",
  },
  {
    image: carasol3,
    title: "Legacy of Achievement",
    subtitle: "Recognizing outstanding academic performance and leadership roles on campus.",
    tag: "Academic Awards",
    icon: Award,
    gridClass: "lg:col-span-1 lg:row-span-1 md:col-span-1 h-[250px] md:h-[280px] lg:h-[238px]",
  },
  {
    image: carasol4,
    title: "Ties that Bind Us",
    subtitle: "Graduates celebrate lasting friendships formed during their years in the academic community.",
    tag: "Campus Unity",
    icon: Users,
    gridClass: "lg:col-span-1 lg:row-span-1 md:col-span-2 h-[250px] md:h-[280px] lg:h-[238px]",
  },
];

export default function ConvocationGallery() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/30 border-t">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
          <div className="space-y-3">
            <span className="inline-block bg-ec-primary/10 text-ec-primary text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-ec-primary/20">
              Campus Highlights
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl bg-gradient-to-r from-ec-primary via-ec-secondary to-ec-accent bg-clip-text text-transparent">
              Class of 2026 Convocation
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl">
              Take a look back at our recent graduation ceremonies, celebrating the scholars, leaders, and pioneers of tomorrow.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-semibold text-ec-accent group cursor-pointer">
            <span>View full gallery</span>
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryData.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-2xl border bg-card shadow-sm hover:shadow-xl hover:border-ec-primary/30 transition-all duration-500 cursor-pointer ${item.gridClass}`}
              >
                {/* Image Container */}
                <div className="absolute inset-0 w-full h-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center w-full h-full select-none transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle hover zoom overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                  {/* Master dark text readability gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                </div>

                {/* Top Corner Badge (Glassmorphic) */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="inline-flex items-center gap-1 bg-black/45 border border-white/10 text-white text-[11px] font-medium tracking-wide uppercase px-2.5 py-1 rounded-full backdrop-blur-md">
                    <Icon className="size-3.5 text-ec-accent" />
                    {item.tag}
                  </span>
                </div>

                {/* Hover Details Button (Top Right) */}
                <div className="absolute top-4 right-4 z-20 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                  <div className="bg-white/10 hover:bg-white/20 border border-white/20 p-2 rounded-full text-white backdrop-blur-md shadow-md">
                    <ArrowUpRight className="size-4" />
                  </div>
                </div>

                {/* Text Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 z-10 text-white flex flex-col justify-end">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 space-y-2">
                    <h3 className="text-lg md:text-xl font-bold tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed line-clamp-2 md:line-clamp-3 opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
