"use client";

import { useLanguage } from "@/context/LanguageContext";

export function Process() {
    const { t } = useLanguage();

    const steps = [
        { number: "01", title: t.process.steps[0].title, desc: t.process.steps[0].desc },
        { number: "02", title: t.process.steps[1].title, desc: t.process.steps[1].desc },
        { number: "03", title: t.process.steps[2].title, desc: t.process.steps[2].desc },
        { number: "04", title: t.process.steps[3].title, desc: t.process.steps[3].desc },
    ];

    return (
        <section id="about" className="py-24 border-t border-white/5 bg-muted/30 relative">
            <div className="container px-4 md:px-6">
                <div className="mb-12">
                    <h2 className="text-2xl font-display font-medium text-white mb-2">{t.process.title}</h2>
                    <p className="text-white/60">{t.process.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step) => (
                        <div key={step.number} className="relative pl-6 border-l border-white/10">
                            <span className="block text-4xl font-display text-white/10 mb-2 font-bold">{step.number}</span>
                            <h3 className="text-lg font-medium text-white mb-2">{step.title}</h3>
                            <p className="text-sm text-white/60 leading-relaxed">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
