"use client";

import type { Control } from "react-hook-form";
import { useWatch } from "react-hook-form";

import type { ProfileValues } from "@/features/profile/schemas/profile.schema";
import {
  cancerOptionsForGender,
  treatmentStageOptions,
} from "@/shared/constants/profile-options";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";

const fieldClassName = "space-y-1.5 px-4 py-3 sm:px-5";
const labelClassName =
  "text-subtle-foreground text-xs font-semibold sm:text-sm";

type MedicalInfoFieldsProps = {
  control: Control<ProfileValues>;
};

export function MedicalInfoFields({ control }: MedicalInfoFieldsProps) {
  const gender = useWatch({ control, name: "gender" });

  const cancerOptions = cancerOptionsForGender(gender);

  return (
    <>
      <FormField
        control={control}
        name="cancerType"
        render={({ field }) => (
          <FormItem className={fieldClassName}>
            <FormLabel className={labelClassName}>نوع سرطان</FormLabel>
            <Select value={field.value} onValueChange={field.onChange}>
              <FormControl>
                <SelectTrigger variant="primary" className="h-10 w-full">
                  <SelectValue placeholder="انتخاب نوع سرطان" />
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
          <FormItem className={fieldClassName}>
            <FormLabel className={labelClassName}>مرحله درمان</FormLabel>
            <Select value={field.value} onValueChange={field.onChange}>
              <FormControl>
                <SelectTrigger variant="primary" className="h-10 w-full">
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
    </>
  );
}
