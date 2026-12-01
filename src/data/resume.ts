// Single source of truth for the resume content shown on the page.
// Facts here come from Rey's own records (work notes and the certificates he supplied).
// Client names are intentionally anonymized.

export const profile = {
  name: 'Rey Reyes Jr',
  role: 'AI Automation & Operations Manager',
  title: 'Rey Reyes Jr | AI Automation & Operations Manager',
  description:
    'Rey Reyes Jr, AI automation and operations manager. Newo-certified AI voice agents, n8n, Zapier, Make and GoHighLevel workflows. 15+ years experience.',
  linkedin: 'https://www.linkedin.com/in/reynaldo-reyes-745a7a14a/',
  github: 'https://github.com/reyreyesjr09',
  resumeUrl: 'https://drive.google.com/file/d/1MQfz-P93DuE24-pH6N1qYyWrfZmCG8nX/view?usp=sharing',
  email: 'reyreyesjr09@gmail.com',
  heroParagraph:
    'I turn repetitive tasks into automated profit. With 15+ years in customer service, sales and operations, I now design and run AI voice agents and workflow automations with Newo, n8n, Zapier, Make and GoHighLevel.',
};

export type ServiceIcon = 'phone' | 'workflow' | 'bot' | 'database' | 'globe' | 'zap';

export const services: { icon: ServiceIcon; title: string; description: string }[] = [
  {
    icon: 'phone',
    title: 'AI Voice Agents',
    description:
      'AI phone receptionists built on Newo: call scenarios, calendar and booking integrations, testing, and ongoing monitoring.',
  },
  {
    icon: 'workflow',
    title: 'AI Automation',
    description:
      'Custom workflows using n8n, Zapier, Make.com, webhooks and API integrations to automate repetitive tasks and boost productivity.',
  },
  {
    icon: 'bot',
    title: 'AI Agents & Ops Automation',
    description:
      'AI agents on a Linux server that run scheduled operations such as posting, reporting and monitoring, with human approval steps.',
  },
  {
    icon: 'database',
    title: 'CRM Implementation',
    description:
      'Full GoHighLevel CRM setup including pipelines, funnels, email sequences, and appointment booking systems.',
  },
  {
    icon: 'globe',
    title: 'Web Development',
    description:
      'Modern, responsive websites built with Next.js, WordPress and Elementor, deployed and set up in Google Search Console.',
  },
  {
    icon: 'zap',
    title: 'Lead Generation',
    description:
      'Lead generation campaigns with cold and warm calling, qualification, and CRM data management.',
  },
];

