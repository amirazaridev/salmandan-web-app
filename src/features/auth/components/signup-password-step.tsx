import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/ui/form";
import { PasswordInput } from "@/shared/ui/password-input";
import type { SignupValues } from "@/features/auth/schemas/signup.schema";
import type { Control } from "react-hook-form";

type Props = {
  control: Control<SignupValues>;
};


function SignupPasswordStep({ control }: Props) {
  return (
    <FormField
      control={control}
      name="password"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="sr-only">رمز عبور</FormLabel>
          <FormControl>
            <PasswordInput
              {...field}
              autoComplete="new-password"
              placeholder="رمز عبور"
            />
          </FormControl>
          <FormDescription className="text-foreground-strong/65 text-xs leading-relaxed mt-2 pe-1">
            رمز عبور باید حداقل ۸ کاراکتر باشد.
          </FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export default SignupPasswordStep;
