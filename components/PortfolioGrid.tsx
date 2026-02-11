"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

const portfolioItems = [
    { id: 1, title: "Elise & James", category: "Wedding", image: "https://picsum.photos/seed/wedding/800/1000" },
    { id: 2, title: "Nordic Still", category: "Editorial", image: "https://picsum.photos/seed/editorial/800/1000" },
    { id: 3, title: "Urban Flow", category: "Portrait", image: "https://picsum.photos/seed/portrait/800/1000" },
    { id: 4, title: "Sarah's Atelier", category: "Brand", image: "https://picsum.photos/seed/brand/800/1000" },
    { id: 5, title: "Midnight Sun", category: "Landscape", image: "https://picsum.photos/seed/landscape/800/1000" },
    { id: 6, title: "The Artisan", category: "Product", image: "https://picsum.photos/seed/product/800/1000" },
];

export function PortfolioGrid() {
    const { t } = useLanguage();

    return (
        <section id="portfolio" className="py-24 bg-muted/10">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="space-y-2">
                        <h2 className="text-3xl md:text-4xl font-display font-medium text-white">{t.portfolio.title}</h2>
                        <p className="text-white/60">{t.portfolio.subtitle}</p>
                    </div>
                    <Link href="/gallery" className="hidden md:block text-white/80 hover:text-white border-b border-white/20 hover:border-white transition-colors pb-1">
                        {t.portfolio.view_full}
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {portfolioItems.map((item) => (
                        <Link
                            key={item.id}
                            href={`/gallery?category=${item.category}`}
                            className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-neutral-800 cursor-pointer block"
                        >
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                            <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <p className="text-xs font-medium uppercase tracking-wider text-white/80 mb-1">{item.category}</p>
                                    <h3 className="text-xl font-display font-medium text-white">{item.title}</h3>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link href="/gallery" className="text-white/80 hover:text-white border-b border-white/20 hover:border-white transition-colors pb-1">
                        View full portfolio
                    </Link>
                </div>
            </div>
        </section>
    );
}
