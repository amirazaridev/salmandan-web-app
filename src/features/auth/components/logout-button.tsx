"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Loading03Icon, Logout01Icon } from "@hugeicons/core-free-icons";
import { toast } from "sonner";

import { logoutAction } from "@/features/auth/actions/logout";
import { AUTH_MESSAGES } from "@/shared/constants/messages";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/components/ui/button";
import { ROUTES } from "@/shared/constants/routes";

export type LogoutButtonVariant = "sidebar" | "profile";

type VariantStyle = {
  size: "md" | "full";
  className: string;
};

const variantStyles: Record<LogoutButtonVariant, VariantStyle> = {
  sidebar: {
    size: "md",
    className:
      "border-primary-100/80 from-primary-50/60 text-primary-800 hover:from-primary-100/70 h-11 w-full gap-2 bg-linear-to-b to-white/50 hover:to-white/70",
  },
  profile: {
    size: "full",
    className:
      "text-danger hover:text-danger/80 border-danger/25 hover:border-danger/40 mt-1 h-12 gap-2 text-sm",
  },
};

type LogoutButtonProps = {
  variant?: LogoutButtonVariant;
  disabled?: boolean;
  className?: string;
};

export function LogoutButton({
  variant = "profile",
  disabled = false,
  className,
}: LogoutButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const styles = variantStyles[variant];

  async function handleLogout() {
    if (loading) return;

    setLoading(true);

    try {
      await logoutAction();
      router.replace(ROUTES.login);
      router.refresh();
    } catch {
      setLoading(false);
      toast.error(AUTH_MESSAGES.logoutFailed);
    }
  }

  return (
    <Button
      type="button"
      variant="secondary"
      size={styles.size}
      disabled={disabled || loading}
      aria-busy={loading}
      onClick={handleLogout}
      className={cn(styles.className, className)}
    >
      <HugeiconsIcon
        icon={loading ? Loading03Icon : Logout01Icon}
        className={cn("size-4.5", loading && "animate-spin")}
        strokeWidth={1.9}
      />
      <span>{loading ? "در حال خروج..." : "خروج از حساب"}</span>
    </Button>
  );
}
