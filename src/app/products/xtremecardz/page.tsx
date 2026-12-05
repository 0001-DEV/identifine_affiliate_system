"use client";

import React from "react";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import {
  ExactPdfDeckViewer,
  DeckChapter,
  SlideLinkItem,
} from "@/components/ExactPdfDeckViewer";

const XTREME_CHAPTERS: DeckChapter[] = [
  { label: "Cover", slide: 1 },
  { label: "Contents", slide: 2 },
  { label: "01 Welcome", slide: 3 },
  { label: "02 Company", slide: 7 },
  { label: "03 Product Range", slide: 9 },
  { label: "04 Metal Cards", slide: 12 },
  { label: "05 Plastic Cards", slide: 20 },
  { label: "06 Smart Cards (NFC)", slide: 28 },
  { label: "07 Access Control", slide: 33 },
  { label: "08 Accessories", slide: 38 },
  { label: "09 Who We Serve", slide: 41 },
  { label: "10 How Orders Work", slide: 44 },
  { label: "11 Choosing a Card", slide: 50 },
  { label: "12 Glossary", slide: 52 },
  { label: "Sources", slide: 62 },
];

const XTREME_SLIDE_LINKS: Record<number, SlideLinkItem[]> = {
  8: [
    { label: "xtremecardz.com", href: "https://xtremecardz.com/", external: true },
    { label: "WhatsApp +234 903 000 1851", href: "https://wa.me/2349030001851", external: true },
    { label: "reachus@xtremecardz.com", href: "mailto:reachus@xtremecardz.com", external: true },
  ],
  57: [
    { label: "Browse xtremecardz.com", href: "https://xtremecardz.com/", external: true },
  ],
  62: [
    { label: "Xtreme Cardz Home", href: "https://xtremecardz.com/", external: true },
    { label: "About Us", href: "https://xtremecardz.com/about-us/", external: true },
    { label: "Products", href: "https://xtremecardz.com/products/", external: true },
    { label: "Smart Cards", href: "https://xtremecardz.com/smart-cards/", external: true },
    { label: "Access Control", href: "https://xtremecardz.com/access-control/", external: true },
    { label: "Accessories", href: "https://xtremecardz.com/accessories/", external: true },
    { label: "Our Clients", href: "https://xtremecardz.com/our-clients/", external: true },
    { label: "Contact Us", href: "https://xtremecardz.com/contact-us/", external: true },
    { label: "Metal Access ID Card", href: "https://xtremecardz.com/access-control-metal-id-card/", external: true },
    { label: "Plastic Access Control ID Card", href: "https://xtremecardz.com/plastic-access-control-id-card/", external: true },
    { label: "Gun Metal Business Card", href: "https://xtremecardz.com/gun-metal-business-card/", external: true },
    { label: "Black Matte Metal NFC Card", href: "https://xtremecardz.com/black-matte-metal-nfc-business-card/", external: true },
    { label: "De-titan Smart Card", href: "https://xtremecardz.com/de-titan-smart-card-3-in-1-multifunctional-card/", external: true },
    { label: "Du-plex Smart Card", href: "https://xtremecardz.com/du-plex-smart-card-2-in-1-multifunctional-card/", external: true },
    { label: "Bamboo Business Card", href: "https://xtremecardz.com/bamboo-business-card/", external: true },
  ],
};

export default function XtremeCardzProductPage() {
  return (
    <div className="min-h-screen bg-[#0D0E12]">
      <MarketingNav />
      <ExactPdfDeckViewer
        brandTitle="Xtreme Cardz — Product Manual"
        subtitle="Metal, Plastic, Wooden & Smart NFC Cards"
        slideBasePath="/slides/xtremecardz"
        totalSlides={62}
        chapters={XTREME_CHAPTERS}
        linksUnderSlide={XTREME_SLIDE_LINKS}
        accentHex="#C8A14B"
        ctaHref="/portal?tab=register"
        ctaLabel="Become a Partner"
      />
      <MarketingFooter />
    </div>
  );
}
