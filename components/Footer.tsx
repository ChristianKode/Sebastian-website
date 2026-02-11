"use client";

import Link from "next/link";
import { Instagram, Twitter, Linkedin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-background border-t border-primary/20 py-16 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            <div className="container px-4 md:px-6 relative">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-2xl font-display font-semibold text-white mb-4 block bg-clip-text text-transparent bg-gradient-to-r from-white to-primary/80">
                            Fitjar Visuals
                        </Link>
                        <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                            {t.footer.description}
                        </p>
                    </div>

                    <div>
                        <h4 className="font-medium text-white mb-6">{t.footer.explore}</h4>
                        <ul className="space-y-3">
                            <li><Link href="/#portfolio" className="text-white/60 hover:text-primary text-sm transition-colors">{t.nav.portfolio}</Link></li>
                            <li><Link href="/#services" className="text-white/60 hover:text-primary text-sm transition-colors">{t.nav.services}</Link></li>
                            <li><Link href="/#about" className="text-white/60 hover:text-primary text-sm transition-colors">{t.nav.about}</Link></li>
                            <li><Link href="/#testimonials" className="text-white/60 hover:text-primary text-sm transition-colors">{t.nav.testimonials}</Link></li>
                            <li><Link href="/#pricing" className="text-white/60 hover:text-primary text-sm transition-colors">{t.nav.pricing}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-medium text-white mb-6">{t.footer.legal}</h4>
                        <ul className="space-y-3">
                            <li><Link href="/privacy" className="text-white/60 hover:text-primary text-sm transition-colors">{t.footer.privacy}</Link></li>
                            <li><Link href="/terms" className="text-white/60 hover:text-primary text-sm transition-colors">{t.footer.terms}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-medium text-white mb-6">{t.footer.social}</h4>
                        <div className="flex space-x-4">
                            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-primary hover:bg-primary/10 transition-all hover:scale-110 hover:shadow-[0_0_15px_-3px_var(--color-primary)]">
                                <Instagram size={18} />
                            </Link>
                            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-primary hover:bg-primary/10 transition-all hover:scale-110 hover:shadow-[0_0_15px_-3px_var(--color-primary)]">
                                <Twitter size={18} />
                            </Link>
                            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-primary hover:bg-primary/10 transition-all hover:scale-110 hover:shadow-[0_0_15px_-3px_var(--color-primary)]">
                                <Linkedin size={18} />
                            </Link>
                        </div>
                    </div>

                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/40 text-sm">
                        © {new Date().getFullYear()} Fitjar Visuals. {t.footer.rights}
                    </p>
                    <p className="text-white/20 text-xs text-center md:text-right">
                        {t.footer.designed}
                    </p>
                </div>
            </div>
        </footer>
    );
}
