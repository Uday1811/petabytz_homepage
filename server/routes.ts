import type { Express } from "express";
import type { Server } from "http";
import { storage, MemStorage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { blogs, caseStudies, useCases } from "@shared/schema";

async function seedDatabase() {
  const existingBlogs = await storage.getBlogs();
  const existingCaseStudies = await storage.getCaseStudies();
  const existingUseCases = await storage.getUseCases();

  if (existingBlogs.length === 0) {
    const blogData = [
      {
        title: "Accelerating Cloud Migration with AI-Driven Automation",
        excerpt: "Discover how PetaBytz leveraged AI and machine learning to streamline cloud migration for enterprise clients, reducing downtime by 80%.",
        imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop",
        slug: "cloud-migration-ai-automation",
      },
      {
        title: "The Future of IT Support: Introducing Velixa.AI",
        excerpt: "Learn how our AI-powered support assistant is transforming IT helpdesks with instant issue resolution on Microsoft Teams and Slack.",
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop",
        slug: "velixa-ai-future-it-support",
      },
      {
        title: "Best Practices for Data Center Modernization in 2026",
        excerpt: "Expert insights on modernizing legacy data centers while maintaining business continuity and optimizing costs.",
        imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop",
        slug: "data-center-modernization-2026",
      },
    ];

    if (process.env.DATABASE_URL) {
      await db.insert(blogs).values(blogData);
    } else if (storage instanceof MemStorage) {
      await storage.seedBlogs(blogData as any);
    }
  }

  if (existingCaseStudies.length === 0) {
    const caseStudyData = [
      {
        title: "Global Financial Services Firm: Multi-Cloud Transformation",
        client: "Fortune 500 Financial Services",
        industry: "Banking & Finance",
        description: "Successfully migrated 500+ applications to AWS and Azure, achieving 99.99% uptime and 40% cost reduction through intelligent cloud optimization.",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop",
        slug: "financial-services-cloud-transformation",
      },
      {
        title: "Healthcare Provider: HIPAA-Compliant DevOps Pipeline",
        client: "National Healthcare Provider",
        industry: "Healthcare",
        description: "Implemented secure CI/CD pipeline with automated compliance checks, reducing deployment time from weeks to hours while maintaining HIPAA standards.",
        imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop",
        slug: "healthcare-devops-hipaa",
      },
      {
        title: "E-Commerce Leader: 24/7 L1 Support at Scale",
        client: "Leading E-Commerce Platform",
        industry: "Retail & E-Commerce",
        description: "Deployed AI-enhanced L1 support serving 10,000+ daily tickets with 95% first-contact resolution rate and sub-5-minute response times.",
        imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop",
        slug: "ecommerce-l1-support-scale",
      },
    ];

    if (process.env.DATABASE_URL) {
      await db.insert(caseStudies).values(caseStudyData);
    } else if (storage instanceof MemStorage) {
      await storage.seedCaseStudies(caseStudyData as any);
    }
  }

  if (existingUseCases.length === 0) {
    const useCaseData = [
      {
        title: "AI-Powered Incident Management",
        category: "AI Solutions",
        description: "Automate incident detection, categorization, and routing with machine learning models that learn from historical patterns and reduce MTTR by 60%.",
        imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop",
        slug: "ai-incident-management",
      },
      {
        title: "Hybrid Cloud Cost Optimization",
        category: "Cloud Transformation",
        description: "Intelligent workload placement across on-premises and cloud environments with predictive analytics for optimal resource allocation and cost savings.",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
        slug: "hybrid-cloud-cost-optimization",
      },
      {
        title: "Zero-Touch Application Deployment",
        category: "DevOps",
        description: "Fully automated deployment pipeline with security scanning, performance testing, and rollback capabilities for continuous delivery at enterprise scale.",
        imageUrl: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&auto=format&fit=crop",
        slug: "zero-touch-deployment",
      },
    ];

    if (process.env.DATABASE_URL) {
      await db.insert(useCases).values(useCaseData);
    } else if (storage instanceof MemStorage) {
      await storage.seedUseCases(useCaseData as any);
    }
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await seedDatabase();

  app.post(api.newsletter.subscribe.path, async (req, res) => {
    try {
      const input = api.newsletter.subscribe.input.parse(req.body);
      const subscriber = await storage.subscribeNewsletter(input);
      res.status(201).json(subscriber);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      const message = await storage.submitContactMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.blogs.list.path, async (req, res) => {
    const blogs = await storage.getBlogs();
    res.json(blogs);
  });

  app.get(api.caseStudies.list.path, async (req, res) => {
    const studies = await storage.getCaseStudies();
    res.json(studies);
  });

  app.get(api.useCases.list.path, async (req, res) => {
    const cases = await storage.getUseCases();
    res.json(cases);
  });

  return httpServer;
}
