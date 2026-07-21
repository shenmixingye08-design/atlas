import { ui } from "@/lib/i18n";

import {
  ROUTE_AI_ORCHESTRA,
  ROUTE_AUTOMATIONS,
  ROUTE_HOME,
  ROUTE_NEW_REQUEST,
} from "./app-routes";
import type { AtlasNavPage } from "./nav-types";

export type SidebarNavItem = {
  id: AtlasNavPage;
  href: string;
  label: string;
  icon: string;
};

export type SidebarNavGroup = {
  /** Optional subsection label inside 「その他」 (e.g. 連携・投稿). */
  label?: string;
  items: SidebarNavItem[];
};

/**
 * Primary sidebar destinations — always visible in the main list.
 *
 * ROOT CAUSE FIX:
 * 「新しい依頼」 previously pointed at /commander (AI Orchestra).
 * It must point at ROUTE_NEW_REQUEST (/workspace) — the request form.
 * AI Orchestra is a separate labeled entry under 「その他」.
 */
export const SIDEBAR_PRIMARY_NAV: SidebarNavItem[] = [
  { id: "projects", href: ROUTE_HOME, label: ui.nav.home, icon: "🏠" },
  { id: "workspace", href: ROUTE_NEW_REQUEST, label: ui.nav.newRequest, icon: "📝" },
  { id: "history", href: "/history", label: ui.nav.history, icon: "📋" },
  { id: "automations", href: ROUTE_AUTOMATIONS, label: ui.nav.automation, icon: "🤖" },
  { id: "settings", href: "/settings", label: ui.nav.settings, icon: "⚙️" },
];

/**
 * Social / channel integrations under 「その他」.
 * Add one entry per real route — do not add placeholder links.
 */
export const SIDEBAR_CHANNEL_NAV: SidebarNavItem[] = [
  { id: "x-autopost", href: "/workspace/x", label: ui.nav.xAutopost, icon: "𝕏" },
];

/** Secondary routes grouped under 「その他」. */
export const SIDEBAR_MORE_NAV: SidebarNavItem[] = [
  // Explicit Orchestra entry — never reuse the 「新しい依頼」 label.
  { id: "commander", href: ROUTE_AI_ORCHESTRA, label: ui.nav.commander, icon: "◈" },
  { id: "work-memory", href: "/learned-jobs", label: ui.nav.workMemory, icon: "📚" },
  { id: "learning", href: "/settings/learning", label: ui.nav.analysis, icon: "📊" },
  { id: "billing", href: "/settings/billing", label: ui.nav.billingCredits, icon: "💳" },
  { id: "contact", href: "/contact", label: ui.nav.contact, icon: "✉️" },
  { id: "help", href: "/capabilities", label: ui.nav.help, icon: "❓" },
];

/** Extensible 「その他」 section — channels first, then secondary routes. */
export const SIDEBAR_MORE_GROUPS: SidebarNavGroup[] = [
  { label: ui.nav.integrationsPost, items: SIDEBAR_CHANNEL_NAV },
  { items: SIDEBAR_MORE_NAV },
];
