// All text, links and images on the site live in this file.
// To change wording, edit it here. The components only handle layout.
import emailHalloween from '../assets/images/email-halloween.webp';
import emailKlaviyo from '../assets/images/email-klaviyo-result.webp';
import emailVoucher from '../assets/images/email-voucher.webp';
import emailWorkflow from '../assets/images/email-workflow.webp';
import siteGarage from '../assets/images/site-garage.webp';
import siteLisa from '../assets/images/site-lisa.webp';
import siteNcare from '../assets/images/site-ncare.webp';
import siteSorsogon from '../assets/images/site-sorsogon.webp';
import siteSvdc from '../assets/images/site-svdc.webp';
import siteVaLibrary from '../assets/images/site-va-library.webp';
import video3Things from '../assets/images/video-3-things.webp';
import videoAiHoldingBack from '../assets/images/video-ai-holding-back.webp';
import videoAvatar2 from '../assets/images/video-avatar-2.webp';
import videoAvatar from '../assets/images/video-avatar.webp';
import videoDentalTips from '../assets/images/video-dental-tips.webp';
import videoFitness from '../assets/images/video-fitness.webp';
import videoInsurance from '../assets/images/video-insurance.webp';
import videoNewOffice from '../assets/images/video-new-office.webp';
import videoNewSpace from '../assets/images/video-new-space.webp';
import videoOfficeAd from '../assets/images/video-office-ad.webp';
import videoPaxSilica from '../assets/images/video-pax-silica.webp';
import videoPriceOfProgress from '../assets/images/video-price-of-progress.webp';
import videoReliefAd from '../assets/images/video-relief-ad.webp';
import videoSaving from '../assets/images/video-saving.webp';
import videoSocialAd from '../assets/images/video-social-ad.webp';

/** Change to true once Matthew Daley approves his quote and name. */
export const QUOTE_APPROVED: boolean = false;

export const CALENDLY_URL = 'https://calendly.com/laguertasheena-work/30min';

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
];

export const STRIP_TOOLS = [
  'Klaviyo', 'GoHighLevel', 'QuickBooks', 'Claude', 'ChatGPT', 'Shopify',
  'WordPress', 'Canva', 'CapCut', 'Higgsfield', 'Notion', 'ClickUp',
];

/** `driveId` plays a public Google Drive video. `src` plays a direct file. */
export type Video = { title: string } & ({ driveId: string } | { src: string });

export const INTRO_VIDEO: Video = {
  title: "Sheena's video intro",
  driveId: '1BEUE0TnN_yAn3ADdfYT5txYccQpf9WoY',
};

export const SERVICES = [
  {
    title: 'Operations and executive support',
    text: 'For when your inbox and admin keep piling up.',
    color: 'var(--purple)',
    icon: 'M17 19h18v16H17zM17 24h18M22 16v5M30 16v5M22 29l3 3 5-5',
    items: ['Inbox and calendar', 'Admin and client service', 'QuickBooks bookkeeping', 'Bookings and lead follow-up'],
  },
  {
    title: 'Automation and email marketing',
    text: 'For when leads go quiet because nobody followed up.',
    color: 'var(--pink)',
    icon: 'M28 14l-10 14h8l-2 10 10-14h-8z',
    items: ['Klaviyo email campaigns', 'GoHighLevel workflows', 'Lead follow-up sequences', 'Process improvement'],
  },
  {
    title: 'Websites and content',
    text: 'For when your business looks smaller online than it is.',
    color: 'var(--orange)',
    icon: 'M15 17h22v18H15zM15 23h22M20 29h6',
    items: ['Website design and build', 'Shopify stores', 'AI videos and avatars', 'Social media graphics'],
  },
];

export const RESULTS = [
  { figure: '80%', color: '#c084fc', title: 'Finance admin', text: 'Audited missing payments and helped recover 80% of accounts receivable.', source: 'Amerigy Energy' },
  { figure: '$4,097', color: '#f472b6', title: 'Email marketing', text: 'In orders from one Halloween campaign.', source: 'Bodywise, reported by Klaviyo' },
  { figure: '4,004', color: '#fb923c', title: 'Automation', text: 'Contacts enrolled in one email workflow.', source: 'Eastern Therapies, in GoHighLevel' },
  { figure: '6', color: '#c084fc', title: 'Web design', text: 'Websites designed and built.', source: 'See them in Selected work' },
];

/** Leave `url` empty to show "Preview only". The carousel needs an even number of sites. */
export const SITES = [
  { image: siteVaLibrary, name: 'The VA Library', text: 'Website for a business support and AI systems company.', url: 'https://thevalibrary.com/' },
  { image: siteSorsogon, name: 'Sorsogon Blue Waves', text: 'Website for a community aquatics program raising young swimmers.', url: 'https://sbwac.org/' },
  { image: siteSvdc, name: 'Salinas Valley Dental Care', text: 'New-office website for a family dental practice in California.', url: 'https://tvl29.github.io/svdc_website/' },
  { image: siteNcare, name: 'N Care', text: 'Website for a hands-on pain and recovery practice.', url: 'https://tvl29.github.io/n_care/' },
  { image: siteGarage, name: 'Garther Garage', text: 'Website for an auto repair shop with bookable bays.', url: '' },
  { image: siteLisa, name: 'Lisa Stefano', text: 'Website for a relationship and wellness coach.', url: '' },
];

