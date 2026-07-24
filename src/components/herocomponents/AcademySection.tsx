"use client";

import React from "react";
import Image from "next/image";
import { BookOpen, Cpu, CheckCircle2, ArrowRight } from "lucide-react";

// Import local academy building assets
import acadamy from "@/assets/HomePageAssets/Acadamy/acadamy.jpg";
import acadamy2 from "@/assets/HomePageAssets/Acadamy/acadamy2.jpg";

export default function AcademySection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-block bg-ec-accent/10 text-ec-accent text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-ec-accent/20">
            Campus Infrastructure
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl bg-gradient-to-r from-ec-primary to-ec-accent bg-clip-text text-transparent">
            Our Academic Facilities & Infrastructure
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Explore the state-of-the-art buildings and laboratories engineered to inspire innovation, learning, and collaboration.
          </p>
        </div>

        {/* Alternate Columns Layout */}
        <div className="space-y-20 md:space-y-28">
          
          {/* Building 1: Main Academic Block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Image (Left) */}
            <div className="relative group overflow-hidden rounded-2xl border bg-muted shadow-lg aspect-[16/10] w-full">
              <Image
                src={acadamy}
                alt="Main Academic Block"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center w-full h-full select-none transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 z-10 flex items-center gap-1.5 bg-black/40 border border-white/10 text-white text-xs font-medium uppercase px-3 py-1 rounded-full backdrop-blur-sm">
                <BookOpen className="size-3.5 text-ec-accent" />
                Main Block
              </div>
            </div>

            {/* Description (Right) */}
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-ec-primary uppercase tracking-widest">
                  Est. Academic Center
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                  The Main Academic Block
                </h3>
              </div>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                The architectural centerpiece of our campus, housing administrative services, executive seminar halls, and the departments of Business, Humanities, and Arts. This building features high-comfort, light-filled environments engineered for focus.
              </p>

              {/* Checklist details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Multi-tier Smart Classrooms",
                  "Faculty Offices & Lounges",
                  "Interactive Presentation Arenas",
                  "Central Library Access Point",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-foreground/80">
                    <CheckCircle2 className="size-4.5 text-ec-primary shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-ec-primary hover:bg-ec-accent text-white font-medium text-sm transition-all duration-300 shadow-md hover:shadow-ec-primary/20 hover:scale-105 cursor-pointer">
                  <span>Explore building schedule</span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Building 2: Science & Engineering Complex */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Description (Left on Desktop, Right on Mobile) */}
            <div className="space-y-6 lg:order-1 order-2">
              <div className="space-y-2">
                <span className="text-xs font-bold text-ec-accent uppercase tracking-widest">
                  Research & Discovery
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                  Science & Innovation Complex
                </h3>
              </div>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                A modern facility dedicated to technological advancement and experimental research. Home to Engineering, Computer Science, and Life Science divisions, this wing features industrial-grade development tools and collaboration zones.
              </p>

              {/* Checklist details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Robotics & Embedded Systems Lab",
                  "Advanced Chemistry Stations",
                  "Supercomputing Sandbox Wing",
                  "Incubators for Student Startups",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-foreground/80">
                    <CheckCircle2 className="size-4.5 text-ec-accent shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-ec-accent hover:bg-ec-primary text-white font-medium text-sm transition-all duration-300 shadow-md hover:shadow-ec-accent/20 hover:scale-105 cursor-pointer">
                  <span>View research wings</span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>

            {/* Image (Right on Desktop, Left on Mobile) */}
            <div className="relative group overflow-hidden rounded-2xl border bg-muted shadow-lg aspect-[16/10] w-full lg:order-2 order-1">
              <Image
                src={acadamy2}
                alt="Science & Innovation Complex"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center w-full h-full select-none transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 z-10 flex items-center gap-1.5 bg-black/40 border border-white/10 text-white text-xs font-medium uppercase px-3 py-1 rounded-full backdrop-blur-sm">
                <Cpu className="size-3.5 text-ec-primary" />
                Science & Tech Wing
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
