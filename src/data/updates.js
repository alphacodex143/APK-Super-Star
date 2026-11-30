/*
 * ===================================================================
 *  WHAT'S NEW — app release notes shown on /whats-new
 * ===================================================================
 *
 *  To announce an update, add ONE new object at the top of this array.
 *  Customer-facing changes only. Never include owner/delivery/admin features.
 *
 *  Fields:
 *    version     "1.2.0"  — must match the app version. If it matches the
 *                           version in public/apk/manifest.json it is tagged "Latest".
 *    date        "YYYY-MM-DD"
 *    title       short headline
 *    summary     one or two friendly sentences
 *    highlights  [{ icon: "🎮", title: "...", description: "..." }]
 *    fixes       ["short line", ...]   (optional — leave out if none)
 *
 *  Write short, simple, friendly English. No technical words.
 *  Link to one release directly with:  /whats-new?v=1.2.0
 * ===================================================================
 */

export const releases = [
  // DRAFT — review before publishing: confirm these features shipped in this version.
  {
    version: '1.0.0',
    date: '2026-07-30',
    title: 'Play, track & save — a fresh new Super Star Cafe app',
    summary:
      'Our biggest update yet! Play a fun game while you wait for your food, follow your order live, and never miss an offer.',
    highlights: [
      {
        icon: '🎮',
        title: 'Play & Win: Super Star Dash',
        description:
          'Waiting for your food? Play our new game while your order is on the way and win a discount. Play by tapping the screen, or use your voice!'
      },
      {
        icon: '🛵',
        title: 'Live order tracking',
        description:
          'See where your order is with a live delivery timer. Changed your mind? You can cancel your order easily from the app.'
      },
      {
        icon: '📍',
        title: '"Use My Location"',
        description:
          'Fill in your address with one tap. We deliver to you anywhere within 10 km of the cafe.'
      },
      {
        icon: '🔔',
        title: 'Offer & order alerts',
        description:
          'Get a notification when there is a new offer, and when your order status changes.'
      },
      {
        icon: '✨',
        title: 'Fresh new home screen',
        description:
          'A brand new home screen with promo cards for the best deals, and a cleaner menu so you find your favourite food faster.'
      }
    ],
    fixes: ['Smaller app size — quicker to download and install']
  }
];
