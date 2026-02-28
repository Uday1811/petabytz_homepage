import { motion } from "framer-motion";

const clients = [
    { name: "Bitwise", logo: "https://petabytz.com/images/bitwise.png" },
    { name: "Carter Clark", logo: "https://petabytz.com/images/clients/1.jpg" },
    { name: "Satin", logo: "https://petabytz.com/images/clients/satin.png" },
    { name: "Satin Finance", logo: "https://petabytz.com/images/clients/satin-finance.png" },
    { name: "Shriram", logo: "https://petabytz.com/images/clients/2.jpg" },
    { name: "Piramal", logo: "https://petabytz.com/images/clients/17.png" },
    { name: "Dreamorbit", logo: "https://petabytz.com/images/clients/7.jpg" },
    { name: "VGL Group", logo: "https://petabytz.com/images/clients/11.png" },
    { name: "Saksoft", logo: "https://petabytz.com/images/clients/15.jpg" },
    { name: "Decimal", logo: "https://petabytz.com/images/clients/3.jpg" },
    { name: "Sabpaisa", logo: "https://petabytz.com/images/clients/4.jpg" },
    { name: "Ninestars", logo: "https://petabytz.com/images/clients/5.jpg" },
    { name: "Nua", logo: "https://petabytz.com/images/clients/6.jpg" },
    { name: "Kellton Tech", logo: "https://petabytz.com/images/clients/8.jpg" },
    { name: "Tax Genie", logo: "https://petabytz.com/images/clients/9.jpg" },
    { name: "Spice Money", logo: "https://petabytz.com/images/clients/10.jpg" },
    { name: "Milekal", logo: "https://petabytz.com/images/clients/12.jpg" },
    { name: "Amazin", logo: "https://petabytz.com/images/clients/18.png" },
    { name: "Khaitan", logo: "https://petabytz.com/images/clients/khaitan.png" },
    { name: "Apmosys", logo: "https://petabytz.com/images/clients/apmosys.jpeg" },
];

const partners = [
    { name: "Software One", logo: "https://petabytz.com/images/logo/one.svg" },
    { name: "AWS", logo: "https://petabytz.com/images/logo/p-2.jpg" },
    { name: "Microsoft Azure", logo: "https://petabytz.com/images/logo/p-3.jpg" },
    { name: "Cloudera", logo: "https://petabytz.com/images/logo/p-5.png" },
    { name: "Redington", logo: "https://petabytz.com/images/logo/readington.svg" },
];

export function ClientPartners() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
                <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                    Trusted by Industry Leaders
                </h2>
                <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </div>

            <div className="space-y-24">
                {/* Infinite Marquee for Clients */}
                <div className="relative">
                    <div className="flex justify-center mb-10">
                        <span className="px-5 py-2 rounded-full bg-primary/5 text-primary text-xs font-bold uppercase tracking-widest border border-primary/10">
                            Our Clients
                        </span>
                    </div>

                    <div className="flex gap-16 animate-marquee whitespace-nowrap py-4">
                        {[...clients, ...clients].map((client, idx) => (
                            <div
                                key={idx}
                                className="flex-shrink-0 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 px-8 w-48 h-24"
                            >
                                <img
                                    src={client.logo}
                                    alt={client.name}
                                    className="max-h-12 md:max-h-16 w-auto max-w-full object-contain opacity-60 hover:opacity-100 transition-all filter brightness-110 contrast-125"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).parentElement!.style.display = 'none';
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Partners Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-center mb-12">
                        <span className="px-5 py-2 rounded-full bg-primary/5 text-primary text-xs font-bold uppercase tracking-widest border border-primary/10">
                            Technology Partners
                        </span>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-12 items-center">
                        {partners.map((partner, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex justify-center items-center group grayscale hover:grayscale-0 transition-all duration-500 h-24"
                            >
                                <img
                                    src={partner.logo}
                                    alt={partner.name}
                                    className="max-h-12 md:max-h-14 w-auto max-w-full object-contain opacity-60 group-hover:opacity-100 transition-all filter brightness-110 contrast-125 hover:scale-105"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).parentElement!.style.display = 'none';
                                    }}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 15s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}} />
        </section>
    );
}
