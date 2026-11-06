"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  subscribeToNewsletter,
  type NewsletterFormState,
} from "@/lib/actions/newsletter";

const initialState: NewsletterFormState = { success: false };

export function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(
    subscribeToNewsletter,
    initialState,
  );

  if (state.success) {
    return (
      <p className="text-sm text-pretzel-crust-foreground/90">
        You&apos;re in! Welcome to the Knot-work.
      </p>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <Input
          type="email"
          name="email"
          placeholder="you@email.com"
          aria-label="Email address"
          required
          className="bg-background/10 text-pretzel-crust-foreground placeholder:text-pretzel-crust-foreground/50 border-pretzel-crust-foreground/30"
        />
        <Button type="submit" disabled={isPending} variant="secondary">
          {isPending ? "Joining…" : "Join"}
        </Button>
      </div>
      {state.error ? (
        <p className="text-xs text-pretzel-crust-foreground/80">{state.error}</p>
      ) : null}
    </form>
  );
}
