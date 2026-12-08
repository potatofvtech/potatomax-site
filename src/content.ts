// Everything you are likely to change lives in this file.

// TODO: paste your store's checkout or download link here.
// While it is empty, the buy buttons open an email to support instead, so no button is ever dead.
export const STORE_URL = "";

// TODO: replace with your real support address.
export const SUPPORT_EMAIL = "support@example.com";

// Draft headline: confirm before launch.
export const TAGLINE = "Make Windows lighter for gaming.";
export const PRICE = 12;
export const TWEAK_COUNT = 93;
export const PCS = 2;
export const REFUND_DAYS = 7;

export const HAS_STORE = STORE_URL.length > 0;
export const BUY_HREF = HAS_STORE
  ? STORE_URL
  : `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Buying PotatoMax")}`;

// Sample tweaks for the undo demo on the home page.
// TODO: check each name and description matches a real tweak in the app, word for word.
export const SAMPLE_TWEAKS = [
  { id: "bg", name: "Stop apps running in the background", desc: "Apps you aren't using stay closed until you open them." },
  { id: "startup", name: "Stop apps opening when Windows starts", desc: "Only the apps you pick start when you sign in." },
  { id: "dvr", name: "Turn off background game recording", desc: "Game Bar stops recording your gameplay all the time." },
  { id: "notif", name: "Hide notifications while you play", desc: "Pop-ups wait until you leave the game." },
  { id: "sticky", name: "Turn off the Sticky Keys prompt", desc: "Pressing Shift five times no longer opens a box mid-match." },
] as const;
