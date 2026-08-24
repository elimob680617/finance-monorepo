"use server";
import { userAgent } from "next/server";
import { headers } from "next/headers";

export const getSSRDeviceType = async () => {
  const { device } = userAgent({ headers: headers() });
  return device?.type === "mobile" ? "mobile" : "desktop";
};
