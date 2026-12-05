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
import { CreditCardIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { ReactNode } from "react";
import type { Control, FieldValues, Path } from "react-hook-form";

type Props<T extends FieldValues> = {
  control: Control<T>;
};
export default function NationalCodeInput<T extends FieldValues>({
  control,
}: Props<T>): ReactNode {
  return (
    <FormField
      control={control}
      name={"nationalCode" as Path<T>}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="sr-only">کد ملی</FormLabel>
          <InputGroup variant="primary">
            <InputGroupAddon align="inline-start">
              <HugeiconsIcon icon={CreditCardIcon} className="size-5" />
            </InputGroupAddon>
            <FormControl>
              <InputGroupInput
                {...field}
                variant="primary"
                type="text"
                inputMode="numeric"
                autoComplete="username"
                placeholder="کد ملی"
                max={10}
              />
            </FormControl>
          </InputGroup>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
