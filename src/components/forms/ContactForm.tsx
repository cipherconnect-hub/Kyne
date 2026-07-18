"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/brand-input";
import { Textarea } from "@/components/ui/brand-textarea";
import { Label } from "@/components/ui/brand-label";
import { Button } from "@/components/ui/brand-button";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  inquiryType: z.string().min(1, "Please select an inquiry type"),
  message: z.string().min(10, "Please provide a brief message"),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { inquiryType: "buying" },
  });

  const onSubmit = async (data: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Form submitted", data);
    router.push("/thank-you");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" {...register("name")} placeholder="Jane Doe" />
          {errors.name && <p className="text-error text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" type="email" {...register("email")} placeholder="jane@example.com" />
          {errors.email && <p className="text-error text-xs mt-1">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="phone">Phone Number (Optional)</Label>
          <Input id="phone" type="tel" {...register("phone")} placeholder="+1 (555) 000-0000" />
        </div>
        <div>
          <Label htmlFor="inquiryType">How can we help?</Label>
          <select
            id="inquiryType"
            {...register("inquiryType")}
            className="flex h-12 w-full rounded-[var(--radius-md)] border border-stone-light bg-transparent px-4 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:border-forest focus-visible:ring-1 focus-visible:ring-forest"
          >
            <option value="buying">Looking to Buy</option>
            <option value="selling">Looking to Sell</option>
            <option value="investment">Investment Advisory</option>
            <option value="other">Other Inquiry</option>
          </select>
          {errors.inquiryType && (
            <p className="text-error text-xs mt-1">{errors.inquiryType.message}</p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          {...register("message")}
          placeholder="Tell us a bit about your timeline and goals..."
          className="min-h-[120px]"
        />
        {errors.message && <p className="text-error text-xs mt-1">{errors.message.message}</p>}
      </div>

      <Button type="submit" size="lg" className="w-full md:w-auto" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
