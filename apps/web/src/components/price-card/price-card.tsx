"use client";

import React from "react";
import { PriceCardProps } from "./price-card.types";
import { formatPriceFa } from "@/utils/formatCurrency";

const PriceCard: React.FC<PriceCardProps> = ({
  id,
  label,
  changePercent,
  price,
  priceHigh,
  priceLow,
  direction,
}) => {
  return (
    <>
      <div
        key={`price-${id}`}
        className="rounded-lg border border-gray-800 bg-gray-800 p-3 transition-shadow hover:shadow-sm"
      >
        <div className="mb-1.5 flex items-center justify-between">
          <div className="text-sm font-semibold text-gray-300">{label}</div>
          {changePercent !== 0 && (
            <span
              className={`${direction === "high" ? "bg-[#dcfce7] text-[#16a34a]" : "bg-[#fee2e2] text-[#dc2626]"} inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-bold`}
              dir="ltr"
            >
              {direction === "high" ? " + " : " - "}
              {changePercent}
            </span>
          )}
        </div>

        <div
          className="mt-1 text-[15px] text-lg font-[800] tabular-nums text-gray-100"
          dir="ltr"
        >
          {formatPriceFa(price)}
        </div>

        <div className="mt-1.5 flex justify-between text-[10px] text-gray-400">
          <span>بیشترین: {formatPriceFa(priceHigh)}</span>
          <span>کمترین: {formatPriceFa(priceLow)}</span>
        </div>
      </div>
    </>
  );
};

export default PriceCard;
