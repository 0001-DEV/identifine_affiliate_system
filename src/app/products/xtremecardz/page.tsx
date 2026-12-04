"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import {
  Sparkles,
  Layers,
  CreditCard,
  Smartphone,
  ShieldCheck,
  Tag,
  Building2,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
  BookOpen,
  HelpCircle,
  MessageSquare,
} from "lucide-react";

const PRODUCT_FAMILIES = [
  {
    id: "metal-cards",
    num: "01",
    name: "Metal Cards",
    tagline: "Stainless steel, brass, copper or titanium",
    summary:
      "Our signature product: strong, heavy, and instantly memorable. Built for executives and brands that want their card to speak before they say a word.",
    need: "A premium, long-lasting first impression",
    image: "/images/products/gold-mirror-metal.webp",
  },
  {
    id: "plastic-cards",
    num: "02",
    name: "Plastic Cards",
    tagline: "Classic Lustre, Carbon Fibre, Eggshell, Frosted Translucent & Nubis",
    summary:
      "Vibrant, versatile PVC cards in rich finishes — the everyday foundation for corporate staff IDs, access cards, and membership programmes.",
    need: "Professional, colourful cards for everyday use, such as staff IDs",
    image: "/images/products/corporate-id-system.webp",
  },
  {
    id: "smart-cards",
    num: "03",
    name: "Smart Cards (NFC)",
    tagline: "Metal, plastic or bamboo with tap-and-share NFC chip",
    summary:
      "Tap on any NFC-enabled Android or iPhone to open a live digital profile — no app required, no reprinting ever again.",
    need: "Modern networking and combined ID, digital profile & access",
    image: "/images/products/black-matte-metal.webp",
  },
  {
    id: "access-control",
    num: "04",
    name: "Access Control Cards",
    tagline: "Embedded RFID & NFC chips in metal, plastic or bamboo",
    summary:
      "Contactless identity cards engineered to open security doors, record staff attendance, and authenticate holders across offices, estates, and events.",
    need: "Office, estate, event and site security",
    image: "/images/products/card-access-smart-nfc.webp",
  },
  {
    id: "accessories",
    num: "05",
    name: "Accessories",
    tagline: "Holders, leather & metal cases, and custom lanyards",
    summary:
      "Protective cases, silicone & metal holders, and custom-branded lanyards in plastic, rubber, metal, and leather.",
    need: "Wearing and protecting ID cards",
    image: "/images/products/card-accessories-lanyard.webp",
  },
];

const METAL_FINISHES = [
  {
    name: "Gun Metal",
    desc: "Deep smoked metallic tone with refined industrial authority.",
    image: "/images/products/gunmetal-titanium.webp",
  },
  {
    name: "Brushed Stainless Steel",
    desc: "Fine parallel brushed lines delivering a soft, non-shiny executive look.",
    image: "/images/products/card-metal-business-front.webp",
  },
  {
    name: "Frosted Stainless Steel",
    desc: "Lightly misted metallic texture with subtle modern sheen.",
    image: "/images/products/card-membership-special.webp",
  },
  {
    name: "Mirror Stainless Steel",
    desc: "High-polish reflective steel engineered for sharp contrast engraving.",
    image: "/images/products/de-titan-3in1.webp",
  },
  {
    name: "Gold Metal",
    desc: "Signature radiant gold finish for VIP passes, founders & flagship brands.",
    image: "/images/products/gold-mirror-metal.webp",
  },
  {
    name: "Black Matte Metal",
    desc: "Flat, non-reflective obsidian metal with crisp laser engraving or UV print.",
    image: "/images/products/black-matte-metal.webp",
  },
];

const PLASTIC_FINISHES = [
  { name: "Classic Lustre", desc: "A polished, classic executive look." },
  { name: "Carbon Fibre", desc: "Modern, textured high-end appearance." },
  { name: "Eggshell", desc: "A soft, smooth matte-touch finish." },
  { name: "Frosted Translucent", desc: "A refined, see-through frosted aesthetic." },
  { name: "Nubis", desc: "A dense, ultra-opaque colour-rich card." },
];

