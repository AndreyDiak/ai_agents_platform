import { Button } from "@/shared/components/button";
import { GradientButton } from "@/shared/components/gradient-button";
import { GradientText } from "@/shared/components/gradient-text";

const features = [
  {
    label: "10+ бесплатных помощников",
  },
  {
    label: "Доступ без ВПН из России",
  },
];

export const Meeting = () => {
  return (
    <section
      aria-label="Главный экран"
      className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 bg-background text-foreground"
    >
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36">
        <div>
          <p className="text-5xl leading-tight sm:text-6xl sm:leading-[1.15] lg:text-7xl lg:leading-20">
            Личный <GradientText>AI помощник</GradientText>
            <br /> для общения и <br />
            консультаций 24/7
          </p>
        </div>
        <p className="mt-10 max-w-2xl text-base font-medium text-muted-foreground sm:mt-12 sm:text-lg">
          Платформа предоставляет доступ к различным агентам, которые могут
          помочь вам в ваших интересах.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4 sm:mt-12">
          <GradientButton size="2xl" className="text-xl">
            Начать бесплатно
          </GradientButton>
          <Button
            variant="outline"
            size="2xl"
            className="rounded-full border-border bg-transparent text-xl text-foreground hover:bg-muted"
          >
            Узнать подробнее
          </Button>
        </div>
        <div className="mt-6 flex flex-wrap gap-6">
          {features.map((feature) => (
            <div
              key={feature.label}
              className="flex items-center gap-2 text-muted-foreground"
            >
              <span aria-hidden>•</span>
              <span>{feature.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
