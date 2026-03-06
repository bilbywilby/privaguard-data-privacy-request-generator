import { IndexedEntity } from "./core-utils";
import type { Company } from "@shared/types";
import { SEED_COMPANIES } from "@shared/mock-data";
export class CompanyEntity extends IndexedEntity<Company> {
  static readonly entityName = "company";
  static readonly indexName = "companies";
  static readonly initialState: Company = { 
    id: "", 
    name: "", 
    email: "", 
    category: "Other" as any, 
    privacyUrl: "", 
    description: "" 
  };
  static seedData = SEED_COMPANIES;
}