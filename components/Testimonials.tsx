"use client";

import { Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const testimonials = [
    {
        text: "Sebastian has an incredible eye for detail. The photos he took for our wedding were nothing short of spectacular. He made us feel so comfortable.",
        author: "Emma & David",
        role: "Wedding Clients"
    },
    {
        text: "Professional, creative, and efficient. The brand photos have completely elevated our website and social media presence. Highly recommended.",
        author: "Studio Nord",
        role: "Brand Agency"
    },
    {
        text: "I usually hate being in front of the camera, but the session was fun and relaxed. The portraits turned out better than I could have imagined.",
        author: "Sarah J.",
        role: "Portrait Client"
    }
];

export function Testimonials() {
    const { t } = useLanguage();

    return (
        <section id="testimonials" className="py-24 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

            <div className="container px-4 md:px-6 relative">
                <h2 className="text-3xl md:text-4xl font-display font-medium text-white text-center mb-16">{t.testimonials.title}</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-white/5 p-8 rounded-xl border border-white/5 hover:border-primary/30 transition-colors flex flex-col justify-between hover:bg-white/10">
                            <div className="mb-6 flex space-x-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} className="fill-primary text-primary" />
                                ))}
                            </div>
                            <p className="text-lg text-white/90 font-light leading-relaxed italic mb-6">&quot;{t.text}&quot;</p>
                            <div>
                                <cite className="not-italic font-medium text-primary block">{t.author}</cite>
                                <span className="text-sm text-white/50">{t.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
