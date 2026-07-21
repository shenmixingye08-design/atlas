/**
 * Canonical app routes for primary user journeys.
 *
 * ROOT CAUSE GUARD:
 * 「新しい依頼」must NEVER resolve to AI Orchestra (/commander).
 * Request creation is always /workspace.
 * AI Orchestra is only reachable from an explicit Orchestra entry or Automations.
 */

/** 依頼作成画面 — ホーム「新しい依頼」の正しい遷移先 */
export const ROUTE_NEW_REQUEST = "/workspace" as const;

/** AIオーケストラ画面 — 明示ラベルまたは自動化からのみ */
export const ROUTE_AI_ORCHESTRA = "/commander" as const;

/** 自動化（任せている仕事） */
export const ROUTE_AUTOMATIONS = "/automations" as const;

/** Post-login home */
export const ROUTE_HOME = "/projects" as const;

/** True when a path is the request-creation surface (not Orchestra). */
export function isNewRequestPath(pathname: string): boolean {
  if (!pathname) return false;
  if (pathname === ROUTE_NEW_REQUEST) return true;
  // Sub-tools under /workspace/* are not the "新しい依頼" form itself,
  // except the bare /workspace landing.
  return false;
}

/** True when a path is the AI Orchestra surface. */
export function isAiOrchestraPath(pathname: string): boolean {
  return Boolean(pathname?.startsWith(ROUTE_AI_ORCHESTRA));
}
