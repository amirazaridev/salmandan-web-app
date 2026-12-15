import { Button } from "@/shared/components/ui/button";
import { IconSvgObject } from "@hugeicons/core-free-icons/types";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { ReactNode } from "react";
import { ROUTES } from "@/shared/constants/routes";

type Props = {
  path: typeof ROUTES.signup | typeof ROUTES.login;
  icon: IconSvgObject;
  text: string;
};

export default function AuthSwitch({ icon, path, text }: Props): ReactNode {
  return (
    <>
      {/* Divider */}
      <div className="mt-4 flex items-center gap-3" aria-hidden="true">
        <span className="bg-primary-200/90 h-px flex-1" />
        <span className="text-foreground-strong/55 text-sm">یا</span>
        <span className="bg-primary-200/90 h-px flex-1" />
      </div>

      <Button asChild variant="secondary" size="full" className="mt-4">
        <Link href={path}>
          <HugeiconsIcon icon={icon} size={24} strokeWidth={2} />
          {text}
        </Link>
      </Button>
    </>
  );
}