export const EMAILS = [
  { image: emailHalloween, position: 'left top', name: 'Halloween email campaign', text: 'Email design and Klaviyo. Made for Bodywise.' },
  { image: emailKlaviyo, position: 'left top', name: '$2,504.81 from one campaign', text: 'Campaign management. Bodywise Christmas email, 53,031 recipients and 99.49% delivered, reported by Klaviyo in December 2026.' },
  { image: emailWorkflow, position: 'center', name: 'Lead follow-up workflow', text: 'Automation. New Facebook leads get automatic follow-up in GoHighLevel.' },
  { image: emailVoucher, position: 'left top', name: 'Gift voucher landing page', text: 'Landing page and campaign. Backed by email and SMS for Eastern Therapies.' },
];

const DENTAL = 'Client reel, Salinas Valley Dental Care';
const CLOUD_A = 'https://res.cloudinary.com/k7rpe9v8/video/upload';
const CLOUD_B = 'https://res.cloudinary.com/gxwjzlvp/video/upload';

type VideoCard = Video & { image: string; text: string };

/** The first 8 show at once. The rest appear after "Show more videos". */
export const FEATURED_VIDEO_COUNT = 8;
export const VIDEOS: VideoCard[] = [
  { title: 'New office announcement', text: DENTAL, image: videoNewOffice, driveId: '1PEwuoDU3iYlRTduR13KtOK9MFzQZ9tX-' },
  { title: '3 things to look for in a dental clinic', text: DENTAL, image: video3Things, driveId: '1hjAcuSZ5GMYxCcZO0yXFFC4qQMKVbh5O' },
  { title: 'No dental insurance?', text: DENTAL, image: videoInsurance, driveId: '1Y0no6ndeyz-z0jnadpXcwzKqIMX7_1gl' },
  { title: 'New space sneak peek', text: DENTAL, image: videoNewSpace, driveId: '1WMR9HBjtRVcYAIL4KS1AZ_CTe6AK1Awf' },
  { title: 'Fitness product promo', text: 'Product video', image: videoFitness, src: 'https://res.cloudinary.com/tzzlzwbj/video/upload/v1786785553/Product_Sample_1.mp4' },
  { title: 'Social product ad', text: 'Product video', image: videoSocialAd, src: `${CLOUD_A}/v1786951049/Product_Sample_3_compressed.mp4` },
  { title: 'AI avatar reel', text: 'AI-generated video', image: videoAvatar, src: `${CLOUD_A}/v1786950322/Reel_compressed.mp4` },
  { title: 'The One Who Needs Saving', text: 'AI-generated video', image: videoSaving, src: `${CLOUD_B}/v1798012865/The_One_Who_Needs_Saving-compressed.mp4` },
  { title: 'What If AI Is Holding You Back', text: 'AI-generated video', image: videoAiHoldingBack, src: `${CLOUD_B}/v1797997358/AI_AVATAR_REELS1.mp4` },
  { title: 'AI avatar reel 2', text: 'AI-generated video', image: videoAvatar2, src: `${CLOUD_B}/v1797997262/AI_AVATAR_REELS.mp4` },
  { title: 'Pax Silica', text: 'AI-generated video', image: videoPaxSilica, src: `${CLOUD_B}/v1798012388/pax-silica-draft-v1-compressed.mp4` },
  { title: 'Aetas: Price of Progress', text: 'AI-generated video', image: videoPriceOfProgress, src: `${CLOUD_B}/v1798012778/Aetas_Price-of-Progress_v3-compressed.mp4` },
  { title: 'Product ad 2', text: 'Product video', image: videoOfficeAd, src: `${CLOUD_A}/v1786951124/Product_Sample_2_compressed.mp4` },
  { title: 'Product ad 3', text: 'Product video', image: videoReliefAd, src: `${CLOUD_A}/v1786951316/Product_Sample_4_compressed.mp4` },
  { title: 'Dental clinic social ad', text: DENTAL, image: videoDentalTips, src: `${CLOUD_A}/v1786950229/SALINAS_1.mp4` },
];

export type Job = {
  initials: string;
  color: string;
  dates: string;
  role: string;
  company: string;
  points: string[];
};

