import Link from "next/link";
import { HeaderAuth } from "@/app/_components/header-auth";
import { ThemeToggle } from "./theme-toggle";

const items = [
  {
    label: "Обзор",
    href: "/overview",
  },
  {
    label: "Новости",
    href: "/news",
  },
  {
    label: "Цены",
    href: "/prices",
  },
  {
    label: "Отзывы",
    href: "/reviews",
  },
  {
    label: "FAQ",
    href: "/faq",
  },
];

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-background py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        <div className="flex items-center justify-center gap-16 w-full">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-lg font-mono font-medium text-foreground/88 hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <HeaderAuth />
        </div>
      </div>
    </header>
  );
};
