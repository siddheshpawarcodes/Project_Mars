/** Company-wide details. "Windomaker" is a placeholder name: change it here (and in the README) when the final name is chosen. */
export const SITE = {
  name: 'Windomaker',
  title: 'Windomaker — Launch your business',
  tagline: 'We take your business further',
  description:
    'A software studio that builds websites, web apps and custom software — and takes every client from first idea to a confident launch, then keeps them flying.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  copyright: 'Windomaker · Placeholder name',
} as const;

/** Links in the top bar. */
export const MENU = [
  { href: '#ignition', label: 'Journey' },
  { href: '#landing', label: 'Launch' },
  { href: '#contact', label: 'Contact' },
] as const;
