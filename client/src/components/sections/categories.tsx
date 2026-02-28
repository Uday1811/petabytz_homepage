import { motion } from "framer-motion";
import { BrainCircuit, ServerCog, Cloud, Cpu, Settings, Briefcase, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  {
    title: "AI Solutions",
    description: "Intelligent automation and predictive analytics integrating seamlessly into your workflows.",
    icon: BrainCircuit,
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    title: "ITSM Services",
    description: "Streamline IT service management with ITIL-aligned processes and tools.",
    icon: ServerCog,
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    title: "Cloud Transformation",
    description: "Migrate, modernize, and manage workloads on Azure, AWS, and GCP securely.",
    icon: Cloud,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10"
  },
  {
    title: "Digital Transformation",
    description: "Reimagine business models with modern app development and data strategies.",
    icon: Cpu,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10"
  },
  {
    title: "Managed Services",
    description: "24/7 robust proactive monitoring and maintenance for your entire IT estate.",
    icon: Settings,
    color: "text-orange-400",
    bg: "bg-orange-400/10"
  },
  {
    title: "Business Consulting",
    description: "Strategic guidance aligning technology initiatives with core business objectives.",
    icon: Briefcase,
    color: "text-rose-400",
    bg: "bg-rose-400/10"
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Categories() {
  return (
    <section id="services" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-primary font-medium tracking-wider text-sm uppercase mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold mb-6">Comprehensive Tech Categories</h3>
          <p className="text-muted-foreground">
            We provide end-to-end technology solutions designed to empower your organization for the digital age.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((cat, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="group relative overflow-hidden bg-white hover:border-primary/50 transition-all duration-500 h-full border-border">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="p-8 relative z-10 flex flex-col h-full">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${cat.bg}`}>
                    <cat.icon className={`w-7 h-7 ${cat.color}`} />
                  </div>
                  <h4 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {cat.title}
                  </h4>
                  <p className="text-muted-foreground text-sm mb-6 flex-grow">
                    {cat.description}
                  </p>
                  <div className="flex items-center text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors mt-auto">
                    Learn more <ArrowUpRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
