import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { USMap } from "@/components/USMap";
import { FigurePanel } from "@/components/FigurePanel";
import { CITIES, type City } from "@/lib/cities";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [selected, setSelected] = useState<City | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary-foreground/10 text-lg font-bold">
              ★
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">CivicMap</h1>
              <p className="text-xs text-primary-foreground/70">
                Political representation across U.S. cities
              </p>
            </div>
          </div>
          <nav className="hidden gap-6 text-sm text-primary-foreground/80 md:flex">
            <a href="#map" className="hover:text-primary-foreground">Map</a>
            <a href="#cities" className="hover:text-primary-foreground">Cities</a>
            <a href="#about" className="hover:text-primary-foreground">About</a>
          </nav>
        </div>
      </header>

      <section className="border-b bg-card">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Explore the political figures shaping every major U.S. city.
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Click any city on the map to see its mayor, senators, governors,
            and key representatives — all in one civic snapshot.
          </p>
        </div>
      </section>

      <main id="map" className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <USMap
            selectedId={selected?.id ?? null}
            onSelect={setSelected}
          />
          <FigurePanel city={selected} />
        </div>
      </main>

      <section id="cities" className="border-t bg-card">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <h3 className="text-lg font-semibold text-foreground">
            All cities ({CITIES.length})
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {[...CITIES]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelected(c);
                    document.getElementById("map")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  className={`rounded-md border px-3 py-2 text-left text-sm transition hover:border-primary hover:bg-secondary ${
                    selected?.id === c.id
                      ? "border-primary bg-secondary"
                      : "border-border bg-background"
                  }`}
                >
                  <div className="font-medium text-foreground">{c.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {c.state} · {c.figures.length} figures
                  </div>
                </button>
              ))}
          </div>
        </div>
      </section>

      <footer id="about" className="border-t bg-primary py-8 text-primary-foreground/80">
        <div className="mx-auto max-w-7xl px-6 text-sm">
          <p className="font-semibold text-primary-foreground">CivicMap</p>
          <p className="mt-1 max-w-2xl text-primary-foreground/60">
            A demo dataset of U.S. political representation. Figures are
            sample data compiled for illustrative purposes — verify current
            officeholders with official sources before citing.
          </p>
        </div>
      </footer>
    </div>
  );
}
