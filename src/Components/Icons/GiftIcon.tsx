import * as React from "react";

const GiftIcon: React.FC<React.SVGProps<SVGElement>> = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="42"
    height="43"
    fill="none"
    viewBox="0 0 42 43"
  >
    <g
      fillRule="evenodd"
      clipRule="evenodd"
      filter="url(#filter0_ddd_1419_4148)"
      shapeRendering="crispEdges"
    >
      <path
        fill="url(#paint0_linear_1419_4148)"
        d="M11.104 18.55a.4.4 0 0 0-.4.4v5.923a3.965 3.965 0 0 0 3.961 3.96h4.937a.4.4 0 0 0 .4-.4v-9.482a.4.4 0 0 0-.4-.4z"
      ></path>
      <path
        fill="url(#paint1_linear_1419_4148)"
        d="M22.402 18.55a.4.4 0 0 0-.4.4v9.484c0 .22.179.4.4.4h4.938a3.964 3.964 0 0 0 3.96-3.96V18.95a.4.4 0 0 0-.4-.4z"
      ></path>
      <path
        fill="url(#paint2_linear_1419_4148)"
        d="M15.603 5.167c2.301 0 3.528 2.465 4.07 4h-4.07c-1.102 0-2-.898-2-2 0-1.103.898-2 2-2m10.8 0c1.104 0 2.002.897 2.002 2s-.898 2-2.002 2h-4.07c.542-1.535 1.77-4 4.07-4m3.783 4.373h-.581c.495-.665.8-1.481.8-2.373 0-2.206-1.797-4-4.002-4-2.83 0-4.486 2.122-5.4 3.998-.913-1.876-2.57-3.998-5.4-3.998-2.205 0-4 1.794-4 4 0 .892.303 1.708.799 2.373h-.728a3.03 3.03 0 0 0-3.03 3.027v1.093a3.17 3.17 0 0 0 3.171 3.16H30.33a3.03 3.03 0 0 0 3.026-3.027v-1.08a3.175 3.175 0 0 0-3.17-3.173"
      ></path>
    </g>
    <defs>
      <linearGradient
        id="paint0_linear_1419_4148"
        x1="21"
        x2="33"
        y1="3.167"
        y2="29"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#fff"></stop>
        <stop offset="1" stopColor="#fff" stopOpacity="0.48"></stop>
      </linearGradient>
      <linearGradient
        id="paint1_linear_1419_4148"
        x1="21"
        x2="33"
        y1="3.167"
        y2="29"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#fff"></stop>
        <stop offset="1" stopColor="#fff" stopOpacity="0.48"></stop>
      </linearGradient>
      <linearGradient
        id="paint2_linear_1419_4148"
        x1="21"
        x2="33"
        y1="3.167"
        y2="29"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#fff"></stop>
        <stop offset="1" stopColor="#fff" stopOpacity="0.48"></stop>
      </linearGradient>
      <filter
        id="filter0_ddd_1419_4148"
        width="40.711"
        height="41.667"
        x="0.645"
        y="1.167"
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
          result="effect1_dropShadow_1419_4148"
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
          in2="effect1_dropShadow_1419_4148"
          result="effect2_dropShadow_1419_4148"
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
          in2="effect2_dropShadow_1419_4148"
          result="effect3_dropShadow_1419_4148"
        ></feBlend>
        <feBlend
          in="SourceGraphic"
          in2="effect3_dropShadow_1419_4148"
          result="shape"
        ></feBlend>
      </filter>
    </defs>
  </svg>
);

export default GiftIcon;
