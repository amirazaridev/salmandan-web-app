"use client";

import {
  LockPasswordIcon,
  ViewIcon,
  ViewOffIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import * as React from "react";
import { useState } from "react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/shared/components/ui/input-group";

type PasswordInputProps = React.ComponentProps<"input"> & {
  variant?: "default" | "primary";
};

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <InputGroup variant={variant}>
        <InputGroupAddon align="inline-start">
          <HugeiconsIcon icon={LockPasswordIcon} className="size-5" />
        </InputGroupAddon>

        <InputGroupInput
          ref={ref}
          variant={variant}
          className={className}
          {...props}
          type={showPassword ? "text" : "password"}
        />

        <InputGroupAddon align="inline-end">
          <InputGroupButton
            type="button"
            aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            <HugeiconsIcon
              icon={showPassword ? ViewIcon : ViewOffIcon}
              className="size-5"
            />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    );
  },
);
PasswordInput.displayName = "PasswordInput";

export { PasswordInput };
