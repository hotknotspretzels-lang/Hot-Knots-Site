"use client";

import { useActionState, useState } from "react";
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
  const [email, setEmail] = useState("");

  if (state.success) {
    return (
      <p className="text-sm text-[#212120]/80">
        You&apos;re in. Welcome to the Knot-work.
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
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="rounded-[3px] border-[#212120]/25 bg-[#f6efe0] text-[#212120] placeholder:text-[#212120]/45"
        />
        <Button
          type="submit"
          disabled={isPending}
          className="rounded-[3px] bg-[#7e1e0e] text-[#f6efe0] hover:bg-[#a42713]"
        >
          {isPending ? "Joining…" : "Join"}
        </Button>
      </div>
      {state.error ? (
        <p className="text-xs text-[#7e1e0e]">{state.error}</p>
      ) : null}
    </form>
  );
}
