// Everything you are likely to change lives in this file.

// TODO: paste your store's checkout or download link here.
// While it is empty, the buy buttons open an email to support instead, so no button is ever dead.
export const STORE_URL = "";

// TODO: replace with your real support address.
export const SUPPORT_EMAIL = "support@example.com";

export const TAGLINE = "Tweak Windows. Undo anytime.";
export const PRICE = 12;
export const TWEAK_COUNT = 93;
export const PCS = 2;
export const REFUND_DAYS = 7;

export const HAS_STORE = STORE_URL.length > 0;
export const BUY_HREF = HAS_STORE
  ? STORE_URL
  : `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Buying PotatoMax")}`;

// Sample tweaks for the undo demo on the home page.
// TODO: swap these for real tweak names from the app.
export const SAMPLE_TWEAKS = [
  { id: "ext", name: "Show file extensions" },
  { id: "web", name: "Turn off web results in Start search" },
  { id: "lock", name: "Turn off lock screen tips" },
  { id: "thispc", name: "Open File Explorer to This PC" },
  { id: "sticky", name: "Turn off the Sticky Keys prompt" },
] as const;
