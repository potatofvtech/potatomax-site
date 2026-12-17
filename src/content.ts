// Everything you are likely to change lives in this file.

// Lemon Squeezy checkout (same link as the app's own store page).
// While it is empty, the buy buttons open an email to support instead, so no button is ever dead.
export const STORE_URL = "https://potatofv.lemonsqueezy.com/checkout/buy/994a1842-724f-4d59-96fb-4af09f6c56c4";

// TODO: replace with your real support address.
export const SUPPORT_EMAIL = "support@example.com";

// Draft headline: confirm before launch.
export const TAGLINE = "Make Windows lighter for gaming.";
export const PRICE = 14.99;
// From the app's code (tweaksData in app.js): 82 tweaks offered. 65 can be switched back;
// 17 are one-time cleanups that can't, because deleted files don't come back.
export const TWEAK_COUNT = 82;
export const ONE_TIME_COUNT = 17;
export const PCS = 2;
export const REFUND_DAYS = 7;

export const HAS_STORE = STORE_URL.length > 0;
export const BUY_HREF = HAS_STORE
  ? STORE_URL
  : `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Buying PotatoMax")}`;

// Sample tweaks for the undo demo on the home page.
// Names and descriptions are copied from the app (tweaksData in app.js); keep them word for word.
// Long descriptions are cut to their first sentence.
export const SAMPLE_TWEAKS = [
  { id: "startup", name: "Trim your startup list", desc: "Stops the usual suspects (OneDrive, Teams, Spotify) launching themselves when Windows starts." },
  { id: "gamemode", name: "Turn on Game Mode", desc: "Windows holds back background work while a game is running." },
  { id: "gamebar", name: "Turn off Game Bar and background recording", desc: "Stops the overlay and the always-on capture. You lose Win+G clips." },
  { id: "mouse", name: "Turn off mouse acceleration", desc: "The pointer moves the same distance no matter how fast you flick." },
  { id: "anim", name: "Turn off the animations", desc: "Menus and windows snap open instead of fading." },
] as const;

// The app's five groups, with their tweak counts and real tweak names (tweaksData in app.js).
// If tweaks are added to or removed from the app, update these counts: they must add up to TWEAK_COUNT.
export const CATEGORIES = [
  {
    title: "Performance",
    count: 21,
    desc: "Less running behind your game, so it gets more of the PC.",
    examples: ["Trim your startup list", "Stop apps pre-launching", "Switch to the High Performance power plan"],
  },
  {
    title: "Gaming",
    count: 17,
    desc: "Windows settings that change how games run and feel.",
    examples: ["Turn on Game Mode", "Turn off Game Bar and background recording", "Turn off mouse acceleration"],
  },
  {
    title: "Privacy",
    count: 19,
    desc: "Less data sent to Microsoft, and fewer services running to send it.",
    examples: ["Turn off your advertising ID", "Stop the feedback prompts", "Take Bing out of the Start menu"],
  },
  {
    title: "Network",
    count: 8,
    desc: "DNS and network settings.",
    examples: ["Encrypt your DNS lookups", "Stop joining open hotspots automatically"],
  },
  {
    title: "Cleanup",
    count: 17,
    desc: "Clear out temporary files and caches to free disk space. Most are one-time, so they can't be undone.",
    examples: ["Clear temporary files", "Clear the shader cache", "Empty the Recycle Bin"],
  },
] as const;

// "Is it safe?" questions. Every answer must stay true for the real app.
// Checked against the app's code (scanner.js, app.js) and confirmed by the owner, Dec 2026.
export const FAQ = [
  {
    q: "What does PotatoMax change on my PC?",
    a: "Windows settings: what runs in the background and at startup, plus gaming, privacy and network settings. The Cleanup tweaks delete temporary files and caches, and one empties the Recycle Bin, but only when you run them. PotatoMax doesn't install, update or remove drivers, and it never edits your games.",
  },
  {
    q: "How do I undo a tweak?",
    a: `Switch it off and that setting goes back to how it was. Undo all puts back everything at once. The ${ONE_TIME_COUNT} one-time cleanups are the exception: deleted files can't come back, so they have a Run button instead of a switch.`,
  },
  {
    q: "Will it get me banned by anti-cheat?",
    a: "PotatoMax changes Windows settings and never opens, edits, or runs inside a game, so anti-cheat has nothing of ours to look at.",
  },
  {
    q: "Which versions of Windows does it work on?",
    a: "Windows 10 and Windows 11, 64-bit. It doesn't run on Mac or Linux.",
  },
  {
    q: "What if it isn't for me?",
    a: `Email us within ${REFUND_DAYS} days of buying and we'll refund you in full. No questions asked.`,
  },
] as const;
