import { useState } from "react";
import { PARTY_COLOR, type City, type Figure } from "@/lib/cities";

type Props = {
  city: City | null;
};

export function FigurePanel({ city }: Props) {
  const [filter, setFilter] = useState<"all" | "local" | "national">("all");

  if (!city) {
    return (
      <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-lg border bg-card p-8 text-center">
        <div className="mb-3 text-5xl">📍</div>
        <h3 className="mb-1 text-lg font-semibold text-foreground">
          Select a city
        </h3>
        <p className="max-w-xs text-sm text-muted-foreground">
          Click any marker on the map to see the political figures representing
          that city — both local leaders and the national officials in office
          for the area.
        </p>
      </div>
    );
  }

  const figures = city.figures.filter(
    (f) => filter === "all" || f.level === filter,
  );
  const locals = city.figures.filter((f) => f.level === "local").length;
  const nationals = city.figures.filter((f) => f.level === "national").length;

  return (
    <div className="flex h-full flex-col rounded-lg border bg-card">
      <div className="border-b p-5">
        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {city.state} · Pop. {city.population}
        </div>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
          {city.name}
        </h2>
        <div className="mt-3 flex gap-2 text-xs">
          {(
            [
              ["all", `All (${city.figures.length})`],
              ["local", `Local (${locals})`],
              ["national", `National (${nationals})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`rounded-full px-3 py-1 font-medium transition ${
                filter === key
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/70"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-5">
        {figures.map((fig, i) => (
          <FigureCard key={`${fig.name}-${i}`} figure={fig} />
        ))}
        {figures.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No figures match this filter.
          </p>
        )}
      </div>
    </div>
  );
}

function FigureCard({ figure }: { figure: Figure }) {
  const color = PARTY_COLOR[figure.party];
  return (
    <div className="group relative rounded-md border border-border bg-background p-4 transition hover:shadow-sm">
      <div
        className="absolute left-0 top-0 h-full w-1 rounded-l-md"
        style={{ backgroundColor: color }}
      />
      <div className="flex items-start justify-between gap-3 pl-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <h4 className="truncate font-semibold text-foreground">
              {figure.name}
            </h4>
            <span className="text-xs text-muted-foreground">
              since {figure.since}
            </span>
          </div>
          <p className="mt-0.5 text-sm font-medium text-muted-foreground">
            {figure.role}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/80">
            {figure.bio}
          </p>
        </div>
        <span
          className="shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold text-white"
          style={{ backgroundColor: color }}
        >
          {figure.party[0]}
        </span>
      </div>
      <div className="mt-2 pl-2">
        <span className="inline-flex items-center rounded-sm bg-secondary px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-secondary-foreground">
          {figure.level}
        </span>
      </div>
    </div>
  );
}
