import Image from "next/image";
import { CONFIG, type SocialIcon } from "@/lib/config";
import { Announcer } from "@/components/announcer";
import { ClockProvider } from "@/components/clock";
import { Countdown } from "@/components/countdown";
import { Gate } from "@/components/gate";
import { Portal } from "@/components/portal";
import { StarCursor } from "@/components/star-cursor";
import { Starfield } from "@/components/starfield";
import s from "./cosmic.module.css";

/**
 * A SERVER component. Everything except three pieces — the clock, the swap it
 * drives, and the starfield — is rendered on the server and present in the
 * HTML. Both halves of the `Gate` are built here and passed down as props, so
 * the "we're live" copy is server-rendered too even though it is not on screen
 * yet.
 *
 * The whole entrance is CSS keyframes, so it needs no JavaScript at all. With
 * scripting off the page is the finished layout with a stopped countdown —
 * a degraded number, not a blank page.
 */

/**
 * The two crests, one in each top corner, with their line of small caps
 * beneath. Only the university's is a link; the fest's is decorative, because
 * the `<h1>` two rows down already says "Gateways" and a screen reader should
 * not hear it twice.
 */
function Masthead() {
  return (
    <header className={s.masthead}>
      <span className={s.brand}>
        {/* `sizes` is not optional here. Without it next/image assumes the
            image may fill the viewport and ships the 1254px original — 800KB
            for a mark that is never wider than ~84 CSS px. With it, the
            srcset picks a variant a couple of orders of magnitude smaller. */}
        <a href="/" className={s.crestLink}>
          <Image
            className={s.brandMark}
            src={CONFIG.logos.gateways}
            alt="Gateways"
            width={1254}
            height={1254}
            sizes="120px"
            priority
          />
        </a>
        <span className={s.eyebrow}>{CONFIG.eyebrowLeft}</span>
      </span>

      <span className={`${s.brand} ${s.brandRight}`}>
        <a href={CONFIG.crestHref} target="_blank" rel="noopener noreferrer" className={s.crestLink}>
          <Image
            className={s.brandCrest}
            src={CONFIG.logos.crest}
            alt="CHRIST (Deemed to be University)"
            width={1795}
            height={608}
            sizes="200px"
            priority
          />
        </a>
        <span className={`${s.eyebrow} ${s.eyebrowRight}`}>{CONFIG.eyebrowRight}</span>
      </span>
    </header>
  );
}

/**
 * The asteroid stream: rubble travelling the helix from the name to the state.
 *
 * Real elements rather than a scrolling background image, because a background
 * can only slide sideways — every dot would keep its own y for ever and nothing
 * would ever travel along the curve. See the long note above `.soonStream`.
 *
 * `ROCK_SIZES` has SIX entries and that is load-bearing: the drift loops after
 * one wavelength, which is six rocks, so the size pattern has to repeat on the
 * same period or the reset is visible. Sizes are listed rather than generated
 * so the rubble looks handful-of-gravel instead of metronomic — and so the
 * server and client agree, which `Math.random()` would not.
 */
const ROCK_SIZES = [1, 0.78, 1.18, 0.86, 1.06, 0.72];
const ROCK_COUNT = 54;

function AsteroidStream() {
  return (
    <span className={s.soonStream} aria-hidden="true">
      <span className={s.rockField}>
        {Array.from({ length: ROCK_COUNT }, (_, i) => (
          <span
            key={i}
            className={s.rock}
            style={{
              ["--i" as string]: i,
              ["--s" as string]: ROCK_SIZES[i % ROCK_SIZES.length],
            }}
          />
        ))}
      </span>
    </span>
  );
}

/**
 * The status board: what has not shipped yet.
 *
 * Same information architecture as the Circuit page's "coming soon" card — a
 * name, a state and an indeterminate indicator — rebuilt in this page's
 * language. The indicator is a stream of asteroids corkscrewing from the name
 * toward the state: something on its way, which is what the rest of the page is
 * about. It replaces three separate things that used to do this job between
 * them — leader dots, a pulsing mote and a sweep bar.
 *
 * Only ever rendered inside the countdown panel. Once the gate is open there is
 * nothing left to be coming.
 */
