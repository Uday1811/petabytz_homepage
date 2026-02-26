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

export class MemStorage implements IStorage {
  private subscribers: Map<number, NewsletterSubscriber>;
  private contactMessages: Map<number, ContactMessage>;
  private blogs: Blog[];
  private studies: CaseStudy[];
  private cases: UseCase[];
  private currentId: number;

  constructor() {
    this.subscribers = new Map();
    this.contactMessages = new Map();
    this.blogs = [];
    this.studies = [];
    this.cases = [];
    this.currentId = 1;
  }

  async subscribeNewsletter(subscriber: InsertNewsletter): Promise<NewsletterSubscriber> {
    const id = this.currentId++;
    const newSubscriber: NewsletterSubscriber = { ...subscriber, id, createdAt: new Date() };
    this.subscribers.set(id, newSubscriber);
    return newSubscriber;
  }

  async submitContactMessage(message: InsertContact): Promise<ContactMessage> {
    const id = this.currentId++;
    const newMessage: ContactMessage = {
      ...message,
      id,
      createdAt: new Date(),
      formValue: message.formValue ?? null
    };
    this.contactMessages.set(id, newMessage);
    return newMessage;
  }

  async getBlogs(): Promise<Blog[]> {
    return this.blogs;
  }

  async getCaseStudies(): Promise<CaseStudy[]> {
    return this.studies;
  }

  async getUseCases(): Promise<UseCase[]> {
    return this.cases;
  }

  // Adding methods for seeding in MemStorage
  async seedBlogs(data: Blog[]) { this.blogs = data; }
  async seedCaseStudies(data: CaseStudy[]) { this.studies = data; }
  async seedUseCases(data: UseCase[]) { this.cases = data; }
}

export const storage = process.env.DATABASE_URL ? new DatabaseStorage() : new MemStorage();
