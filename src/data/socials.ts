import { SocialLink } from '../types';

export const CONTACT_DETAILS = {
  email: 'asliddinchoriyev0828@gmail.com',
  emailHref: 'mailto:asliddinchoriyev0828@gmail.com',
  phoneDisplay: '+998 88 810 08 28',
  phoneHref: 'tel:+998888100828',
  websiteDisplay: 'asliddin-choriyev.uz',
  websiteUrl: 'https://asliddin-choriyev.uz',
  githubDisplay: 'github.com/Asliddin-Choriyev',
  githubHandle: 'Asliddin-Choriyev',
  githubUrl: 'https://github.com/Asliddin-Choriyev',
  telegramDisplay: '@Choriyev_Asliddin',
  telegramHandle: '@Choriyev_Asliddin',
  telegramUrl: 'https://t.me/Choriyev_Asliddin',
} as const;

export const socialLinks: SocialLink[] = [
  {
    platform: 'Email',
    url: CONTACT_DETAILS.emailHref,
    handle: CONTACT_DETAILS.email,
    label: 'Email',
  },
  {
    platform: 'Phone',
    url: CONTACT_DETAILS.phoneHref,
    handle: CONTACT_DETAILS.phoneDisplay,
    label: 'Phone',
  },
  {
    platform: 'GitHub',
    url: CONTACT_DETAILS.githubUrl,
    handle: CONTACT_DETAILS.githubHandle,
    label: 'GitHub',
  },
  {
    platform: 'Telegram',
    url: CONTACT_DETAILS.telegramUrl,
    handle: CONTACT_DETAILS.telegramHandle,
    label: 'Telegram',
  },
];