function ComingSoon() {
  return (
    <section className={s.soon} aria-labelledby="soon-title">
      <h2 className={s.soonTitle} id="soon-title">
        <span className={s.soonRule} aria-hidden="true" />
        {CONFIG.soonTitle}
        <span className={s.soonRule} aria-hidden="true" />
      </h2>

      <ul className={s.soonList}>
        {CONFIG.soonItems.map((item) => (
          <li className={s.soonRow} key={item.name}>
            <span className={s.soonName}>{item.name}</span>
            <AsteroidStream />
            <span className={s.soonState}>{item.status}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * The two brand glyphs, drawn as hairline strokes rather than the usual solid
 * badges so they sit in the same weight as everything else on the page. They
 * inherit `currentColor`, so the one `--brand` custom property still colours the
 * label, the border, the glyph, the hover tint and the focus ring together.
 */
const SOCIAL_ICONS: Record<SocialIcon, React.ReactNode> = {
  instagram: (
    <>
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.1" cy="6.9" r="1.15" fill="currentColor" stroke="none" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="4.2" />
      <path d="M7.6 10.6v6.5" />
      <circle cx="7.6" cy="7.7" r="1.05" fill="currentColor" stroke="none" />
      <path d="M11.7 17.1v-6.5m0 2.6c0-1.7 1.3-2.7 2.9-2.7s2.2 1.2 2.2 2.9v3.8" />
    </>
  ),
  phone: (
    <>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </>
  ),
};

/**
 * Footer: a label, a dotted run with a pulse travelling ALONG it toward the
 * links, and the links themselves. The pulse is the animation the theme-reveal
 * row used to carry, moved somewhere it does more work — the dots march forward
 * and a brighter sweep overtakes them, so the eye is led from "connect with us"
 * to the thing it is asking you to click.
 *
 * Every link carries BOTH its glyph and its word at every width; CSS decides
 * which one is on screen. That is deliberate — swapping them in JS would mean a
 * breakpoint guess during the server render and a visible correction after
 * hydration, and the word is never removed from the accessibility tree, so the
 * icon-only phone layout still announces "Instagram" rather than "link".
 */
function Connect() {
  return (
    <footer className={s.footer}>
      <span className={s.footLabel}>{CONFIG.contactLabel}</span>
      <span className={s.footTrail} aria-hidden="true" />
      <nav className={s.footLinks} aria-label="Social links">
        {CONFIG.socials.map((sn) => (
          <a
            key={sn.label}
            className={s.footLink}
            href={sn.href}
            // Fed to the stylesheet as a custom property so one rule covers the
            // label, the border, the hover tint and the focus ring.
            style={{ ["--brand" as string]: sn.accent }}
            // `noopener` is not optional on a `_blank` link: without it the
            // opened page gets a handle on this one via `window.opener`.
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className={s.footIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {SOCIAL_ICONS[sn.icon]}
            </svg>
            <span className={s.footLinkText}>{sn.label}</span>
          </a>
        ))}
      </nav>
    </footer>
  );
}

/**
 * The band above the hero. Its own row rather than the first item in the
 * centred stack: inside the stack it sat across the turning rings, and there is
 * no ring-free band anywhere in the portal's upper half to move it to — see the
 * note on `.portal` in the stylesheet.
 */
function Kicker({ text }: { text: string }) {
  return (
    <p className={s.kicker}>
      <span className={s.kickerRule} aria-hidden="true" />
      {text}
      <span className={s.kickerRule} aria-hidden="true" />
    </p>
  );
}

/** The countdown state: portal turning, numerals ticking, date underneath. */
function Stage() {
  return (
    <section className={s.hero}>
      <Portal />
      {/* One heading, two lines: a screen reader hears "Gateways 2026", which
          is the fest's actual name. */}
      <h1 className={s.wordmark}>
        {CONFIG.eventName}
        <span className={s.wordmarkYear}>{CONFIG.eventYear}</span>
      </h1>
      <p className={s.teaser}>
        {CONFIG.teaserLead} {/*<em>{CONFIG.teaserEm}</em>*/}
      </p>

      <Countdown />

      <p className={s.date}>{CONFIG.dateLabel}</p>

      <ComingSoon />
    </section>
  );
}

/** Swapped in the moment the target passes. */
function Live() {
  return (
    <section className={s.hero}>
      <Portal open />
      {/* No year here: the live headline is a sentence, not the lockup. */}
      <h1 className={s.wordmark}>{CONFIG.liveHeadline}</h1>
      <p className={s.teaser}>
        {CONFIG.liveLead} <em>{CONFIG.liveEm}</em> {CONFIG.liveTail}
      </p>
    </section>
  );
}

/** Displayed when CONFIG.isMaintenanceMode is true. */
function Maintenance() {
  return (
    <section className={s.hero}>
      <Portal />
      <h1 className={s.maintenanceTitle}>We'll be right back.</h1>
      <p className={s.teaser}>
        We are making some improvements to the experience.
        <br />
        The portal will reopen shortly.
      </p>
    </section>
  );
}

export default function Page() {
  return (
    <ClockProvider>
      {/* Decorative layers. Kept out of the document flow and out of the
          accessibility tree. */}
      <Starfield />
      <div className={s.grain} aria-hidden="true" />
      <div className={s.vignette} aria-hidden="true" />
      <StarCursor />

      <main className={s.shell}>
        <Masthead />

        {CONFIG.isMaintenanceMode ? (
          <>
            <Kicker text="System update" />
            <Maintenance />
          </>
        ) : (
          <>
            {/* Its own row, and gated too — "incoming" is a lie once it has
                arrived. Both Gates read the same clock, so they can never disagree
                about which state the page is in. */}
            <Gate stage={<Kicker text={CONFIG.kicker} />} live={<Kicker text={CONFIG.liveKicker} />} />

            <Gate stage={<Stage />} live={<Live />} />

            {/* Outside the Gate on purpose — see the note in `announcer.tsx`. */}
            <Announcer />
          </>
        )}

        <Connect />
      </main>
    </ClockProvider>
  );
}
