"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { UserIcon } from "@hugeicons/core-free-icons";
import type { Control } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared/components/ui/input-group";
import type { SignupValues } from "@/features/auth/schemas/signup.schema";
import NationalCodeInput from "../shared/national-code-input";

interface SignupBasicInfoStepProps {
  control: Control<SignupValues>;
}

function SignupBasicInfoStep({ control }: SignupBasicInfoStepProps) {
  return (
    <>
      <NationalCodeInput control={control} />

      <FormField
        control={control}
        name="fullName"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="sr-only">نام و نام خانوادگی</FormLabel>
            <InputGroup variant="primary">
              <InputGroupAddon align="inline-start">
                <HugeiconsIcon icon={UserIcon} className="size-5" />
              </InputGroupAddon>
              <FormControl>
                <InputGroupInput
                  {...field}
                  variant="primary"
                  type="text"
                  autoComplete="name"
                  placeholder="نام و نام خانوادگی"
                />
              </FormControl>
            </InputGroup>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
}

export default SignupBasicInfoStep;
