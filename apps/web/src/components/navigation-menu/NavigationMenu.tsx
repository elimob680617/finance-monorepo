"use client";

import Sidebar from "@/components/sidebar/sidebar";
import Tabs from "@/components/tabs/tabs";
import { Tab } from "@/interfaces/tab.type";
import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";

const navItems: Tab[] = [
  {
    id: 1,
    label: "نبض بازار",
    link: "/finance",
  },
  {
    id: 2,
    label: "پرتفوی من",
    link: "/finance/portfo",
  },
  {
    id: 3,
    label: "طلا • ETF",
    link: "/finance/gold-etf",
  },
  {
    id: 4,
    label: "نقره",
    link: "/finance/silver",
  },
  {
    id: 5,
    label: "ارز / FX",
    link: "/finance/currency",
  },
];

const NavigationMenu = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  console.log(pathname, "pathNAme")

  return (
    <div className="mx-auto w-full">
      <div className="sticky top-[97px] z-40 border-b border-gray-700 backdrop-blur-xl lg:top-[105px]">
        <div className="flex flex-wrap items-center gap-2 px-4 py-2 text-[12.6px] lg:px-6">
          {/* Tab */}
          <Tabs pathname={pathname} navItems={navItems} />

          <div className="mr-2 hidden text-[11px] text-[#6b8096] xl:block">
            Market Open • 09:47:12 IRST • WS
            <span className="text-emerald-400">• Live</span>• Latency 84ms
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1440px] gap-5 px-4 py-5 lg:px-6">
        {/* Sidebar */}
        <Sidebar pathname={pathname} />
        {/* Main Content */}
        {children}
      </div>

      {/* Mobile Navigation Bar */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[#1d3046] bg-[#0b1320]/95 backdrop-blur-xl lg:hidden">
        <div className="flex justify-around px-2 py-2 text-[11px] text-[#8aa0b6]">
          {navItems.map((navItem) => {
            const isActive = pathname === navItem.link;
            return (
              <Link
                href={`${navItem.link}`}
                key={`nav-${navItem.id}`}
                className={`${isActive ? "nav-active text-sky-300" : ""} flex flex-col items-center gap-1 rounded-xl px-3 py-1`}
              >
                {navItem.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default NavigationMenu;