export const JOB_GROUPS: { name: string; summary: string; startsOpen: boolean; jobs: Job[] }[] = [
  {
    name: 'Current clients',
    summary: 'Eastern Therapies and Bodywise',
    startsOpen: true,
    jobs: [
      {
        initials: 'ET',
        color: 'var(--purple)',
        dates: 'Sep 2026 – Present',
        role: 'Virtual Assistant, Clinic Operations and Marketing',
        company: 'Eastern Therapies, Bondi Junction, Australia',
        points: [
          'Follow up Facebook ad leads and enquiries to turn them into booked appointments.',
          'Build automated patient follow-up in GoHighLevel, including a voucher email workflow with 4,004 contacts enrolled.',
          'Manage patient enquiries, bookings and records in Cliniko.',
          'Handle billing queries and payment follow-ups.',
          'Prepare weekly and monthly reports for the clinic’s KPIs.',
          'Turn recurring tasks into training videos and handbook entries.',
        ],
      },
      {
        initials: 'BW',
        color: 'var(--pink)',
        dates: 'Present',
        role: 'Customer Service, Admin and Email Marketing (Part-time)',
        company: 'Bodywise, e-commerce store',
        points: [
          'Design and send Klaviyo campaigns to a list of about 53,000.',
          'Generated $4,097 in orders from one Halloween campaign, as reported by Klaviyo.',
          'Plan seasonal campaigns for Halloween, Black Friday and Christmas.',
          'Answer customer inquiries and keep the support inbox organized.',
          'Handle refunds, returns and replacements.',
          'Provide day-to-day admin support for the store.',
        ],
      },
    ],
  },
  {
    name: 'Previous roles',
    summary: 'Salinas Valley Dental Care, Amerigy Energy and Capitalwise',
    startsOpen: false,
    jobs: [
      {
        initials: 'SV',
        color: 'var(--orange)',
        dates: 'Jan 2025 – Aug 2026',
        role: 'AI-Powered Executive Assistant',
        company: 'Salinas Valley Dental Care, California, USA',
        points: [
          'Owned full-cycle bookkeeping in QuickBooks Online, including monthly reconciliation.',
          'Ran accounts payable end to end, from daily inbox review to patient refund checks.',
          'Provided executive support: inbox, scheduling and day-to-day administration.',
          'Created AI video and graphics for the clinic’s social media.',
        ],
      },
      {
        initials: 'AE',
        color: 'var(--purple)',
        dates: 'Aug 2021 – Mar 2025',
        role: 'Senior Admin and Social Media Assistant',
        company: 'Amerigy Energy, Texas, USA',
        points: [
          'Audited missing payments and helped recover 80% of accounts receivable.',
          'Managed customer records end to end, from onboarding to closing accounts.',
          'Scheduled the company’s social media using GoHighLevel.',
          'Published weekly blog posts in WordPress.',
        ],
      },
      {
        initials: 'CF',
        color: 'var(--pink)',
        dates: 'Jan 2020 – Aug 2021',
        role: 'Administration & Client Services',
        company: 'Capitalwise Financial Services, Sydney, Australia',
        points: [
          'Supported the Head of Client Services, including calls to insurers to confirm benefits.',
          'Kept client files complete, accurate and up to date.',
          'Drafted clear written communications for clients.',
        ],
      },
    ],
  },
];

export const WORKFLOW_STEPS = [
  { when: 'New lead', text: 'Added to the pipeline, the team is notified, then Messenger and Instagram messages go out.' },
  { when: 'After 1 minute', text: 'No reply? A second Messenger and Instagram message.' },
  { when: '10 minutes later', text: 'Still no reply? An SMS.' },
  { when: '1 hour later', text: 'Another SMS.' },
  { when: '15 minutes later', text: 'A prompt to call them, followed by a final SMS.' },
];

export const TOOL_GROUPS = [
  { name: 'Operations and finance', items: ['QuickBooks', 'Google Suite', 'Microsoft Office', 'Notion', 'ClickUp', 'Trello', 'Monday.com', 'Cliniko', 'RingCentral', 'CallTools'] },
  { name: 'AI and content', items: ['ChatGPT', 'Claude', 'Heygen', 'Higgsfield', 'CapCut', 'Canva', 'Envato', 'SocialBee'] },
  { name: 'Email, CRM and websites', items: ['Klaviyo', 'GoHighLevel', 'Shopify', 'WordPress', 'Kajabi'] },
];

export const FAQS = [
  { question: 'What happens on the discovery call?', answer: 'We spend 30 minutes on Google Meet finding what slows your business down, then map the bottlenecks and what to do about them.' },
  { question: 'When can we talk?', answer: 'Discovery calls run Monday to Saturday. Pick a time in your own time zone and you will get a confirmation by email.' },
  { question: 'Can you work with the tools I already use?', answer: 'Most likely. I already work with GoHighLevel, Klaviyo, Shopify, QuickBooks, Notion, ClickUp and more. If yours is not on the list, bring it up on the call.' },
  { question: 'How much does it cost?', answer: 'It depends on the work and the hours you need. We will go through it on the call, before you commit to anything.' },
];
