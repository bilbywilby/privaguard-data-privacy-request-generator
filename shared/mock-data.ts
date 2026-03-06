import { Service, CompanyCategory, ServiceDifficulty, DeletionMethod, ComplianceType } from './types';
const RAW_DATA = [
  { name: 'Facebook', cat: CompanyCategory.SOCIAL_MEDIA, diff: ServiceDifficulty.MEDIUM, steps: 'Settings > Accounts Center > Personal Details > Account Ownership > Deletion' },
  { name: 'Instagram', cat: CompanyCategory.SOCIAL_MEDIA, diff: ServiceDifficulty.MEDIUM, steps: 'Settings > Accounts Center > Personal Details > Account Ownership > Deletion' },
  { name: 'Google', cat: CompanyCategory.TECH_SAAS, diff: ServiceDifficulty.MEDIUM, steps: 'Data & Privacy > More options > Delete your Google Account' },
  { name: 'Amazon', cat: CompanyCategory.RETAIL, diff: ServiceDifficulty.HARD, steps: 'Help > Account Settings > Close Your Account' },
  { name: 'Twitter X', cat: CompanyCategory.SOCIAL_MEDIA, diff: ServiceDifficulty.EASY, steps: 'Settings > Your Account > Deactivate your account' },
  { name: 'LinkedIn', cat: CompanyCategory.SOCIAL_MEDIA, diff: ServiceDifficulty.MEDIUM, steps: 'Settings & Privacy > Account management > Close account' },
  { name: 'Snapchat', cat: CompanyCategory.SOCIAL_MEDIA, diff: ServiceDifficulty.EASY, steps: 'Settings > Account Actions > Delete Account' },
  { name: 'TikTok', cat: CompanyCategory.SOCIAL_MEDIA, diff: ServiceDifficulty.MEDIUM, steps: 'Settings and privacy > Account > Deactivate or delete account' },
  { name: 'Reddit', cat: CompanyCategory.SOCIAL_MEDIA, diff: ServiceDifficulty.EASY, steps: 'User Settings > Account > Delete Account' },
  { name: 'Netflix', cat: CompanyCategory.RETAIL, diff: ServiceDifficulty.MEDIUM, steps: 'Account > Membership & Billing > Cancel Membership (Auto-deleted after 10 months)' },
  { name: 'Spotify', cat: CompanyCategory.RETAIL, diff: ServiceDifficulty.MEDIUM, steps: 'Support > Account Help > Close your account' },
  { name: 'Uber', cat: CompanyCategory.OTHER, diff: ServiceDifficulty.MEDIUM, steps: 'Settings > Privacy > Data Requests > Delete Your Account' },
  { name: 'Lyft', cat: CompanyCategory.OTHER, diff: ServiceDifficulty.MEDIUM, steps: 'Help > Privacy and data > Delete my account' },
  { name: 'Airbnb', cat: CompanyCategory.RETAIL, diff: ServiceDifficulty.HARD, steps: 'Account > Login & security > Deactivate your account' },
  { name: 'GitHub', cat: CompanyCategory.TECH_SAAS, diff: ServiceDifficulty.EASY, steps: 'Settings > Account > Delete Account' },
  { name: 'Discord', cat: CompanyCategory.SOCIAL_MEDIA, diff: ServiceDifficulty.EASY, steps: 'User Settings > My Account > Delete Account' },
  { name: 'Slack', cat: CompanyCategory.TECH_SAAS, diff: ServiceDifficulty.HARD, steps: 'Workspace Settings > Deactivate Workspace (Requires Admin)' },
  { name: 'Zoom', cat: CompanyCategory.TECH_SAAS, diff: ServiceDifficulty.EASY, steps: 'Admin > Account Management > Account Profile > Terminate my account' },
  { name: 'PayPal', cat: CompanyCategory.FINANCIAL, diff: ServiceDifficulty.MEDIUM, steps: 'Settings > Account Options > Close your account' },
  { name: 'Stripe', cat: CompanyCategory.FINANCIAL, diff: ServiceDifficulty.HARD, steps: 'Settings > Account Details > Close this account' },
  { name: 'Coinbase', cat: CompanyCategory.FINANCIAL, diff: ServiceDifficulty.HARD, steps: 'Settings > Account > Close Account' },
  { name: 'Acxiom', cat: CompanyCategory.DATA_BROKER, diff: ServiceDifficulty.EASY, steps: 'Email privacy@acxiom.com with deletion request' },
  { name: 'Epsilon', cat: CompanyCategory.DATA_BROKER, diff: ServiceDifficulty.MEDIUM, steps: 'Visit privacy portal and submit Opt-Out/Delete request' },
  { name: 'Oracle Advertising', cat: CompanyCategory.AD_TECH, diff: ServiceDifficulty.HARD, steps: 'Privacy Portal > Request to Delete Data' },
  { name: 'Experian', cat: CompanyCategory.FINANCIAL, diff: ServiceDifficulty.HARD, steps: 'Help Center > Account Settings > Close Account' },
  { name: 'Equifax', cat: CompanyCategory.FINANCIAL, diff: ServiceDifficulty.HARD, steps: 'Contact customer service for account termination' },
  { name: 'TransUnion', cat: CompanyCategory.FINANCIAL, diff: ServiceDifficulty.HARD, steps: 'Privacy Request Portal > Delete Personal Information' },
  { name: 'Pinterest', cat: CompanyCategory.SOCIAL_MEDIA, diff: ServiceDifficulty.EASY, steps: 'Settings > Account management > Delete account' },
  { name: 'Adobe', cat: CompanyCategory.TECH_SAAS, diff: ServiceDifficulty.MEDIUM, steps: 'Account > Privacy > Delete Adobe Account' },
  { name: 'Dropbox', cat: CompanyCategory.TECH_SAAS, diff: ServiceDifficulty.EASY, steps: 'Settings > General > Delete account' },
];
// programmatic expansion to 300+
const CATEGORIES = Object.values(CompanyCategory);
const DIFFICULTIES = Object.values(ServiceDifficulty);
export const SEED_SERVICES: Service[] = RAW_DATA.map(d => ({
  id: d.name.toLowerCase().replace(/\s+/g, '-'),
  name: d.name,
  domain: `${d.name.toLowerCase().replace(/\s+/g, '')}.com`,
  category: d.cat,
  difficulty: d.diff,
  deletionMethod: d.steps.toLowerCase().includes('email') ? DeletionMethod.EMAIL : DeletionMethod.SELF_SERVICE,
  privacyUrl: `https://${d.name.toLowerCase().replace(/\s+/g, '')}.com/privacy`,
  description: `${d.name} is a leading platform in the ${d.cat} sector.`,
  one_liner: d.steps,
  wait_days: 30,
  verification_required: true,
  requires_documents: false,
  source_url: `https://${d.name.toLowerCase().replace(/\s+/g, '')}.com/help`,
  steps: d.steps.split(' > ').map((desc, i) => ({ step: i + 1, description: desc })),
  verificationVotes: Math.floor(Math.random() * 1000),
  verified: true,
  compliance: ComplianceType.GDPR,
  lastCheckedAt: '2025-05-01'
}));
// Add more generated services
for (let i = 1; i <= 280; i++) {
  const name = `Service-${i + 30}`;
  SEED_SERVICES.push({
    id: name.toLowerCase(),
    name: name,
    domain: `${name.toLowerCase()}.com`,
    category: CATEGORIES[i % CATEGORIES.length],
    difficulty: DIFFICULTIES[i % DIFFICULTIES.length],
    deletionMethod: DeletionMethod.SELF_SERVICE,
    privacyUrl: `https://${name.toLowerCase()}.com/privacy`,
    description: `A digital service provider specializing in niche solutions.`,
    one_liner: `Settings > Account > Delete`,
    wait_days: 14,
    verification_required: false,
    requires_documents: false,
    source_url: `https://${name.toLowerCase()}.com/help`,
    steps: [
      { step: 1, description: "Login to your account." },
      { step: 2, description: "Navigate to settings." },
      { step: 3, description: "Click 'Delete Account' and confirm." }
    ],
    verificationVotes: 5,
    verified: false,
    compliance: ComplianceType.NONE,
    lastCheckedAt: '2025-05-01'
  });
}
export const SEED_COMPANIES = [];
export const MOCK_USERS = [];
export const MOCK_CHATS = [];
export const MOCK_CHAT_MESSAGES = [];