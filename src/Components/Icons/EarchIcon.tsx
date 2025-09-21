import * as React from "react";

const EarthIcon: React.FC<React.SVGProps<SVGElement>> = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="42"
    height="43"
    fill="none"
    viewBox="0 0 42 43"
  >
    <g filter="url(#filter0_ddd_1419_4153)">
      <path
        fill="url(#paint0_linear_1419_4153)"
        fillRule="evenodd"
        d="M31.31 17.843c-3.546-.894-5.052-5.267-.852-6.36.96 2.026 1.266 4.133.853 6.36m-5.64 2.84c-.8 1.293-1.946 2.36-2.093 3.986-.213.814-.426 1.774-1.493 1.747-1.76-.253-.72-2.653-1.76-3.707-.813-.88-1.067-1.933-.933-3.12-.04-1.586-1.534-1.986-2.707-2.653-2.227-1.067-3.6-3.053-4.88-5.067-.453-1.786 2.187-3.506 3.387-4.546 2.453-2.4 2.533 1.12 4.04-.294.306-2.48 3.88.12 2.773 1.574-1.68.853.227 1.52-.8 2.386-1.88.174-1.973 1.227-.973 2.64.346 1.32-1.067.534-1.547.107-.693-.133-3.2.44-2.293 1.453.733.84 1.933.507 2.72 1.16.32.334.533.827.906 1.094 2.134.586 6.454-.667 5.654 3.24m8.188-5.84c-.4-4.72-3.414-8.827-7.72-10.694-2.96-1.28-6.214-1.453-9.76-.133-1.467.547-2.84 1.347-4 2.387-2.68 2.386-4.134 5.52-4.28 9.28-.08 2.253.453 4.52 1.56 6.48 1.946 3.413 4.8 5.546 8.44 6.4.666.16 1.36.213 2.04.306.053.014.093.014.133.027h1.467c.16-.013.32-.04.48-.053 1.96-.227 3.893-.787 5.546-1.854 3.04-1.933 4.987-4.626 5.814-8.08.32-1.333.4-2.693.28-4.066"
        clipRule="evenodd"
        shapeRendering="crispEdges"
      ></path>
    </g>
    <defs>
      <linearGradient
        id="paint0_linear_1419_4153"
        x1="21"
        x2="32.753"
        y1="3.104"
        y2="29.415"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#fff"></stop>
        <stop offset="1" stopColor="#fff" stopOpacity="0.48"></stop>
      </linearGradient>
      <filter
        id="filter0_ddd_1419_4153"
        width="41.821"
        height="41.792"
        x="0.09"
        y="1.104"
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
          result="effect1_dropShadow_1419_4153"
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
          in2="effect1_dropShadow_1419_4153"
          result="effect2_dropShadow_1419_4153"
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
          in2="effect2_dropShadow_1419_4153"
          result="effect3_dropShadow_1419_4153"
        ></feBlend>
        <feBlend
          in="SourceGraphic"
          in2="effect3_dropShadow_1419_4153"
          result="shape"
        ></feBlend>
      </filter>
    </defs>
  </svg>
);

export default EarthIcon;
