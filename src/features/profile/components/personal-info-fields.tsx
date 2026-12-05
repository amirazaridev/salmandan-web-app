"use client";

import type { Control } from "react-hook-form";

import type { ProfileValues } from "@/features/profile/schemas/profile.schema";
import { genderOptions } from "@/shared/constants/profile-options";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { Input } from "@/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Textarea } from "@/shared/components/ui/textarea";

const fieldClassName = "space-y-1.5 px-4 py-3 sm:px-5";
const labelClassName =
  "text-subtle-foreground text-xs font-semibold sm:text-sm";

type PersonalInfoFieldsProps = {
  control: Control<ProfileValues>;
  onGenderChange?: (value: string) => void;
};

export function PersonalInfoFields({
  control,
  onGenderChange,
}: PersonalInfoFieldsProps) {
  return (
    <>
      <FormField
        control={control}
        name="fullName"
        render={({ field }) => (
          <FormItem className={fieldClassName}>
            <FormLabel className={labelClassName}>نام و نام خانوادگی</FormLabel>
            <FormControl>
              <Input
                {...field}
                autoComplete="name"
                placeholder="نام و نام خانوادگی"
                className="h-10"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="age"
        render={({ field }) => (
          <FormItem className={fieldClassName}>
            <FormLabel className={labelClassName}>سن</FormLabel>
            <FormControl>
              <Input
                {...field}
                type="number"
                inputMode="numeric"
                min={1}
                max={120}
                placeholder="سن"
                className="h-10"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="gender"
        render={({ field }) => (
          <FormItem className={fieldClassName}>
            <FormLabel className={labelClassName}>جنسیت</FormLabel>
            <Select
              value={field.value}
              onValueChange={(value) => {
                field.onChange(value);
                onGenderChange?.(value);
              }}
            >
              <FormControl>
                <SelectTrigger variant="primary" className="h-10 w-full">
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

      <FormField
        control={control}
        name="phone"
        render={({ field }) => (
          <FormItem className={fieldClassName}>
            <FormLabel className={labelClassName}>شماره تماس</FormLabel>
            <FormControl>
              <Input
                {...field}
                type="tel"
                inputMode="tel"
                dir="ltr"
                autoComplete="tel"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                className="h-10 text-left"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="address"
        render={({ field }) => (
          <FormItem className={fieldClassName}>
            <FormLabel className={labelClassName}>نشانی</FormLabel>
            <FormControl>
              <Textarea
                {...field}
                maxLength={500}
                rows={3}
                placeholder="نشانی محل سکونت"
                className="min-h-20"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
}
