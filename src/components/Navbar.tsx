"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Leaf, Menu, X } from "lucide-react";
import { useState } from "react";
import { navigation } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="Sambha Dry Krishi Udhyog home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Leaf size={22} strokeWidth={1.8} /></span>
          <span className="brand-copy"><strong>SAMBHA</strong><small>DRY KRISHI UDHYOG</small></span>
        </Link>
        <div className="desktop-nav">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "nav-link active" : "nav-link"}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Link className="button button-dark nav-cta" href="/contact">Get in touch <ArrowUpRight size={16} /></Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
          >
            {navigation.map((item, index) => (
              <motion.div key={item.href} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.035 }}>
                <Link href={item.href} className={pathname === item.href ? "mobile-nav-link active" : "mobile-nav-link"} onClick={() => setOpen(false)}>
                  {item.label}<ArrowUpRight size={16} />
                </Link>
              </motion.div>
            ))}
            <Link className="button button-dark mobile-nav-cta" href="/contact" onClick={() => setOpen(false)}>Get in touch <ArrowUpRight size={16} /></Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}