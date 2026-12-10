import { z } from 'zod';

/** One storytelling chapter: Ignition, Liftoff, Orbit, Landing, Mission control. */
export interface Chapter {
  num: string;
  label: string;
  /** Headline text before the highlighted word(s). */
  title: string;
  /** Highlighted (orange) part of the headline. */
  accent: string;
  /** Optional text after the highlighted part. */
  after: string;
  lead: string;
  chips: string[];
  /** Which side the text sits on (the visual takes the other side). */
  side: 'left' | 'right' | null;
}

export interface Capability {
  /** Used to look up the drawing in `capabilityArt`. */
  id: string;
  num: string;
  tag: string;
  title: string;
  text: string;
  chips: string[];
}

export interface Project {
  /** Used to look up the mock-up in `projectArt`. */
  id: string;
  tag: string;
  name: string;
  text: string;
  stats: { value: string; label: string }[];
}

export interface Stat {
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
}

export interface Service {
  title: string;
  text: string;
}

export interface Gauge {
  label: string;
  /** 0–100 */
  value: number;
}

/** Validation rules for the contact form. Shared by the server action and the form UI. */
export const ContactSchema = z.object({
  name: z.string().trim().min(2, 'Please tell us your name.').max(80, 'That name is a little long.'),
  email: z.string().trim().email('Please enter a valid email address.').max(120),
  message: z
    .string()
    .trim()
    .min(10, 'Tell us a little more (at least 10 characters).')
    .max(4000, 'Please keep your message under 4,000 characters.'),
});

export type ContactInput = z.infer<typeof ContactSchema>;

export type ContactState =
  | { status: 'idle' }
  | { status: 'success'; message: string }
  | {
      status: 'error';
      message: string;
      fieldErrors?: Partial<Record<keyof ContactInput, string>>;
      /** What the visitor typed, so the form can keep it (React clears uncontrolled fields after an action). */
      values?: Partial<Record<keyof ContactInput, string>>;
    };
