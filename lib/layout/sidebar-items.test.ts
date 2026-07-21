import { describe, expect, it } from "vitest";

import { ROUTE_AI_ORCHESTRA, ROUTE_NEW_REQUEST } from "./app-routes";
import { SIDEBAR_MORE_NAV, SIDEBAR_PRIMARY_NAV } from "./sidebar-items";

describe("SIDEBAR_PRIMARY_NAV", () => {
  it("routes 新しい依頼 to request creation, not AI Orchestra", () => {
    const newRequest = SIDEBAR_PRIMARY_NAV.find((item) => item.id === "workspace");
    expect(newRequest?.href).toBe(ROUTE_NEW_REQUEST);
    expect(SIDEBAR_PRIMARY_NAV.some((item) => item.href === ROUTE_AI_ORCHESTRA)).toBe(
      false,
    );
  });

  it("exposes AI Orchestra as an explicitly labeled More-nav item", () => {
    const orchestra = SIDEBAR_MORE_NAV.find((item) => item.id === "commander");
    expect(orchestra?.href).toBe(ROUTE_AI_ORCHESTRA);
    expect(orchestra?.label).toContain("オーケスト");
  });
});
