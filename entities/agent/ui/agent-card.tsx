import Link from "next/link";
import type { Agent } from "@prisma/client";

import { getAgentRoleLabel } from "@/entities/agent/roles";
import {
  getSubscriptionTierLabel,
  isPaidTier,
} from "@/entities/agent/subscription-tiers";
import { GradientButton } from "@/shared/components/gradient-button";
import { cn } from "@/shared/lib/utils";

export type AgentCardVariant = "default" | "compact" | "featured";

type AgentCardProps = {
  agent: Agent;
  variant?: AgentCardVariant;
  className?: string;
};

export function AgentCard({
  agent,
  variant = "default",
  className,
}: AgentCardProps) {
  const roleLabel = getAgentRoleLabel(agent.role);
  const tierLabel = getSubscriptionTierLabel(agent.subscriptionTier);
  const paid = isPaidTier(agent.subscriptionTier);

  if (variant === "compact") {
    return (
      <article
        className={cn(
          "group flex gap-4 rounded-2xl border border-border/80 bg-[var(--agent-card-bg)] p-4 shadow-soft transition-all hover:border-ring/60 hover:shadow-md",
          className,
        )}
      >
        <AgentAvatar name={agent.name} size="sm" />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <AgentCardMeta roleLabel={roleLabel} tierLabel={tierLabel} paid={paid} />
          <h3 className="truncate text-lg font-semibold text-foreground">{agent.name}</h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">{agent.description}</p>
          <AgentCardCta agentId={agent.id} size="sm" className="mt-1 w-fit" />
        </div>
      </article>
    );
  }

  const isFeatured = variant === "featured";

  return (
    <article
      className={cn(
        "group flex h-full w-full flex-col rounded-2xl shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-md",
        isFeatured
          ? "border-2 border-transparent bg-[linear-gradient(var(--agent-card-bg),var(--agent-card-bg))_padding-box,var(--accent-gradient)_border-box] p-[1px]"
          : "border border-border/80 bg-[var(--agent-card-bg)] p-6 hover:border-ring/60",
        className,
      )}
    >
      <div className={cn("flex h-full flex-col", isFeatured && "rounded-[15px] bg-[var(--agent-card-bg)] p-6")}>
        <div className="mb-4 flex items-start justify-between gap-3">
          <AgentAvatar name={agent.name} size={isFeatured ? "lg" : "md"} />
          <AgentCardMeta roleLabel={roleLabel} tierLabel={tierLabel} paid={paid} align="end" />
        </div>

        <h3
          className={cn("font-semibold text-foreground", isFeatured ? "text-2xl" : "text-xl")}
        >
          {agent.name}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {agent.description}
        </p>

        <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
          <li className="flex items-center gap-2">
            <span className="text-accent-from">✓</span>
            Диалог 24/7 в роли «{roleLabel.toLowerCase()}»
          </li>
          <li className="flex items-center gap-2">
            <span className="text-accent-from">✓</span>
            Персональный контекст и история чата
          </li>
        </ul>

        <div className="mt-6">
          <AgentCardCta agentId={agent.id} className="w-full" />
        </div>
      </div>
    </article>
  );
}

function AgentAvatar({ name, size }: { name: string; size: "sm" | "md" | "lg" }) {
  const initial = name.trim().charAt(0).toUpperCase() || "A";
  const sizeClass =
    size === "lg" ? "h-14 w-14 text-xl" : size === "md" ? "h-11 w-11 text-lg" : "h-9 w-9 text-base";

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-2xl bg-[image:var(--accent-gradient)] font-semibold text-white shadow-soft",
        sizeClass,
      )}
      aria-hidden
    >
      {initial}
    </div>
  );
}

function AgentCardMeta({
  roleLabel,
  tierLabel,
  paid,
  align = "start",
}: {
  roleLabel: string;
  tierLabel: string;
  paid: boolean;
  align?: "start" | "end";
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", align === "end" && "items-end")}>
      <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">
        {roleLabel}
      </span>
      <span
        className={cn(
          "rounded-full px-2.5 py-0.5 text-xs font-medium",
          paid
            ? "bg-[image:var(--accent-gradient)] text-white"
            : "border border-border text-muted-foreground",
        )}
      >
        {tierLabel}
      </span>
    </div>
  );
}

function AgentCardCta({
  agentId,
  className,
  size,
}: {
  agentId: number;
  className?: string;
  size?: "default" | "sm";
}) {
  return (
    <GradientButton size={size} className={className} asChild>
      <Link href={`/chat/${agentId}`}>Начать диалог</Link>
    </GradientButton>
  );
}
