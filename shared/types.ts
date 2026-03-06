export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export enum CompanyCategory {
  DATA_BROKER = "Data Broker",
  SOCIAL_MEDIA = "Social Media",
  FINANCIAL = "Financial / Credit",
  AD_TECH = "Ad Tech",
  RETAIL = "Retail / E-commerce",
  TECH_SAAS = "Tech / SaaS",
  OTHER = "Other"
}
export enum ServiceDifficulty {
  EASY = "Easy",
  MEDIUM = "Medium",
  HARD = "Hard",
  IMPOSSIBLE = "Impossible"
}
export enum DeletionMethod {
  SELF_SERVICE = "Self-Service",
  EMAIL = "Email Request",
  PHONE = "Phone Call",
  CHAT = "Live Chat",
  FORM = "Online Form",
  THIRD_PARTY = "Third Party Tool"
}
export interface DeletionStep {
  step: number;
  description: string;
}
export interface Service {
  id: string;
  name: string;
  domain: string;
  category: CompanyCategory;
  difficulty: ServiceDifficulty;
  deletionMethod: DeletionMethod;
  email?: string;
  privacyUrl: string;
  description: string;
  one_liner: string;
  wait_days: number;
  verification_required: boolean;
  requires_documents: boolean;
  source_url: string;
  steps: DeletionStep[];
  verificationVotes: number;
  verified: boolean;
  lastCrawledAt?: string;
  reachable?: boolean;
  confidence?: number;
  lastCheckedAt?: string;
}
export interface Correction {
  id: string;
  serviceId: string;
  userId: string;
  proposedChanges: Partial<Service> & { proposedSteps?: DeletionStep[] };
  confidenceSource?: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
}
export interface UserStats {
  id: string;
  reputation: number;
  verifiedServices: string[];
}
export type RequestType = "DELETE" | "ACCESS" | "BOTH";
export interface UserPrivacyDetails {
  fullName: string;
  email: string;
  address?: string;
  requestType: RequestType;
  reason?: string;
}
export interface User {
  id: string;
  name: string;
}
export interface Chat {
  id: string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number;
}