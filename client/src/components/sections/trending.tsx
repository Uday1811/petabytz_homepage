import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Network, HeadphonesIcon, Workflow, LayoutGrid } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ContactModal } from "@/components/contact-modal";

const trendingServices = [
  { title: "AI Solutions", icon: Sparkles, desc: "Next-gen LLM integrations." },
  { title: "RWaaS", icon: Network, desc: "Resource Workforce as a Service." },
  { title: "L1 Managed Support", icon: HeadphonesIcon, desc: "24/7 dedicated enterprise support." },
  { title: "Microsoft 365", icon: LayoutGrid, desc: "Complete ecosystem management." },
  { title: "Velixa AI", icon: Workflow, desc: "AI Support on Teams & Slack." },
];

export function Trending() {
  return (
    <section id="trending" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-primary font-medium tracking-wider text-sm uppercase mb-3">What's Hot</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold">Trending Services</h3>
          </div>
          <ContactModal subject="Inquiry on Trending Services">
            <button className="text-primary hover:text-primary/80 font-medium flex items-center gap-2 transition-colors group">
              Explore All Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </ContactModal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {trendingServices.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="h-full bg-card border-border hover:bg-card hover:border-primary/30 transition-all duration-300 group cursor-pointer">
                <CardContent className="p-6 flex flex-col items-center text-center h-full">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-display font-semibold text-foreground mb-2">{service.title}</h4>
                  <p className="text-xs text-muted-foreground">{service.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
