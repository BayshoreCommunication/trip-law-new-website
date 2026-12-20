"use client";
import React from "react";
import { AccessibleTabs } from "./AccessibleTabs";

export function SingleTabSection({ tabsData }) {
  return (
    <AccessibleTabs
      rows={[{ items: tabsData || [] }]}
      details={tabsData || []}
      defaultValue="2"
      buttonPaddingClass="md:p-2 p-2"
      allowBreaks
    />
  );
}
