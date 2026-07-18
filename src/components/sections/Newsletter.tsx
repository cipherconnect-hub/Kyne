"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/brand-input";
import { Button } from "@/components/ui/brand-button";

const schema = z.object({ email: z.string().email("Please enter a valid email") });
type FormValues = z.infer<typeof schema>;

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p className="text-forest font-medium text-sm">
        You&apos;re on the list. We&apos;ll be in touch with the next private market update.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
      <div className="flex-1">
        <Input
          type="email"
          placeholder="your@email.com"
          {...register("email")}
          className="h-11"
        />
        {errors.email && <p className="text-error text-xs mt-1">{errors.email.message}</p>}
      </div>
      <Button type="submit" size="lg" disabled={isSubmitting} className="shrink-0">
        {isSubmitting ? "..." : "Subscribe"}
      </Button>
    </form>
  );
}
