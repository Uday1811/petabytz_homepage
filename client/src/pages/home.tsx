import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Categories } from "@/components/sections/categories";
import { About } from "@/components/sections/about";
import { Trending } from "@/components/sections/trending";
import { Blogs } from "@/components/sections/blogs";
import { CaseStudies } from "@/components/sections/case-studies";
import { UseCases } from "@/components/sections/use-cases";
import { ClientPartners } from "@/components/sections/client-partners";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/30">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navbar />

      <main className="flex-1">
        <Hero />
        <Categories />
        <About />
        <Trending />
        <ClientPartners />
        <Blogs />
        <CaseStudies />
        <UseCases />

        {/* Call to Action Banner */}
        <section className="py-24 relative overflow-hidden bg-[hsl(var(--brand-blue))]">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />

          <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold mb-6 text-white"
            >
              Ready to Accelerate Your Digital Journey?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-white/90 mb-10 max-w-2xl mx-auto"
            >
              Partner with PetaBytz to leverage enterprise-grade cloud, AI, and managed IT solutions. Let's build the future of your business together.
            </motion.p>
            <div className="flex justify-center gap-4">
              <a
                href="#about"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium rounded-md bg-white text-black hover:bg-white/90 transition-colors shadow-xl"
              >
                Learn More About Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
