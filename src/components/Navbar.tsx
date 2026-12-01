import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const NAV_LINKS = [
  { label: "generator", href: "#generator" },
  { label: "entropy lab", href: "#controls" },
  { label: "strength check", href: "#strength" },
  { label: "security guide", href: "#generator" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToGenerator = () => {
    setMobileOpen(false);
    const el = document.getElementById("password-display");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    el?.focus();
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 py-6 md:py-10 bg-gradient-to-b from-[#f1f1f1]/80 to-transparent backdrop-blur-[2px]">
      <div className="grid grid-cols-12 max-w-7xl mx-auto px-6 md:px-10 items-center">
        {/* Left: Cols 1-3 */}
        <a
          href="#generator"
          className="col-span-6 md:col-span-3 flex items-center gap-2.5 group"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-500 group-hover:rotate-45"
            aria-hidden="true"
          >
            <path
              d="M12 2C13.8 2 15 3.6 15 5.5C15 6.9 14.2 8.1 13.1 8.7C14.3 8.1 15.8 8 17 8.9C18.5 10 18.8 12.1 17.7 13.6C16.8 14.8 15.2 15.2 13.8 14.7C14.9 15.6 15.4 17.1 14.7 18.6C13.9 20.3 11.9 21 10.2 20.2C8.9 19.6 8.2 18.2 8.4 16.8C7.4 17.8 5.9 18.1 4.6 17.3C3 16.3 2.5 14.2 3.5 12.6C4.3 11.4 5.7 10.9 7 11.2C5.8 10.4 5.2 8.9 5.7 7.4C6.3 5.6 8.2 4.7 10 5.3C10.5 3.4 10.9 2 12 2Z"
              fill="#1a1a1a"
            />
            <circle cx="12" cy="12" r="2.1" fill="#EDEEF5" />
          </svg>
          <span className="font-display text-xl md:text-[22px] font-semibold tracking-tight text-[#1a1a1a]">
            kėycraft
          </span>
        </a>

        {/* Center: Cols 4-9 (Desktop only) */}
        <nav className="hidden md:flex md:col-span-6 items-center justify-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium lowercase tracking-wide whitespace-nowrap text-zinc-600 hover:text-[#1a1a1a] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Cols 10-12 */}
        <div className="col-span-6 md:col-span-3 flex items-center justify-end gap-4">
          <a
            href="#strength"
            className="hidden sm:inline-block text-xs font-medium lowercase text-zinc-700 hover:text-[#1a1a1a] transition-colors"
          >
            vault tips
          </a>
          <button
            type="button"
            onClick={scrollToGenerator}
            className="bg-[#1a1a1a] text-white text-xs font-medium lowercase px-4 py-2 rounded-full hover:bg-black transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
          >
            <span>get started</span>
            <span aria-hidden="true">→</span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden w-9 h-9 rounded-full bg-white/70 border border-black/[0.06] flex flex-col items-center justify-center gap-1.5 cursor-pointer"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              className="w-4 h-[1.5px] bg-[#1a1a1a] block rounded-full"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              className="w-4 h-[1.5px] bg-[#1a1a1a] block rounded-full"
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden mx-6 mt-4 rounded-2xl bg-white/90 backdrop-blur-md border border-black/[0.06] p-5 shadow-lg"
          >
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium lowercase text-zinc-700 hover:text-[#1a1a1a] py-1"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#strength"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium lowercase text-zinc-700 hover:text-[#1a1a1a] py-1 border-t border-black/[0.06] pt-3"
              >
                vault tips
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
