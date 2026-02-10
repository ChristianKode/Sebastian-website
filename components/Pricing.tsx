"use client";

import { Check } from "lucide-react";
import { Button } from "./Button";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function Pricing() {
    const { t } = useLanguage();

    const tiers = [
        {
            name: t.pricing.tiers.starter.name,
            price: "$450",
            description: t.pricing.tiers.starter.desc,
            features: t.pricing.tiers.starter.features,
            cta: t.pricing.tiers.starter.cta,
            popular: false
        },
        {
            name: t.pricing.tiers.standard.name,
            price: "$1,200",
            description: t.pricing.tiers.standard.desc,
            features: t.pricing.tiers.standard.features,
            cta: t.pricing.tiers.standard.cta,
            popular: true
        },
        {
            name: t.pricing.tiers.premium.name,
            price: "$3,500",
            description: t.pricing.tiers.premium.desc,
            features: t.pricing.tiers.premium.features,
            cta: t.pricing.tiers.premium.cta,
            popular: false
        }
    ];

    return (
        <section id="pricing" className="py-24 bg-muted/20">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-4xl font-display font-medium text-white">{t.pricing.title}</h2>
                    <p className="text-white/60">{t.pricing.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {tiers.map((tier) => (
                        <div
                            key={tier.name}
                            className={`relative p-8 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 ${tier.popular
                                ? "bg-white/10 border-primary z-10 scale-105"
                                : "bg-white/5 border-white/10 hover:border-primary/30"
                                }`}
                        >
                            {tier.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-lg">
                                    Most Popular
                                </div>
                            )}

                            <div>
                                <h3 className={`text-xl font-medium mb-2 ${tier.popular ? "text-primary" : "text-white"}`}>{tier.name}</h3>
                                <div className="flex items-baseline mb-4">
                                    <span className="text-4xl font-display font-medium text-white">{tier.price}</span>
                                    <span className="ml-2 text-white/40">/ session</span>
                                </div>
                                <p className="text-white/60 mb-8 text-sm">{tier.description}</p>

                                <ul className="space-y-4 mb-8">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex items-center text-sm text-white/80">
                                            <Check className={`mr-3 h-4 w-4 ${tier.popular ? "text-primary" : "text-white/50"}`} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <Link href="#contact" className="w-full">
                                <Button
                                    className={`w-full ${tier.popular ? "bg-primary text-black hover:bg-primary/90" : "border-white/20 hover:bg-primary hover:text-primary-foreground"}`}
                                    variant={tier.popular ? "default" : "outline"}
                                >
                                    {tier.cta}
                                </Button>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
