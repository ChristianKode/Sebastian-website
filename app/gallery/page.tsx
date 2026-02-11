"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/Button";

// Placeholder data - in a real app this would come from a CMS or API
const allPortfolioItems = [
    { id: 1, title: "Elise & James", category: "Wedding", image: "https://picsum.photos/seed/wedding/800/1000" },
    { id: 2, title: "Nordic Still", category: "Editorial", image: "https://picsum.photos/seed/editorial/800/1000" },
    { id: 3, title: "Urban Flow", category: "Portrait", image: "https://picsum.photos/seed/portrait/800/1000" },
    { id: 4, title: "Sarah's Atelier", category: "Brand", image: "https://picsum.photos/seed/brand/800/1000" },
    { id: 5, title: "Midnight Sun", category: "Landscape", image: "https://picsum.photos/seed/landscape/800/1000" },
    { id: 6, title: "The Artisan", category: "Product", image: "https://picsum.photos/seed/product/800/1000" },
    // Adding more items for the full gallery
    { id: 7, title: "Julia & Tom", category: "Wedding", image: "https://picsum.photos/seed/wedding2/800/1000" },
    { id: 8, title: "Vogue Norway", category: "Editorial", image: "https://picsum.photos/seed/editorial2/800/1000" },
    { id: 9, title: "CEO Portrait", category: "Portrait", image: "https://picsum.photos/seed/portrait2/800/1000" },
    { id: 10, title: "Coffee Co.", category: "Brand", image: "https://picsum.photos/seed/brand2/800/1000" },
    { id: 11, title: "Mountain Peak", category: "Landscape", image: "https://picsum.photos/seed/landscape2/800/1000" },
    { id: 12, title: "Tech Gadget", category: "Product", image: "https://picsum.photos/seed/product2/800/1000" },
];

const categories = ["All", "Wedding", "Editorial", "Portrait", "Brand", "Landscape", "Product"];

function GalleryContent() {
    const searchParams = useSearchParams();
    const initialCategory = searchParams.get("category") || "All";
    const [activeCategory, setActiveCategory] = useState(initialCategory);
    const { t } = useLanguage();

    // Update active category if URL param changes (e.g. back button)
    useEffect(() => {
        const categoryParam = searchParams.get("category");
        if (categoryParam) {
            setActiveCategory(categoryParam);
        }
    }, [searchParams]);

    const filteredItems = activeCategory === "All"
        ? allPortfolioItems
        : allPortfolioItems.filter(item => item.category === activeCategory);

    return (
        <div className="min-h-screen bg-neutral-900 pt-32 pb-24">
            <div className="container px-4 md:px-6">

                {/* Header */}
                <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-display font-medium text-white mb-4">
                        {t.portfolio.title}
                    </h1>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        {t.portfolio.subtitle}
                    </p>
                </div>

                {/* Filter Navigation */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                                ? "bg-white text-black"
                                : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
                    {filteredItems.map((item) => (
                        <div key={item.id} className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-neutral-800">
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
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredItems.length === 0 && (
                    <div className="text-center py-24">
                        <p className="text-white/40">No items found in this category.</p>
                        <button
                            onClick={() => setActiveCategory("All")}
                            className="mt-4 text-primary hover:underline"
                        >
                            View all works
                        </button>
                    </div>
                )}

                <div className="mt-24 text-center">
                    <Link href="/">
                        <Button size="lg" className="rounded-full px-8 bg-primary text-black hover:bg-primary/90 shadow-[0_0_20px_-5px_var(--color-primary)] transition-all hover:scale-105">
                            Back to Home
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function GalleryPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-neutral-900 flex items-center justify-center text-white">Loading...</div>}>
            <GalleryContent />
        </Suspense>
    );
}
