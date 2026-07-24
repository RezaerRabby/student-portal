"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

// Import local assets
import slider1 from "@/assets/HomePageAssets/heroSlider/slider.jpg";
import slider2 from "@/assets/HomePageAssets/heroSlider/slider2.jpg";
import slider3 from "@/assets/HomePageAssets/heroSlider/slider3.jpg";
import slider4 from "@/assets/HomePageAssets/heroSlider/slider4.jpg";

const slidesData = [
  {
    image: slider1,
    title: "Welcome to Student Portal",
    subtitle: "Your all-in-one platform for academic progress, tuition management, course enrollment, and student life.",
    ctaText: "Login to Portal",
    ctaLink: "/login",
  },
  {
    image: slider2,
    title: "Empowering Your Academic Journey",
    subtitle: "Track your grades, check scheduled classes, and stay updated with live notifications from university departments.",
    ctaText: "Login to check Grades",
    ctaLink: "/login",
  },
  {
    image: slider3,
    title: "Seamless Tuition & Fees Payment",
    subtitle: "View fee statements, check pending dues, and pay securely using integrated online payment gateways.",
    ctaText: "View Tuition Fees",
    ctaLink: "/tution-fee",
  },
  {
    image: slider4,
    title: "Vibrant Campus & Club Activities",
    subtitle: "Join diverse student-led clubs, cultural forums, and athletic groups to build friendships and expand horizons.",
    ctaText: "About Us",
    ctaLink: "/about",
  },
];

export default function HeroSlider() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  // Initialize Autoplay plugin
  const autoplayPlugin = React.useMemo(
    () =>
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    []
  );

  React.useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <div className="w-full relative group/slider">
      <Carousel
        setApi={setApi}
        plugins={[autoplayPlugin]}
        opts={{
          loop: true,
          align: "start",
        }}
        className="w-full h-[40vh] sm:h-[50vh] md:h-[55vh] lg:h-[60vh] xl:h-[65vh] overflow-hidden"
      >
        <CarouselContent className="h-full ml-0">
          {slidesData.map((slide, index) => (
            <CarouselItem key={index} className="pl-0 h-full relative">
              <div className="relative w-full h-full">
                {/* Responsive Image container */}
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  className="object-cover object-center w-full h-full select-none"
                  sizes="100vw"
                />

                {/* Dark Gradient Overlay for optimal text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

                {/* Glassmorphic Caption Container */}
                <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-32 text-white z-10">
                  <div className="max-w-2xl space-y-4 md:space-y-6">
                    <span className="inline-block bg-ec-accent/20 border border-ec-accent/30 text-ec-accent text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full backdrop-blur-sm animate-pulse">
                      Academic Portal
                    </span>

                    <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight select-none">
                      {slide.title}
                    </h1>

                    <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-300 font-light max-w-xl leading-relaxed select-none">
                      {slide.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-3 pt-2 md:pt-4">
                      <Link
                        href={slide.ctaLink}
                        className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg bg-ec-primary hover:bg-ec-accent text-white font-medium text-sm sm:text-base shadow-lg hover:shadow-ec-primary/20 transition-all duration-300 hover:scale-105"
                      >
                        {slide.ctaText}
                      </Link>
                      <Link
                        href="/about"
                        className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium text-sm sm:text-base border border-white/20 backdrop-blur-sm transition-all duration-300 hover:scale-105"
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Custom Navigation Controls overlays */}
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-ec-primary text-white border-none size-10 md:size-12 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-full hover:scale-105" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-ec-primary text-white border-none size-10 md:size-12 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-full hover:scale-105" />
      </Carousel>

      {/* Visual Indicator Dots */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2.5 z-20">
        {Array.from({ length: count }).map((_, index) => (
          <button
            key={index}
            className={cn(
              "h-2 rounded-full transition-all duration-300 cursor-pointer",
              current === index
                ? "w-8 bg-ec-accent"
                : "w-2 bg-white/40 hover:bg-white/70"
            )}
            onClick={() => api?.scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
