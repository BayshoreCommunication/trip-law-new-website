"use client";
import React, { useState } from "react";
import Image from "next/image";
import { bitter, mulish } from "@/lib/fonts";
import CardMotion from "../motion/CardMotion";
import ServicesButton from "./ServicesButton";

export function DoubleDoubleTabSection({ tabsData }) {
  const [activeTab, setActiveTab] = useState("2");
  const activeItem =
    tabsData?.details?.find((item) => item.value === activeTab) ||
    tabsData?.details?.[0];

  const renderRow = (items, extraClass = "") => (
    <div
      className={`p-1 rounded-full bg-[#F4F4F4] flex items-center justify-center ${extraClass}`}
    >
      {items?.map(({ label, value }) => {
        const isActive = activeTab === value;
        return (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setActiveTab(value)}
            className={`flex-1 md:p-5 p-2 text-center rounded-full transition-colors duration-300 ${
              isActive
                ? "bg-[#1B2639] text-gray-50"
                : "text-gray-800 hover:text-black"
            }`}
          >
            <span
              className={`block py-2 sm:text-lg text-xs ${bitter.className}`}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );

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
        <div role="tablist">
          {renderRow(tabsData?.top)}
          {renderRow(tabsData?.bottom, "mt-4 w-[100%] md:w-[33%] mx-auto")}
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
          <div role="tabpanel" className="p-0 m-0">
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
                    link={activeItem.slug}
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
                    alt={activeItem.slug.replace(/-/g, " ")}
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
