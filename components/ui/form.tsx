"use client";

import * as React from "react";
import {
  Controller,
  FormProvider,
  useFormContext,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { cn } from "@/lib/utils";

/* ---------------- FORM PROVIDER ---------------- */

type FormProps<TFieldValues extends FieldValues> = {
  children: React.ReactNode;
} & React.ComponentProps<typeof FormProvider>;

export function Form<TFieldValues extends FieldValues>({
  children,
  ...props
}: FormProps<TFieldValues>) {
  return <FormProvider {...props}>{children}</FormProvider>;
}

/* ---------------- FIELD CONTEXT ---------------- */

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue | null>(
  null
);

/* ---------------- FORM FIELD ---------------- */

export function FormField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>
>({ ...props }: ControllerProps<TFieldValues, TName>) {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
}

/* ---------------- USE FIELD ---------------- */

const FormItemContext = React.createContext<{ id: string } | null>(null);

export function useFormField() {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();

  if (!fieldContext) {
    throw new Error("useFormField deve ser usado dentro de <FormField>");
  }

  const fieldState = getFieldState(fieldContext.name, formState);

  return {
    id: itemContext?.id,
    name: fieldContext.name,
    ...fieldState,
  };
}

/* ---------------- ITEM ---------------- */

export function FormItem({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const id = React.useId();

  return (
    <FormItemContext.Provider value={{ id }}>
      <div className={cn("space-y-2", className)} {...props} />
    </FormItemContext.Provider>
  );
}

/* ---------------- LABEL ---------------- */

export function FormLabel({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  const { id } = useFormField();

  return (
    <label
      htmlFor={id}
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  );
}

/* ---------------- CONTROL (CORRIGIDO) ---------------- */

export function FormControl({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { id } = useFormField();

  return (
    <div className={className}>
      {React.isValidElement(props.children)
        ? React.cloneElement(props.children as React.ReactElement, {
            
          })
        : props.children}
    </div>
  );
}

/* ---------------- DESCRIPTION ---------------- */

export function FormDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  const { id } = useFormField();

  return (
    <p
      id={id}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

/* ---------------- MESSAGE ---------------- */

export function FormMessage({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  const { error } = useFormField();

  if (!error) return null;

  return (
    <p className={cn("text-sm text-red-500", className)} {...props}>
      {String(error.message)}
    </p>
  );
}