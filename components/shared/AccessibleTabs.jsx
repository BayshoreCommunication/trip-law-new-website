"use client";
import React, { useId, useRef, useState } from "react";
import Image from "next/image";
import { bitter, mulish } from "@/lib/fonts";
import CardMotion from "../motion/CardMotion";
import ServicesButton from "./ServicesButton";

function renderFormattedLabel(label, allowBreaks) {
  const text = String(label || "").replace(/<\/?p>/gi, "");
  if (!allowBreaks) {
    return text.replace(/<br\s*\/?>|<\/br>/gi, " ").trim();
  }
  const lines = text.split(/<br\s*\/?>|<\/br>/gi);
  return lines.map((line, idx) => (
    <React.Fragment key={idx}>
      {idx > 0 && <br />}
      {line.trim()}
    </React.Fragment>
  ));
}

export function AccessibleTabs({
  rows,
  details,
  defaultValue = "2",
  buttonPaddingClass = "md:p-5 p-2",
  labelTextClass = "sm:text-lg text-xs",
  allowBreaks = false,
}) {
  const baseId = useId();
  const [activeTab, setActiveTab] = useState(defaultValue);
  const tabRefs = useRef([]);

  const flatTabs = rows.flatMap((row) => row.items || []);
  const activeItem =
    details?.find((item) => item.value === activeTab) || details?.[0];

  const handleKeyDown = (event, currentIndex) => {
    if (!flatTabs.length) return;
    let nextIndex = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % flatTabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + flatTabs.length) % flatTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = flatTabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = flatTabs[nextIndex];
      setActiveTab(nextTab.value);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  let runningIndex = 0;
  const safeSlug =
    typeof activeItem?.slug === "string" ? activeItem.slug : "";
  const safeAlt = safeSlug ? safeSlug.replace(/-/g, " ") : "Immigration service";

  return (
    <div>
      <CardMotion
        whileInView={{
          opacity: 1,
          y: 0,
          transition: { duration: 1.1 },
        }}
        initial={{ opacity: 0, y: 100 }}
      >
        <div role="tablist" className="space-y-4">
          {rows.map((row, rowIdx) => (
            <div
              key={rowIdx}
              role="presentation"
              className={`p-1 rounded-full bg-[#F4F4F4] flex items-center justify-center ${
                row.rowClass || ""
              }`}
            >
              {(row.items || []).map(({ label, value }) => {
                const tabIndexInFlat = runningIndex;
                runningIndex += 1;
                const isActive = activeTab === value;
                const tabId = `${baseId}-tab-${value}`;
                const panelId = `${baseId}-panel-${value}`;

                return (
                  <button
                    key={value}
                    ref={(el) => {
                      tabRefs.current[tabIndexInFlat] = el;
                    }}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={panelId}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveTab(value)}
                    onKeyDown={(e) => handleKeyDown(e, tabIndexInFlat)}
                    className={`flex-1 ${buttonPaddingClass} text-center rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2639] ${
                      isActive
                        ? "bg-[#1B2639] text-gray-50"
                        : "text-gray-800 hover:text-black"
                    }`}
                  >
                    <span
                      className={`block py-2 ${labelTextClass} ${bitter.className}`}
                    >
                      {renderFormattedLabel(label, allowBreaks)}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </CardMotion>

      {activeItem && (
        <CardMotion
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 1.1 },
          }}
          initial={{ opacity: 0, y: 100 }}
        >
          <div
            role="tabpanel"
            id={`${baseId}-panel-${activeItem.value}`}
            aria-labelledby={`${baseId}-tab-${activeItem.value}`}
            tabIndex={0}
            className="p-0 m-0 focus:outline-none"
          >
            <div className="flex flex-col-reverse md:flex-row gap-5 items-center mt-0 md:mt-14">
              <div className="w-[100%] md:w-[75%]">
                <p
                  className={`mb-4 text-lg text-stone-950 text-center md:text-left ${mulish.className}`}
                >
                  {activeItem.content}
                </p>
                <div className="flex justify-center mt-8 md:justify-start">
                  <ServicesButton
                    title="Learn more"
                    link={safeSlug}
                    style="bg-[#1B2639] text-white"
                    radius="sm"
                  />
                </div>
              </div>

              <div className="w-[100%]">
                <div className="flex justify-center items-center mt-8 md:mt-0">
                  <Image
                    width={800}
                    height={408}
                    src={activeItem.img}
                    alt={safeAlt}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </CardMotion>
      )}
    </div>
  );
}
