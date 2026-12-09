// Central site settings. Edit here, rebuild, and every page updates.

export const SITE = {
  name: 'TechDeskLab',
  url: 'https://techdesklab.com',
  tagline: 'Home office gear, thoughtfully chosen.',
  description:
    'Independent buying guides for monitors, chairs, desks, keyboards and the small things that make remote work better.',

  /**
   * Set to true only after your Amazon Associates account is active and the
   * guides contain real tracking links. It switches on the required
   * "As an Amazon Associate I earn from qualifying purchases" statement.
   */
  affiliateLive: false,

  /** Amazon Associates tracking ID, appended to product links as ?tag=. */
  associateTag: 'mrmzone08-20',

  /** Public contact address. Leave empty until the mailbox exists. */
  contactEmail: '',
} as const;

export const TEAM = {
  name: 'TechDeskLab team',
  bio: 'Our guides compare manufacturer specifications, product documentation and long-term owner feedback, and say plainly what each type of product is not good at. TechDeskLab is run by founder and editor Muktadi Reza Munna.',
} as const;

export const AUTHOR = {
  name: 'Muktadi Reza Munna',
  role: 'Founder and editor',
  bio: 'Muktadi Reza Munna is the founder and editor of TechDeskLab. He runs the site and looks after its guides, which compare manufacturer specifications, product documentation and long-term owner feedback for people who want a practical, comfortable workspace without the hype.',
} as const;

export type CategorySlug =
  | 'monitors'
  | 'chairs-and-desks'
  | 'keyboards-and-mice'
  | 'accessories'
  | 'setup-guides';

export interface Category {
  slug: CategorySlug;
  name: string;
  blurb: string;
  icon: 'monitor' | 'chair' | 'keyboard' | 'headphones' | 'layout';
  intro: string;
  lookFor: string[];
}

export const CATEGORIES: Category[] = [
  {
    slug: 'monitors',
    name: 'Monitors',
    blurb: 'More space. A clearer picture.',
    icon: 'monitor',
    intro:
      'Your screen is the part of your setup you look at all day, so it is worth getting right. These guides explain resolution, panel type, size, connections and desk fit in plain language, so you can match a monitor to your work instead of to a spec sheet.',
    lookFor: [
      'A size and resolution that keep text sharp at your sitting distance',
      'Height and tilt adjustment, or a VESA mount for a monitor arm',
      'The right ports for your laptop, including USB-C power if you want one cable',
    ],
  },
  {
    slug: 'chairs-and-desks',
    name: 'Chairs & Desks',
    blurb: 'Comfort for the long run.',
    icon: 'chair',
    intro:
      'A chair and desk that fit your body do more for a long workday than any gadget. These guides cover the adjustments that matter, how to check fit, and what to ask about warranty, stability and returns before you order.',
    lookFor: [
      'Seat height and depth that let your feet rest flat and your knees stay free',
      'A desk deep enough for your screen and wide enough for your arms',
      'A clear return window, because comfort is personal',
    ],
  },
  {
    slug: 'keyboards-and-mice',
    name: 'Keyboards & Mice',
    blurb: 'Find your everyday essentials.',
    icon: 'keyboard',
    intro:
      'You touch your keyboard and mouse more than anything else you own. Here we explain layouts, switch feel, connection types and shapes, so the tools under your hands suit the way you actually work.',
    lookFor: [
      'A layout that keeps your mouse close and your wrists relaxed',
      'Connection options that match your devices and your desk',
      'Noise and feel that suit shared rooms and long typing sessions',
    ],
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    blurb: 'The little things that help.',
    icon: 'headphones',
    intro:
      'Lighting, laptop stands, docks and webcams are the small upgrades that quietly change how your day feels. These guides help you pick the ones that solve a real problem and skip the ones that do not.',
    lookFor: [
      'Compatibility with your laptop before anything else',
      'Stable, simple designs over feature lists',
      'Upgrades that fix a specific problem such as glare, clutter or poor video',
    ],
  },
  {
    slug: 'setup-guides',
    name: 'Setup Guides',
    blurb: 'Bring it all together.',
    icon: 'layout',
    intro:
      'Good gear still needs a good layout. These guides walk through desk height, screen distance, lighting and cable routing, and show how to improve a workspace one step at a time.',
    lookFor: [
      'Screen at a comfortable distance with the top near eye level',
      'Light that does not glare on your screen or sit behind you on calls',
      'A layout you can maintain, with everyday items within reach',
    ],
  },
];

export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export const NAV_LINKS = [
  ...CATEGORIES.map((c) => ({ href: `/category/${c.slug}`, label: c.name })),
];
