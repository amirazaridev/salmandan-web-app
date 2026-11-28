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
import { useCallback } from "react";
import {
  Control,
  UseFormClearErrors,
  UseFormSetValue,
  useWatch,
} from "react-hook-form";

type Props = {
  control: Control<SignupValues>;
  setValue: UseFormSetValue<SignupValues>;
  clearErrors: UseFormClearErrors<SignupValues>;
};

function SignupDetailsStep({ control, setValue, clearErrors }: Props) {
  const gender = useWatch({ control: control, name: "gender" });
  const cancerOptions = gender
    ? (cancerTypeOptionsByGender[gender as "male" | "female"] ?? [])
    : [];

  const handleGenderChange = useCallback(
    (value: string, onChange: (value: string) => void) => {
      onChange(value);
      setValue("cancerType", "");
      clearErrors("cancerType");
    },
    [setValue, clearErrors],
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          control={control}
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
          control={control}
          name="gender"
          render={({ field }) => (
            <FormItem>
              <FormLabel>جنسیت</FormLabel>
              <Select
                value={field.value}
                onValueChange={(value) =>
                  handleGenderChange(value, field.onChange)
                }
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
        control={control}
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
        control={control}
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
