import * as React from "react";
import type { SVGProps } from "react";
const SvgDot = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <circle cx={3.578} cy={3.288} r={2.749} fill="currentColor" />
  </svg>
);
export default SvgDot;
