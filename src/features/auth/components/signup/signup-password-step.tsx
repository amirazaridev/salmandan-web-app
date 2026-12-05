import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { PasswordInput } from "@/shared/components/ui/password-input";
import type { SignupValues } from "@/features/auth/schemas/signup.schema";
import type { Control } from "react-hook-form";

type Props = {
  control: Control<SignupValues>;
};

function SignupPasswordStep({ control }: Props) {
  return (
    <div className="space-y-4">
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
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="passwordConfirmation"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="sr-only">تکرار رمز عبور</FormLabel>
            <FormControl>
              <PasswordInput
                {...field}
                autoComplete="new-password"
                placeholder="تکرار رمز عبور"
              />
            </FormControl>
            <FormDescription className="text-foreground-strong/65 mt-2 pe-1 text-xs leading-relaxed">
              رمز عبور باید حداقل ۸ کاراکتر باشد و با تکرار آن یکی باشد.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}

export default SignupPasswordStep;
