import type { BadgeStyle, BandColor, DropInSectionBlock, PriceBadge } from '@/types/content';
import { CtaLink } from '@/components/CtaLink';
import { PortableText } from '@/components/PortableText';
import { SectionTitleBar } from '@/components/SectionTitleBar';
import { CONTENT_INSET } from '@/components/layout';
import { DecorationLayer } from '@/components/doodles/DecorationLayer';

/**
 * Ring and label colour per badge. Literal class names because Tailwind only
 * emits what it can see in the source.
 *
 * Both read `labelColor`. The outlined badge has one colour, where the filled
 * version had two — see the note on Badge.
 */
const RING: Record<BandColor, string> = {
  pine: 'border-pine text-pine',
  mint: 'border-mint text-mint',
  tangerine: 'border-tangerine text-tangerine',
  flamingo: 'border-flamingo text-flamingo',
  seafoam: 'border-seafoam text-seafoam',
  sunshine: 'border-sunshine text-sunshine',
  lime: 'border-lime text-lime',
  tomato: 'border-tomato text-tomato',
  sky: 'border-sky text-sky',
  ocean: 'border-ocean text-ocean',
};

/**
 * Fill and text colour per badge, for the filled style — the inverse of RING.
 *
 * Text takes the fill's --color-on-* pairing, which holds at any size (see
 * ARCHITECTURE.md -> Color rule) — with ONE EXCEPTION, ocean, below.
 *
 * OCEAN IS WHITE, AND THE TYPE SIZE IS WHAT MAKES THAT LEGAL. Its token pairing
 * is ink (4.88:1), but the client wanted all three punch cards in white, and
 * white on ocean is 3.56:1: a pass against WCAG's 3:1 large-text bar and a
 * fail against the 4.5:1 normal text needs. It clears only because everything
 * a filled circle shows is large — the script label floors at 28px
 * (--text-script-badge) and the price at 24px (--text-h2). Shrink either below
 * 24px and the ocean circle fails. That is also why a filled circle does not
 * render `note`, which is 15px; see Badge.
 *
 * Tangerine (4.67:1) and pine (6.66:1) are white by their own tokens and pass
 * at any size. The membership tier cards make the same white-on-ocean
 * trade for their prices, under the same size rule.
 *
 * The border matches the fill, so a filled circle is exactly the size of an
 * outlined one and the two styles line up if they ever share a row.
 */
const FILL: Record<BandColor, string> = {
  pine: 'border-pine bg-pine text-on-pine',
  mint: 'border-mint bg-mint text-on-mint',
  tangerine: 'border-tangerine bg-tangerine text-on-tangerine',
  flamingo: 'border-flamingo bg-flamingo text-on-flamingo',
  seafoam: 'border-seafoam bg-seafoam text-on-seafoam',
  sunshine: 'border-sunshine bg-sunshine text-on-sunshine',
  lime: 'border-lime bg-lime text-on-lime',
  tomato: 'border-tomato bg-tomato text-on-tomato',
  sky: 'border-sky bg-sky text-on-sky',
  // White, not text-on-ocean: legal only while the text stays large. See above.
  ocean: 'border-ocean bg-ocean text-white',
};

/**
 * One price badge: an outlined circle holding the label, its qualifier and the
 * price.
 *
 * Outlined rather than filled, and that change pays for itself twice. The
 * filled version put white on a brand colour, which passed only because the
 * label and price were both large enough for WCAG's 3:1 bar — the size was
 * doing the work, and shrinking either would have broken it. On linen there is
 * no such constraint: ink is 16.78:1 and ink-soft 8.58:1 at any size. It also
 * frees the qualifier to come inside the circle, since it no longer has to
 * escape a pale fill to stay readable.
 *
 * ONE COLOUR, NOT TWO. The filled badge had `labelColor` and `priceColor` for
 * its two halves. A ring has one edge, so `priceColor` is no longer rendered
 * by this component — see the note on PriceBadge.
 *
 * The label keeps the badge's colour: it is script, which floors at 28px, so
 * the 3:1 large-text bar applies and the three colours in use clear it on
 * linen (pine 6.42:1, ocean 3.44:1, tangerine 4.50:1). The ring clears the
 * same 3:1 that 1.4.11 asks of a meaningful graphic.
 *
 * aspect-square with centred content, so circles stay circles and a longer
 * price does not stretch one out of line with its neighbours.
 *
 * FILLED is the inverse, so punch cards read as a sibling of the drop-in
 * prices rather than a copy of them: same circle, same type, the colour
 * moved from the ring to the ground. Every line of text then takes the
 * fill's colour pairing — see FILL — instead of ink and ink-soft.
 *
 * A filled circle never shows `note`. The note is 15px, and at that size
 * white on ocean fails (3.56:1 against 4.5:1). Everything else in the circle is
 * large text, which is the only reason the ocean fill passes at all.
 */
