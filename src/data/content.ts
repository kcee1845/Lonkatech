import type { DepartmentId, PackageId, ServiceId } from '../config/site';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SolutionCardData {
  id: string;
  title: string;
  description: string;
  to: string;
  icon: 'phone' | 'cloud' | 'users' | 'wifi';
}

export interface BusinessTypeItem {
  id: string;
  title: string;
  description: string;
  icon: 'store' | 'briefcase' | 'coffee' | 'laptop' | 'trending' | 'building';
}

export interface ServiceDetailBlock {
  id: ServiceId;
  anchorId: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaServiceParam: ServiceId;
  note?: string;
}

export interface PackageOption {
  id: PackageId;
  name: string;
  audience: string;
  items: string[];
}

export interface DepartmentCardItem {
  id: DepartmentId;
  title: string;
  description: string;
  email: string;
}

export const HOME_CONTENT = {
  hero: {
    eyebrow: 'Business communications · South Africa',
    heading: 'Smarter connections. Stronger businesses.',
    subheading:
      'Connect your people, customers and business with flexible voice, cloud communications and connectivity solutions.',
    primaryCta: { label: 'Explore our services', to: '/services' },
    secondaryCta: { label: 'Talk to our team', to: '/contact?department=sales#enquiry' },
  },
  solutions: {
    heading: 'Technology that connects your business',
    subheading: 'Explore communication solutions designed to support the way your business operates.',
    cards: [
      {
        id: 'voip',
        title: 'Business VoIP',
        description: 'Make and receive business calls using an internet connection.',
        to: '/services#business-voip',
        icon: 'phone',
      },
      {
        id: 'cloud-pbx',
        title: 'Cloud PBX',
        description: 'Manage extensions, call routing and business phone features in the cloud.',
        to: '/services#cloud-pbx',
        icon: 'cloud',
      },
      {
        id: 'teams-voice',
        title: 'Microsoft Teams voice',
        description: 'Explore bringing external business calling into your Teams workflow.',
        to: '/services#teams-voice',
        icon: 'users',
      },
      {
        id: 'connectivity',
        title: 'Business connectivity',
        description: 'Explore internet connectivity suited to your voice and business requirements.',
        to: '/services#connectivity',
        icon: 'wifi',
      },
    ] satisfies SolutionCardData[],
  },
  whyLonkatech: {
    heading: 'Your business deserves better connections',
    paragraphs: [
      'From the first customer call to the conversations that keep your team moving, communication matters. Lonkatech focuses on practical business voice and connectivity solutions that match your needs.',
      'Whether you are starting a new business or reviewing your current telephone system, let’s find a suitable way forward.',
    ],
    cta: { label: 'About Lonkatech', to: '/about' },
  },
  benefits: {
    heading: 'Connect with confidence',
    items: [
      {
        title: 'Flexible solutions',
        description: 'Choose features around your team, users and communication needs.',
      },
      {
        title: 'Customer-focused approach',
        description: 'Discuss your requirements before selecting a solution.',
      },
      {
        title: 'Dedicated contact channels',
        description: 'Find the right contact for sales, support or account enquiries.',
      },
    ],
  },
  businessTypes: {
    heading: 'Communication for different businesses',
    subheading:
      'Designed around the operational realities of organisations across South Africa.',
    items: [
      {
        id: 'small-businesses',
        title: 'Small businesses',
        description: 'Clear business numbers and dependable calling without complex hardware.',
        icon: 'store',
      },
      {
        id: 'professional-services',
        title: 'Professional services',
        description: 'Structured call routing, extensions and voicemail for client-facing teams.',
        icon: 'briefcase',
      },
      {
        id: 'retail-hospitality',
        title: 'Retail & hospitality',
        description: 'Keep customer enquiries moving smoothly across front-desk and store lines.',
        icon: 'coffee',
      },
      {
        id: 'remote-teams',
        title: 'Remote teams',
        description: 'Stay reachable from home, the office or on the move with flexible voice tools.',
        icon: 'laptop',
      },
      {
        id: 'growing-enterprises',
        title: 'Growing enterprises',
        description: 'Add users, extensions and call features as your organisation expands.',
        icon: 'trending',
      },
      {
        id: 'multi-site-businesses',
        title: 'Multi-site businesses',
        description: 'Coordinate calling across branches under a centralised cloud configuration.',
        icon: 'building',
      },
    ] satisfies BusinessTypeItem[],
  },
  faqs: [
    {
      id: 'home-faq-voip',
      question: 'What is business VoIP?',
      answer: 'VoIP lets your business make and receive calls over an internet connection.',
    },
    {
      id: 'home-faq-number',
      question: 'Can I keep my existing number?',
      answer:
        'Number porting may be possible depending on the number type and existing provider. Contact us to discuss eligibility.',
    },
    {
      id: 'home-faq-quote',
      question: 'Can I request a tailored quote?',
      answer:
        'Yes. Tell us about your users, locations and calling requirements so we can discuss a suitable proposal.',
    },
    {
      id: 'home-faq-location',
      question: 'Where is Lonkatech based?',
      answer: '187 Albertina Sisulu, Doornfontein, Johannesburg, 2094, South Africa.',
    },
  ] satisfies FaqItem[],
  cta: {
    heading: 'Ready to connect your business?',
    subheading: 'Tell us what your business needs and let’s explore the right solution.',
  },
};

