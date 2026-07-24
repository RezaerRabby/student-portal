"use client";

import React from "react";
import { Target, Eye, Award, TrendingUp } from "lucide-react";

const pillarsData = [
  {
    number: "01",
    pillar: "Our Mission",
    title: "Fostering Student Empowerment",
    description: "To provide a student-centric learning environment that cultivates academic excellence, critical thinking, and social responsibility.",
    icon: Target,
    badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    numberColor: "text-emerald-500/15 dark:text-emerald-500/10",
    hoverBorder: "hover:border-emerald-500/30 hover:shadow-emerald-500/5",
  },
  {
    number: "02",
    pillar: "Our Vision",
    title: "Pioneering Global Innovation",
    description: "To be recognized globally as a leader in digital education, high-impact interdisciplinary research, and civic engagement.",
    icon: Eye,
    badgeColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    numberColor: "text-indigo-500/15 dark:text-indigo-500/10",
    hoverBorder: "hover:border-indigo-500/30 hover:shadow-indigo-500/5",
  },
  {
    number: "03",
    pillar: "Education Quality",
    title: "Accredited Academic Excellence",
    description: "Consistently delivering high-caliber educational standards backed by top-tier credentials, state-of-the-art labs, and expert mentorship.",
    icon: Award,
    badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    numberColor: "text-amber-500/15 dark:text-amber-500/10",
    hoverBorder: "hover:border-amber-500/30 hover:shadow-amber-500/5",
  },
  {
    number: "04",
    pillar: "Our Goal",
    title: "Cultivating Lifelong Success",
    description: "Equipping graduates with market-ready practical skills, ethical leadership, and professional agility to thrive in a global economy.",
    icon: TrendingUp,
    badgeColor: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    numberColor: "text-rose-500/15 dark:text-rose-500/10",
    hoverBorder: "hover:border-rose-500/30 hover:shadow-rose-500/5",
  },
];

export default function CorePillarsSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background via-muted/10 to-background border-t">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-block bg-ec-primary/10 text-ec-primary text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-ec-primary/20">
            Our Foundations
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl bg-gradient-to-r from-ec-primary to-ec-accent bg-clip-text text-transparent">
            Core Pillars of Excellence
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Guided by clear values, we strive to build a pathway of academic growth, technological innovation, and lifelong impact for every student.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillarsData.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 ${item.hoverBorder} hover:shadow-xl hover:-translate-y-1.5`}
              >
                {/* Floating Large Number Watermark */}
                <div className={`absolute top-4 right-6 text-6xl font-black select-none pointer-events-none transition-transform duration-500 group-hover:scale-110 ${item.numberColor}`}>
                  {item.number}
                </div>

                <div className="space-y-6">
                  {/* Icon Badge */}
                  <div className="flex">
                    <span className={`inline-flex items-center gap-1.5 border px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.badgeColor}`}>
                      <Icon className="size-3.5 shrink-0" />
                      {item.pillar}
                    </span>
                  </div>

                  {/* Text Details */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-ec-primary transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Card footer style border */}
                <div className="mt-8 pt-4 border-t border-muted/50 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Pillar {item.number}</span>
                  <span className="font-semibold text-ec-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn More →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
