import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Building2, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { api } from "@shared/routes";
import type { CaseStudy } from "@shared/schema";

export function CaseStudies() {
  const { data: caseStudies, isLoading } = useQuery<CaseStudy[]>({
    queryKey: [api.caseStudies.list.path],
  });

  if (isLoading) {
    return (
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900">Case Studies</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden p-4 md:p-5 border-0 shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white rounded-xl">
                <div className="aspect-[16/10] bg-muted animate-pulse border border-primary/20" />
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 bg-muted/30" id="case-studies">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900">Case Studies</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {caseStudies?.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              data-testid={`card-case-study-${study.id}`}
            >
              <Card className="overflow-hidden hover-elevate group cursor-pointer h-full flex flex-col p-4 md:p-5 border-0 shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white rounded-xl">
                <div className="relative aspect-[16/10] border border-primary overflow-hidden">
                  <img
                    src={study.imageUrl}
                    alt={study.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
