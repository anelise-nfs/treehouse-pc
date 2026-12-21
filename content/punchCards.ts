import type { BandColor, Link, PriceBadge } from '@/types/content';
import { rollerCheckout, rollerPunchCardIds } from './checkout';

/**
 * The two ages every punch card is sold at. ROLLER sells each as its own
 * product, so each gets its own price and its own button. The labels match
 * ROLLER's product names ('Little Kid (3 & Under)', 'Big Kid (4+)') minus the
 * 'little kid' / 'big kid' part, which the drop-in circles define further down
 * the page.
 */
const AGES = {
  littleKid: { slug: 'little-kid', label: '3 & under', spoken: 'age 3 and under' },
  bigKid: { slug: 'big-kid', label: 'ages 4+', spoken: 'ages 4 and up' },
} as const;

type Age = keyof typeof AGES;

/**
 * One punch card's purchase button for one age: opens ROLLER's overlay on that
 * exact product. A factory for the same reason as `joinNow` in
 * content/pricing.ts — the product id is the one thing that must never be
 * pasted onto the wrong price.
 *
 * Outline, matching the tier cards' 'join now': the ring directly above is
 * already the card's colour, and six filled buttons under three of them would
 * out-shout the prices.
 */
function buyPunchCard(punches: number, age: Age, productId: string): Link {
  const { slug, label, spoken } = AGES[age];
  return {
    label: `buy ${label}`,
    kind: 'checkout',
    href: rollerCheckout.checkoutUrl,
    checkout: {
      productId,
      triggerId: `checkout-punch-card-${punches}-${slug}`,
      ariaLabel: `Buy a ${punches}-punch play card, ${spoken}`,
    },
    variant: 'outline-ocean',
  };
}

/**
 * One punch-card size: a circle with both prices on one line ('$125 / $150'),
 * and a button for each under it.
 *
 * No age note in the circle: the two buttons directly below name the ages in
 * the same order as the prices, which the client judged clear enough. The
 * price and the buttons are built from the same `ages` array so that order
 * cannot drift between them.
 */
function punchCard(
  punches: number,
  color: BandColor,
  ids: { littleKid: string; bigKid: string },
  prices: { littleKid: string; bigKid: string },
): PriceBadge {
  const ages: Age[] = ['littleKid', 'bigKid'];
  return {
    _key: `${punches}-punch`,
    // Newline, not a space: the circle renders it as a line break, so the
    // number always sits above 'punches' and the three circles match. A
    // screen reader reads it as '5 punches'.
    label: `${punches}\npunches`,
    labelColor: color,
    price: ages.map((age) => prices[age]).join(' / '),
    ctas: ages.map((age) => buyPunchCard(punches, age, ids[age])),
  };
}

/**
 * Play punch cards, rendered as the same outlined price circles as drop-in
 * play.
 *
 * Fill colours are tangerine, pine and ocean. The homepage draws these as
 * filled circles with white text in all three: tangerine 4.67:1 and pine
 * 6.66:1 pass at any size; ocean 3.56:1 passes only because the label (28px+)
 * and price (24px+) are large text. Do not add a `note` here — the filled
 * circle will not render it, since 15px white on ocean would fail. See FILL in
 * components/blocks/DropInSection.tsx.
 *
 * `note` is left off until the terms (expiry, sharing between kids) are
 * confirmed; a marketing page is not where to invent them.
 */
export const punchCardBadges: PriceBadge[] = [
  punchCard(5, 'tangerine', rollerPunchCardIds.fivePunch, { littleKid: '$125', bigKid: '$150' }),
  punchCard(10, 'pine', rollerPunchCardIds.tenPunch, { littleKid: '$230', bigKid: '$280' }),
  punchCard(20, 'ocean', rollerPunchCardIds.twentyPunch, { littleKid: '$400', bigKid: '$500' }),
];
