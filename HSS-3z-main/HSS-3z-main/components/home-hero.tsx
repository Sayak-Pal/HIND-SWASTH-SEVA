"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/i18n/language-context";
import { Stethoscope, BedDouble, Droplet, Activity, ArrowRight } from "lucide-react";
import "./HomeHero.css";

export function HomeHero() {
  const { t } = useLanguage();

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[var(--brand-soft)]/50 to-white px-6 py-12 md:py-20 lg:py-24">
      {/* Background Decor: Grid Pattern */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Background Decor: Glowing Orb behind logo */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-[var(--brand-primary)]/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="mx-auto w-full max-w-7xl md:grid md:grid-cols-2 md:items-center gap-12 relative z-10">
        
        {/* Left Column: Text & Actions */}
        <div className="space-y-6 md:space-y-8 text-center md:text-left">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 border border-green-200 text-xs font-medium animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600"></span>
            </span>
            System Operational 24/7
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--brand-primary)] opacity-0 animate-fade-in-up">
              {t("app_name") || "HealthSave System"}
            </h1>
            <p className="mx-auto md:mx-0 max-w-lg text-lg md:text-xl text-muted-foreground leading-relaxed opacity-0 animate-fade-in-up-1">
              Accessible healthcare guidance and emergency help for everyone. 
              Find doctors, labs, beds, and blood banks near you—<span className="text-[var(--brand-primary)] font-medium">fast</span>.
            </p>
          </div>

          {/* Action Buttons Area */}
          <div className="relative pt-4">
            {/* The Vein SVG - Moved to Background Layer of this div */}
            <div className="absolute -top-12 left-0 w-full h-[150%] opacity-30 pointer-events-none z-0">
               <svg
                viewBox="0 0 2000 200"
                preserveAspectRatio="none"
                className="w-full h-full animate-liquid-vein"
              >
                 <defs>
                  <linearGradient id="bloodGradient" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ff4d4d" />
                    <stop offset="50%" stopColor="#ff0000" />
                    <stop offset="100%" stopColor="#ff4d4d" />
                    <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="200 0" dur="1s" repeatCount="indefinite" />
                  </linearGradient>
                </defs>
                <path
                  d="M 10 80 C 40 70, 70 110, 100 100 S 150 60, 180 90 C 210 120, 240 70, 270 110 S 300 150, 340 100 C 370 60, 400 120, 430 80 S 470 40, 510 100 C 540 130, 570 70, 600 90 S 640 60, 680 110 C 710 150, 740 70, 770 130 S 810 100, 850 60 C 880 30, 910 110, 940 80 S 980 50, 1010 100 C 1040 140, 1070 70, 1100 90 S 1140 60, 1170 110 C 1200 130, 1230 70, 1260 80 S 1300 40, 1330 110 C 1360 150, 1390 60, 1420 120 S 1460 100, 1490 60 C 1520 30, 1550 110, 1580 80 S 1610 50, 1640 100 C 1670 130, 1700 70, 1730 90 S 1760 60, 1790 110 C 1820 130, 1850 70, 1880 80 S 1910 40, 1940 100 C 1960 130, 1980 70, 2000 80"
                  fill="none"
                  stroke="url(#bloodGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="4400"
                  strokeDashoffset="4400"
                />
              </svg>
            </div>

            {/* Buttons - Z-Index elevated to be clickable */}
            <div className="relative z-10 flex flex-wrap justify-center md:justify-start gap-3">
              <Link href="/chat">
                <Button size="lg" className="rounded-full bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-accent)] shadow-lg shadow-red-500/20 hover:shadow-red-500/40 transition-all duration-300 hover:-translate-y-1 animate-fade-in-delay-1 gap-2">
                  <Stethoscope className="w-4 h-4" />
                  {t("nav_doctor") || "Consult Doctor"}
                </Button>
              </Link>

              <Link href="/beds">
                <Button size="lg" variant="outline" className="rounded-full border-[var(--brand-primary)]/20 hover:border-[var(--brand-primary)]/50 hover:bg-red-50 transition-all duration-300 hover:-translate-y-1 animate-fade-in-delay-2 gap-2">
                  <BedDouble className="w-4 h-4 text-[var(--brand-primary)]" />
                  {t("nav_beds") || "Find Beds"}
                </Button>
              </Link>

              <Link href="/blood">
                <Button size="lg" variant="ghost" className="rounded-full hover:bg-red-50 text-[var(--brand-primary)] transition-all duration-300 animate-fade-in-delay-3 gap-2">
                  <Droplet className="w-4 h-4" />
                  {t("nav_blood") || "Blood Bank"}
                  <ArrowRight className="w-4 h-4 ml-1 opacity-70" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Visuals */}
        <div className="hidden md:flex items-center justify-center relative">
          {/* Glassmorphism Card Effect */}
          <div className="relative w-80 h-80 rounded-full flex items-center justify-center bg-white/40 backdrop-blur-md border border-white/50 shadow-2xl animate-fade-in-delay-2">
            
            {/* Orbiting Elements (Optional: remove if too busy) */}
            <div className="absolute inset-0 rounded-full border border-[var(--brand-primary)]/10 animate-[spin_10s_linear_infinite]" />
            
            {/* Floating Icons on perimeter */}
            <div className="absolute -top-6 right-10 bg-white p-3 rounded-2xl shadow-lg animate-bounce-slow">
              <Activity className="w-6 h-6 text-[var(--brand-primary)]" />
            </div>
            <div className="absolute bottom-10 -left-6 bg-white p-3 rounded-2xl shadow-lg animate-bounce-slow delay-700">
               <span className="text-2xl">🏥</span>
            </div>

            {/* Central Logo */}
            <img
              src="https://image2url.com/images/1764346096281-2915132c-68be-4776-982c-a02d5f7786ee.png"
              alt="HSS emblem"
              className="w-48 h-48 object-contain drop-shadow-xl animate-pulse-strong"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
