"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "./Button";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function NavBar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { t, language, setLanguage } = useLanguage();

    const navLinks = [
        { name: t.nav.portfolio, href: "/#portfolio" },
        { name: t.nav.services, href: "/#services" },
        { name: t.nav.about, href: "/#about" },
        { name: t.nav.testimonials, href: "/#testimonials" },
        { name: t.nav.pricing, href: "/#pricing" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen
                ? "glass-panel border-b border-white/5 py-4"
                : "bg-transparent py-6"
                }`}
        >
            <div className="container px-4 md:px-6 flex items-center justify-between">
                {/* Logo */}
                <Link
                    href="/"
                    className="text-xl md:text-2xl font-display font-semibold tracking-tight text-white hover:text-primary transition-colors bg-clip-text text-transparent bg-gradient-to-r from-white to-primary/80"
                >
                    Fitjar Visuals
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-white/70 hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* Language Switcher */}
                    <button
                        onClick={() => setLanguage(language === 'en' ? 'no' : 'en')}
                        className="text-white/70 hover:text-primary text-sm font-medium transition-colors uppercase"
                    >
                        {language === 'en' ? 'NO' : 'EN'}
                    </button>

                    <Link href="#contact">
                        <Button variant="default" size="sm" className="rounded-full px-6 bg-primary text-black hover:bg-primary/90 shadow-[0_0_20px_-5px_var(--color-primary)]">
                            {t.nav.contact}
                        </Button>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <div className="flex items-center gap-4 md:hidden">
                    <button
                        onClick={() => setLanguage(language === 'en' ? 'no' : 'en')}
                        className="text-white/70 hover:text-primary text-sm font-medium transition-colors uppercase"
                    >
                        {language === 'en' ? 'NO' : 'EN'}
                    </button>

                    <button
                        className="text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 glass-panel border-b border-white/5 p-4 flex flex-col space-y-4 animate-fade-in-up">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-base font-medium text-white/80 hover:text-white py-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
                        <Button className="w-full rounded-full mt-2 bg-primary text-black">{t.nav.contact}</Button>
                    </Link>
                </div>
            )}
        </nav>
    );
}
