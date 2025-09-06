import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const scanResults = pgTable("scan_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  query: text("query").notNull(),
  discordProfile: text("discord_profile").notNull(), // JSON string
  networkInfo: text("network_info").notNull(), // JSON string
  location: text("location").notNull(), // JSON string
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertScanResultSchema = createInsertSchema(scanResults).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type ScanResult = typeof scanResults.$inferSelect;
export type InsertScanResult = z.infer<typeof insertScanResultSchema>;

// API response types
export const discordProfileSchema = z.object({
  username: z.string(),
  displayName: z.string(),
  id: z.string(),
  avatar: z.string().optional(),
  createdAt: z.string(),
});

export const networkInfoSchema = z.object({
  ipAddress: z.string(),
  isp: z.string(),
  connectionType: z.string(),
  proxy: z.string(),
});

export const locationSchema = z.object({
  country: z.string(),
  region: z.string(),
  city: z.string(),
  zip: z.string(),
  latitude: z.string(),
  longitude: z.string(),
  timezone: z.string(),
  accuracy: z.string(),
});

export const scanResponseSchema = z.object({
  profile: discordProfileSchema,
  networkInfo: networkInfoSchema,
  location: locationSchema,
  lastScan: z.string(),
});

export type DiscordProfile = z.infer<typeof discordProfileSchema>;
export type NetworkInfo = z.infer<typeof networkInfoSchema>;
export type LocationData = z.infer<typeof locationSchema>;
export type ScanResponse = z.infer<typeof scanResponseSchema>;
