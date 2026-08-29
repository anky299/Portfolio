export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  iconName: string;
  handle: string;
}

export const socialsData: SocialLink[] = [
  {
    id: 'email',
    platform: 'Email',
    url: 'mailto:ankitgoswami2004@gmail.com',
    iconName: 'Mail',
    handle: 'ankitgoswami2004@gmail.com'
  },
  {
    id: 'github',
    platform: 'GitHub',
    url: 'https://github.com/anky299',
    iconName: 'Github',
    handle: '@anky299'
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/ankit-goswami',
    iconName: 'Linkedin',
    handle: 'in/ankit-goswami'
  },
  {
    id: 'phone',
    platform: 'Phone',
    url: 'tel:8299779264',
    iconName: 'Phone',
    handle: '+91 8299779264'
  }
];
