import * as React from "react";
import type { SVGProps } from "react";
const SvgEnrollment = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path d="M3 15h4.382c.379 0 .725.214.894.553l.447.894c.17.339.516.553.895.553h4.764a1 1 0 0 0 .894-.553l.447-.894c.17-.339.516-.553.895-.553H21" />
    <path d="M17 3h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2M11.99 12V3" />
    <path d="M15.591 6.591 12 3 8.409 6.591" />
  </svg>
);
export default SvgEnrollment;
