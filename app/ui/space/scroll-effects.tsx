'use client';

import { useCountUp } from '@/lib/hooks/use-count-up';
import { useHorizontalScroll } from '@/lib/hooks/use-horizontal-scroll';
import { useReveal } from '@/lib/hooks/use-reveal';
import { useStackCards } from '@/lib/hooks/use-stack-cards';

/** Renders nothing: it switches on the scroll behaviours (reveal, count-up, sideways cards, stacking cards). */
export function ScrollEffects() {
  useReveal();
  useCountUp();
  useHorizontalScroll();
  useStackCards();
  return null;
}
