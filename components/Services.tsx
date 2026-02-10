"use client";

import { Users, Monitor, Heart } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Services() {
    const { t } = useLanguage();

    const services = [
        {
            icon: Heart,
            title: t.services.weddings.title,
            description: t.services.weddings.desc,
            price: t.services.weddings.price,
        },
        {
            icon: Users,
            title: t.services.portraits.title,
            description: t.services.portraits.desc,
            price: t.services.portraits.price,
        },
        {
            icon: Monitor,
            title: t.services.brand.title,
            description: t.services.brand.desc,
            price: t.services.brand.price,
        },
    ];

    return (
        <section id="services" className="py-24 relative overflow-hidden">
            {/* Vibrant background glow removed per user request */}
            {/* <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none" /> */}

            <div className="container px-4 md:px-6 relative">
                <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl md:text-4xl font-display font-medium text-white">{t.services.title}</h2>
                    <p className="text-white/60">{t.services.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <div key={service.title} className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_-5px_var(--color-primary)] hover:-translate-y-1">
                            <div className="w-12 h-12 bg-white/10 group-hover:bg-primary/20 rounded-full flex items-center justify-center mb-6 text-white group-hover:text-primary transition-colors">
                                <service.icon size={24} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-xl font-medium text-white mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                            <p className="text-white/60 mb-6 leading-relaxed">{service.description}</p>
                            <p className="text-sm font-medium text-primary">{service.price}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
