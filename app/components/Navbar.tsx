"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Close the mobile menu when switching to desktop widths.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Update active section on scroll
  useEffect(() => {
    const sections = ["home", "about", "destinations", "gallery"];
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -65% 0px", // Trigger when section is in the middle-top of the viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-stone-50/70 dark:bg-stone-900/70 backdrop-blur-md shadow-[0_40px_40px_-5px_rgba(27,28,25,0.05)]">
      <div className="flex justify-between items-center px-8 md:px-24 py-4 max-w-screen-2xl mx-auto">
        <Link
          href="/"
          className="text-xl font-headline font-bold tracking-tighter text-stone-900 dark:text-stone-50"
        >
          Jogja Adventure Tour
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link
            className={`font-label pb-1 transition-all ${
              activeSection === "home"
                ? "text-stone-900 dark:text-stone-50 border-b-2 border-stone-800 dark:border-stone-200"
                : "text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200"
            }`}
            href="/#home"
          >
            Explore
          </Link>
          <Link
            className={`font-label pb-1 transition-all ${
              activeSection === "destinations"
                ? "text-stone-900 dark:text-stone-50 border-b-2 border-stone-800 dark:border-stone-200"
                : "text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200"
            }`}
            href="/#destinations"
          >
            Destinations
          </Link>
          <Link
            className={`font-label pb-1 transition-all ${
              activeSection === "gallery"
                ? "text-stone-900 dark:text-stone-50 border-b-2 border-stone-800 dark:border-stone-200"
                : "text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200"
            }`}
            href="/#gallery"
          >
            Gallery
          </Link>
          <Link
            className={`font-label pb-1 transition-all ${
              activeSection === "about"
                ? "text-stone-900 dark:text-stone-50 border-b-2 border-stone-800 dark:border-stone-200"
                : "text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200"
            }`}
            href="/#about"
          >
            About Us
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/#"
            className="hidden sm:inline-flex bg-primary hover:bg-primary-container text-on-primary px-6 py-2.5 rounded-full text-sm font-semibold transition-all active:scale-95 shadow-lg shadow-primary/20"
          >
            Book a Journey
          </a>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-full p-2 text-stone-900 dark:text-stone-50 hover:bg-stone-900/5 dark:hover:bg-stone-50/10 transition-colors"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="material-symbols-outlined">
              {open ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-8 md:px-24 pb-6 max-w-screen-2xl mx-auto">
          <div className="flex flex-col gap-3 pt-2">
            <Link
              className={`font-label py-2 transition-colors ${
                activeSection === "home"
                  ? "text-primary font-bold"
                  : "text-stone-900 dark:text-stone-50"
              }`}
              href="/#home"
              onClick={() => setOpen(false)}
            >
              Explore
            </Link>
            <Link
              className={`font-label py-2 transition-colors ${
                activeSection === "destinations"
                  ? "text-primary font-bold"
                  : "text-stone-900 dark:text-stone-50"
              }`}
              href="/#destinations"
              onClick={() => setOpen(false)}
            >
              Destinations
            </Link>
            <Link
              className={`font-label py-2 transition-colors ${
                activeSection === "gallery"
                  ? "text-primary font-bold"
                  : "text-stone-900 dark:text-stone-50"
              }`}
              href="/#gallery"
              onClick={() => setOpen(false)}
            >
              Gallery
            </Link>
            <Link
              className={`font-label py-2 transition-colors ${
                activeSection === "about"
                  ? "text-primary font-bold"
                  : "text-stone-900 dark:text-stone-50"
              }`}
              href="/#about"
              onClick={() => setOpen(false)}
            >
              About Us
            </Link>

            <a
              href="https://wa.me/#"
              className="mt-2 inline-flex items-center justify-center bg-primary hover:bg-primary-container text-on-primary px-6 py-3 rounded-full text-sm font-semibold transition-all active:scale-95 shadow-lg shadow-primary/20"
              onClick={() => setOpen(false)}
            >
              Book a Journey
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
