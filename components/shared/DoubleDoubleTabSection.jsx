"use client";
import React from "react";
import { AccessibleTabs } from "./AccessibleTabs";

export function DoubleDoubleTabSection({ tabsData }) {
  const rows = [
    { items: tabsData?.top || [] },
    { items: tabsData?.bottom || [], rowClass: "w-full md:w-[33%] mx-auto" },
  ];

  return (
    <AccessibleTabs
      rows={rows}
      details={tabsData?.details || []}
      defaultValue="2"
    />
  );
}
