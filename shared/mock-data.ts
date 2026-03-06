import { Service, CompanyCategory, ServiceDifficulty, DeletionMethod, ComplianceType } from './types';
export const SEED_SERVICES: Service[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    domain: 'facebook.com',
    category: CompanyCategory.SOCIAL_MEDIA,
    difficulty: ServiceDifficulty.MEDIUM,
    deletionMethod: DeletionMethod.SELF_SERVICE,
    privacyUrl: 'https://www.facebook.com/help/delete_account',
    description: 'Social media giant. Deletion is hidden behind several menus.',
    one_liner: 'Settings > Accounts Center > Personal Details > Account Ownership > Deletion',
    wait_days: 30,
    verification_required: true,
    requires_documents: false,
    source_url: 'https://www.facebook.com/help/224562897555632',
    verificationVotes: 1240,
    verified: true,
    compliance: ComplianceType.AB656,
    policy_note: "2025 TOS: 30-day grace period for AI content removal; CA residents get prioritized verification. AB656: Visible Delete button mandatory in settings.",
    lastCheckedAt: '2025-05-01',
    steps: [
      { step: 1, description: "Login and navigate to the Accounts Center." },
      { step: 2, description: "Select Personal details > Account ownership and control." },
      { step: 3, description: "Click Deactivation or deletion and choose Delete account." }
    ]
  },
  {
    id: 'google',
    name: 'Google / YouTube',
    domain: 'google.com',
    category: CompanyCategory.TECH_SAAS,
    difficulty: ServiceDifficulty.MEDIUM,
    deletionMethod: DeletionMethod.SELF_SERVICE,
    privacyUrl: 'https://myaccount.google.com/delete-services-or-account',
    description: 'Universal account for Search, YouTube, and Gmail.',
    one_liner: 'Data & Privacy > More options > Delete your Google Account',
    wait_days: 0,
    verification_required: true,
    requires_documents: false,
    source_url: 'https://support.google.com/accounts/answer/32046',
    verificationVotes: 2100,
    verified: true,
    compliance: ComplianceType.GDPR,
    inactive_threshold: 730,
    policy_note: "Inactive 2+ year auto-delete via My Activity (2025 Stable). Ensure you export data via Takeout first.",
    lastCheckedAt: '2025-05-01',
    steps: [
      { step: 1, description: "Go to Data & Privacy in your Google Account settings." },
      { step: 2, description: "Scroll to 'More options' and select 'Delete your Google Account'." }
    ]
  },
  {
    id: 'amazon',
    name: 'Amazon',
    domain: 'amazon.com',
    category: CompanyCategory.RETAIL,
    difficulty: ServiceDifficulty.HARD,
    deletionMethod: DeletionMethod.SELF_SERVICE,
    privacyUrl: 'https://www.amazon.com/gp/help/customer/display.html?nodeId=G736AL6Q799F89N5',
    description: 'Requires navigating deep into help menus or contacting support.',
    one_liner: 'Go to "Close Your Amazon Account" help page and submit request.',
    wait_days: 90,
    verification_required: true,
    requires_documents: false,
    source_url: 'https://www.amazon.com/gp/help/customer/display.html?nodeId=G736AL6Q799F89N5',
    verificationVotes: 850,
    verified: true,
    compliance: ComplianceType.CCPA,
    policy_note: "90-day wait for AWS linked accounts; privacy portal is now centralized for retail and cloud data.",
    lastCheckedAt: '2025-05-01',
    steps: [
      { step: 1, description: "Go to the Close Your Amazon Account page." },
      { step: 2, description: "Sign in and scroll to the bottom to select a reason." },
      { step: 3, description: "Click 'Close My Account' and confirm via email." }
    ]
  },
  {
    id: 'acxiom',
    name: 'Acxiom',
    domain: 'acxiom.com',
    category: CompanyCategory.DATA_BROKER,
    difficulty: ServiceDifficulty.EASY,
    deletionMethod: DeletionMethod.EMAIL,
    email: 'privacy@acxiom.com',
    privacyUrl: 'https://www.acxiom.com/privacy/',
    description: 'Major data broker. Requires a formal email request.',
    one_liner: 'Email privacy@acxiom.com with a formal deletion request.',
    wait_days: 30,
    verification_required: true,
    requires_documents: true,
    source_url: 'https://isapps.acxiom.com/optout/optout.aspx',
    verificationVotes: 420,
    verified: true,
    compliance: ComplianceType.DROP,
    policy_note: "DROP single-action 2026 compliant. Email requests are processed automatically via identified headers.",
    lastCheckedAt: '2025-05-01',
    steps: [
      { step: 1, description: "Send formal deletion notice to privacy@acxiom.com." }
    ]
  }
];
// Re-add generic entries to maintain dataset size
const genericTech = (name: string) => ({
  id: name.toLowerCase().replace(/\s+/g, '-'),
  name,
  domain: `${name.toLowerCase().replace(/\s+/g, '')}.com`,
  category: CompanyCategory.TECH_SAAS,
  difficulty: ServiceDifficulty.MEDIUM,
  deletionMethod: DeletionMethod.SELF_SERVICE,
  privacyUrl: `https://${name.toLowerCase()}.com/privacy`,
  description: `Generic account for ${name}.`,
  one_liner: `Go to Settings > Account > Delete ${name}`,
  wait_days: 30,
  verification_required: true,
  requires_documents: false,
  source_url: `https://${name.toLowerCase()}.com/help`,
  verificationVotes: 10,
  verified: false,
  steps: [{ step: 1, description: "Navigate to account settings." }, { step: 2, description: "Confirm deletion." }]
});
['LinkedIn', 'TikTok', 'Snapchat', 'X', 'Walmart', 'eBay', 'Etsy', 'Netflix', 'Spotify', 'Uber', 'Lyft', 'DoorDash', 'Airbnb', 'Expedia', 'Reddit', 'Discord', 'Dropbox', 'Notion', 'GitHub', 'Stripe', 'PayPal', 'Coinbase'].forEach(name => {
  SEED_SERVICES.push(genericTech(name));
});
export const SEED_COMPANIES = [];
export const MOCK_USERS = [];
export const MOCK_CHATS = [];
export const MOCK_CHAT_MESSAGES = [];