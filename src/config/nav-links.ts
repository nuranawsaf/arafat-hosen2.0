import { INavLink, ITopNavLink } from '@/types';

export const navLinks: INavLink[] = [
  {
    title: 'Arafat Hosen',
    href: '/arafat',
  },
  {
    title: 'Artworks',
    href: '/artworks',
  },
  {
    title: 'Activity',
    href: '/activity',
  },
  {
    title: 'Blog',
    href: '/blog',
  },
  {
    title: 'Contact Us',
    href: '/contact',
  },
];

export const allPrograms = navLinks
  ?.find((navLink) => navLink.title === 'Programs')
  ?.children?.filter(
    (program) =>
      program.title !== 'Miscellaneous' &&
      program.title !== 'Faculty of Sciences'
  )
  .map((program) => program.children)
  .flat();
