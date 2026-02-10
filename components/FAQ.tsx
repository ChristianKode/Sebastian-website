"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const { t } = useLanguage();

    const faqs = t.faq.items.map(item => ({
        question: item.q,
        answer: item.a
    }));

    return (
        <section className="py-24">
            <div className="container px-4 md:px-6 max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-display font-medium text-white text-center mb-16">
                    {t.faq.title}
                </h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border-b border-white/10 last:border-0"
                        >
                            <button
                                className="flex items-center justify-between w-full py-6 text-left focus:outline-none group"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className="text-lg font-medium text-white/90 group-hover:text-white transition-colors">
                                    {faq.question}
                                </span>
                                <span className="ml-6 flex-shrink-0 text-white/40 group-hover:text-white transition-colors">
                                    {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                                </span>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                                    }`}
                            >
                                <p className="pb-6 text-white/60 leading-relaxed pr-12">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
