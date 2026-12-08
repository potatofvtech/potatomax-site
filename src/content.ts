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

// The kinds of things PotatoMax changes, shown under "What it changes" on the home page.
// DRAFT: written from the five sample tweaks. Check every group and example matches the app.
export const CATEGORIES = [
  {
    title: "Background apps",
    desc: "Fewer programs running while you play, so your game gets more of the PC.",
    examples: ["Stop apps running in the background", "Stop apps opening when Windows starts"],
  },
  {
    title: "Game settings",
    desc: "Windows features that can get in the way of a game.",
    examples: ["Turn off background game recording", "Turn on Game Mode"],
  },
  {
    title: "Interruptions",
    desc: "Pop-ups and prompts that break your focus mid-match.",
    examples: ["Hide notifications while you play", "Turn off the Sticky Keys prompt"],
  },
  {
    title: "Visual effects",
    desc: "Animations and see-through effects that cost speed on older PCs.",
    examples: ["Turn off window animations", "Turn off transparency"],
  },
] as const;

// "Is it safe?" questions. DRAFT: every answer must be true for the real app.
// Anything in [brackets] is a fact only you know: replace it before launch.
export const FAQ = [
  {
    q: "What does PotatoMax change on my PC?",
    a: "Only Windows settings, like which apps run in the background, what opens at startup, notifications, and visual effects. It doesn't touch your games, your files, or your drivers.",
  },
  {
    q: "How do I undo a tweak?",
    a: "Switch it off in PotatoMax and that setting goes back to how it was before. You can undo one tweak or all of them, any time.",
  },
  {
    q: "Will it get me banned by anti-cheat?",
    a: "[Confirm before launch.] PotatoMax changes Windows settings and never opens, edits, or runs inside a game, so anti-cheat has nothing of ours to look at.",
  },
  {
    q: "Which versions of Windows does it work on?",
    a: "[Windows 10 and Windows 11, 64-bit.] It doesn't run on Mac or Linux.",
  },
  {
    q: "What if it isn't for me?",
    a: `Email us within ${REFUND_DAYS} days of buying and we'll refund you in full. No questions asked.`,
  },
] as const;
