import { db } from "./db";
import {
  newsletterSubscribers,
  contactMessages,
  blogs,
  caseStudies,
  useCases,
  type InsertNewsletter,
  type NewsletterSubscriber,
  type InsertContact,
  type ContactMessage,
  type Blog,
  type CaseStudy,
  type UseCase
} from "@shared/schema";

export interface IStorage {
  subscribeNewsletter(subscriber: InsertNewsletter): Promise<NewsletterSubscriber>;
  submitContactMessage(message: InsertContact): Promise<ContactMessage>;
  getBlogs(): Promise<Blog[]>;
  getCaseStudies(): Promise<CaseStudy[]>;
  getUseCases(): Promise<UseCase[]>;
}

export class DatabaseStorage implements IStorage {
  async subscribeNewsletter(subscriber: InsertNewsletter): Promise<NewsletterSubscriber> {
    const [created] = await db.insert(newsletterSubscribers)
      .values(subscriber)
      .returning();
    return created;
  }

  async submitContactMessage(message: InsertContact): Promise<ContactMessage> {
    const [created] = await db.insert(contactMessages)
      .values(message)
      .returning();
    return created;
  }

  async getBlogs(): Promise<Blog[]> {
    return await db.select().from(blogs).orderBy(blogs.createdAt);
  }

  async getCaseStudies(): Promise<CaseStudy[]> {
    return await db.select().from(caseStudies).orderBy(caseStudies.createdAt);
  }

  async getUseCases(): Promise<UseCase[]> {
    return await db.select().from(useCases).orderBy(useCases.createdAt);
  }
}

export const storage = new DatabaseStorage();
