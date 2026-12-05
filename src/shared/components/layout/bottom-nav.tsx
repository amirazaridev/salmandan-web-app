"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn, isNavItemActive } from "@/shared/lib/utils";
import { navItems } from "@/shared/constants/nav-items";

export function BottomNav() {
  const pathname = usePathname();

  const activeIndex = navItems.findIndex((item) =>
    isNavItemActive(item.href, pathname),
  );
  const currentIndex = activeIndex === -1 ? 2 : activeIndex;

  return (
    <nav
      aria-label="منوی اصلی"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-lg px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <div className="to-primary-100/55 pointer-events-auto rounded-[2rem] border border-white/70 bg-linear-to-b from-white/80 via-white/65 p-2 shadow-lg backdrop-blur-2xl backdrop-saturate-150">
        <div className="relative grid grid-cols-5 items-start">
          <span
            aria-hidden="true"
            className="to-primary-500/75 from-primary-700/90 absolute top-0 size-12 rounded-full border border-white/80 bg-linear-to-b shadow-md"
            style={{
              right: `calc(${currentIndex} * 20% + 10%)`,
              transform: "translateX(50%)",
              transition: "right 480ms cubic-bezier(0.34, 1.56, 0.64, 1)",
              willChange: "right",
            }}
          />

          {navItems.map((item, index) => {
            const isActive = index === currentIndex;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className="group focus-visible:ring-primary-400/70 relative z-10 flex touch-manipulation flex-col items-center gap-1 rounded-2xl py-1 outline-none select-none focus-visible:ring-2"
              >
                <span className="flex size-11 items-center justify-center">
                  <HugeiconsIcon
                    icon={item.icon}
                    strokeWidth={isActive ? 2.5 : 1.7}
                    className={cn(
                      "size-5.5 transition-colors duration-400 group-active:scale-110",
                      isActive ? "text-primary-50" : "text-primary-700/55",
                    )}
                  />
                </span>
                <span
                  className={cn(
                    "text-xs leading-none font-semibold transition-colors duration-300",
                    isActive ? "text-primary-800" : "text-primary-700/60",
                  )}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
