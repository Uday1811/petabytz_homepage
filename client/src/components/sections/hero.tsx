import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, Cloud, Brain, Layers, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/contact-modal";

const slides = [
  {
    id: 0,
    tagline: "Next-Generation Intelligence",
    title: "Accelerate Growth with",
    highlight: "Advanced AI Solutions",
    description: "Harness the power of Generative AI, Machine Learning, and NLP to automate processes and unlock unprecedented business insights.",
    gradient: "from-orange-500 to-amber-300",
    icon: <Brain className="w-4 h-4" />
  },
  {
    id: 1,
    tagline: "Introducing Velixa.AI - Your AI Support Assistant",
    title: "Elevate Your Business with",
    highlight: "IT Cloud Excellence",
    description: "Transform your enterprise with world-class optimized business solutions. We deliver cutting-edge Cloud Transformation designed for scale.",
    gradient: "from-blue-600 to-cyan-400",
    icon: <Cloud className="w-4 h-4" />
  },
  {
    id: 2,
    tagline: "Modern Workplace Productivity",
    title: "Empower Your Team with",
    highlight: "Microsoft 365 Mastery",
    description: "Seamlessly integrate and optimize your M365 environment. Drive collaboration, security, and efficiency across your entire global workforce.",
    gradient: "from-emerald-500 to-teal-400",
    icon: <Layers className="w-4 h-4" />
  },
  {
    id: 3,
    tagline: "Reliable Support Infrastructure",
    title: "Ensure Operations with",
    highlight: "Leading ITSM Services",
    description: "From L1 Deskside Support to advanced NOC/SOC Management, our 24/7 Managed Services keep your critical infrastructure running flawlessly.",
    gradient: "from-purple-600 to-indigo-400",
    icon: <Settings className="w-4 h-4" />
  }
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // Change slide every 6 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-5 mix-blend-screen" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />

      {/* Glowing Orbs */}
      <div className="absolute top-1/4 -left-64 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-64 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full min-h-[400px]">
        <div className="max-w-4xl relative min-h-[350px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-0 flex flex-col justify-center"
            >
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8 self-start"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                {slides[currentSlide].tagline}
                {slides[currentSlide].icon}
              </div>

              <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6">
                {slides[currentSlide].title} <br />
                <span className={`bg-clip-text text-transparent bg-gradient-to-r ${slides[currentSlide].gradient}`}>
                  {slides[currentSlide].highlight}
                </span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                {slides[currentSlide].description}
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <ContactModal subject={`${slides[currentSlide].highlight} Consultation`}>
                  <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.6)] transition-all duration-300 group">
                    Request a Demo
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </ContactModal>

                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base border-primary/20 hover:bg-primary/5 transition-all duration-300 group">
                  Learn More
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Controls (Dots) */}
        <div className="flex justify-center md:justify-start gap-3 mt-12 mb-8 z-20 relative">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${currentSlide === index ? "w-8 bg-primary" : "w-2 bg-slate-300 hover:bg-primary/50"
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Stats / Trust metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 pt-8 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div>
            <h4 className="text-3xl font-display font-bold text-primary mb-1">500+</h4>
            <p className="text-muted-foreground text-sm uppercase tracking-wider font-medium">Enterprise Clients</p>
          </div>
          <div>
            <h4 className="text-3xl font-display font-bold text-primary mb-1">99.9%</h4>
            <p className="text-muted-foreground text-sm uppercase tracking-wider font-medium">Uptime Guarantee</p>
          </div>
          <div>
            <h4 className="text-3xl font-display font-bold text-primary mb-1">24/7</h4>
            <p className="text-muted-foreground text-sm uppercase tracking-wider font-medium">L1 Support Services</p>
          </div>
          <div>
            <h4 className="text-3xl font-display font-bold text-primary mb-1">Globally</h4>
            <p className="text-muted-foreground text-sm uppercase tracking-wider font-medium">Trusted Operations</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