export const ABOUT_CONTENT = {
  hero: {
    heading: 'Welcome to Lonkatech',
    subheading:
      'Business technology should make communication easier. Our focus is helping organisations explore practical ways to stay connected.',
  },
  whoWeAre: {
    heading: 'Connecting people and businesses',
    paragraphs: [
      'Lonkatech is a South African business communications brand focused on voice, cloud-based telephone systems and connectivity.',
      'Based in Doornfontein, Johannesburg, we aim to make the process of choosing business communications clear and straightforward.',
    ],
  },
  culture: {
    heading: 'People first. Technology with purpose.',
    paragraphs: [
      'We believe good technology begins with understanding the people who use it. Our approach prioritises clear communication, practical solutions and responsive customer relationships.',
    ],
  },
  purpose: {
    heading: 'Making business communication simpler',
    paragraphs: [
      'Our purpose is to help businesses connect with their customers and teams through communication solutions suited to their operations. We aim to remove unnecessary complexity and support informed decisions about business technology.',
    ],
  },
  values: {
    heading: 'What guides us',
    items: [
      {
        title: 'Customer focus',
        description: 'Start with what matters to the customer.',
      },
      {
        title: 'Clarity and integrity',
        description: 'Communicate openly about options, features and limitations.',
      },
      {
        title: 'Practical innovation',
        description: 'Explore technology that can adapt as business needs change.',
      },
    ],
  },
  faqs: [
    {
      id: 'about-faq-who',
      question: 'Who is Lonkatech?',
      answer: 'A business communications brand based in Doornfontein, Johannesburg.',
    },
    {
      id: 'about-faq-solutions',
      question: 'What solutions does Lonkatech focus on?',
      answer:
        'Our proposed service areas include business VoIP, cloud PBX, Teams voice and business connectivity.',
    },
    {
      id: 'about-faq-discuss',
      question: 'How can I discuss a business requirement?',
      answer: 'Use our contact page or email sales@lonkatech.co.za.',
    },
    {
      id: 'about-faq-office',
      question: 'Where is your office?',
      answer: '187 Albertina Sisulu, Doornfontein, Johannesburg, 2094, South Africa.',
    },
  ] satisfies FaqItem[],
  cta: {
    heading: 'Let’s build better connections together.',
    subheading: 'Tell us what your business needs and let’s explore the right solution.',
  },
};

