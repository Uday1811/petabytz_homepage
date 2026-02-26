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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "py-3 bg-background/80 backdrop-blur-lg border-b border-white/5 shadow-lg" 
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg group-hover:shadow-primary/50 transition-all duration-300">
            <span className="text-white font-bold text-lg leading-none">P</span>
          </div>
          <span className="font-display font-bold text-xl tracking-wide group-hover:text-primary transition-colors">
            PetaBytz
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Services</a>
          <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">About Us</a>
          <a href="#trending" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Solutions</a>
          <a href="#case-studies" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Insights</a>
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <ContactModal subject="Demo Request">
            <Button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 backdrop-blur-sm shadow-[0_0_15px_-5px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_-5px_rgba(255,255,255,0.2)] transition-all duration-300">
              Request Demo
            </Button>
          </ContactModal>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-muted-foreground hover:text-white transition-colors"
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