export interface Experience {
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export const experiences: Experience[] = [
  {
    title: 'AI Automation & Operations Manager',
    company: 'SyncRise AI',
    period: 'May 2026 – Present',
    responsibilities: [
      'Designed, built and ran an AI voice receptionist for a Florida HVAC company on the Newo platform: call scenarios, testing and incident investigation',
      "Connected the voice agent to the client's FileMaker booking system through n8n (availability check and booking), with Gmail failure alerts and a Sunday emergency-booking rule",
      'Built a nightly booking-count automation (n8n to Google Sheets with a summary and anomaly email); a 31-run backfill matched a hand count exactly',
      'Promoted to management in August 2026, owning client fulfillment: led a two-person SEO and paid-ads team, ran client onboardings, and wrote SOPs and client reports',
      "Rebuilt the company's GoHighLevel account: booking, no-show and follow-up email workflows",
      "Built an approval-gated AI social media agent on a Linux server (Docker, scheduled jobs and a watchdog) that schedules the company's Facebook posts after written approval, using AI-assisted development",
      'Built and deployed the company website in Next.js and set up Google Search Console; produced AI-assisted marketing video with Remotion',
    ],
  },
  {
    title: 'Virtual Assistant & Lead Generation Specialist',
    company: 'Various Clients (Freelance/Remote)',
    period: 'August 2015 – April 2026',
    responsibilities: [
      'Delivered comprehensive virtual assistance including email management, appointment booking, and social media campaigns',
      'Specialized in credit repair management (2017–2022): Full credit report assessments, dispute letters, and professional consultations',
      'Generated and qualified leads through cold/warm calling and outbound campaigns',
      'Streamlined administrative tasks using Podio, Trello, Asana, and Google Apps',
    ],
  },
  {
    title: 'Technical Support & Customer Service',
    company: 'VXI Global, Google, & Others',
    period: 'June 2009 – August 2015',
    responsibilities: [
      'Provided Tier 2 technical support for internet, phone, cable services, and Chromecast devices',
      'Resolved complex issues via phone and email while maintaining high customer satisfaction',
      'Handled billing, troubleshooting, warranty processes, and escalations',
    ],
  },
];

export const certificationGroups: {
  heading: string;
  note?: string;
  highlight?: boolean;
  items: string[];
}[] = [
  {
    heading: 'Newo.ai Certifications',
    note: 'Certified by Newo.ai, the AI voice agent platform',
    highlight: true,
    items: [
      'Sales Certification: Mastering the AI Pitch – May 2026',
      'Level A Certification: 1-Click Builder – May 2026',
      'Level B Certification: No Code Customizations – May 2026',
    ],
  },
  {
    heading: 'Training',
    note: 'Courses completed with Technical Virtual Assistants PH, November 2025 to January 2026',
    items: [
      'No-Code Automation with Zapier – November 2025',
      'No-Code Automation with Make.com – December 2025',
      'Prompt Engineering – December 2025',
      'AI Automation with n8n – December 2025',
      'HighLevel CRM – December 2025',
      'WordPress Web Page Building and Maintenance – January 2026',
    ],
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: 'AI platforms',
    items: ['Newo', 'Claude Code', 'Claude in Chrome', 'Gemini API', 'OpenRouter', 'MCP servers', 'Prompt engineering'],
  },
  { title: 'Automation', items: ['n8n', 'Zapier', 'Make.com', 'Composio', 'Webhooks & APIs'] },
  {
    title: 'CRM & marketing',
    items: ['GoHighLevel', 'Google Search Console', 'Search Atlas', 'Meta Business Suite', 'Clay'],
  },
  { title: 'Web', items: ['Next.js', 'WordPress', 'Elementor', 'Hostinger'] },
  { title: 'Video', items: ['Remotion', 'HyperFrames'] },
  { title: 'Infrastructure', items: ['Linux VPS', 'Docker', 'SSH hardening', 'Git & GitHub', 'Telegram bots', 'Cron jobs'] },
  { title: 'Data & ops', items: ['Google Sheets', 'FileMaker OData', 'Python', 'ClickUp', 'SOPs & reporting'] },
];

export interface ProjectData {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export const projects: ProjectData[] = [
  {
    id: 'voice-receptionist',
    title: 'AI Voice Receptionist for an HVAC Company',
    description:
      "A Newo voice agent that answers inbound calls and books appointments for a Florida HVAC company, connected to the client's FileMaker booking system through n8n, with failure alerts and an emergency-booking rule. Designed, tested and maintained with AI-assisted development.",
    tags: ['Newo', 'n8n', 'FileMaker', 'Gmail'],
  },
  {
    id: 'social-agent',
    title: 'Approval-Gated AI Social Media Agent',
    description:
      "An AI agent on a Linux server that schedules a company's Facebook Page posts only after written approval, with scheduled jobs and a watchdog that checks every run. Built with AI-assisted development.",
    tags: ['Docker', 'Cron', 'Composio', 'Telegram'],
  },
  {
    id: 'n8n-appointment-setter',
    title: 'n8n AI Appointment Setter Receptionist',
    description:
      'An automated AI receptionist built in n8n that handles appointment booking, rescheduling and cancellations around the clock, so customers get instant answers.',
    tags: ['n8n', 'AI Automation', 'Appointment Booking'],
  },
  {
    id: 'zapier-asana',
    title: 'Zapier Expert: 5 Advanced Asana CRM Automations',
    description:
      'Built 5 sophisticated Zapier automations integrating Asana with Google Drive and Gmail—automating lead folder creation, smart follow-ups, welcome emails, and recommendations to eliminate manual busywork and boost client response rates.',
    tags: ['Zapier', 'Asana', 'Gmail', 'Google Drive'],
  },
  {
    id: 'make-xero-asana',
    title: 'Make Automation: Sync Xero Transactions to Asana',
    description:
      'Seamless Make.com automation that syncs Xero transactions to Asana and exports to CSV in minutes—eliminating manual data entry, reducing errors, and giving your finance team real-time visibility across platforms.',
    tags: ['Make.com', 'Xero', 'Asana', 'Google Sheets'],
  },
];
