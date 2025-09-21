import * as React from "react";

const DiscordIcon: React.FC<React.SVGProps<SVGElement>> = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="42"
    height="40"
    fill="none"
    viewBox="0 0 42 40"
  >
    <g filter="url(#filter0_ddd_1419_4270)">
      <path
        fill="url(#paint0_linear_1419_4270)"
        fillRule="evenodd"
        d="M19.07 17.032a.4.4 0 0 0-.004-.072c-.035-.25-.048-.506-.12-.745-.27-.904-.828-1.553-1.778-1.745-.914-.183-1.655.166-2.203.908-.742 1-.67 2.492.15 3.43.882 1.007 2.315 1.034 3.228.052.477-.513.695-1.13.727-1.828m8.507-.022q.001-.032-.003-.065c-.029-.216-.04-.439-.097-.648-.24-.896-.762-1.556-1.684-1.799-.816-.215-1.531.02-2.111.627-.954 1-.959 2.709-.022 3.723.922.994 2.375.975 3.254-.05.44-.513.639-1.116.663-1.788m-.05 5.756c.223-.108.31-.423.107-.568-.148-.106-.267-.065-.545.053-4.055 1.726-8.112 1.708-12.17.012-.292-.122-.405-.17-.548-.08-.215.137-.132.47.098.582l1.332.647c.207.1.28.358.157.552-.364.575-.724 1.144-1.095 1.705-.04.059-.21.078-.298.051a20.8 20.8 0 0 1-6.083-3.076.51.51 0 0 1-.187-.331c-.421-4.648.562-8.983 2.92-13.01.9-1.538.897-1.564 2.814-2.174 1.01-.32 2.048-.54 3.071-.818.225-.06.338.007.428.21.112.252.28.483.367.743.104.31.262.382.584.336 1.76-.253 3.521-.215 5.28.017a.23.23 0 0 0 .23-.13c.164-.33.334-.66.49-.996.08-.177.18-.226.375-.189 1.65.313 3.247.793 4.776 1.486.156.072.312.201.407.343 1.809 2.701 3.029 5.638 3.523 8.86.271 1.765.303 3.539.143 5.315a.56.56 0 0 1-.215.359 20.7 20.7 0 0 1-6.025 3.04c-.106.033-.307.014-.353-.055-.37-.552-.721-1.115-1.082-1.69a.385.385 0 0 1 .159-.55z"
        clipRule="evenodd"
        shapeRendering="crispEdges"
      ></path>
    </g>
    <defs>
      <linearGradient
        id="paint0_linear_1419_4270"
        x1="21"
        x2="28.244"
        y1="6.29"
        y2="27.62"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#fff"></stop>
        <stop offset="1" stopColor="#fff" stopOpacity="0.48"></stop>
      </linearGradient>
      <filter
        id="filter0_ddd_1419_4270"
        width="41.6"
        height="35.442"
        x="0.2"
        y="4.29"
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
          result="effect1_dropShadow_1419_4270"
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
          in2="effect1_dropShadow_1419_4270"
          result="effect2_dropShadow_1419_4270"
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
          in2="effect2_dropShadow_1419_4270"
          result="effect3_dropShadow_1419_4270"
        ></feBlend>
        <feBlend
          in="SourceGraphic"
          in2="effect3_dropShadow_1419_4270"
          result="shape"
        ></feBlend>
      </filter>
    </defs>
  </svg>
);

export default DiscordIcon;
