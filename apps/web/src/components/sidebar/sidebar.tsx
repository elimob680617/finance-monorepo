"use client";

import { type Sidebar as SidebarType } from "@/interfaces/sidebar.types";

import React from "react";
import { SidebarProps } from "./sidebar.types";
import Link from "next/link";

const navItems: SidebarType[] = [
  {
    icon: "layout-grid",
    label: "Dashboard",
    subItems: [
      {
        id: 1,
        label: "نبض بازار",
        link: "/finance",
      },
      {
        id: 2,
        label: "پرتفوی من",
        link: "/finance/portfo/",
      },
    ],
  },
  {
    icon: "wallet",
    label: "Wallet",
    subItems: [
      { id: 3, label: "طلا • ETF", link: "/finance/gold-etf" },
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
    ],
  },
  { icon: "trending-up", label: "Analytics" },
  { icon: "credit-card", label: "Cards" },
  { icon: "repeat", label: "Transactions", badge: 3 },
  { icon: "pie-chart", label: "Reports" },
  { icon: "users", label: "Team" },
  { icon: "settings", label: "Settings" },
];



const Sidebar: React.FC<SidebarProps> = ({ pathname }) => {
  return (
    <aside className="hidden w-[242px] shrink-0 xl:block">
      <div className="fi-card sticky top-[110px] p-3">
        {/* Logo */}
        {/* <div className="border-dark-500/50 flex h-16 items-center justify-center border-b lg:justify-start lg:px-6">
          <div className="flex items-center gap-3">
            <div className="from-accent-purple to-accent-blue flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg shadow-purple-500/20">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 3v18h18" />
                <path d="m19 9-5 5-4-4-3 3" />
              </svg>
            </div>
            <span className="text-primary hidden text-lg font-bold tracking-tight lg:block">
              FinDashboard
            </span>
          </div>
        </div> */}

        {/* Navigation */}

        {navItems.map((item, index) => (
          <div key={`label-${index}`}>
            <div className="mb-2 mt-2 px-2 text-[12px] font-[700] text-[#6b8096]">
              {item.label}
            </div>

            {item?.subItems?.map((subItem) => {
              const isActive = pathname === subItem.link;
              console.log(isActive,subItem.link,pathname,'sdfsdf')
              return (
                <Link
                  href={`${subItem.link}`}
                  key={`menu-item-${subItem.id}`}
                  className={`group relative mb-[3px] flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#97adbf] transition-all duration-200 hover:bg-white/[0.035] ${
                    isActive
                      ? "bg-gradient-to-r from-purple-500/20 to-blue-500/10 text-purple-300 shadow-lg shadow-purple-500/5"
                      : "text-text-secondary hover:text-text-primary hover:bg-dark-500/50"
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-purple-400" />
                  )}
               

                  <div className="flex w-full items-center" key={item.label}>
                    <span className="flex-1 text-right">{subItem?.label}</span>
                    {subItem.badge && (
                      <span className="text-[11px] text-[#6f8396]">
                        {subItem?.badge}
                      </span>
                    )}
                  </div>
                  {item.badge && (
                    <span className="bg-danger/20 text-danger ml-auto hidden rounded-full px-2 py-0.5 text-[11px] text-xs font-semibold text-[#6f8396] lg:flex">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}

        {/* Upgrade Card */}
        <div className="hidden p-3 lg:block">
          <div className="rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-600/20 to-blue-600/20 p-4">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#a78bfa"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <h4 className="text-text-primary mb-1 text-sm font-semibold">
              Upgrade to Pro
            </h4>
            <p className="text-text-muted mb-3 text-xs">
              Unlock all features and premium analytics
            </p>
            <button className="w-full rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90">
              Upgrade Now
            </button>
          </div>
        </div>

        {/* User */}
        <div className="border-dark-500/50 border-t p-3">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-400 to-pink-400 text-sm font-bold text-white">
              JD
            </div>
            <div className="hidden min-w-0 lg:block">
              <p className="text-text-primary truncate text-sm font-medium">
                John Doe
              </p>
              <p className="text-text-muted truncate text-xs">
                john@findash.io
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
