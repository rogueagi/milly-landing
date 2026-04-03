"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const schema = z.object({ email: z.string().email() });
type FormData = z.infer<typeof schema>;

type FormState = "idle" | "submitting" | "success" | "error";

export function NewsletterForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setFormState("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email }),
      });

      const result = await response.json();

      if (response.ok) {
        setFormState("success");
      } else {
        setFormState("error");
        setErrorMessage(result.message || "Something went wrong.");
      }
    } catch {
      setFormState("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  if (formState === "success") {
    return (
      <div className="flex items-center gap-2 text-milly-cream">
        <svg
          className="size-5 text-green-400"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 12.75l6 6 9-13.5"
          />
        </svg>
        <span>You're on the list!</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col sm:flex-row gap-3 w-full"
    >
      <Input
        type="email"
        placeholder="your@email.com"
        className="bg-milly-carbon/50 border-milly-cream/20 text-milly-cream placeholder:text-milly-cream/50 h-12"
        {...register("email")}
      />
      <Button
        type="submit"
        disabled={formState === "submitting"}
        className="bg-milly-red text-milly-cream hover:bg-milly-red/90 h-12 px-6 font-semibold"
      >
        {formState === "submitting" ? (
          <span className="inline-block size-4 border-2 border-milly-cream/30 border-t-milly-cream rounded-full animate-spin" />
        ) : (
          "Notify Me"
        )}
      </Button>
      {formState === "error" && (
        <p className="text-red-400 text-sm mt-1 sm:mt-0">{errorMessage}</p>
      )}
      {errors.email && formState === "idle" && (
        <p className="text-red-400 text-sm mt-1 sm:mt-0">
          Please enter a valid email.
        </p>
      )}
    </form>
  );
}
