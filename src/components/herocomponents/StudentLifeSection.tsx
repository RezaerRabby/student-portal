"use client";

import React from "react";
import Image from "next/image";
import { Sun, Coffee, Trees, Laptop, Palette, Gamepad2, ArrowRight } from "lucide-react";

// Import local summer assets
import summer1 from "@/assets/HomePageAssets/summer-campus-life.jpg";
import summer2 from "@/assets/HomePageAssets/summer-campusLife.jpg";
import summer3 from "@/assets/HomePageAssets/summer-campus Life.jpg";

// Import local club assets
import club1 from "@/assets/HomePageAssets/club/club-1.jpg";
import club2 from "@/assets/HomePageAssets/club/club-2.jpg";
import club3 from "@/assets/HomePageAssets/club/club-3.jpg";

const experienceData = [
  {
    image: summer1,
    category: "Campus Life",
    title: "Summer Social Hubs",
    description: "Students relaxing, sharing ideas, and enjoying outdoor study sessions in our green campus plazas during the summer months.",
    icon: Sun,
    badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  {
    image: summer2,
    category: "Campus Life",
    title: "Outdoor Study Havens",
    description: "Lush lawns and shaded courtyards provide the perfect backdrop for collaborative learning and revision sessions under the sun.",
    icon: Trees,
    badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  {
    image: summer3,
    category: "Campus Life",
    title: "Vibrant Community Spaces",
    description: "Connecting with peers, building lifelong friendships, and experiencing a lively, inclusive campus environment.",
    icon: Coffee,
    badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  {
    image: club1,
    category: "Student Clubs",
    title: "Tech & Coding Societies",
    description: "Interactive workshops, code labs, and hackathons where students collaborate to build applications and solve algorithmic challenges.",
    icon: Laptop,
    badgeColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
  },
  {
    image: club2,
    category: "Student Clubs",
    title: "Creative & Design Hubs",
    description: "Brainstorming and working on collaborative multimedia, art, and UX design projects using industry-standard digital tools.",
    icon: Palette,
    badgeColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
  },
  {
    image: club3,
    category: "Student Clubs",
    title: "Recreational & Gaming Clubs",
    description: "Fostering teamwork, communication, and strategy through board games, esports leagues, and weekend tournaments.",
    icon: Gamepad2,
    badgeColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
  },
];

export default function StudentLifeSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-muted/30 via-background to-muted/20 border-t">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-block bg-ec-primary/10 text-ec-primary text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-ec-primary/20">
            Student Life
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl bg-gradient-to-r from-ec-primary to-ec-accent bg-clip-text text-transparent">
            Vibrant Campus & Student Activities
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Life at the portal extends far beyond the classroom. Discover our student-led clubs, summer campus activities, and social hubs.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experienceData.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group flex flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm hover:shadow-xl hover:border-ec-primary/25 transition-all duration-300"
              >
                {/* Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden w-full bg-muted">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <span className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider ${item.badgeColor}`}>
                        <Icon className="size-3 shrink-0" />
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-ec-primary">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Read More Link */}
                  <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold text-ec-primary group-hover:text-ec-accent cursor-pointer transition-colors duration-300 w-fit">
                    <span>Read more</span>
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Actions at the Bottom */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-ec-primary hover:bg-ec-accent text-white font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-ec-primary/20 hover:scale-[1.02] cursor-pointer">
            <span>Explore all student clubs</span>
            <ArrowRight className="size-4" />
          </button>
          <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-muted hover:bg-muted/80 text-foreground border font-semibold text-sm transition-all duration-300 hover:scale-[1.02] cursor-pointer">
            <span>Summer calendar & events</span>
          </button>
        </div>
      </div>
    </section>
  );
}
