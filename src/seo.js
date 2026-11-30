// Page titles and descriptions. Used by the pages at runtime (document.title / meta tags)
// AND by vite.config.js at build time to write a static dist/whats-new/index.html,
// so link previews (WhatsApp, Facebook) show the right title without running JavaScript.

export const PAGE_META = {
  home: {
    title: 'Super Star Cafe | Official Android App Download',
    description:
      'Download the official Super Star Cafe Android App. Order fresh food delivered within 10 KM in Maharashtra. Fast Delivery, Cash on Delivery, and Secure APK download.'
  },
  whatsNew: {
    title: "What's New in Super Star Cafe | App Updates",
    description:
      'See the latest features in the Super Star Cafe app: play & win discounts, live order tracking, quick location fill, offer alerts and more. Update now for free.'
  },
  notFound: {
    title: 'Page not found | Super Star Cafe',
    description: 'This page does not exist. Head back to Super Star Cafe to download the official app.'
  }
};
