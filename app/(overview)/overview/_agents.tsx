import { AgentCard } from "@/entities/agent/ui/agent-card";
import { getAgents } from "@/shared/api/get_agents";

const CARD_WIDTH_CLASS = "w-[300px] shrink-0";

export const Agents = async () => {
  const agents = await getAgents({ orderBy: { createdAt: "desc" } });

  return (
    <section
      aria-labelledby="agents-heading"
      className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 bg-[var(--agents-section-bg)] py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 id="agents-heading" className="text-2xl font-semibold text-foreground">
            Выберите специалиста
          </h2>
          <p className="mt-2 text-muted-foreground">
            Каждый агент настроен под свою роль — от поддержки до обучения. Начните диалог в один клик.
          </p>
        </div>

        {agents.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-[var(--agent-card-bg)] px-6 py-12 text-center">
            <p className="text-muted-foreground">Агенты скоро появятся в каталоге.</p>
          </div>
        ) : (
          <ul className="flex flex-wrap justify-center gap-6 sm:justify-start">
            {agents.map((agent) => (
              <li key={agent.id} className={CARD_WIDTH_CLASS}>
                <AgentCard agent={agent} className="h-full w-full" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
