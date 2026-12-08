export type DepartmentId = 'general' | 'sales' | 'support' | 'accounts' | 'partners';

export type ServiceId = 'voip' | 'cloud-pbx' | 'teams-voice' | 'connectivity' | 'devices';

export type PackageId = 'essential' | 'business' | 'custom';

export interface NavSubItem {
  label: string;
  to: string;
  description: string;
}

export interface NavItem {
  label: string;
  to: string;
  children?: NavSubItem[];
}

export interface RouteSeoMeta {
  path: '/' | '/about' | '/services' | '/contact' | '/privacy-policy' | '/disclaimer' | '/terms-of-use';
  title: string;
  description: string;
  breadcrumbLabel: string;
}

export const SITE_CONFIG = {
  brandName: 'Lonkatech',
  tagline: 'Smarter connections. Stronger businesses.',
  positioning: 'Business VoIP, cloud communications and connectivity',
  market: 'South African businesses',
  domain: 'https://www.lonkatech.co.za',
  officeAddress: '187 Albertina Sisulu, Doornfontein, Johannesburg, 2094, South Africa',
  officeMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=187+Albertina+Sisulu+Doornfontein+Johannesburg+2094+South+Africa',
  telephone: '087 152 7105',
  telephoneHref: 'tel:0871527105',
  telephoneE164: '+27871527105',
  emails: {
    general: 'info@lonkatech.co.za',
    sales: 'sales@lonkatech.co.za',
    support: 'support@lonkatech.co.za',
    accounts: 'accounts@lonkatech.co.za',
    partners: 'partners@lonkatech.co.za',
  },
  provisionalPrivacyNotice:
    'Information you share in an enquiry is intended solely to respond to your business communications request and route your message to the relevant Lonkatech team. This provisional notice is pending formal company and POPIA compliance review prior to public launch. No nonessential cookies or tracking scripts are used on this website.',
} as const;

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  {
    label: 'Services',
    to: '/services',
    children: [
      {
        label: 'Business VoIP',
        to: '/services#business-voip',
        description: 'Internet-based business calling and numbers.',
      },
      {
        label: 'Cloud PBX',
        to: '/services#cloud-pbx',
        description: 'Hosted extensions, queues and call routing.',
      },
      {
        label: 'Microsoft Teams voice',
        to: '/services#teams-voice',
        description: 'External business calling within Teams.',
      },
      {
        label: 'Business connectivity',
        to: '/services#connectivity',
        description: 'Connectivity suited to voice and operations.',
      },
      {
        label: 'VoIP handsets',
        to: '/services#devices',
        description: 'Desk phones, headsets and softphones.',
      },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_COMPANY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
];

export const FOOTER_SOLUTION_LINKS = [
  { label: 'Business VoIP', to: '/services#business-voip' },
  { label: 'Cloud PBX', to: '/services#cloud-pbx' },
  { label: 'Teams voice', to: '/services#teams-voice' },
  { label: 'Business connectivity', to: '/services#connectivity' },
  { label: 'VoIP handsets', to: '/services#devices' },
];

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Disclaimer', to: '/disclaimer' },
  { label: 'Terms of Use', to: '/terms-of-use' },
];

export const DEPARTMENT_OPTIONS: {
  id: DepartmentId;
  label: string;
  email: string;
}[] = [
  { id: 'general', label: 'General enquiries', email: SITE_CONFIG.emails.general },
  { id: 'sales', label: 'Sales', email: SITE_CONFIG.emails.sales },
  { id: 'support', label: 'Technical support', email: SITE_CONFIG.emails.support },
  { id: 'accounts', label: 'Accounts and billing', email: SITE_CONFIG.emails.accounts },
  { id: 'partners', label: 'Partnerships', email: SITE_CONFIG.emails.partners },
];

export const SERVICE_INTEREST_OPTIONS: {
  value: string;
  label: string;
}[] = [
  { value: '', label: 'Select a service or package (optional)' },
  { value: 'voip', label: 'Business VoIP phone systems' },
  { value: 'cloud-pbx', label: 'Cloud PBX' },
  { value: 'teams-voice', label: 'Microsoft Teams voice' },
  { value: 'connectivity', label: 'Connectivity for business' },
  { value: 'devices', label: 'VoIP handsets and softphones' },
  { value: 'package:essential', label: 'Package: Essential (for small teams)' },
  { value: 'package:business', label: 'Package: Business (for growing teams)' },
  { value: 'package:custom', label: 'Package: Custom (for complex requirements)' },
];

export const ALLOWLISTED_DEPARTMENTS = new Set<string>(['general', 'sales', 'support', 'accounts', 'partners']);

export const ALLOWLISTED_SERVICES = new Set<string>([
  'voip',
  'cloud-pbx',
  'teams-voice',
  'connectivity',
  'devices',
]);

export const ALLOWLISTED_PACKAGES = new Set<string>(['essential', 'business', 'custom']);

export const ROUTE_SEO: Record<RouteSeoMeta['path'], RouteSeoMeta> = {
  '/': {
    path: '/',
    title: 'Business VoIP & Communications South Africa | Lonkatech',
    description:
      'Explore business VoIP, cloud PBX and connectivity solutions with Lonkatech in Doornfontein, Johannesburg.',
    breadcrumbLabel: 'Home',
  },
  '/about': {
    path: '/about',
    title: 'About Lonkatech | Business Communications Johannesburg',
    description:
      'Learn about Lonkatech, our purpose and our approach to business communications in South Africa.',
    breadcrumbLabel: 'About Us',
  },
  '/services': {
    path: '/services',
    title: 'Business VoIP Phone Systems & Cloud PBX | Lonkatech',
    description:
      'Explore business VoIP phone systems, hosted PBX, Teams voice and connectivity solutions for South African businesses.',
    breadcrumbLabel: 'Services',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Lonkatech | Sales, Support & Accounts',
    description:
      'Contact Lonkatech for business communications enquiries at 187 Albertina Sisulu, Doornfontein, Johannesburg, 2094.',
    breadcrumbLabel: 'Contact Us',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy | Lonkatech',
    description:
      'Provisional privacy and POPIA information notice for enquiries submitted through the Lonkatech website.',
    breadcrumbLabel: 'Privacy Policy',
  },
  '/disclaimer': {
    path: '/disclaimer',
    title: 'Disclaimer | Lonkatech',
    description:
      'General website disclaimer regarding Lonkatech business communications solutions, service availability and quotations.',
    breadcrumbLabel: 'Disclaimer',
  },
  '/terms-of-use': {
    path: '/terms-of-use',
    title: 'Terms of Use | Lonkatech',
    description:
      'Website terms of use governing access to and enquiries through the Lonkatech website.',
    breadcrumbLabel: 'Terms of Use',
  },
};
