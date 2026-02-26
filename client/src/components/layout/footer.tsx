import { Mail, Phone, MapPin, ArrowRight, Github, Twitter, Linkedin, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNewsletter } from "@/hooks/use-newsletter";

export function Footer() {
  const [email, setEmail] = useState("");
  const { mutate: subscribe, isPending } = useNewsletter();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    subscribe({ email }, {
      onSuccess: () => setEmail("")
    });
  };

  return (
    <footer className="bg-card border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg leading-none">P</span>
              </div>
              <span className="font-display font-bold text-xl tracking-wide">PetaBytz</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Elevating businesses globally with advanced cloud transformations, AI integration, and robust managed services.
            </p>
            <div className="flex items-center gap-4 text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Github size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary text-sm flex items-center transition-colors"><ArrowRight size={14} className="mr-2" /> About Us</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary text-sm flex items-center transition-colors"><ArrowRight size={14} className="mr-2" /> Services</Link></li>
              <li><Link href="/careers" className="text-muted-foreground hover:text-primary text-sm flex items-center transition-colors"><ArrowRight size={14} className="mr-2" /> Careers</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary text-sm flex items-center transition-colors"><ArrowRight size={14} className="mr-2" /> Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                <span>Hyderabad, Telangana<br />India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <a href="tel:+918977915322" className="hover:text-white transition-colors">+91-89779 15322</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <a href="mailto:info@petabytz.com" className="hover:text-white transition-colors">info@petabytz.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6">Stay Updated</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Subscribe to our newsletter for the latest tech insights.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-background/50 border-white/10 focus:border-primary/50"
              />
              <Button type="submit" size="icon" disabled={isPending} className="bg-primary hover:bg-primary/90 shrink-0">
                {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight size={18} />}
              </Button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} PetaBytz Technologies. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
