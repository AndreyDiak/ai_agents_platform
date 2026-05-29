"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";

import { AuthModal } from "@/app/_components/auth-modal";
import { Button } from "@/shared/components/button";
import { UserIcon } from "@/shared/components/icons";

export function HeaderAuth() {
  const { data: session, status } = useSession();
  const [authOpen, setAuthOpen] = useState(false);

  if (status === "loading") {
    return (
      <div
        className="h-10 w-24 animate-pulse rounded-full bg-muted"
        aria-hidden="true"
      />
    );
  }

  if (session?.user) {
    return (
      <Button variant="outline" size="icon" className="rounded-full" asChild>
        <Link href="/profile" aria-label="Профиль" title="Профиль">
          <UserIcon />
        </Link>
      </Button>
    );
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="rounded-full px-4 font-medium"
        onClick={() => setAuthOpen(true)}
      >
        Войти
      </Button>
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />
    </>
  );
}
