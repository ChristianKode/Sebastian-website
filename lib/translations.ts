export type Language = 'en' | 'no';

export const translations = {
    en: {
        nav: {
            portfolio: "Portfolio",
            services: "Services",
            about: "About",
            testimonials: "Testimonials",
            pricing: "Pricing",
            contact: "Book a shoot",
        },
        hero: {
            title: "Capturing moments",
            subtitle: "that endure.",
            description: "Fitjar Visuals is a premium photography studio specializing in editorial weddings, portraits, and brand storytelling.",
            cta_primary: "Book a shoot",
            cta_secondary: "View portfolio",
        },
        portfolio: {
            title: "Selected Works",
            subtitle: "A curation of recent stories.",
            view_full: "View full portfolio",
        },
        services: {
            title: "Services",
            subtitle: "Tailored photography packages for every occasion.",
            weddings: {
                title: "Weddings",
                desc: "Documenting your love story with an editorial, timeless approach. Full day coverage from preparation to the late-night dance floor.",
                price: "Starts at $3,500"
            },
            portraits: {
                title: "Portraits",
                desc: "Authentic portraits for individuals, couples, and families. Captured in natural light or studio settings to reflect your true self.",
                price: "Starts at $450"
            },
            brand: {
                title: "Brand & Commercial",
                desc: "Visual storytelling for brands that value aesthetics. Product photography, lookbooks, and social media content creation.",
                price: "Custom Quote"
            }
        },
        process: {
            title: "How it works",
            subtitle: "A seamless experience from start to finish.",
            steps: [
                { title: "Inquiry", desc: "Fill out the contact form with your details and vision." },
                { title: "Planning", desc: "We'll discuss locations, styling, and the overall mood." },
                { title: "The Shoot", desc: "Relax and enjoy the moment while I capture the magic." },
                { title: "Delivery", desc: "Receive your curated, edited gallery within 3 weeks." }
            ]
        },
        testimonials: {
            title: "Kind Words",
        },
        pricing: {
            title: "Pricing",
            subtitle: "Transparent pricing for lasting memories.",
            tiers: {
                starter: {
                    name: "Starter",
                    desc: "Perfect for quick sessions and portraits.",
                    features: ["1 Hour Session", "1 Location", "20 High-Res Edits", "Online Gallery", "Print Release"],
                    cta: "Book Starter"
                },
                standard: {
                    name: "Standard",
                    desc: "Our most popular package for brands and couples.",
                    features: ["3 Hour Session", "2 Locations", "60 High-Res Edits", "Online Gallery", "Print Release", "Style Guide"],
                    cta: "Book Standard"
                },
                premium: {
                    name: "Premium",
                    desc: "Full day coverage for weddings and events.",
                    features: ["8 Hour Coverage", "Unlimited Locations", "400+ High-Res Edits", "Private Online Gallery", "Print Release", "Second Shooter", "Fine Art Album"],
                    cta: "Inquire Now"
                }
            }
        },
        faq: {
            title: "Frequently Asked Questions",
            items: [
                { q: "Do you travel for weddings?", a: "Yes! I love to travel. For weddings outside of the city, travel fees are calculated based on location and accommodation requirements." },
                { q: "How long does it take to receive photos?", a: "For portraits and brand sessions, you will receive your gallery within 2 weeks. For weddings, the turnaround time is 6-8 weeks." },
                { q: "Do you provide raw files?", a: "I do not provide RAW files. Editing is a crucial part of my artistic process, and I deliver only the final, polished images that meet my rigorous standards." },
                { q: "What should we wear?", a: "Upon booking, I provide a detailed style guide to help you coordinate outfits. I recommend neutral tones and textures that complement the environment." },
                { q: "How do we book?", a: "To secure your date, a signed contract and a 30% non-refundable retainer are required. The remaining balance is due 2 weeks before the shoot." }
            ]
        },
        cta: {
            title: "Ready to tell your story?",
            desc: "Let’s create something timeless together. Bookings are now open for the 2026 season.",
            button_primary: "Book a shoot",
        },
        footer: {
            description: "Premium photography for those who value aesthetics, emotion, and storytelling.",
            explore: "Explore",
            legal: "Legal",
            privacy: "Privacy Policy",
            terms: "Terms of Service",
            social: "Social",
            rights: "All rights reserved.",
            designed: ""
        }
    },
    no: {
        nav: {
            portfolio: "Portefølje",
            services: "Tjenester",
            about: "Om oss",
            testimonials: "Omtaler",
            pricing: "Priser",
            contact: "Bestill time",
        },
        hero: {
            title: "Fanger øyeblikk",
            subtitle: "som varer.",
            description: "Fitjar Visuals er et premium fotostudio som spesialiserer seg på redaksjonelle bryllup, portretter og historiefortelling for merkevarer.",
            cta_primary: "Bestill time",
            cta_secondary: "Se portefølje",
        },
        portfolio: {
            title: "Utvalgte Arbeider",
            subtitle: "En samling av nylige historier.",
            view_full: "Se hele porteføljen",
        },
        services: {
            title: "Tjenester",
            subtitle: "Skreddersydde fotopakker for enhver anledning.",
            weddings: {
                title: "Bryllup",
                desc: "Dokumenterer deres kjærlighetshistorie med en redaksjonell, tidløs tilnærming. Heldekkende dekning fra forberedelser til dansegulvet.",
                price: "Fra 35 000 kr"
            },
            portraits: {
                title: "Portretter",
                desc: "Autentiske portretter for individer, par og familier. Fotografert i naturlig lys eller studio for å reflektere ditt sanne jeg.",
                price: "Fra 4 500 kr"
            },
            brand: {
                title: "Merkevare & Kommersielt",
                desc: "Visuell historiefortelling for merkevarer som verdsetter estetikk. Produktfoto, lookbooks og innholdsproduksjon for sosiale medier.",
                price: "Skreddersydd tilbud"
            }
        },
        process: {
            title: "Hvordan det fungerer",
            subtitle: "En sømløs opplevelse fra start til slutt.",
            steps: [
                { title: "Forespørsel", desc: "Fyll ut kontaktskjemaet med detaljer og visjon." },
                { title: "Planlegging", desc: "Vi diskuterer lokasjoner, styling og stemning." },
                { title: "Fotografering", desc: "Slapp av og nyt øyeblikket mens jeg fanger magien." },
                { title: "Levering", desc: "Motta ditt kuraterte, redigerte galleri innen 3 uker." }
            ]
        },
        testimonials: {
            title: "Omtaler",
        },
        pricing: {
            title: "Priser",
            subtitle: "Gjennomsiktige priser for varige minner.",
            tiers: {
                starter: {
                    name: "Startpakke",
                    desc: "Perfekt for raske sesjoner og portretter.",
                    features: ["1 Time Fotografering", "1 Lokasjon", "20 Høyoppløselige Bilder", "Nettgalleri", "Bruksrettigheter"],
                    cta: "Bestill Startpakke"
                },
                standard: {
                    name: "Standard",
                    desc: "Vår mest populære pakke for merkevarer og par.",
                    features: ["3 Timer Fotografering", "2 Lokasjoner", "60 Høyoppløselige Bilder", "Nettgalleri", "Bruksrettigheter", "Stilguide"],
                    cta: "Bestill Standard"
                },
                premium: {
                    name: "Premium",
                    desc: "Heldekkende dekning for bryllup og eventer.",
                    features: ["8 Timer Dekning", "Ubegrensede Lokasjoner", "400+ Høyoppløselige Bilder", "Privat Nettgalleri", "Bruksrettigheter", "Fotograf nr. 2", "Fine Art Album"],
                    cta: "Send forespørsel"
                }
            }
        },
        faq: {
            title: "Ofte Stilte Spørsmål",
            items: [
                { q: "Reiser du for bryllup?", a: "Ja! Jeg elsker å reise. For bryllup utenfor byen beregnes reisekostnader basert på lokasjon og overnatting." },
                { q: "Hvor lang tid tar det å få bildene?", a: "For portretter og merkevareøkter får du galleriet innen 2 uker. For bryllup er leveringstiden 6-8 uker." },
                { q: "Leverer du RAW-filer?", a: "Jeg leverer ikke RAW-filer. Redigering er en viktig del av min kunstneriske prosess, og jeg leverer kun de ferdige, polerte bildene." },
                { q: "Hva bør vi ha på oss?", a: "Ved booking sender jeg en detaljert stilguide for å hjelpe dere med antrekk. Jeg anbefaler nøytrale toner og teksturer som komplementerer omgivelsene." },
                { q: "Hvordan booker vi?", a: "For å sikre datoen kreves en signert kontrakt og 30% ikke-refunderbart depositum. Resterende beløp forfaller 2 uker før fotograferingen." }
            ]
        },
        cta: {
            title: "Klar for å fortelle din historie?",
            desc: "La oss skape noe tidløst sammen. Bookingen er nå åpen for 2026-sesongen.",
            button_primary: "Bestill time",
        },
        footer: {
            description: "Premium fotografi for de som verdsetter estetikk, følelser og historiefortelling.",
            explore: "Utforsk",
            legal: "Juridisk",
            privacy: "Personvernerklæring",
            terms: "Vilkår for bruk",
            social: "Sosialt",
            rights: "Alle rettigheter reservert.",
            designed: ""
        }
    },
};
