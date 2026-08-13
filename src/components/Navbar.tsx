"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Search, Menu, X, Sparkles } from "lucide-react";
import { useWaitlist } from "@/components/WaitlistContext";

interface NavbarProps {
  onOpenWaitlist?: () => void;
}

export default function Navbar({ onOpenWaitlist }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const contextOpenWaitlist = useWaitlist();
  const openWaitlist = onOpenWaitlist ?? contextOpenWaitlist;

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md transition-all duration-300 border-b border-black/5 bg-[#F4EDE4]/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        
        {/* Left Brand Logo & Wordmark (icon png.png & new logo.png side by side) */}
        <div className="flex items-center">
          <Link
            href="/"
            className="group flex items-center gap-3 sm:gap-3.5 transition-transform duration-300 hover:scale-[1.03]"
            aria-label="MYNE Superfoods Homepage"
          >
            <div className="relative flex items-center justify-center">
              <Image
                src="/images/icon png.png"
                alt="MYNE Emblem"
                width={48}
                height={48}
                className="object-contain h-11 sm:h-12 w-auto filter drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            <div className="relative flex items-center">
              <Image
                src="/images/new logo.png"
                alt="MYNE Superfoods"
                width={175}
                height={50}
                className="object-contain h-8 sm:h-9 w-auto filter drop-shadow-sm"
                priority
              />
            </div>
          </Link>
        </div>

        {/* Center / Right Navigation Links (Matching Reference: ABOUT US, OUR PRODUCTS, COMMUNITY, VIP OFFERS) */}
        <nav className="hidden lg:flex items-center gap-9 text-xs sm:text-[13px] font-extrabold tracking-[0.18em] text-[#241209] uppercase">
          <Link
            href="/about"
            className="hover:text-[#C57D4C] transition-colors relative py-1 group"
          >
            About Us
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C57D4C] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link
            href="/shop"
            className="hover:text-[#C57D4C] transition-colors relative py-1 group"
          >
            Our Products
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C57D4C] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link
            href="/benefits"
            className="hover:text-[#C57D4C] transition-colors relative py-1 group"
          >
            Benefits
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C57D4C] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link
            href="/blog"
            className="hover:text-[#C57D4C] transition-colors relative py-1 group"
          >
            Journal
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C57D4C] transition-all duration-300 group-hover:w-full" />
          </Link>
          <a
            href="#offers"
            onClick={(e) => {
              e.preventDefault();
              openWaitlist();
            }}
            className="hover:text-[#C57D4C] transition-colors relative py-1 group flex items-center gap-1.5 text-[#C57D4C]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>VIP Offers</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C57D4C] transition-all duration-300 group-hover:w-full" />
          </a>
        </nav>

        {/* Right Search & Cart / VIP Action Icons */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={() => openWaitlist()}
            className="p-2 rounded-full text-[#241209] hover:text-[#C57D4C] hover:bg-black/5 transition-colors cursor-pointer hidden sm:flex"
            aria-label="Search"
            title="Search Blends"
          >
            <Search className="w-5 h-5 stroke-[2]" />
          </button>

          <button
            onClick={() => openWaitlist()}
            className="relative p-2.5 rounded-full text-[#241209] hover:text-[#C57D4C] hover:bg-black/5 transition-all duration-200 cursor-pointer"
            aria-label="VIP Cart"
            title="View Cart / VIP Pre-Order"
          >
            <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2]" />
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#C57D4C] text-white text-[9px] font-black flex items-center justify-center shadow-sm">
              1
            </span>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 lg:hidden text-[#241209]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F4EDE4] border-b border-black/10 px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-4 text-sm font-black tracking-widest text-[#241209] uppercase">
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
            <Link href="/shop" onClick={() => setMobileMenuOpen(false)}>Our Products</Link>
            <Link href="/benefits" onClick={() => setMobileMenuOpen(false)}>Benefits</Link>
            <Link href="/blog" onClick={() => setMobileMenuOpen(false)}>Journal</Link>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openWaitlist();
              }}
              className="text-left text-[#C57D4C] flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>VIP Offers (20% Off Launch)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
