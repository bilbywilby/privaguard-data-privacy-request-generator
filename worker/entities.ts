import { IndexedEntity } from "./core-utils";
import type { Service, Correction, UserStats } from "@shared/types";
import { UserTier } from "@shared/types";
import { SEED_SERVICES } from "@shared/mock-data";
export class ServiceEntity extends IndexedEntity<Service> {
  static readonly entityName = "service";
  static readonly indexName = "services";
  static readonly initialState: Service = {
    id: "",
    name: "",
    domain: "",
    category: "Other" as any,
    difficulty: "Medium" as any,
    deletionMethod: "Self-Service" as any,
    privacyUrl: "",
    description: "",
    one_liner: "",
    wait_days: 0,
    verification_required: false,
    requires_documents: false,
    source_url: "",
    steps: [],
    verificationVotes: 0,
    verified: false
  };
  static seedData = SEED_SERVICES;
}
export class CorrectionEntity extends IndexedEntity<Correction> {
  static readonly entityName = "correction";
  static readonly indexName = "corrections";
  static readonly initialState: Correction = {
    id: "",
    serviceId: "",
    userId: "",
    proposedChanges: {},
    status: "PENDING",
    createdAt: ""
  };
}
export class UserStatsEntity extends IndexedEntity<UserStats> {
  static readonly entityName = "userstats";
  static readonly indexName = "userstats_idx";
  static readonly initialState: UserStats = {
    id: "",
    reputation: 0,
    verifiedServices: [],
    tier: UserTier.FREE,
    monthlyUsageCount: 0
  };
}