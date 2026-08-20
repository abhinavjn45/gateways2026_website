/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EVERYTHING YOU WILL WANT TO CHANGE, IN ONE PLACE
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Gateways begins: 8 October 2026, 9:00 AM IST.
 *
 *  Keep the "+05:30" on the end. It is what makes the countdown correct for
 *  everyone: a viewer in Dubai or London sees the right number of hours until
 *  9 AM *in Bangalore*, not until 9 AM wherever they happen to be. Drop the
 *  offset and the browser silently reads it as the viewer's own timezone,
 *  which is wrong for every visitor outside India and impossible to notice
 *  from your own machine.
 */

export interface SoonItem {
  name: string;
  /** Free text at the end of the strand. Something in-progress beats "pending". */
  status: string;
}

/** Keys into the icon table in `page.tsx`. */
export type SocialIcon = "instagram" | "linkedin" | "phone";

export interface Social {
  label: string;
  href: string;
  /** Brand colour, already adjusted for this page's near-black background. */
  accent: string;
  /**
   * Which glyph to draw. Shown INSTEAD of the label on narrow screens, where
   * two text pills plus "Connect with us" cannot hold one line.
   */
  icon: SocialIcon;
}

export const CONFIG = {
  /** 
   * Set this to true to enable Maintenance Mode. 
   * It will replace the countdown/live page with a maintenance message. 
   */
  isMaintenanceMode: true,

  startsAt: "2026-10-08T09:00:00+05:30",

  /**
   * Shown under the countdown. Written out rather than derived from `startsAt`
   * so you can phrase it however you like ("8–10 October", "Oct 8", …).
   */
  dateLabel: "8 October 2026 · 9:00 AM IST",

  // ---- masthead -----------------------------------------------------------
  /** The fest's founding year, not the edition year — that is `eventYear`. */
  eyebrowLeft: "Est. 1996",
  /** ` ` is a non-breaking space: "Bangalore" must not wrap off its own dot. */
  eyebrowRight: "Bangalore · India",

  // ---- hero ---------------------------------------------------------------
  kicker: "Transmission incoming",
  /** The same band once the target passes — the signal arrived. */
  liveKicker: "Transmission received",
  eventName: "Gateways",
  /** Sits under the wordmark, so the lockup reads "Gateways 2026". */
  eventYear: "2026",

  /**
   * Split so the emphasised half can take the serif italic in amber. Keeping
   * them as two fields beats parsing markup out of one string.
   */
  teaserLead: "We are building and crafting",
  //teaserEm: "crafting",

  // ---- what is still under wraps ------------------------------------------
  soonTitle: "Coming soon",

  /**
   * One row, not two. The theme reveal is already the subject of the headline,
   * the teaser and the countdown — listing it here as well said the same thing
   * a fourth time. The website is the only thing this board still adds.
   */
  soonItems: [{ name: "Website", status: "in transit" }] as SoonItem[],

  // ---- once the countdown reaches zero ------------------------------------
  liveHeadline: "The gate is open",
  liveLead: "The theme is revealed.",
  liveEm: "Gateways",
  liveTail: "has begun.",

  /** What the screen-reader summary says once the target has passed. */
  liveSpoken: "The theme is revealed. Gateways has begun.",

  // ---- footer -------------------------------------------------------------
  /**
   * Replaces the old "Gateways 2026" line, which became a third printing of the
   * name once the year moved under the wordmark.
   */
  contactLabel: "Connect with us",

  /**
   * `accent` is each platform's brand colour ADJUSTED FOR A NEAR-BLACK
   * BACKGROUND, not the raw hex off a brand page. Instagram's own #E1306C
   * measures 4.46:1 here — just under the 4.5:1 WCAG AA floor for text this
   * size — and LinkedIn's #0A66C2 is far worse at 3.4:1. The value below is
   * LinkedIn's published DARK-MODE blue, which exists for exactly this
   * situation. Both clear 6:1 as used.
   *
   * These point at the UNIVERSITY's handles, not the fest's, because the fest
   * does not have its own yet — the same TODO the Circuit page carries.
   */
  socials: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/cucs_bangalore",
      accent: "#ff4d7d",
      icon: "instagram",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/school/christ-university-bangalore/",
      accent: "#70b5f9",
      icon: "linkedin",
    },
    {
      label: "Phone",
      href: "tel:+919214544078",
      accent: "#70b5f9",
      icon: "phone",
    },
  ] as Social[],

  /**
   * `gateways` is the fest's own crest and `crest` is the university's. Only
   * the university one is a link — it goes to christuniversity.in; the fest
   * has no site yet, which is the entire premise of this page.
   */
  logos: {
    gateways: "/logos/gateways_white.svg",
    crest: "/logos/christ_white.svg",
    favicon: "/logos/favicon.ico",
  },
  crestHref: "https://www.christuniversity.in/",
} as const;
