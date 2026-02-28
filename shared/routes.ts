import { z } from "zod";
import { insertNewsletterSchema, insertContactSchema, newsletterSubscribers, contactMessages, blogs, caseStudies, useCases } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  newsletter: {
    subscribe: {
      method: "POST" as const,
      path: "/api/newsletter.php" as const,
      input: insertNewsletterSchema,
      responses: {
        201: z.custom<typeof newsletterSubscribers.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  contact: {
    submit: {
      method: "POST" as const,
      path: "/api/contact.php" as const,
      input: insertContactSchema,
      responses: {
        201: z.custom<typeof contactMessages.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  blogs: {
    list: {
      method: "GET" as const,
      path: "/api/blogs.php" as const,
      responses: {
        200: z.array(z.custom<typeof blogs.$inferSelect>()),
      },
    },
  },
  caseStudies: {
    list: {
      method: "GET" as const,
      path: "/api/case-studies.php" as const,
      responses: {
        200: z.array(z.custom<typeof caseStudies.$inferSelect>()),
      },
    },
  },
  useCases: {
    list: {
      method: "GET" as const,
      path: "/api/use-cases.php" as const,
      responses: {
        200: z.array(z.custom<typeof useCases.$inferSelect>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type SubscribeInput = z.infer<typeof api.newsletter.subscribe.input>;
export type ContactInput = z.infer<typeof api.contact.submit.input>;
