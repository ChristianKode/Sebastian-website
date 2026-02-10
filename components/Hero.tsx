"use client";

import { Button } from "./Button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
    const { t } = useLanguage();

    return (
        <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden">
            <div className="container px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <div className="flex flex-col space-y-8 animate-fade-in-up">
                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-medium tracking-tight text-white leading-[1.1]">
                                {t.hero.title} <br />
                                <span className="text-white/60">{t.hero.subtitle}</span>
                            </h1>
                            <p className="max-w-[500px] text-lg text-white/60 md:text-xl font-light leading-relaxed">
                                {t.hero.description}
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="#contact">
                                <Button size="lg" className="rounded-full px-8 w-full sm:w-auto text-primary-foreground font-medium">
                                    {t.hero.cta_primary}
                                </Button>
                            </Link>
                            <Link href="#portfolio">
                                <Button variant="outline" size="lg" className="rounded-full px-8 w-full sm:w-auto group">
                                    {t.hero.cta_secondary}
                                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Hero Visual */}
                    <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 shadow-2xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <Image
                            src="https://picsum.photos/seed/fitjar-hero/1200/1600"
                            alt="Hero Visual"
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>

                </div>
            </div>

            {/* Background ambient glow removed per user request */}
            {/* <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none opacity-60" />
            <div className="absolute bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none opacity-40" /> */}
        </section>
    );
}
