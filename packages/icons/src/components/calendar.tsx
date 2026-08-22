import * as React from "react";
import type { SVGProps } from "react";
const SvgCalendar = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path d="M13.57 17.5h2.68M14.91 17.5v-5l-1.46 1.32M21 9H3M8 2.88v2.24M16 2.88v2.24" />
    <path d="M18 21H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3" />
    <path d="M8.25 13.46c.159-.55.645-.96 1.246-.96.728 0 1.319.59 1.319 1.319 0 .652-.529 1.181-1.181 1.181.652 0 1.181.529 1.181 1.181 0 .728-.59 1.319-1.319 1.319-.601 0-1.087-.41-1.246-.96" />
  </svg>
);
export default SvgCalendar;
