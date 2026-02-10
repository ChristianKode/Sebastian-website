"use client";

import { Button } from "./Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function CTASection() {
    const { t } = useLanguage();

    return (
        <section id="contact" className="py-32 relative overflow-hidden">
            {/* Background Gradients Removed per user request */}
            {/* <div className="absolute inset-0">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-accent/15 rounded-full blur-[180px] pointer-events-none opacity-60" />
            </div> */}

            <div className="container relative z-10 px-4 md:px-6 text-center">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-6 tracking-tight">
                    {t.cta.title}
                </h2>
                <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                    {t.cta.desc}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="mailto:hello@fitjarvisuals.com">
                        <Button size="lg" className="rounded-full px-10 h-14 text-lg bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_-5px_var(--color-primary)] transition-all hover:scale-105">
                            {t.cta.button_primary}
                        </Button>
                    </Link>
                    <Link href="mailto:hello@fitjarvisuals.com">
                        <Button variant="ghost" size="lg" className="rounded-full px-8 h-14 text-lg text-white hover:bg-primary hover:text-primary-foreground group border border-transparent">
                            hello@fitjarvisuals.com
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
