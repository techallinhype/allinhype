import * as React from "react";

const XIcon: React.FC<React.SVGProps<SVGElement>> = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="38"
    height="42"
    fill="none"
    viewBox="0 0 38 42"
  >
    <g filter="url(#filter0_ddd_1419_4259)">
      <path
        fill="url(#paint0_linear_1419_4259)"
        d="M27.258 4.672a1 1 0 0 1 1.502 1.323l-6.796 7.717 7.548 11.127.06.096c.579.997-.136 2.276-1.316 2.276h-4.863a2.3 2.3 0 0 1-1.901-1.008L16.91 19.45l-6.935 7.878a1 1 0 0 1-1.502-1.322l7.277-8.266L8.606 7.205c-.684-1.008.04-2.372 1.258-2.372h4.861l.143.004a2.3 2.3 0 0 1 1.759 1.004l4.178 6.161zm-4.11 20.409.047.054a.3.3 0 0 0 .198.076h3.955L14.971 6.964a.3.3 0 0 0-.246-.13h-3.954z"
        shapeRendering="crispEdges"
      ></path>
    </g>
    <defs>
      <linearGradient
        id="paint0_linear_1419_4259"
        x1="19.001"
        x2="30.2"
        y1="4.333"
        y2="27.463"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#fff"></stop>
        <stop offset="1" stopColor="#fff" stopOpacity="0.48"></stop>
      </linearGradient>
      <filter
        id="filter0_ddd_1419_4259"
        width="37.551"
        height="39.334"
        x="0.225"
        y="2.333"
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dy="2"></feOffset>
        <feGaussianBlur stdDeviation="1"></feGaussianBlur>
        <feComposite in2="hardAlpha" operator="out"></feComposite>
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.16 0"></feColorMatrix>
        <feBlend
          in2="BackgroundImageFix"
          result="effect1_dropShadow_1419_4259"
        ></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dy="4"></feOffset>
        <feGaussianBlur stdDeviation="3"></feGaussianBlur>
        <feComposite in2="hardAlpha" operator="out"></feComposite>
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.16 0"></feColorMatrix>
        <feBlend
          in2="effect1_dropShadow_1419_4259"
          result="effect2_dropShadow_1419_4259"
        ></feBlend>
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        ></feColorMatrix>
        <feOffset dy="6"></feOffset>
        <feGaussianBlur stdDeviation="4"></feGaussianBlur>
        <feComposite in2="hardAlpha" operator="out"></feComposite>
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.16 0"></feColorMatrix>
        <feBlend
          in2="effect2_dropShadow_1419_4259"
          result="effect3_dropShadow_1419_4259"
        ></feBlend>
        <feBlend
          in="SourceGraphic"
          in2="effect3_dropShadow_1419_4259"
          result="shape"
        ></feBlend>
      </filter>
    </defs>
  </svg>
);

export default XIcon;
