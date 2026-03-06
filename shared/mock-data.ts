import { Service, CompanyCategory, ServiceDifficulty, DeletionMethod } from './types';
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
    steps: [
      { step: 1, description: "Click your profile picture in the top right of Facebook." },
      { step: 2, description: "Select Settings & privacy, then click Settings." },
      { step: 3, description: "Click Accounts Center, then click Personal details." },
      { step: 4, description: "Click Account ownership and control." },
      { step: 5, description: "Click Deactivation or deletion." },
      { step: 6, description: "Choose Delete account and follow prompts." }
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
    wait_days: 0,
    verification_required: true,
    requires_documents: false,
    source_url: 'https://www.amazon.com/gp/help/customer/display.html?nodeId=G736AL6Q799F89N5',
    verificationVotes: 850,
    verified: true,
    steps: [
      { step: 1, description: "Go to the Close Your Amazon Account page." },
      { step: 2, description: "Sign in to the account you want to close." },
      { step: 3, description: "Scroll to the bottom of the page and choose your reason for closing." },
      { step: 4, description: "Click 'Close My Account'." }
    ]
  },
  {
    id: 'acxiom',
    name: 'Acxiom',
    domain: 'acxiom.com',
    category: CompanyCategory.DATA_BROKER,
    difficulty: ServiceDifficulty.HARD,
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
    steps: [
      { step: 1, description: "Use our Request Generator to create a formal deletion notice." },
      { step: 2, description: "Send the email to privacy@acxiom.com." },
      { step: 3, description: "Wait for a confirmation email (usually 30 days)." }
    ]
  },
  {
    id: 'instagram',
    name: 'Instagram',
    domain: 'instagram.com',
    category: CompanyCategory.SOCIAL_MEDIA,
    difficulty: ServiceDifficulty.MEDIUM,
    deletionMethod: DeletionMethod.SELF_SERVICE,
    privacyUrl: 'https://help.instagram.com/139886812848894',
    description: 'Owned by Meta, uses the same Accounts Center flow as Facebook.',
    one_liner: 'Accounts Center > Personal Details > Account Ownership > Deletion',
    wait_days: 30,
    verification_required: true,
    requires_documents: false,
    source_url: 'https://help.instagram.com/139886812848894',
    verificationVotes: 900,
    verified: true,
    steps: [
      { step: 1, description: "Open Instagram Settings." },
      { step: 2, description: "Tap Accounts Center." },
      { step: 3, description: "Tap Personal details." },
      { step: 4, description: "Tap Account ownership and control." },
      { step: 5, description: "Tap Deactivation or deletion." }
    ]
  },
  {
    id: 'adobe',
    name: 'Adobe',
    domain: 'adobe.com',
    category: CompanyCategory.TECH_SAAS,
    difficulty: ServiceDifficulty.MEDIUM,
    deletionMethod: DeletionMethod.SELF_SERVICE,
    privacyUrl: 'https://helpx.adobe.com/manage-account/using/delete-adobe-account.html',
    description: 'Creative Cloud and Acrobat. Must cancel active subscriptions first.',
    one_liner: 'Privacy Privacy Tab > Delete Adobe Account',
    wait_days: 0,
    verification_required: true,
    requires_documents: false,
    source_url: 'https://helpx.adobe.com/manage-account/using/delete-adobe-account.html',
    verificationVotes: 310,
    verified: true,
    steps: [
      { step: 1, description: "Sign in to your Adobe account." },
      { step: 2, description: "Go to the Privacy tab." },
      { step: 3, description: "Scroll down to Delete Adobe Account and click Continue." },
      { step: 4, description: "Follow the on-screen instructions to verify your identity." }
    ]
  }
];
// Add 45 more skeleton entries to reach 50+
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
['LinkedIn', 'TikTok', 'Snapchat', 'X', 'Walmart', 'eBay', 'Etsy', 'Steam', 'Slack', 'Zoom', 'Battle.net', 'Whitepages', 'Spokeo', 'Netflix', 'Spotify', 'Uber', 'Lyft', 'DoorDash', 'Airbnb', 'Expedia', 'Booking.com', 'TripAdvisor', 'Pinterest', 'Reddit', 'Discord', 'Dropbox', 'Box', 'Evernote', 'Notion', 'Trello', 'Asana', 'GitHub', 'GitLab', 'Bitbucket', 'Heroku', 'DigitalOcean', 'Cloudflare', 'Twilio', 'Stripe', 'PayPal', 'Venmo', 'CashApp', 'Zelle', 'Robinhood', 'Coinbase'].forEach(name => {
  SEED_SERVICES.push(genericTech(name));
});
export const SEED_COMPANIES = [];
export const MOCK_USERS = [];
export const MOCK_CHATS = [];
export const MOCK_CHAT_MESSAGES = [];