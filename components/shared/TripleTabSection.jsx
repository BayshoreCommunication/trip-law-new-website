"use client";
import React from "react";
import { AccessibleTabs } from "./AccessibleTabs";

export function TripleTabSection({ tabsData }) {
  const group = tabsData?.[0] || {};
  const rows = [group.top, group.middle, group.bottom]
    .filter(Boolean)
    .map((items) => ({ items, rowClass: "w-full mx-auto" }));

  return (
    <AccessibleTabs
      rows={rows}
      details={group.details || []}
      defaultValue="1"
      labelTextClass="sm:text-lg text-sm"
    />
  );
}
