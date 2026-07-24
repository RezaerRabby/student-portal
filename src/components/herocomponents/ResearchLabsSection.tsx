"use client";

import React from "react";
import Image from "next/image";
import { Cpu, FlaskConical, Network, ArrowRight, Activity, Calendar } from "lucide-react";

// Import local lab assets
import lab1 from "@/assets/HomePageAssets/lab/lab-1.jpg";
import lab2 from "@/assets/HomePageAssets/lab/lab-2.jpg";
import resurce10 from "@/assets/HomePageAssets/lab/resurce10.jpg";

const labData = [
  {
    image: lab1,
    title: "Robotics & AI Research Lab",
    subtitle: "Equipped with advanced embedded systems, sensor kits, and robotic micro-controllers to pioneer autonomous software and deep learning models.",
    tag: "Autonomous Systems",
    icon: Cpu,
    stats: "14 Active Projects",
    access: "24/7 Scholar Access",
    badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  },
  {
    image: lab2,
    title: "Molecular Science & Bio-Tech",
    subtitle: "Advanced digital microscopes, fume hoods, and analytical spectroscopy machines supporting chemical engineering and organic synthesis studies.",
    tag: "Chemical Synthesis",
    icon: FlaskConical,
    stats: "8 Research Grants",
    access: "Faculty Supervised",
    badgeColor: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  },
  {
    image: resurce10,
    title: "High-Performance Computing Center",
    subtitle: "Supercomputing racks and server environments designed for deep data modeling, meteorological analysis, and cryptological operations.",
    tag: "Data Science",
    icon: Network,
    stats: "22 Published Studies",
    access: "System Authorized Only",
    badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  },
];

export default function ResearchLabsSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background via-muted/10 to-background border-t">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-block bg-ec-primary/10 text-ec-primary text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-ec-primary/20">
            Scientific Discovery
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl bg-gradient-to-r from-ec-primary via-ec-secondary to-ec-accent bg-clip-text text-transparent">
            Research & Laboratory Centers
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Step inside our collaborative workspaces where students and professors conduct experimental investigations that shape global solutions.
          </p>
        </div>

        {/* Labs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {labData.map((lab, index) => {
            const Icon = lab.icon;
            return (
              <div
                key={index}
                className="group flex flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm hover:shadow-xl hover:border-ec-accent/25 transition-all duration-300"
              >
                {/* Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden w-full bg-muted">
                  <Image
                    src={lab.image}
                    alt={lab.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors duration-500" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <span className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider ${lab.badgeColor}`}>
                        <Icon className="size-3 shrink-0" />
                        {lab.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-ec-accent">
                      {lab.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                      {lab.subtitle}
                    </p>
                  </div>

                  {/* Metadata and Stats */}
                  <div className="pt-3 border-t border-muted-foreground/10 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Activity className="size-3.5 text-ec-primary shrink-0" />
                      <span className="font-medium text-foreground/80">{lab.stats}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="size-3.5 text-ec-accent shrink-0" />
                      <span>{lab.access}</span>
                    </div>
                  </div>

                  {/* Interaction Link */}
                  <div className="pt-1 flex items-center gap-1.5 text-xs font-semibold text-ec-accent group-hover:text-ec-primary cursor-pointer transition-colors duration-300 w-fit">
                    <span>Reserve workbench / view guidelines</span>
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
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
