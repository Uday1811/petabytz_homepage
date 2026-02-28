import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { api } from "@shared/routes";
import type { Blog } from "@shared/schema";

export function Blogs() {
  const { data: blogs, isLoading } = useQuery<Blog[]>({
    queryKey: [api.blogs.list.path],
  });

  if (isLoading) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">Blogs</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden hover-elevate p-4 md:p-5 border-0 shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white rounded-xl">
                <div className="h-48 bg-muted animate-pulse border-2 border-primary/20 mb-4" />
                <div className="px-1">
                  <div className="h-4 bg-primary/20 rounded w-1/3 mb-3 animate-pulse" />
                  <div className="h-5 bg-muted rounded w-full mb-2 animate-pulse" />
                  <div className="h-5 bg-muted rounded w-5/6 animate-pulse" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4" id="blogs">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">Blogs</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogs?.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              data-testid={`card-blog-${blog.id}`}
            >
              <Card className="overflow-hidden hover-elevate group cursor-pointer h-full flex flex-col p-4 md:p-5 border-0 shadow-[0_4px_20px_rgba(0,0,0,0.06)] bg-white rounded-xl">
                <div className="relative h-48 mb-4 border border-primary overflow-hidden">
                  <img
                    src={blog.imageUrl}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Subtle overlay removed to keep the image bright like the Petabytz design */}
                </div>
                <div className="px-1 flex-1 flex flex-col">
                  <div className="text-sm font-medium text-primary mb-2 tracking-wide uppercase">
                    Date : {new Date(blog.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                  </div>
                  <h3 className="text-lg md:text-xl font-display font-semibold text-slate-900 group-hover:text-primary transition-colors leading-snug">
                    {blog.title}
                  </h3>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
