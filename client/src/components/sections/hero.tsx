import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/contact-modal";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-5 mix-blend-screen" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
      
      {/* Glowing Orbs */}
      <div className="absolute top-1/4 -left-64 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-64 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Introducing Velixa.AI - Your AI Support Assistant
            <ChevronRight size={14} />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6"
          >
            Elevate Your Business with <br />
            <span className="animated-gradient-text">IT Cloud Excellence</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed"
          >
            Transform your enterprise with world-class optimized business solutions. We deliver cutting-edge AI, Cloud Transformation, and Managed Services designed for scale.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <ContactModal subject="Enterprise Consultation">
              <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.6)] transition-all duration-300 group">
                Request a Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </ContactModal>
            
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base border-white/10 hover:bg-white/5 hover:border-white/20 transition-all duration-300 group">
              <Play className="mr-2 h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
              See How It Works
            </Button>
          </motion.div>
        </div>

        {/* Stats / Trust metrics */}
        <motion.div 
          initial={{ opacity: 0, py: 20 }}
          animate={{ opacity: 1, py: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div>
            <h4 className="text-3xl font-display font-bold text-white mb-1">500+</h4>
            <p className="text-muted-foreground text-sm">Enterprise Clients</p>
          </div>
          <div>
            <h4 className="text-3xl font-display font-bold text-white mb-1">99.9%</h4>
            <p className="text-muted-foreground text-sm">Uptime Guarantee</p>
          </div>
          <div>
            <h4 className="text-3xl font-display font-bold text-white mb-1">24/7</h4>
            <p className="text-muted-foreground text-sm">L1 Support Services</p>
          </div>
          <div>
            <h4 className="text-3xl font-display font-bold text-white mb-1">Globally</h4>
            <p className="text-muted-foreground text-sm">Trusted Operations</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
