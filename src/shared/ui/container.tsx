import { cn } from "@/shared/lib/utils";
import { ReactNode } from "react";

export default function Container({
  children,
  className,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <div className={cn(className, "max-w-lg rounded-2xl")}>{children}</div>
  );
}
