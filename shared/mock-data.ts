import { Company, CompanyCategory } from './types';
export const SEED_COMPANIES: Company[] = [
  {
    id: 'c1',
    name: 'Acxiom',
    email: 'privacy@acxiom.com',
    category: CompanyCategory.DATA_BROKER,
    privacyUrl: 'https://www.acxiom.com/privacy/',
    description: 'One of the world\'s largest consumer data brokers.'
  },
  {
    id: 'c2',
    name: 'Equifax',
    email: 'privacy@equifax.com',
    category: CompanyCategory.FINANCIAL,
    privacyUrl: 'https://www.equifax.com/privacy/',
    description: 'Major consumer credit reporting agency.'
  },
  {
    id: 'c3',
    name: 'Experian',
    email: 'privacy@experian.com',
    category: CompanyCategory.FINANCIAL,
    privacyUrl: 'https://www.experian.com/privacy/',
    description: 'Global information services group and credit bureau.'
  },
  {
    id: 'c4',
    name: 'Meta (Facebook/Instagram)',
    email: 'privacy-office@fb.com',
    category: CompanyCategory.SOCIAL_MEDIA,
    privacyUrl: 'https://www.facebook.com/privacy/policy',
    description: 'Social media giant holding vast personal communication data.'
  },
  {
    id: 'c5',
    name: 'Google',
    email: 'data-protection-office@google.com',
    category: CompanyCategory.AD_TECH,
    privacyUrl: 'https://policies.google.com/privacy',
    description: 'Search and advertising giant with extensive user profiling.'
  },
  {
    id: 'c6',
    name: 'Spokeo',
    email: 'privacy@spokeo.com',
    category: CompanyCategory.DATA_BROKER,
    privacyUrl: 'https://www.spokeo.com/privacy',
    description: 'People search engine aggregating public records.'
  },
  {
    id: 'c7',
    name: 'Epsilon',
    email: 'privacy@epsilon.com',
    category: CompanyCategory.AD_TECH,
    privacyUrl: 'https://www.epsilon.com/privacy',
    description: 'Marketing service provider and data aggregator.'
  },
  {
    id: 'c8',
    name: 'Oracle Data Cloud',
    email: 'privacy_ww@oracle.com',
    category: CompanyCategory.AD_TECH,
    privacyUrl: 'https://www.oracle.com/legal/privacy/',
    description: 'Enterprise data solutions and audience segments.'
  },
  {
    id: 'c9',
    name: 'LiveRamp',
    email: 'privacy@liveramp.com',
    category: CompanyCategory.AD_TECH,
    privacyUrl: 'https://liveramp.com/privacy/',
    description: 'Identity resolution and data connectivity platform.'
  },
  {
    id: 'c10',
    name: 'CoreLogic',
    email: 'privacy@corelogic.com',
    category: CompanyCategory.DATA_BROKER,
    privacyUrl: 'https://www.corelogic.com/privacy-policy/',
    description: 'Property data and analytics provider.'
  },
  {
    id: 'c11',
    name: 'TransUnion',
    email: 'privacy@transunion.com',
    category: CompanyCategory.FINANCIAL,
    privacyUrl: 'https://www.transunion.com/privacy',
    description: 'One of the "Big Three" credit reporting agencies.'
  },
  {
    id: 'c12',
    name: 'Criteo',
    email: 'dpo@criteo.com',
    category: CompanyCategory.AD_TECH,
    privacyUrl: 'https://www.criteo.com/privacy/',
    description: 'Personalized retargeting and advertising services.'
  },
  {
    id: 'c13',
    name: 'TikTok',
    email: 'privacy@tiktok.com',
    category: CompanyCategory.SOCIAL_MEDIA,
    privacyUrl: 'https://www.tiktok.com/legal/privacy-policy',
    description: 'Short-form video platform with significant data collection.'
  },
  {
    id: 'c14',
    name: 'Amazon',
    email: 'privacyshield@amazon.com',
    category: CompanyCategory.RETAIL,
    privacyUrl: 'https://www.amazon.com/privacy',
    description: 'E-commerce and cloud giant tracking shopping habits.'
  },
  {
    id: 'c15',
    name: 'Intelius',
    email: 'privacy@intelius.com',
    category: CompanyCategory.DATA_BROKER,
    privacyUrl: 'https://www.intelius.com/privacy-policy/',
    description: 'Background check and public records aggregator.'
  }
];
export const MOCK_USERS: User[] = [];
export const MOCK_CHATS: Chat[] = [];
export const MOCK_CHAT_MESSAGES: ChatMessage[] = [];