"use client";
import React from "react";
import { AccessibleTabs } from "./AccessibleTabs";

export function DoubleTabSection({ tabsData }) {
  const rows = [
    { items: tabsData?.top || [] },
    { items: tabsData?.bottom || [] },
  ];

  return (
    <AccessibleTabs
      rows={rows}
      details={tabsData?.details || []}
      defaultValue="2"
    />
  );
}
