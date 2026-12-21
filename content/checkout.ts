/**
 * ROLLER checkout configuration — every value that belongs to the ROLLER
 * account rather than to a page, in one file.
 *
 * ROLLER is the client's booking and ecommerce platform. Its checkout widget
 * loads a script that attaches a `RollerCheckout` global, and the purchase
 * buttons on this site call that global to open ROLLER's overlay over our own
 * page. Nothing is posted anywhere by us: the overlay owns the cart, the
 * payment and the receipt, which is why Phase 1 can sell memberships with no
 * database and no API routes.
 *
 * THESE IDS COME FROM ROLLER AND ARE NOT OURS TO INVENT. A product id is the
 * id of a product in the client's ROLLER back office. If a tier is rebuilt
 * there it gets a new id, and the button silently opens the wrong overlay or
 * none at all — so when prices change, check these too.
 *
 * In Phase 2 these become Sanity fields: `checkoutUrl` on site settings, and a
 * `productId` on each pricing tier document, so the client can wire a new tier
 * without a deploy.
 */
import type { CheckoutConfig } from '@/types/content';

export const rollerCheckout: CheckoutConfig = {
  /**
   * ROLLER's widget loader. It reads `data-checkout` off its own script tag to
   * learn which store to open — see components/CheckoutScript.tsx, which is
   * what renders the tag.
   */
  scriptSrc: 'https://cdn.rollerdigital.com/scripts/widget/checkout_iframe.js',
  /**
   * The early bird store. Also the `href` every purchase button carries, so a
   * click that cannot open the overlay — script still loading, script blocked,
   * JavaScript off — lands on the real store instead of doing nothing. See
   * components/CheckoutTrigger.tsx.
   */
  checkoutUrl: 'https://ecom.roller.app/treehouseparkcity/earlybird/en-us/home',
};

/**
 * The store section the general-purpose purchase button opens, as opposed to a
 * single product. Spelled exactly as ROLLER's section is named; it is matched
 * as a string on their side, so the capitalisation is load-bearing and does
 * not follow this site's lowercase voice.
 */
export const EARLY_BIRD_SECTION = 'Early Bird Membership';

/**
 * The gift-card section.
 *
 * SINGULAR, AND NOT A TYPO. ROLLER matches this against the section name in
 * the client's Products tab, which reads 'Gift Card'. Our own page title and
 * footer link read 'Gift Cards', because that is what a visitor calls them —
 * so the two deliberately disagree and pluralising this to match the page
 * breaks the overlay.
 */
export const GIFT_CARD_SECTION = 'Gift Card';

/**
 * The membership-priced gift cards, which the homepage's 'gift a membership'
 * button opens.
 *
 * THE EXCLAMATION MARK IS PART OF THE NAME. Like the two above, this matches
 * the section's name in the client's Products tab character for character —
 * drop the '!' to match our lowercase button label and the overlay opens on
 * the store's default view instead of the gift memberships.
 */
export const GIFT_MEMBERSHIP_SECTION = 'Gift a Membership!';

/**
 * One ROLLER product per founding tier. Keyed by the tier it sells rather than
 * listed positionally, so a reordering of the cards cannot shuffle the prices
 * people are charged.
 */
export const rollerProductIds = {
  oneKid: '29704',
  twoKids: '29693',
  threePlusKids: '29698',
} as const;

/**
 * Play punch cards: one ROLLER product per size per age, keyed rather than
 * listed for the same reason as the tiers above. ROLLER names these 'Little
 * Kid (3 & Under)' and 'Big Kid (4+)'; the site labels them by age alone.
 *
 * The ids do not run in size order (35118, 35116, 35120 for the little-kid
 * cards), so check each against its product name rather than the sequence.
 */
export const rollerPunchCardIds = {
  fivePunch: { littleKid: '35118', bigKid: '35108' },
  tenPunch: { littleKid: '35116', bigKid: '35122' },
  twentyPunch: { littleKid: '35120', bigKid: '35124' },
} as const;
