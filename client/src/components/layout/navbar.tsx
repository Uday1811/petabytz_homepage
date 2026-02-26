import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/contact-modal";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "py-3 bg-slate-100/95 backdrop-blur-md shadow-md border-b border-slate-200"
          : "py-5 bg-slate-100/90 border-b border-slate-200"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <img
            src="https://petabytz.com/images/logo/logo.png"
            alt="PetaBytz"
            className="h-12 w-auto object-contain transition-all duration-300 group-hover:opacity-80"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Services</a>
          <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">About Us</a>
          <a href="#trending" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Solutions</a>
          <a href="#case-studies" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Insights</a>
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <ContactModal subject="Demo Request">
            <Button className="bg-primary text-primary-foreground shadow-md transition-all duration-300">
              Request Demo
            </Button>
          </ContactModal>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-muted-foreground hover:text-primary transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/5 shadow-2xl p-4 flex flex-col gap-4 md:hidden">
          <a href="#services" className="px-4 py-2 rounded-md hover:bg-white/5 transition-colors" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#about" className="px-4 py-2 rounded-md hover:bg-white/5 transition-colors" onClick={() => setMobileMenuOpen(false)}>About Us</a>
          <a href="#trending" className="px-4 py-2 rounded-md hover:bg-white/5 transition-colors" onClick={() => setMobileMenuOpen(false)}>Solutions</a>
          <ContactModal subject="Mobile Request Demo">
            <Button className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground">
              Request Demo
            </Button>
          </ContactModal>
        </div>
      )}
    </header>
  );
}
