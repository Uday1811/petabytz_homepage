import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const highlights = [
  "Providing World-Class Technology",
  "Customer Centric Execution Model",
  "HR & Info Sec practices",
  "Consulting led IT solutions",
  "Customer First culture",
  "Best in class software engineering"
];

export function About() {
  return (
    <section id="about" className="py-24 bg-card/30 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-medium tracking-wider text-sm uppercase mb-3">About Us</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 leading-tight">
              World Class Optimised <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">Business Solutions</span>
            </h3>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              PetaBytz Technologies helps businesses to enhance scalability and availability with advanced technology and innovation. We bring agility and competitive advantage to your operations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground/90 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Button className="h-12 px-8 bg-white hover:bg-white/90 text-black shadow-lg">
              Discover Our Story
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* abstract enterprise tech image placeholder */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/10 shadow-2xl">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
              {/* enterprise server abstract modern technology room */}
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
                alt="Technology Solutions" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Card overlay */}
            <div className="absolute -bottom-8 -left-8 bg-card/80 backdrop-blur-xl border border-white/10 p-6 rounded-xl shadow-2xl hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">10+</span>
                </div>
                <div>
                  <h4 className="text-white font-bold font-display">Years Experience</h4>
                  <p className="text-xs text-muted-foreground">In Global IT Consulting</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
