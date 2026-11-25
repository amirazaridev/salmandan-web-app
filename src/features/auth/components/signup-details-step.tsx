"use client";

import type { SignupValues } from "@/features/auth/schemas/signup.schema";
import {
  cancerTypeOptionsByGender,
  genderOptions,
  treatmentStageOptions,
} from "@/shared/constants/profile-options";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/ui/form";
import { InputGroup, InputGroupInput } from "@/shared/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { useWatch, type UseFormReturn } from "react-hook-form";

type Props = {
  form: UseFormReturn<SignupValues>;
};

function SignupDetailsStep({ form }: Props) {
  const gender = useWatch({ control: form.control, name: "gender" });
  const cancerOptions =
    gender === "female"
      ? cancerTypeOptionsByGender.female
      : gender === "male"
        ? cancerTypeOptionsByGender.male
        : [];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          control={form.control}
          name="age"
          render={({ field }) => (
            <FormItem>
              <FormLabel>سن</FormLabel>
              <InputGroup variant="primary">
                <FormControl>
                  <InputGroupInput
                    {...field}
                    variant="primary"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={120}
                    placeholder="سن"
                  />
                </FormControl>
              </InputGroup>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="gender"
          render={({ field }) => (
            <FormItem>
              <FormLabel>جنسیت</FormLabel>
              <Select
                value={field.value}
                onValueChange={(value) => {
                  field.onChange(value);
                  form.setValue("cancerType", "");
                  form.clearErrors("cancerType");
                }}
              >
                <FormControl>
                  <SelectTrigger variant="primary">
                    <SelectValue placeholder="انتخاب جنسیت" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {genderOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="cancerType"
        render={({ field }) => (
          <FormItem>
            <FormLabel>نوع سرطان</FormLabel>
            <Select
              value={field.value}
              onValueChange={field.onChange}
              disabled={!gender}
            >
              <FormControl>
                <SelectTrigger variant="primary">
                  <SelectValue
                    placeholder={
                      gender ? "انتخاب نوع سرطان" : "ابتدا جنسیت را انتخاب کنید"
                    }
                  />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {cancerOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="treatmentStage"
        render={({ field }) => (
          <FormItem>
            <FormLabel>مرحله درمان</FormLabel>
            <Select value={field.value} onValueChange={field.onChange}>
              <FormControl>
                <SelectTrigger variant="primary">
                  <SelectValue placeholder="انتخاب مرحله درمان" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {treatmentStageOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}

export default SignupDetailsStep;
