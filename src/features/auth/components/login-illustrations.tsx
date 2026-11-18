import * as React from "react";
import { cn } from "@/shared/lib/utils";

type IllustrationProps = React.ComponentProps<"svg">;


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
        fill="#60a5fa"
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

export  {HeartbeatIllustration} ;