function Badge({ badge, variant }: { badge: PriceBadge; variant: BadgeStyle }) {
  const filled = variant === 'filled';

  // A label with an authored line break ('5\npunches') is a two-line block,
  // and gets set like one: --leading-display rather than --leading-heading so
  // the two lines hold together as a single label, and a little extra room
  // underneath so the price below reads as separate from it. Single-line
  // labels — every drop-in badge — keep the original spacing.
  const stacked = badge.label.includes('\n');

  return (
    <div
      className={`mx-auto flex aspect-square w-full max-w-52 flex-col items-center justify-center gap-1 rounded-full border-4 px-6 text-center sm:max-w-64 ${
        filled ? FILL[badge.labelColor] : RING[badge.labelColor]
      }`}
    >
      {/* --text-script-badge, not the subsection size: at 43px the longer
          labels run to the curve inside a 256px circle. Still at the 28px
          script floor on mobile.

          whitespace-pre-line so a newline authored in the label is a line
          break: the punch cards set '5\npunches' so all three circles break in
          the same place whatever their width. Labels without one ('little
          kid') wrap exactly as before. */}
      <p
        className={`whitespace-pre-line font-script text-[length:var(--text-script-badge)] ${
          stacked ? 'mb-2 leading-[var(--leading-display)]' : 'leading-[var(--leading-heading)]'
        }`}
      >
        {badge.label}
      </p>

      {badge.note && !filled ? (
        <p className="font-sans text-[length:var(--text-ui)] leading-[1.35] text-ink-soft">
          {badge.note}
        </p>
      ) : null}

      <p
        className={`font-sans text-[length:var(--text-h2)] leading-[var(--leading-heading)] ${
          filled ? '' : 'text-ink'
        }`}
      >
        {badge.price}
      </p>
    </div>
  );
}

/**
 * A priced product section — drop-in play and play punch cards — in the same
 * order as the membership section, so the three read as one pattern:
 *
 *   title bar
 *   the copy, then an optional row of section-level buttons
 *   the price circles, each with its own buy buttons
 *   the fine print
 *
 * The copy used to come after the circles. Putting it first matches the
 * memberships' "what this is, what to do about it, what it costs" order, and
 * means the prices are the last thing read before the next section.
 *
 * Spacing follows MembershipSection step for step: --spacing-block under the
 * title bar, --spacing-gutter between the copy and its buttons,
 * --spacing-section above the prices, --spacing-gutter above the fine print.
 */
export function DropInSection({
  title,
  titleBandColor,
  titleAlign = 'left',
  badgeStyle = 'outline',
  badges,
  body,
  cta,
  secondaryCta,
  footnote,
  decorations,
  anchorId,
}: DropInSectionBlock) {
  return (
    <section id={anchorId} data-reveal
      className="relative my-[var(--spacing-section)]">
      <DecorationLayer decorations={decorations} />
      <SectionTitleBar title={title} color={titleBandColor} align={titleAlign} />

      <div className={`container-page ${CONTENT_INSET} mt-[var(--spacing-block)]`}>
        {/* Same wrapper and type as the membership intro: the prose measure,
            centred, with space-y doing the spacing because the portable text
            renderer sets no margins of its own. */}
        <div className="measure mx-auto space-y-[var(--spacing-gutter)] text-center">
          <PortableText
            blocks={body}
            className="font-serif text-[length:var(--text-lead)] text-ink"
          />

          {/* The section's own buttons, as opposed to each product's. Both
              optional; with neither there is no row, not an empty one. */}
          {cta || secondaryCta ? (
            <p>
              <span className="inline-flex flex-wrap items-center justify-center gap-[var(--spacing-gutter)]">
                {cta ? <CtaLink link={cta} /> : null}
                {secondaryCta ? <CtaLink link={secondaryCta} /> : null}
              </span>
            </p>
          ) : null}
        </div>

        {/* auto-fit, not a breakpoint: the label is script, which floors at 28px
            (ARCHITECTURE.md -> Typography roles), so a circle under ~13rem clips
            its own text. Fixing a column count at `sm` did exactly that between
            640 and ~1000px. This never produces a circle too small for its
            label — 1 across on a phone, 2 on a tablet, 3 once there is room. */}
        <div className="mt-[var(--spacing-section)] grid gap-[var(--spacing-block)] grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]">
          {/* The button sits under the circle, on linen, not inside it — the
              same arrangement as the membership tier cards, and for the same
              reason: the outline button's 6.38:1 is measured against linen.
              Without ctas the wrapper is just the circle.

              Buttons stack at the circle's own width rather than sitting side
              by side: two pills do not fit across a 13rem cell. */}
          {badges.map((badge) => (
            <div key={badge._key} className="flex flex-col items-center gap-3">
              <Badge badge={badge} variant={badgeStyle} />
              {badge.ctas && badge.ctas.length > 0 ? (
                <div className="flex w-full max-w-52 flex-col gap-3 sm:max-w-64">
                  {badge.ctas.map((link) => (
                    <CtaLink key={link.checkout?.triggerId ?? link.label} link={link} className="w-full" />
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>

        {/* The fine print under the prices, where the membership section puts
            its billing footnote. */}
        {footnote ? (
          <p className="measure mx-auto mt-[var(--spacing-gutter)] text-center font-sans text-[length:var(--text-ui)] text-ink-soft">
            {footnote}
          </p>
        ) : null}
      </div>
    </section>
  );
}
