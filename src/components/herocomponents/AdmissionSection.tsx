"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Compass, FileText, MapPin, Clock, Phone, ArrowRight } from "lucide-react";

// Import local admission office asset
import admissionOffice from "@/assets/HomePageAssets/admision office.jpg";

export default function AdmissionSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-background border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Image & Floating Badge (Left Column) */}
          <div className="relative group overflow-hidden rounded-2xl border bg-muted shadow-xl aspect-[16/11] w-full">
            <Image
              src={admissionOffice}
              alt="Admission & Student Welcome Office"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center w-full h-full select-none transition-transform duration-700 ease-out group-hover:scale-103"
            />
            {/* Dark overlay mask */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
            
            {/* Floating Glassmorphic Badge */}
            <div className="absolute bottom-6 left-6 right-6 z-10 p-4 rounded-xl bg-black/60 border border-white/10 backdrop-blur-md text-white flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-ec-accent uppercase tracking-widest">Visitor Info</p>
                <h4 className="text-sm font-semibold">Central Admission Building</h4>
              </div>
              <span className="flex items-center gap-1 bg-ec-primary text-white text-[11px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Block A
              </span>
            </div>
          </div>

          {/* Details & Action Steps (Right Column) */}
          <div className="space-y-7">
            <div className="space-y-3">
              <span className="inline-block bg-ec-accent/10 text-ec-accent text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-ec-accent/20">
                Start Your Journey
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl bg-gradient-to-r from-ec-primary to-ec-accent bg-clip-text text-transparent">
                Admission & Welcome Center
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Located at the entrance of our main campus, the Admission Office is the central support point for prospective students, parents, and visitors seeking counseling and enrollment services.
              </p>
            </div>

            {/* Structured Points */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex items-center justify-center size-10 rounded-xl bg-ec-primary/10 border border-ec-primary/20 text-ec-primary shrink-0 mt-0.5">
                  <Compass className="size-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">Program & Academic Counseling</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                    Consult with our advisor officers to explore under-graduate and graduate program paths aligned with your career goals.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex items-center justify-center size-10 rounded-xl bg-ec-accent/10 border border-ec-accent/20 text-ec-accent shrink-0 mt-0.5">
                  <FileText className="size-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">Document Evaluation & Transfers</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                    Get quick responses for transcript validation, subject credits transfer, and step-by-step online registration guides.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex items-center justify-center size-10 rounded-xl bg-ec-primary/10 border border-ec-primary/20 text-ec-primary shrink-0 mt-0.5">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">Guided Campus Tours</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                    Experience our student community firsthand. Book campus visits, check active research labs, and discover social clubs.
                  </p>
                </div>
              </div>
            </div>

            {/* Office metadata list */}
            <div className="p-4 rounded-xl border bg-muted/30 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Clock className="size-4.5 text-ec-accent shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Office Hours</p>
                  <p className="mt-0.5">Mon – Fri: 9:00 AM – 5:00 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Phone className="size-4.5 text-ec-primary shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Contact Helpline</p>
                  <p className="mt-0.5">+1 (555) 019-2834 | admissions@edu.org</p>
                </div>
              </div>
            </div>

            {/* Actions buttons */}
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-ec-primary hover:bg-ec-accent text-white font-medium text-sm transition-all duration-300 shadow-md hover:shadow-ec-primary/20 hover:scale-105 cursor-pointer"
              >
                <span>Register Online</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border bg-card hover:bg-muted text-foreground font-medium text-sm transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                <span>Contact Office</span>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
