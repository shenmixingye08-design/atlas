import { describe, expect, it } from "vitest";

import { SIDEBAR_PRIMARY_NAV } from "./sidebar-items";
import {
  ROUTE_AI_ORCHESTRA,
  ROUTE_NEW_REQUEST,
  isAiOrchestraPath,
  isNewRequestPath,
} from "./app-routes";

describe("app routes — 新しい依頼 vs AIオーケストラ", () => {
  it("keeps request creation and orchestra on distinct URLs", () => {
    expect(ROUTE_NEW_REQUEST).toBe("/workspace");
    expect(ROUTE_AI_ORCHESTRA).toBe("/commander");
    expect(ROUTE_NEW_REQUEST).not.toBe(ROUTE_AI_ORCHESTRA);
  });

  it("routes sidebar 新しい依頼 to request creation, never orchestra", () => {
    const item = SIDEBAR_PRIMARY_NAV.find((nav) => nav.label.includes("新しい依頼") || nav.id === "workspace");
    expect(item?.href).toBe(ROUTE_NEW_REQUEST);
    expect(item?.href).not.toBe(ROUTE_AI_ORCHESTRA);
    expect(
      SIDEBAR_PRIMARY_NAV.some(
        (nav) => nav.label.includes("新しい依頼") && nav.href === ROUTE_AI_ORCHESTRA,
      ),
    ).toBe(false);
  });

  it("classifies paths correctly", () => {
    expect(isNewRequestPath("/workspace")).toBe(true);
    expect(isNewRequestPath("/commander")).toBe(false);
    expect(isAiOrchestraPath("/commander")).toBe(true);
    expect(isAiOrchestraPath("/workspace")).toBe(false);
  });
});
