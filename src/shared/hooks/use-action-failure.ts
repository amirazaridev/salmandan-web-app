"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { LOGIN_HREF } from "@/shared/constants/nav-items";

export type ActionFailure = {
  message: string;
  unauthorized?: boolean;
};

export function useActionFailure() {
  const router = useRouter();

  return useCallback(
    (failure: ActionFailure) => {
      if (failure.unauthorized) {
        router.replace(LOGIN_HREF);
        return;
      }

      toast.error(failure.message);
    },
    [router],
  );
}
