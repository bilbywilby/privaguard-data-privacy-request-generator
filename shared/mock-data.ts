import { Service, CompanyCategory, ServiceDifficulty, DeletionMethod, User, Chat, ChatMessage } from './types';
export const SEED_SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Facebook',
    domain: 'facebook.com',
    category: CompanyCategory.SOCIAL_MEDIA,
    difficulty: ServiceDifficulty.MEDIUM,
    deletionMethod: DeletionMethod.SELF_SERVICE,
    privacyUrl: 'https://www.facebook.com/help/delete_account',
    description: 'Social media giant. Deletion is hidden behind several menus.',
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
    id: 's2',
    name: 'Amazon',
    domain: 'amazon.com',
    category: CompanyCategory.RETAIL,
    difficulty: ServiceDifficulty.HARD,
    deletionMethod: DeletionMethod.SELF_SERVICE,
    privacyUrl: 'https://www.amazon.com/gp/help/customer/display.html?nodeId=G736AL6Q799F89N5',
    description: 'Requires navigating deep into help menus or contacting support.',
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
    id: 's3',
    name: 'Acxiom',
    domain: 'acxiom.com',
    category: CompanyCategory.DATA_BROKER,
    difficulty: ServiceDifficulty.HARD,
    deletionMethod: DeletionMethod.EMAIL,
    email: 'privacy@acxiom.com',
    privacyUrl: 'https://www.acxiom.com/privacy/',
    description: 'Major data broker. Requires a formal email request.',
    verificationVotes: 420,
    verified: true,
    steps: [
      { step: 1, description: "Use our Request Generator to create a formal deletion notice." },
      { step: 2, description: "Send the email to privacy@acxiom.com." },
      { step: 3, description: "Wait for a confirmation email (usually 30 days)." }
    ]
  },
  {
    id: 's4',
    name: 'X (formerly Twitter)',
    domain: 'x.com',
    category: CompanyCategory.SOCIAL_MEDIA,
    difficulty: ServiceDifficulty.EASY,
    deletionMethod: DeletionMethod.SELF_SERVICE,
    privacyUrl: 'https://help.twitter.com/en/managing-your-account/how-to-deactivate-x-account',
    description: 'Relatively straightforward deactivation leading to deletion after 30 days.',
    verificationVotes: 930,
    verified: true,
    steps: [
      { step: 1, description: "Click on the More icon and then select Settings and privacy." },
      { step: 2, description: "From the Your account tab, click on Deactivate your account." },
      { step: 3, description: "Click Deactivate." },
      { step: 4, description: "Enter your password and confirm." }
    ]
  }
];
export const SEED_COMPANIES = []; // Legacy support
export const MOCK_USERS: User[] = [];
export const MOCK_CHATS: Chat[] = [];
export const MOCK_CHAT_MESSAGES: ChatMessage[] = [];