export const SERVICES_CONTENT = {
  hero: {
    heading: 'Business VoIP phone systems',
    subheading:
      'Explore modern business communications that help your people connect from the office, at home or on the move.',
    primaryCta: {
      label: 'Request a quote',
      to: '/contact?department=sales&service=voip#enquiry',
    },
    secondaryCta: {
      label: 'View solutions',
      to: '#solutions',
    },
  },
  benefits: {
    heading: 'Unlock the power of VoIP for business',
    subheading:
      'Internet-based calling can help simplify business phone systems and support flexible working.',
    items: [
      {
        title: 'Business calling',
        description: 'Use internet-based voice services to keep customer conversations moving.',
      },
      {
        title: 'Flexible working',
        description: 'Explore calling options for office and remote employees.',
      },
      {
        title: 'Room to grow',
        description: 'Discuss extensions and configurations as your needs change.',
      },
      {
        title: 'Simpler administration',
        description: 'Explore centralised management of business phone features.',
      },
    ],
  },
  solutions: {
    heading: 'Find the right communication solution',
    items: [
      {
        id: 'voip',
        anchorId: 'business-voip',
        title: 'Business VoIP phone systems',
        description:
          'Use internet-based calling to connect customers and colleagues. Discuss business numbers, devices, calling requirements and your existing telephone setup.',
        ctaLabel: 'Enquire about VoIP',
        ctaServiceParam: 'voip',
      },
      {
        id: 'cloud-pbx',
        anchorId: 'cloud-pbx',
        title: 'Cloud PBX',
        description:
          'A hosted telephone system can provide centralised calling features without relying on a traditional on-site switchboard. Explore extensions, call queues, auto attendants, voicemail and call routing.',
        ctaLabel: 'Enquire about Cloud PBX',
        ctaServiceParam: 'cloud-pbx',
      },
      {
        id: 'teams-voice',
        anchorId: 'teams-voice',
        title: 'Microsoft Teams voice',
        description:
          'Explore integrating business calls with Microsoft Teams, subject to licensing, provider compatibility and technical requirements.',
        ctaLabel: 'Discuss Teams voice',
        ctaServiceParam: 'teams-voice',
      },
      {
        id: 'connectivity',
        anchorId: 'connectivity',
        title: 'Connectivity for business',
        description:
          'Reliable connectivity is an important part of internet-based calling. Discuss your current connection, bandwidth needs and availability at your premises.',
        ctaLabel: 'Discuss connectivity',
        ctaServiceParam: 'connectivity',
      },
    ] satisfies ServiceDetailBlock[],
  },
  features: {
    heading: 'Advanced calling features',
    items: [
      'Business numbers',
      'Call forwarding',
      'Auto attendant',
      'Call queues',
      'Extensions',
      'Voicemail',
      'Call recording options',
      'Number porting options',
      'Remote calling',
      'Call reporting',
    ],
    note: 'Feature availability depends on your selected service configuration. Call recording must be used in accordance with applicable laws and privacy requirements.',
  },
  packages: {
    heading: 'Explore your options',
    subheading:
      'Illustrative solution configurations. Request a quote for confirmed features and pricing.',
    items: [
      {
        id: 'essential',
        name: 'Essential',
        audience: 'For small teams',
        items: ['Business voice', 'Core calling features', 'Business number options'],
      },
      {
        id: 'business',
        name: 'Business',
        audience: 'For growing teams',
        items: [
          'Cloud PBX options',
          'Extensions and call routing',
          'Remote working options',
          'Handset options',
        ],
      },
      {
        id: 'custom',
        name: 'Custom',
        audience: 'For complex requirements',
        items: [
          'Multi-site discussions',
          'Tailored configuration',
          'Integration options',
          'Dedicated requirements review',
        ],
      },
    ] satisfies PackageOption[],
  },
  devices: {
    heading: 'VoIP handsets and softphones',
    description:
      'Explore desk phones, headsets and software-based calling options suited to your team and service configuration.',
    ctaLabel: 'Discuss devices',
    ctaTo: '/contact?department=sales&service=devices#enquiry',
  },
  faqs: [
    {
      id: 'services-faq-internet',
      question: 'Do I need an internet connection for VoIP?',
      answer:
        'Yes. VoIP uses an internet connection; call quality depends on network performance and configuration.',
    },
    {
      id: 'services-faq-porting',
      question: 'Can I use my current phone number?',
      answer: 'Porting may be available, subject to eligibility and provider requirements.',
    },
    {
      id: 'services-faq-mobile',
      question: 'Can my team use mobile devices or laptops?',
      answer:
        'Compatible softphone or application options may be available depending on the chosen configuration.',
    },
    {
      id: 'services-faq-cost',
      question: 'How much does a business phone system cost?',
      answer:
        'Pricing depends on requirements, users, devices and configuration. Request a tailored quote.',
    },
  ] satisfies FaqItem[],
  cta: {
    heading: 'Find a phone system that works for you.',
    subheading: 'Tell us what your business needs and let’s explore the right solution.',
  },
};

export const CONTACT_CONTENT = {
  hero: {
    heading: 'Let’s connect you with the right team',
    subheading:
      'Choose the department best suited to your enquiry. We look forward to hearing from you.',
  },
  departments: [
    {
      id: 'sales',
      title: 'Sales',
      description: 'New solutions and quotations.',
      email: 'sales@lonkatech.co.za',
    },
    {
      id: 'support',
      title: 'Support',
      description: 'Technical and service enquiries.',
      email: 'support@lonkatech.co.za',
    },
    {
      id: 'accounts',
      title: 'Billing & accounts',
      description: 'Account and invoice enquiries.',
      email: 'accounts@lonkatech.co.za',
    },
    {
      id: 'partners',
      title: 'Channel partners',
      description: 'Partnership opportunities.',
      email: 'partners@lonkatech.co.za',
    },
  ] satisfies DepartmentCardItem[],
  otherWays: {
    heading: 'Other ways to contact us',
    cards: [
      {
        title: 'Connect with sales',
        email: 'sales@lonkatech.co.za',
        description:
          'Discuss business VoIP, cloud PBX, Microsoft Teams voice, connectivity or tailored quote requirements.',
        department: 'sales' as DepartmentId,
      },
      {
        title: 'Connect with support',
        email: 'support@lonkatech.co.za',
        description:
          'Reach our technical team regarding service configurations, extensions or operational assistance.',
        department: 'support' as DepartmentId,
      },
      {
        title: 'Billing & accounts',
        email: 'accounts@lonkatech.co.za',
        description:
          'Direct billing, statement and account administration enquiries to our accounts team.',
        department: 'accounts' as DepartmentId,
      },
    ],
  },
  office: {
    heading: 'Visit Lonkatech',
    address: '187 Albertina Sisulu, Doornfontein, Johannesburg, 2094, South Africa.',
    note: 'Please contact us before visiting to arrange a suitable time.',
    ctaLabel: 'Find our office',
  },
};
