export interface SocialLink {
  platform: 'Personal Email' | 'University Email' | 'GitHub' | 'LinkedIn' | 'Telegram';
  url: string;
  handle: string;
  label: string;
  isAvailable: boolean;
  isPlaceholder?: boolean;
}

export const socialLinks: SocialLink[] = [
  {
    platform: 'Personal Email',
    url: 'mailto:asliddinchoriyev0828@gmail.com',
    handle: 'asliddinchoriyev0828@gmail.com',
    label: 'Personal Email',
    isAvailable: true,
  },
  {
    platform: 'University Email',
    url: 'mailto:choriyeva@uni.coventry.ac.uk',
    handle: 'choriyeva@uni.coventry.ac.uk',
    label: 'Coventry University Email',
    isAvailable: true,
  },
  {
    platform: 'Telegram',
    url: 'https://t.me/choriyev_Asliddin',
    handle: '@choriyev_Asliddin',
    label: 'Telegram',
    isAvailable: true,
  },
  {
    platform: 'GitHub',
    url: 'https://github.com/asliddin-choriyev',
    handle: 'asliddin-choriyev',
    label: 'GitHub Profile',
    isAvailable: true,
  },
  {
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/asliddin-choriyev',
    handle: 'asliddin-choriyev',
    label: 'LinkedIn Profile',
    isAvailable: true,
  },
];
