"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";

import { registerUser, type RegisterState } from "@/shared/api/register_user";
import { Button } from "@/shared/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/dialog";
import { GradientButton } from "@/shared/components/gradient-button";

type AuthMode = "login" | "register";

type AuthModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const initialRegisterState: RegisterState = {};

export function AuthModal({ open, onOpenChange }: AuthModalProps) {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [registerState, registerAction, registerPending] = useActionState(
    registerUser,
    initialRegisterState,
  );

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      setMode("login");
      setError(null);
    }
    onOpenChange(nextOpen);
  }

  const displayError = error ?? registerState.error ?? null;

  useEffect(() => {
    if (!registerState.success) {
      return;
    }

    const form = document.getElementById(
      "register-form",
    ) as HTMLFormElement | null;
    const formData = new FormData(form ?? undefined);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    void (async () => {
      setIsLoading(true);
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      setIsLoading(false);

      if (result?.error) {
        setError(
          "Регистрация прошла, но вход не удался. Попробуйте войти вручную.",
        );
        return;
      }

      handleOpenChange(false);
      router.refresh();
    })();
  }, [registerState.success, router]);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setIsLoading(false);

    if (result?.error) {
      setError("Неверный email или пароль");
      return;
    }

    handleOpenChange(false);
    router.refresh();
  }

  async function handleGoogleSignIn() {
    setError(null);
    await signIn("google", { callbackUrl: "/profile" });
  }

  const pending = isLoading || registerPending;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{mode === "login" ? "Вход" : "Регистрация"}</DialogTitle>
          <DialogDescription>
            {mode === "login"
              ? "Войдите в аккаунт или продолжите через Google"
              : "Создайте аккаунт для доступа к агентам и чатам"}
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 rounded-full bg-muted p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
            }}
            className={`flex-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${mode === "login" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}
          >
            Вход
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError(null);
            }}
            className={`flex-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${mode === "register" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}
          >
            Регистрация
          </button>
        </div>

        {mode === "login" ? (
          <form onSubmit={handleLogin} className="flex flex-col gap-3">
            <AuthField
              label="Email"
              name="email"
              type="email"
              required
              autoComplete="email"
            />
            <AuthField
              label="Пароль"
              name="password"
              type="password"
              required
              autoComplete="current-password"
            />
            {displayError ? (
              <p className="text-sm text-red-600">{displayError}</p>
            ) : null}
            <GradientButton type="submit" disabled={pending} className="w-full">
              {pending ? "Входим..." : "Войти"}
            </GradientButton>
          </form>
        ) : (
          <form
            id="register-form"
            action={registerAction}
            className="flex flex-col gap-3"
          >
            <AuthField
              label="Имя"
              name="name"
              type="text"
              required
              autoComplete="name"
            />
            <AuthField
              label="Email"
              name="email"
              type="email"
              required
              autoComplete="email"
            />
            <AuthField
              label="Пароль"
              name="password"
              type="password"
              required
              autoComplete="new-password"
              minLength={6}
            />
            {displayError ? (
              <p className="text-sm text-red-600">{displayError}</p>
            ) : null}
            <GradientButton type="submit" disabled={pending} className="w-full">
              {pending ? "Создаём аккаунт..." : "Зарегистрироваться"}
            </GradientButton>
          </form>
        )}

        <div className="relative py-1">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">или</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full rounded-full"
          onClick={handleGoogleSignIn}
          disabled={pending}
        >
          Войти через Google
        </Button>
      </DialogContent>
    </Dialog>
  );
}

function AuthField({
  label,
  name,
  type,
  required,
  autoComplete,
  minLength,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  autoComplete?: string;
  minLength?: number;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-foreground">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        minLength={minLength}
        className="h-10 rounded-xl border border-border bg-background px-3 text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/60"
      />
    </label>
  );
}
