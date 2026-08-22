import * as React from "react";
import type { SVGProps } from "react";
const SvgLevel = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path d="M3 3v18M3 14.333h12V18a1 1 0 0 1-1 1H3z" />
    <path d="M3 9.667h17a1 1 0 0 1 1 1v2.667a1 1 0 0 1-1 1H3zM3 5h14a1 1 0 0 1 1 1v3.667H3z" />
  </svg>
);
export default SvgLevel;
