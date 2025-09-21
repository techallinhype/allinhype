import * as React from "react";

const Copy2Icon: React.FC<React.SVGProps<SVGElement>> = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="40"
    height="43"
    fill="none"
    viewBox="0 0 40 43"
  >
    <g
      fillRule="evenodd"
      clipRule="evenodd"
      filter="url(#filter0_ddd_1419_4169)"
      shapeRendering="crispEdges"
    >
      <path
        fill="url(#paint0_linear_1419_4169)"
        d="M24.28 8.134c.22 0 .4-.18.387-.4-.165-2.645-1.97-4.4-4.588-4.4h-6.92c-2.76 0-4.6 1.933-4.6 4.8v8.92c0 2.678 1.77 4.606 4.36 4.786a.38.38 0 0 0 .4-.387v-6.506c0-3.934 2.774-6.8 6.6-6.8z"
      ></path>
      <path
        fill="url(#paint1_linear_1419_4169)"
        d="M26.846 10.151H19.92c-2.748 0-4.595 1.927-4.595 4.795v8.926c0 2.867 1.847 4.795 4.595 4.795h6.925c2.75 0 4.596-1.928 4.596-4.795v-8.926c0-2.868-1.847-4.795-4.595-4.795"
      ></path>
    </g>
    <defs>
      <linearGradient
        id="paint0_linear_1419_4169"
        x1="20"
        x2="32.327"
        y1="3.333"
        y2="28.23"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#fff"></stop>
        <stop offset="1" stopColor="#fff" stopOpacity="0.48"></stop>
      </linearGradient>
      <linearGradient
        id="paint1_linear_1419_4169"
        x1="20"
        x2="32.327"
        y1="3.333"
        y2="28.23"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#fff"></stop>
        <stop offset="1" stopColor="#fff" stopOpacity="0.48"></stop>
      </linearGradient>
      <filter
        id="filter0_ddd_1419_4169"
        width="38.882"
        height="41.334"
        x="0.559"
        y="1.333"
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
          result="effect1_dropShadow_1419_4169"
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
          in2="effect1_dropShadow_1419_4169"
          result="effect2_dropShadow_1419_4169"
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
          in2="effect2_dropShadow_1419_4169"
          result="effect3_dropShadow_1419_4169"
        ></feBlend>
        <feBlend
          in="SourceGraphic"
          in2="effect3_dropShadow_1419_4169"
          result="shape"
        ></feBlend>
      </filter>
    </defs>
  </svg>
);

export default Copy2Icon;
