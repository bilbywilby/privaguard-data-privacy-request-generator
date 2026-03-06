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
  OTHER = "Other"
}
export interface Company {
  id: string;
  name: string;
  email: string;
  category: CompanyCategory;
  privacyUrl: string;
  description: string;
}
export type RequestType = "DELETE" | "ACCESS" | "BOTH";
export interface UserPrivacyDetails {
  fullName: string;
  email: string;
  address?: string;
  requestType: RequestType;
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