const SMART_CARDS = [
  {
    name: "Black Matte Metal NFC Business Card",
    combines:
      "Stainless steel with a matte black finish, an NFC chip, and UV print or laser engraving",
    bestFor: "Executives, founders, luxury brands and networking events",
  },
  {
    name: "De-titan Smart Card (3-in-1)",
    combines: "An ID card, an access card and a smart business card in one",
    bestFor: "Organisations that want one card for identity, entry and networking",
  },
  {
    name: "Du-plex Smart Card (2-in-1)",
    combines: "An ID card and NFC digital sharing",
    bestFor: "Teams, startups, professionals and staff ID systems",
  },
  {
    name: "Bamboo Business Card (NFC enabled)",
    combines: "A bamboo card that can also carry RFID, NFC and QR technology",
    bestFor: "Eco-conscious brands that want a natural look",
  },
];

const ACCESS_CARDS = [
  {
    name: "Metal Access Card",
    build: "All metal, or metal with a PVC layer that holds the chip",
    use: "Employee & event IDs, trade show & conference badges, access and VIP passes",
  },
  {
    name: "Plastic Access Control Card",
    build: "PVC with an embedded access chip, company logo and staff names",
    use: "Security doors & devices, attendance sign-in/sign-out, employee recognition",
  },
  {
    name: "De-titan Smart Card (3-in-1)",
    build: "ID, access and smart business card in one",
    use: "Offices, events and restricted areas, plus digital sharing",
  },
  {
    name: "Du-plex Smart Card (2-in-1)",
    build: "ID and smart business card in one",
    use: "Offices and digital sharing",
  },
  {
    name: "Bamboo Business Card (NFC enabled)",
    build: "Bamboo with RFID, NFC and QR technology",
    use: "Eco-friendly access and networking",
  },
];

const CUSTOMER_MATCHING = [
  {
    customer: "Company with many staff",
    need: "Staff IDs, sometimes with door access",
    startWith: "Plastic access ID cards, plus lanyards",
  },
  {
    customer: "Executive, founder or professional",
    need: "A memorable business card",
    startWith: "Metal business cards or a Black Matte Metal NFC card",
  },
  {
    customer: "Club, association or programme",
    need: "Membership cards that are hard to copy",
    startWith: "Metal or plastic membership cards",
  },
  {
    customer: "Event organizer",
    need: "VIP passes, invitations and badges",
    startWith: "Metal or plastic invitation cards, access and VIP passes",
  },
  {
    customer: "Eco-conscious brand",
    need: "A sustainable card",
    startWith: "Bamboo business card, NFC enabled",
  },
  {
    customer: "Government, police or security service",
    need: "High-security identification",
    startWith: "Custom specification with HQ team",
  },
];

const GLOSSARY = [
  {
    term: "Access control",
    def: 'A system that decides who may enter a door, room or area. Cards with chips are the "keys".',
  },
  {
    term: "Bamboo card",
    def: "An eco-friendly card made from bamboo, which can be laser-etched or printed and can carry a chip.",
  },
  {
    term: "Brushed finish",
    def: "A metal surface with fine parallel lines, giving a soft, non-shiny look.",
  },
  {
    term: "Complementary card",
    def: "Another name for a business card, which complements a person's or brand's identity.",
  },
  {
    term: "Composite card",
    def: "A card made from two materials — metal (0.3 mm) and PVC (0.5 mm) — usually so an NFC/RFID chip can be built in.",
  },
  {
    term: "Frosted finish",
    def: "A surface that looks lightly misted rather than shiny or clear.",
  },
  {
    term: "HiCo / LoCo magnetic stripe",
    def: "A dark stripe on the back of a card that stores data and is read by swiping. HiCo is harder to erase than LoCo.",
  },
  {
    term: "Hologram",
    def: "A shiny, changing security image on a card that makes copying difficult.",
  },
  {
    term: "Laser engraving",
    def: "Burning a permanent design or text into the card surface with a precision laser.",
  },
  {
    term: "Lanyard",
    def: "A cord or strap that hangs a card around the neck or from a bag.",
  },
  {
    term: "Matte / gloss",
    def: "Matte is a flat, non-reflective finish; gloss is shiny.",
  },
  {
    term: "NFC (Near Field Communication)",
    def: "A contactless chip that works when held very close to a smartphone or reader to share a profile or open a door.",
  },
  {
    term: "PVC",
    def: "The durable standard plastic used for corporate ID and bank-style cards.",
  },
  {
    term: "QR code",
    def: "A square barcode that any phone camera scans to open a link or profile.",
  },
  {
    term: "RFID",
    def: "A contactless chip technology used to identify a card at a door or attendance reader.",
  },
  {
    term: "Smart card / Smart chip",
    def: "A card with an embedded chip inside that stores or shares information securely.",
  },
  {
    term: "Stainless steel",
    def: "A strong, rust-resistant metal used for many of our flagship metal cards.",
  },
  {
    term: "Titanium",
    def: "A very strong, lightweight metal used for ultra-premium metal cards.",
  },
  {
    term: "UV print",
    def: "A printing method that uses ultraviolet light to cure crisp, durable ink onto the card surface.",
  },
];

