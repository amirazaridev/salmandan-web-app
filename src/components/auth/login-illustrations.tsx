import * as React from "react";
import { cn } from "cn";

type IllustrationProps = React.ComponentProps<"svg">;

/** Glass shield with an elderly couple inside, framed by a soft orbit. */
function ShieldIllustration({ className, ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 212"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-auto", className)}
      {...props}
    >
      <defs>
        <linearGradient
          id="shield-fill"
          gradientUnits="userSpaceOnUse"
          x1="100"
          y1="6"
          x2="100"
          y2="204"
        >
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="45%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1e40af" />
        </linearGradient>
        <linearGradient
          id="shield-edge"
          gradientUnits="userSpaceOnUse"
          x1="100"
          y1="6"
          x2="100"
          y2="204"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.4" />
        </linearGradient>
        <filter id="shield-glow" x="-30%" y="-20%" width="160%" height="150%">
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="14"
            floodColor="#3b82f6"
            floodOpacity="0.35"
          />
        </filter>
      </defs>

      {/* orbit behind the shield */}
      <g filter="url(#shield-glow)">
        <ellipse
          cx="100"
          cy="122"
          rx="97"
          ry="52"
          transform="rotate(-10 100 122)"
          stroke="#ffffff"
          strokeOpacity="0.75"
          strokeWidth="5"
        />
        <ellipse
          cx="100"
          cy="118"
          rx="88"
          ry="45"
          transform="rotate(-10 100 118)"
          stroke="#ffffff"
          strokeOpacity="0.3"
          strokeWidth="10"
        />
      </g>

      {/* shield body */}
      <path
        d="M100 6 184 36v76c0 46-36 80-84 92-48-12-84-46-84-92V36L100 6Z"
        fill="url(#shield-fill)"
        stroke="url(#shield-edge)"
        strokeWidth="4"
        strokeLinejoin="round"
        filter="url(#shield-glow)"
      />
      {/* glassy highlight */}
      <path
        d="M100 18 172 44v66c0 38-29 68-72 80V18Z"
        fill="#ffffff"
        fillOpacity="0.12"
      />
      <path
        d="M100 18 40 40v70c0 30 20 54 60 68V18Z"
        fill="#93c5fd"
        fillOpacity="0.25"
      />

      {/* elderly man */}
      <g fill="#ffffff" fillOpacity="0.96">
        <circle cx="82" cy="86" r="10.5" />
        <path d="M82 99c-9 0-16 7-17 16l-3 45c0 4 3 7 7 7h26c4 0 7-3 7-7l-3-45c-1-9-8-16-17-16Z" />
      </g>
      {/* walking stick */}
      <path
        d="M67 124v36"
        stroke="#ffffff"
        strokeOpacity="0.95"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M67 124c0-5 8-5 8 0"
        stroke="#ffffff"
        strokeOpacity="0.95"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* elderly woman */}
      <g fill="#ffffff" fillOpacity="0.96">
        <circle cx="121" cy="95" r="9.5" />
        <path d="M121 107c-8 0-14 6-15 14l-5 41c-1 4 3 7 7 7h26c4 0 8-3 7-7l-5-41c-1-8-7-14-15-14Z" />
      </g>
      {/* walking stick */}
      <path
        d="M138 134v34"
        stroke="#ffffff"
        strokeOpacity="0.95"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M138 134c0-5 8-5 8 0"
        stroke="#ffffff"
        strokeOpacity="0.95"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/** Soft heart with an ECG heartbeat line. */
function HeartbeatIllustration({ className, ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-auto", className)}
      {...props}
    >
      <path
        d="M60 100C30 78 10 60 10 38 10 22 22 12 36 12c10 0 18 5 24 14 6-9 14-14 24-14 14 0 26 10 26 26 0 22-20 40-50 62Z"
        fill="#93c5fd"
        fillOpacity="0.6"
      />
      <polyline
        points="20,55 42,55 50,38 61,73 69,49 75,55 99,55"
        stroke="#ffffff"
        strokeOpacity="0.95"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export { ShieldIllustration, HeartbeatIllustration };
