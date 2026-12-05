"use client";

import React from "react";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import {
  ExactPdfDeckViewer,
  DeckChapter,
  SlideLinkItem,
} from "@/components/ExactPdfDeckViewer";

const CR8_CHAPTERS: DeckChapter[] = [
  { label: "Cover (2026 Collection)", slide: 1 },
  { label: "Rainoil", slide: 2 },
  { label: "Guinness", slide: 8 },
  { label: "Optiva", slide: 14 },
  { label: "Google", slide: 16 },
  { label: "Renaissance", slide: 18 },
  { label: "Stanbic IBTC", slide: 21 },
  { label: "Why Choose Us", slide: 25 },
  { label: "Partnership Benefits", slide: 26 },
  { label: "Brands Worked With", slide: 27 },
  { label: "Contact CR8", slide: 28 },
];

const CR8_SLIDE_LINKS: Record<number, SlideLinkItem[]> = {
  28: [
    { label: "xc@cr8.com.ng", href: "mailto:xc@cr8.com.ng", external: true },
    { label: "Call / WhatsApp +234 704 636 7754", href: "https://wa.me/2347046367754", external: true },
    { label: "Become a Partner", href: "/portal?tab=register", external: false },
  ],
};

export default function CR8WorksPage() {
  return (
    <div className="min-h-screen bg-[#0D0E12]">
      <MarketingNav />
      <ExactPdfDeckViewer
        brandTitle="CR8 — 2025–2026 Corporate Memorabilia Collection"
        subtitle="Bespoke Corporate Memorabilia & Industrial Brand Pieces"
        slideBasePath="/slides/cr8"
        totalSlides={28}
        chapters={CR8_CHAPTERS}
        linksUnderSlide={CR8_SLIDE_LINKS}
        accentHex="#F59E0B"
        ctaHref="/portal?tab=register"
        ctaLabel="Become a Partner"
      />
      <MarketingFooter />
    </div>
  );
}
