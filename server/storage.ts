import { db } from "./db";
import {
  newsletterSubscribers,
  contactMessages,
  type InsertNewsletter,
  type NewsletterSubscriber,
  type InsertContact,
  type ContactMessage
} from "@shared/schema";

export interface IStorage {
  subscribeNewsletter(subscriber: InsertNewsletter): Promise<NewsletterSubscriber>;
  submitContactMessage(message: InsertContact): Promise<ContactMessage>;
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
}

export const storage = new DatabaseStorage();