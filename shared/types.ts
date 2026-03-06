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
export enum ComplianceType {
  DROP = "DROP (CA SB 362)",
  AB656 = "AB656 (CA Delete Act)",
  GDPR = "GDPR",
  CCPA = "CCPA",
  NONE = "None"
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
  compliance?: ComplianceType;
  inactive_threshold?: number;
  policy_note?: string;
}
export type RequestStatus = 'sent' | 'followed_up' | 'responded' | 'done';
export interface TrackedRequest {
  id: string;
  serviceIds: string[];
  serviceNames: string[];
  type: RequestType;
  sentAt: string;
  status: RequestStatus;
  notes: string;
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
export enum UserTier {
  FREE = "FREE",
  PREMIUM = "PREMIUM"
}
export interface UserStats {
  id: string;
  reputation: number;
  verifiedServices: string[];
  tier: UserTier;
  monthlyUsageCount: number;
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