import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/site";

const SCROLL_THRESHOLD = 50;

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      className={cn(
        "fixed top-0 inset-x-0 z-50 px-6 md:px-12 py-6 flex justify-between items-center transition-[background-color,color,border-color] duration-500",
        solid
          ? "bg-background text-foreground border-b border-border"
          : "bg-transparent text-background mix-blend-difference border-b border-transparent",
      )}
    >
      <span className="text-[10px] font-mono tracking-[0.25em] uppercase">Ciudad de México</span>
      <a href="#top" className="font-display text-xl md:text-2xl tracking-tight italic">
        Noma Studio
      </a>
      <div className="relative">
        <button
          type="button"
          className="md:hidden text-[10px] uppercase tracking-[0.25em] font-medium"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menú
        </button>
        {menuOpen && (
          <div
            id="mobile-nav"
            className={cn(
              "absolute right-0 top-full mt-4 flex flex-col gap-4 text-[10px] uppercase tracking-[0.25em] font-medium md:hidden",
              solid && "bg-background border border-border px-4 py-3",
            )}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="hover:opacity-50 transition-opacity duration-500"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
        <div className="hidden md:flex gap-8 text-[10px] uppercase tracking-[0.25em] font-medium">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:opacity-50 transition-opacity duration-500"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
