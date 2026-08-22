import * as React from "react";
import type { SVGProps } from "react";
const SvgBasket = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path d="M17.5 21.5H9.1c-3.1 0-5.4-1.1-4.7-5.6l.7-6C5.6 7.7 7 6.8 8.2 6.8h10.2c1.3 0 2.6.9 3.1 3.1l.8 6c.5 4-1.8 5.6-4.8 5.6M17.3 5.7c0-2.4-1.9-4.3-4.3-4.3-1.2 0-2.3.4-3.1 1.2S8.6 4.5 8.6 5.7M10.4 11.1" />
  </svg>
);
export default SvgBasket;
