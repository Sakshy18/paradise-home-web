"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { type PropertyDetailSpec, type PropertyTabId } from "@/lib/data/property-details";

import { PropertyAgentDetailsSidebar } from "./PropertyAgentDetailsSidebar";
import { PropertyBookHomeTourTabSection } from "./PropertyBookHomeTourTabSection";
import { PropertyDescriptionsTabSection } from "./PropertyDescriptionsTabSection";
import { PropertyFeaturesTabSection } from "./PropertyFeaturesTabSection";
import { PropertyMortgageCalculatorTabSection } from "./PropertyMortgageCalculatorTabSection";

const tabs: Array<{ id: PropertyTabId; label: string }> = [
  { id: "descriptions", label: "Descriptions" },
  { id: "features", label: "Features" },
  { id: "mortgage-calculator", label: "Mortgage Calculator" },
  { id: "book-home-tour", label: "Book Home Tour" },
];

type PropertyDetailsTabsSectionProps = {
  property: PropertyDetailSpec;
};

export function PropertyDetailsTabsSection({ property }: PropertyDetailsTabsSectionProps) {
  const [activeTab, setActiveTab] = useState<PropertyTabId>("descriptions");

  return (
    <section className="grid items-start gap-8 lg:grid-cols-[minmax(0,816px)_minmax(0,344px)] lg:gap-12">
      <div>
        <div className="mb-6 flex flex-wrap items-center gap-6 border-b border-paradise-gray-200">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`border-b pb-3 text-[14px] font-light leading-[1.4] tracking-[-0.02em] transition-colors duration-200 ${
                  isActive
                    ? "border-paradise-dark text-paradise-dark"
                    : "border-transparent text-paradise-gray-700 hover:text-paradise-dark"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "descriptions" ? (
            <motion.div
              key="descriptions"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              <PropertyDescriptionsTabSection property={property} />
            </motion.div>
          ) : null}
          {activeTab === "features" ? (
            <motion.div
              key="features"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              <PropertyFeaturesTabSection />
            </motion.div>
          ) : null}
          {activeTab === "mortgage-calculator" ? (
            <motion.div
              key="mortgage"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              <PropertyMortgageCalculatorTabSection />
            </motion.div>
          ) : null}
          {activeTab === "book-home-tour" ? (
            <motion.div
              key="book-home-tour"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              <PropertyBookHomeTourTabSection />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <PropertyAgentDetailsSidebar property={property} />
    </section>
  );
}
