import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/contact-modal";
import {
  Menu, X, ChevronDown, Brain, Cloud, Cpu, Headset,
  ShieldCheck, Users, FileText, Briefcase, FileSearch,
  ClipboardList, Zap, Info, GraduationCap, Mail, Sparkles,
  Layers, Settings, Activity, BarChart
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "AI Solutions",
    icon: <Brain className="w-5 h-5 text-primary" />,
    items: [
      { name: "Gen AI", desc: "Next-gen creative intelligence" },
      { name: "Agentic AI", desc: "Autonomous decision systems" },
      { name: "Machine Learning", desc: "Data-driven predictive models" },
      { name: "Natural Language Processing", desc: "AI that understands language" },
      { name: "Deep Learning", desc: "Complex neural network solutions" },
      { name: "Velixa AI", desc: "Our flagship AI platform" }
    ]
  },
  {
    title: "Cloud Transformation",
    icon: <Cloud className="w-5 h-5 text-primary" />,
    items: [
      { name: "Cloud Migration Services", desc: "Seamless transition to cloud" },
      { name: "Cloud Optimization", desc: "Maximizing performance & ROI" },
      { name: "Data Center Modernization", desc: "Next-gen infra upgrades" },
      { name: "Application & Mainframe Modernization", desc: "Legacy to modern tech" },
      { name: "Business Continuity", desc: "Disaster recovery readiness" }
    ]
  },
  {
    title: "Digital Transformation",
    icon: <Layers className="w-5 h-5 text-primary" />,
    items: [
      { name: "Microsoft 365", desc: "Modern workplace productivity" },
      { name: "SAP", desc: "Enterprise resource planning" },
      { name: "Data Analytics", desc: "Insight-driven decision making" },
      { name: "DevOps", desc: "Accelerating software delivery" },
      { name: "Kubernetes Services", desc: "Scalable container management" },
      { name: "Low Code / No Code", desc: "Rapid application development" }
    ]
  },
  {
    title: "ITSM Managed Services",
    icon: <Settings className="w-5 h-5 text-primary" />,
    items: [
      { name: "L1 Support", desc: "First-level technical assistance" },
      { name: "L2 / Tier 2 Support", desc: "Advanced technical resolution" },
      { name: "Deskside Support", desc: "Direct hardware & software help" },
      { name: "Asset Management", desc: "Full lifecycle asset tracking" }
    ]
  },
  {
    title: "Managed Services",
    icon: <Activity className="w-5 h-5 text-primary" />,
    items: [
      { name: "Cloud Managed Services", desc: "24/7 cloud infrastructure help" },
      { name: "Application Management", desc: "Optimizing app ecosystems" },
      { name: "NOC & SOC", desc: "Network & security operations" }
    ]
  },
  {
    title: "Business Consulting",
    icon: <BarChart className="w-5 h-5 text-primary" />,
    items: [
      { name: "RWaaS", desc: "Remote workforce as a service" },
      { name: "VAPT", desc: "Vulnerability & penetration tests" }
    ]
  }
];

const knowledgeItems = [
  { name: "Blogs", desc: "Latest industry trends & insights", icon: <FileText className="w-4 h-4" /> },
  { name: "Case Studies", desc: "Success stories from our clients", icon: <Briefcase className="w-4 h-4" /> },
  { name: "Whitepapers", desc: "In-depth technical research", icon: <FileSearch className="w-4 h-4" /> },
  { name: "Data Sheets", desc: "Product & service specifications", icon: <ClipboardList className="w-4 h-4" /> },
  { name: "Use Cases", desc: "Industry-specific applications", icon: <Zap className="w-4 h-4" /> }
];

const companyItems = [
  { name: "About Us", desc: "Our story, mission & values", icon: <Info className="w-4 h-4" /> },
  { name: "Careers", desc: "Join our innovative global team", icon: <GraduationCap className="w-4 h-4" /> },
  { name: "Contact Us", desc: "Reach out for collaborations", icon: <Mail className="w-4 h-4" /> }
];

const containerVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.05,
      duration: 0.3,
      ease: "easeOut"
    }
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: { duration: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 }
};

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (menuName: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(menuName);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-500 ${isScrolled
        ? "py-2 bg-white shadow-[0_4px_30px_rgba(0,0,0,0.05)] border-b border-slate-200/50"
        : "py-4 bg-white border-b border-slate-100"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <img
            src="https://petabytz.com/images/logo/logo.png"
            alt="PetaBytz"
            className="h-10 md:h-12 w-auto object-contain transition-all duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-2">
          <Link href="/" className="px-5 py-2 text-[15px] font-semibold text-slate-700 hover:text-primary transition-all relative group">
            Home
            <span className="absolute bottom-0 left-5 right-5 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
          </Link>

          {/* Services Trigger */}
          <div
            className="flex items-center"
            onMouseEnter={() => handleMouseEnter('services')}
            onMouseLeave={handleMouseLeave}
          >
            <button className={cn(
              "flex items-center px-5 py-4 text-[15px] font-semibold transition-all gap-1 relative group",
              activeMenu === 'services' ? "text-primary" : "text-slate-700 hover:text-primary"
            )}>
              Services <ChevronDown size={14} className={cn("transition-transform duration-300", activeMenu === 'services' && "rotate-180")} />
              <span className={cn("absolute bottom-2 left-5 right-7 h-0.5 bg-primary transition-transform duration-300", activeMenu === 'services' ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
            </button>
          </div>

          {/* Knowledge Hub Trigger */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => handleMouseEnter('knowledge')}
            onMouseLeave={handleMouseLeave}
          >
            <button className={cn(
              "flex items-center px-5 py-4 text-[15px] font-semibold transition-all gap-1 relative group",
              activeMenu === 'knowledge' ? "text-primary" : "text-slate-700 hover:text-primary"
            )}>
              Knowledge Hub <ChevronDown size={14} className={cn("transition-transform duration-300", activeMenu === 'knowledge' && "rotate-180")} />
              <span className={cn("absolute bottom-2 left-5 right-7 h-0.5 bg-primary transition-transform duration-300", activeMenu === 'knowledge' ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
            </button>
            <AnimatePresence>
              {activeMenu === 'knowledge' && (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute left-1/2 top-[calc(100%-15px)] pt-2 z-[100]"
                >
                  <div className="w-64 bg-white/95 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-2xl border border-slate-100 p-3 overflow-hidden">
                    {knowledgeItems.map((item) => (
                      <motion.a
                        key={item.name}
                        variants={itemVariants}
                        href="#"
                        className="flex items-start gap-3 p-3 text-sm text-slate-600 hover:bg-primary/5 hover:text-primary transition-all rounded-xl group/item"
                      >
                        <div className="mt-0.5 p-2 bg-slate-50 group-hover/item:bg-primary/10 rounded-lg transition-colors">
                          {item.icon}
                        </div>
                        <div>
                          <p className="font-bold leading-none mb-1">{item.name}</p>
                          <p className="text-[11px] text-slate-400 group-hover/item:text-slate-500 transition-colors">{item.desc}</p>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Company Trigger */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => handleMouseEnter('company')}
            onMouseLeave={handleMouseLeave}
          >
            <button className={cn(
              "flex items-center px-5 py-4 text-[15px] font-semibold transition-all gap-1 relative group",
              activeMenu === 'company' ? "text-primary" : "text-slate-700 hover:text-primary"
            )}>
              Company <ChevronDown size={14} className={cn("transition-transform duration-300", activeMenu === 'company' && "rotate-180")} />
              <span className={cn("absolute bottom-2 left-5 right-7 h-0.5 bg-primary transition-transform duration-300", activeMenu === 'company' ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
            </button>
            <AnimatePresence>
              {activeMenu === 'company' && (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute left-1/2 top-[calc(100%-15px)] pt-2 z-[100]"
                >
                  <div className="w-64 bg-white/95 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-2xl border border-slate-100 p-3 overflow-hidden">
                    {companyItems.map((item) => (
                      <motion.a
                        key={item.name}
                        variants={itemVariants}
                        href="#"
                        className="flex items-start gap-3 p-3 text-sm text-slate-600 hover:bg-primary/5 hover:text-primary transition-all rounded-xl group/item"
                      >
                        <div className="mt-0.5 p-2 bg-slate-50 group-hover/item:bg-primary/10 rounded-lg transition-colors">
                          {item.icon}
                        </div>
                        <div>
                          <p className="font-bold leading-none mb-1">{item.name}</p>
                          <p className="text-[11px] text-slate-400 group-hover/item:text-slate-500 transition-colors">{item.desc}</p>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="#contact" className="px-5 py-2 text-[15px] font-semibold text-slate-700 hover:text-primary transition-all relative group">
            Contact Us
            <span className="absolute bottom-0 left-5 right-5 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
          </Link>
        </nav>

        {/* Megamenu - Viewport Centered */}
        <AnimatePresence>
          {activeMenu === 'services' && (
            <motion.div
              onMouseEnter={() => handleMouseEnter('services')}
              onMouseLeave={handleMouseLeave}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed left-0 right-0 top-[73px] lg:top-[90px] flex justify-center pointer-events-none z-[100]"
            >
              <div className="w-full max-w-[1440px] px-6 pointer-events-auto">
                <div className="bg-white shadow-[0_40px_100px_rgba(0,0,0,0.2)] rounded-3xl border border-slate-100 p-10 lg:p-12 overflow-hidden">
                  <div className="grid grid-cols-2 lg:grid-cols-6 gap-x-10 gap-y-12">
                    {services.map((category) => (
                      <motion.div key={category.title} variants={itemVariants} className="space-y-6">
                        <div className="flex items-center gap-3 pb-4 border-b border-slate-50">
                          <div className="p-2.5 bg-primary/5 rounded-xl text-primary">
                            {category.icon}
                          </div>
                          <h4 className="text-[14px] font-extrabold text-slate-800 uppercase tracking-wider leading-tight">
                            {category.title}
                          </h4>
                        </div>
                        <ul className="space-y-1.5">
                          {category.items.map((item) => (
                            <li key={item.name}>
                              <a
                                href={`#${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                                className="group/svc block p-2 -mx-2 rounded-xl hover:bg-primary/5 transition-all"
                              >
                                <p className="text-[13px] font-bold text-slate-600 group-hover/svc:text-primary transition-colors mb-0.5">{item.name}</p>
                                <p className="text-[11px] text-slate-400 group-hover/svc:text-slate-500 leading-tight transition-colors">{item.desc}</p>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bottom Bar */}
                  <div className="mt-12 pt-8 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <p className="text-sm font-medium text-slate-400 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-orange-400" />
                        Elevate your business with AI-driven Excellence
                      </p>
                    </div>
                    <Link href="#contact" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
                      Explore All Solutions →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <ContactModal subject="Demo Request">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm px-6">
              Request Demo
            </Button>
          </ContactModal>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-3 bg-slate-50 text-slate-600 hover:text-primary rounded-xl transition-all active:scale-95"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 top-0 bg-white z-[100] p-6 lg:hidden overflow-y-auto flex flex-col"
          >
            <div className="flex items-center justify-between mb-8 pb-4 border-b">
              <img src="https://petabytz.com/images/logo/logo.png" alt="PetaBytz" className="h-10 w-auto" />
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 bg-slate-100 rounded-lg">
                <X size={24} className="text-slate-600" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <Link href="/" className="text-xl font-bold text-slate-800 p-2" onClick={() => setMobileMenuOpen(false)}>Home</Link>

              <div className="space-y-4 p-2">
                <div className="flex items-center gap-2 text-primary">
                  <Sparkles size={18} />
                  <span className="text-sm font-extrabold uppercase tracking-widest">Our Services</span>
                </div>
                <div className="grid grid-cols-1 gap-6 pl-4 border-l-2 border-slate-100">
                  {services.map(category => (
                    <div key={category.title} className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-primary/5 rounded-lg text-primary">{category.icon}</div>
                        <p className="text-[15px] font-bold text-slate-800">{category.title}</p>
                      </div>
                      <div className="flex flex-col gap-3 pl-8">
                        {category.items.map(item => (
                          <a key={item.name} href="#" className="flex flex-col" onClick={() => setMobileMenuOpen(false)}>
                            <span className="text-sm font-semibold text-slate-600">{item.name}</span>
                            <span className="text-[11px] text-slate-400">{item.desc}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-px bg-slate-100 my-4" />

              <div className="space-y-4 p-2">
                <p className="text-sm font-extrabold uppercase tracking-widest text-primary">Company & Resources</p>
                <div className="flex flex-col gap-4 pl-4">
                  {[...knowledgeItems, ...companyItems].map(item => (
                    <a key={item.name} href="#" className="flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
                      <div className="p-2 bg-slate-50 rounded-lg text-slate-500">{item.icon}</div>
                      <span className="text-[15px] font-bold text-slate-700">{item.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              <ContactModal subject="Mobile Request Demo">
                <Button className="w-full mt-12 bg-primary hover:bg-primary/95 text-primary-foreground py-7 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20">
                  Request Demo
                </Button>
              </ContactModal>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