export default function XtremeCardzProductManualPage() {
  const [glossarySearch, setGlossarySearch] = useState("");

  const filteredGlossary = GLOSSARY.filter(
    (g) =>
      g.term.toLowerCase().includes(glossarySearch.toLowerCase()) ||
      g.def.toLowerCase().includes(glossarySearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#141519]">
      <MarketingNav />

      {/* =====================================================================
          HERO SECTION (OBSIDIAN & GOLD — NO "NEW-HIRE GUIDE" TEXT)
         ===================================================================== */}
      <section
        data-dark="true"
        className="relative overflow-hidden bg-[#121316] text-white py-16 sm:py-24 px-4 sm:px-8"
      >
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A14B]/40 bg-[#C8A14B]/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D7B25E]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Xtreme Cardz · Product Manual</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-[1.08] text-white">
              Xtreme Cardz
              <span className="block text-[#D7B25E]">Product Catalog</span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
              Premium, customized cards for businesses and organizations in Nigeria and abroad:
              metal, plastic, wooden (bamboo), smart NFC/RFID access cards, and bespoke card
              accessories. Everything partners and clients need in plain words.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#product-families"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8A14B] hover:bg-[#d7b25e] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#121316] transition"
              >
                <span>Explore 5 Card Families</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/portal?tab=register"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 hover:bg-white/10 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition"
              >
                <span>Become a Partner</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-white/10 bg-[#1A1C22] p-5 sm:p-6 shadow-2xl space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <img
                  src="/images/products/gold-mirror-metal.webp"
                  alt="Gold Metal Card"
                  className="h-36 w-full object-cover rounded-2xl border border-white/10"
                />
                <img
                  src="/images/products/black-matte-metal.webp"
                  alt="Black Matte Metal NFC Card"
                  className="h-36 w-full object-cover rounded-2xl border border-white/10"
                />
              </div>
              <div className="rounded-2xl bg-[#121316] border border-white/10 p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#D7B25E]">
                    Commission Transparency
                  </div>
                  <div className="text-xs text-neutral-300 mt-0.5">
                    Eligible across Standard (5%), Premium (7%), Luxury (10%) &amp; Custom Deal tiers.
                  </div>
                </div>
                <Tag className="w-5 h-5 text-[#D7B25E] shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          QUICK CONTENTS BAR
         ===================================================================== */}
      <div className="sticky top-16 sm:top-[68px] z-30 border-b border-neutral-300/80 bg-[#F6F3EC]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { label: "Overview", href: "#overview" },
            { label: "01 Metal Cards", href: "#metal-cards" },
            { label: "02 Plastic Cards", href: "#plastic-cards" },
            { label: "03 Smart NFC", href: "#smart-cards" },
            { label: "04 Access Control", href: "#access-control" },
            { label: "05 Accessories", href: "#accessories" },
            { label: "Who We Serve", href: "#who-we-serve" },
            { label: "How Orders Work", href: "#how-orders-work" },
            { label: "Glossary", href: "#glossary" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 text-[11px] font-bold text-neutral-800 hover:bg-[#121316] hover:text-white hover:border-[#121316] transition"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* =====================================================================
          SECTION 1: ABOUT XTREME CARDZ & VISION
         ===================================================================== */}
      <section id="overview" className="mx-auto max-w-6xl px-4 sm:px-8 py-14 sm:py-20 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7422]">
              About Xtreme Cardz
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#141519]">
              Almost a decade of luxury card personalization.
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              We design, produce and deliver cards that carry a brand&apos;s identity. A customer
              sends us a brief, our creative team designs the card, and our production team makes it
              once the client approves. We then ship within Nigeria or overseas.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Pioneering Luxury Cards",
                desc: "First card maker to bring luxurious metal business cards into the Nigerian business space.",
              },
              {
                title: "Full Card Spectrum",
                desc: "Started with business cards — today we also craft ID, access, invitation, membership, loyalty, gift and custom cards.",
              },
              {
                title: "Cross-Sector Trust",
                desc: "Serving clients across government, finance, oil & gas, retail, telecom, fashion and corporate sectors.",
              },
              {
                title: "Our Vision",
                desc: "Becoming the one-stop shop for card personalization in Africa and beyond through better machines and specialist strategists.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-neutral-300/80 bg-white p-5 shadow-sm space-y-1.5"
              >
                <h3 className="text-sm font-extrabold text-[#141519]">{item.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Card Purposes */}
        <div className="rounded-3xl bg-[#121316] text-white p-6 sm:p-8 space-y-6">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D7B25E]">
              Four Card Purposes
            </div>
            <h3 className="text-2xl font-serif font-bold mt-1">
              Every card fits one of four core purposes
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "ID Cards",
                desc: "Identify staff, students and visitors with durable branded credentials.",
              },
              {
                title: "Business Cards",
                desc: "Introduce a person or brand memorably (also called complementary cards).",
              },
              {
                title: "Membership Cards",
                desc: "Identify members of clubs, associations and programmes — engineered to be hard to copy.",
              },
              {
                title: "VIP & Invitation Cards",
                desc: "Give prestigious, controlled access to events and special occasions.",
              },
            ].map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-white/10 bg-[#1B1D23] p-4 space-y-1.5"
              >
                <div className="text-sm font-bold text-[#D7B25E]">{p.title}</div>
                <p className="text-xs text-neutral-300 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: FIVE PRODUCT FAMILIES AT A GLANCE
         ===================================================================== */}
      <section id="product-families" className="mx-auto max-w-6xl px-4 sm:px-8 pb-16 space-y-6">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7422]">
            Our Product Range
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#141519] mt-1">
            Five Product Families
          </h2>
          <p className="text-sm text-neutral-600 mt-1.5 max-w-2xl">
            Every card can be customized with the client&apos;s logo, brand colours and details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRODUCT_FAMILIES.map((fam) => (
            <a
              key={fam.id}
              href={`#${fam.id}`}
              className="group rounded-3xl border border-neutral-300/80 bg-white overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
            >
              <div className="h-44 w-full overflow-hidden bg-[#121316] relative">
                <img
                  src={fam.image}
                  alt={fam.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#121316]/85 px-2.5 py-1 font-mono text-[10px] font-bold text-[#D7B25E]">
                  {fam.num}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#141519] group-hover:text-[#9A7422] transition">
                    {fam.name}
                  </h3>
                  <div className="text-[11px] font-semibold text-[#9A7422] mt-0.5">
                    {fam.tagline}
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed mt-2">
                    {fam.summary}
                  </p>
                </div>
                <div className="pt-2 border-t border-neutral-200 flex items-center justify-between text-[11px] font-bold text-neutral-800">
                  <span className="truncate">{fam.need}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#9A7422]" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: METAL CARDS
         ===================================================================== */}
      <section
        id="metal-cards"
        data-dark="true"
        className="bg-[#121316] text-white py-16 sm:py-20 px-4 sm:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D7B25E]">
                01 · Metal Cards
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold">
                Signature Metal Cards
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Strong, heavy, and instantly memorable. Available in{" "}
                <strong className="text-white">
                  Stainless Steel, Brass, Copper, and Titanium
                </strong>
                . Built either as all-metal or as a composite card (0.3 mm metal layer + 0.5 mm
                premium matte/gloss PVC layer) when carrying an embedded NFC/RFID chip.
              </p>

              {/* Composite Side View Callout */}
              <div className="rounded-2xl border border-white/10 bg-[#1B1D23] p-4 space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#D7B25E]">
                  Composite Card Build (When Carrying a Chip)
                </div>
                <div className="rounded-xl overflow-hidden text-xs font-bold">
                  <div className="bg-gradient-to-r from-[#C8A14B] to-[#9E7B2F] text-[#121316] px-4 py-2">
                    Metal Layer · 0.3 mm (Protects the chip)
                  </div>
                  <div className="bg-[#272A33] text-white px-4 py-2.5">
                    Premium PVC Layer · 0.5 mm (Chip sits here — tap from PVC side)
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {METAL_FINISHES.map((fin) => (
                <div
                  key={fin.name}
                  className="rounded-2xl border border-white/10 bg-[#1B1D23] overflow-hidden"
                >
                  <img
                    src={fin.image}
                    alt={fin.name}
                    className="h-28 w-full object-cover"
                  />
                  <div className="p-3.5">
                    <div className="text-sm font-bold text-[#D7B25E]">{fin.name}</div>
                    <p className="text-[11px] text-neutral-300 mt-1 leading-snug">
                      {fin.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Metal ID, Membership, Invitation & Extras */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: "Metal ID Cards",
                desc: "Gold Metal ID & Black Matte Metal ID for employees, conferences, VIP passes and access badges.",
              },
              {
                title: "Metal Membership Cards",
                desc: "Gold Metal, Rose Gold & laser-cut styles — easy to recognize and hard to reproduce.",
              },
              {
                title: "Metal Invitation Cards",
                desc: "Luxury VIP invitation passes for exclusive events requiring controlled access.",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-white/10 bg-[#1B1D23] p-5 space-y-1.5"
              >
                <h3 className="text-sm font-bold text-white">{c.title}</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#C8A14B]/30 bg-[#C8A14B]/10 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-semibold text-[#F6E3B4]">
              Optional ID Security Extras: Cardholder Signature • QR Code • Anti-Counterfeit Hologram • NFC or RFID Chip
            </span>
            <span className="text-[11px] text-neutral-300">
              High-security government / police IDs are quoted directly by HQ.
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: PLASTIC CARDS
         ===================================================================== */}
      <section id="plastic-cards" className="mx-auto max-w-6xl px-4 sm:px-8 py-16 sm:py-20 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7422]">
              02 · Plastic (PVC) Cards
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#141519]">
              Five Distinct Plastic Finishes
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Our vibrant PVC card family is the go-to base for corporate staff IDs, student IDs,
              access control cards, and membership passes. Supports photos, QR codes, magnetic
              stripes (HiCo/LoCo), holograms and chips.
            </p>
            <img
              src="/images/products/corporate-id-system.webp"
              alt="Corporate Plastic ID Cards"
              className="rounded-2xl border border-neutral-300 w-full h-52 object-cover mt-3"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PLASTIC_FINISHES.map((fin) => (
                <div
                  key={fin.name}
                  className="rounded-2xl border border-neutral-300/80 bg-white p-4 shadow-sm"
                >
                  <div className="text-sm font-extrabold text-[#141519]">{fin.name}</div>
                  <p className="text-xs text-neutral-600 mt-1">{fin.desc}</p>
                </div>
              ))}
            </div>

            {/* Metal vs Plastic Quick Rule */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-[#121316] text-white p-5 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#D7B25E]">
                  Suggest Metal When...
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  The card is meant to impress immediately — such as an executive business card,
                  founder card, or luxury VIP membership card.
                </p>
              </div>
              <div className="rounded-2xl border-2 border-[#C8A14B] bg-white p-5 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#9A7422]">
                  Suggest Plastic When...
                </div>
                <p className="text-xs text-neutral-700 leading-relaxed">
                  Many cards are needed at scale and a staff photo, colour branding, or door access
                  chip is the primary feature.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: SMART CARDS (NFC)
         ===================================================================== */}
      <section
        id="smart-cards"
        data-dark="true"
        className="bg-[#121316] text-white py-16 sm:py-20 px-4 sm:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D7B25E]">
                03 · Smart Cards (NFC)
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mt-1">
                One Tap. Zero Paper Reprints.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-300 max-w-md">
              Tap on any NFC-enabled Android or iPhone to open a live digital profile with name,
              company, phone, website, portfolio and social links — no app installation needed.
            </p>
          </div>

          {/* 4-Step Tap & Share */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: "Step 1",
                text: "Tap the smart card on any NFC-enabled Android or iPhone.",
              },
              {
                step: "Step 2",
                text: "The owner's digital profile opens immediately with contact, website & social links.",
              },
              {
                step: "Step 3",
                text: "Update details online anytime — the physical card never needs reprinting.",
              },
              {
                step: "Step 4",
                text: "No app required for the recipient. Works seamlessly across modern phones.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-white/10 bg-[#1B1D23] p-4 space-y-1.5"
              >
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#D7B25E]">
                  {s.step}
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>

          {/* Smart Cards Table */}
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#1B1D23]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-[#D7B25E]">
                  <th className="p-4">Smart Card</th>
                  <th className="p-4">What It Combines</th>
                  <th className="p-4">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {SMART_CARDS.map((card) => (
                  <tr key={card.name} className="hover:bg-white/[0.03]">
                    <td className="p-4 font-bold text-white">{card.name}</td>
                    <td className="p-4 text-neutral-300">{card.combines}</td>
                    <td className="p-4 text-neutral-300">{card.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: ACCESS CONTROL CARDS & ACCESSORIES
         ===================================================================== */}
      <section id="access-control" className="mx-auto max-w-6xl px-4 sm:px-8 py-16 sm:py-20 space-y-12">
        <div className="space-y-6">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7422]">
              04 · Access Control Cards
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#141519] mt-1">
              Open Doors, Record Attendance &amp; Verify Identity
            </h2>
            <p className="text-sm text-neutral-600 mt-1.5 max-w-2xl">
              Built on contactless NFC, RFID and Smart Chip options across metal, plastic and bamboo
              cards. Always confirm the client&apos;s existing door/attendance reader type early.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                name: "NFC Chip",
                desc: "Works at close range with smartphones or card readers — triggers door access, profile links, or promotions.",
              },
              {
                name: "RFID Chip",
                desc: "Contactless chip widely used for corporate turnstiles, security doors, and staff attendance clocks.",
              },
              {
                name: "Smart Chip",
                desc: "Stores encrypted identity and credential data securely on the card.",
              },
            ].map((chip) => (
              <div
                key={chip.name}
                className="rounded-2xl border border-neutral-300/80 bg-white p-5 shadow-sm space-y-1.5"
              >
                <div className="text-sm font-extrabold text-[#141519]">{chip.name}</div>
                <p className="text-xs text-neutral-600 leading-relaxed">{chip.desc}</p>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-neutral-300/80 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-100 text-[11px] uppercase tracking-wider text-neutral-700">
                  <th className="p-4">Access Card</th>
                  <th className="p-4">How It Is Built</th>
                  <th className="p-4">Used For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {ACCESS_CARDS.map((card) => (
                  <tr key={card.name}>
                    <td className="p-4 font-bold text-[#141519]">{card.name}</td>
                    <td className="p-4 text-neutral-700">{card.build}</td>
                    <td className="p-4 text-neutral-700">{card.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 05 · ACCESSORIES */}
        <div id="accessories" className="pt-6 space-y-6">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7422]">
              05 · Card Accessories
            </div>
            <h2 className="text-3xl font-serif font-bold text-[#141519] mt-1">
              Lanyards, Holders &amp; Cases
            </h2>
            <p className="text-sm text-neutral-600 mt-1 max-w-2xl">
              Available in Plastic, Rubber, Metal and Leather — the easiest add-on whenever an
              organization orders staff or event ID cards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                group: "Lanyards Only",
                items: [
                  "Flex Fit Lanyard",
                  "Lanyard with Metal Hook",
                  "Cloth Lanyard with Retractable Buckle",
                  "Lanyard with Plastic Hook",
                ],
              },
              {
                group: "Holders with a Lanyard",
                items: [
                  "Silicone Card Holder",
                  "Leather Case with Lanyard",
                  "Silicone Card Holder with Detachable Metal Hook",
                ],
              },
              {
                group: "Holders & Cases (No Lanyard)",
                items: [
                  "Slide-Back Card Holder",
                  "Metal Card Holder",
                  "Padded Plastic Holder",
                ],
              },
            ].map((cat) => (
              <div
                key={cat.group}
                className="rounded-2xl border border-neutral-300/80 bg-white p-5 shadow-sm space-y-3"
              >
                <h3 className="text-sm font-extrabold text-[#141519]">{cat.group}</h3>
                <ul className="space-y-2">
                  {cat.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-center gap-2 text-xs font-medium text-neutral-700"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#9A7422] shrink-0" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: WHO WE SERVE & HOW AN ORDER WORKS
         ===================================================================== */}
      <section
        id="who-we-serve"
        data-dark="true"
        className="bg-[#121316] text-white py-16 sm:py-20 px-4 sm:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D7B25E]">
              Who We Serve
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold">
              Matching the Right Card to Every Customer
            </h2>
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                "Government",
                "Oil & Gas",
                "Finance",
                "Retail",
                "Telecom",
                "Fashion",
                "Corporate & Events",
              ].map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold text-neutral-200"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#1B1D23]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-[#D7B25E]">
                  <th className="p-4">Customer Type</th>
                  <th className="p-4">Typical Need</th>
                  <th className="p-4">Recommended Starting Point</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {CUSTOMER_MATCHING.map((row) => (
                  <tr key={row.customer}>
                    <td className="p-4 font-bold text-white">{row.customer}</td>
                    <td className="p-4 text-neutral-300">{row.need}</td>
                    <td className="p-4 text-[#D7B25E] font-medium">{row.startWith}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 5-Step Order Process */}
          <div id="how-orders-work" className="pt-4 space-y-6">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D7B25E]">
                How An Order Works
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold mt-1">
                Five Stages from Brief to Delivery
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {[
                {
                  n: "01",
                  title: "Enquiry & Brief",
                  desc: "Client shares card purpose, material, quantity, extras and timeline on WhatsApp.",
                },
                {
                  n: "02",
                  title: "Creative Design",
                  desc: "Our design team prepares custom card mockups aligned with the client's brand.",
                },
                {
                  n: "03",
                  title: "Client Approval",
                  desc: "Client reviews and signs off. Production never begins before approval.",
                },
                {
                  n: "04",
                  title: "Production",
                  desc: "Our production unit crafts and personalizes the cards on specialist machines.",
                },
                {
                  n: "05",
                  title: "Shipping & Delivery",
                  desc: "Tracked delivery within Nigeria or overseas until confirmed received.",
                },
              ].map((st) => (
                <div
                  key={st.n}
                  className="rounded-2xl border border-white/10 bg-[#1B1D23] p-4 space-y-1.5"
                >
                  <div className="font-mono text-xs font-black text-[#D7B25E]">
                    STEP {st.n}
                  </div>
                  <div className="text-sm font-bold text-white">{st.title}</div>
                  <p className="text-[11px] text-neutral-300 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: GLOSSARY & CONTACT HQ
         ===================================================================== */}
      <section id="glossary" className="mx-auto max-w-6xl px-4 sm:px-8 py-16 sm:py-20 space-y-12">
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7422]">
                Glossary
              </div>
              <h2 className="text-3xl font-serif font-bold text-[#141519] mt-1">
                Key Card Terms in Plain Words
              </h2>
            </div>
            <input
              type="text"
              value={glossarySearch}
              onChange={(e) => setGlossarySearch(e.target.value)}
              placeholder="Filter terms (e.g. NFC, Composite, UV)..."
              className="w-full sm:w-72 rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-xs font-medium text-neutral-900 focus:border-[#121316] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredGlossary.map((g) => (
              <div
                key={g.term}
                className="rounded-2xl border border-neutral-300/80 bg-white p-4 shadow-sm"
              >
                <div className="text-sm font-extrabold text-[#141519]">{g.term}</div>
                <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{g.def}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Location Card */}
        <div className="rounded-3xl bg-[#121316] text-white p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#D7B25E] text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Office Address</span>
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              3rd Avenue, C-close, Citiview Estate, Lagos-Ibadan Express Way, Warewa, Ogun State,
              Nigeria
            </p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#D7B25E] text-xs font-bold uppercase tracking-wider">
              <Phone className="w-4 h-4" />
              <span>Work Inquiries &amp; WhatsApp</span>
            </div>
            <p className="text-xs text-neutral-200 font-mono">
              +234 903 000 1851 • +234 704 636 7754
            </p>
            <p className="text-xs text-neutral-400">
              reachus@xtremecardz.com • Mon–Fri, 8:00 am – 5:30 pm (WAT)
            </p>
          </div>
          <div className="flex items-center md:justify-end">
            <a
              href="https://wa.me/2349030001851"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8A14B] hover:bg-[#d7b25e] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#121316] transition"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Order via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
