"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { ROUTES } from "@/shared/constants/routes";

export type ActionFailure = {
  message: string;
  unauthorized?: boolean;
};

export function useActionFailure() {
  const router = useRouter();

  return useCallback(
    (failure: ActionFailure) => {
      if (failure.unauthorized) {
        router.replace(ROUTES.login);
        return;
      }

      toast.error(failure.message);
    },
    [router],
  );
}
