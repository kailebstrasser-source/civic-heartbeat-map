import { useMemo, useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import { CITIES, type City } from "@/lib/cities";

const GEO_URL =
  "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";

type Props = {
  selectedId: string | null;
  onSelect: (city: City) => void;
};

export function USMap({ selectedId, onSelect }: Props) {
  const [hoverId, setHoverId] = useState<string | null>(null);

  const markers = useMemo(() => CITIES, []);

  return (
    <div className="relative w-full overflow-hidden rounded-lg border bg-card">
      <ComposableMap
        projection="geoAlbersUsa"
        projectionConfig={{ scale: 1000 }}
        width={900}
        height={560}
        style={{ width: "100%", height: "auto" }}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                style={{
                  default: {
                    fill: "#e8edf3",
                    stroke: "#b9c4d3",
                    strokeWidth: 0.5,
                    outline: "none",
                  },
                  hover: {
                    fill: "#dbe4ef",
                    stroke: "#b9c4d3",
                    strokeWidth: 0.5,
                    outline: "none",
                  },
                  pressed: { fill: "#dbe4ef", outline: "none" },
                }}
              />
            ))
          }
        </Geographies>

        {markers.map((city) => {
          const isSelected = selectedId === city.id;
          const isHover = hoverId === city.id;
          const r = isSelected ? 9 : isHover ? 7 : 5;
          return (
            <Marker
              key={city.id}
              coordinates={city.coordinates}
              onClick={() => onSelect(city)}
              onMouseEnter={() => setHoverId(city.id)}
              onMouseLeave={() => setHoverId(null)}
              style={{
                default: { cursor: "pointer" },
                hover: { cursor: "pointer" },
                pressed: { cursor: "pointer" },
              }}
            >
              <circle
                r={r + 4}
                fill="#0f1b3d"
                opacity={isSelected ? 0.18 : 0}
              />
              <circle
                r={r}
                fill={isSelected ? "#0f1b3d" : "#1e3a5f"}
                stroke="#fff"
                strokeWidth={1.5}
              />
              {(isHover || isSelected) && (
                <g pointerEvents="none">
                  <rect
                    x={10}
                    y={-22}
                    rx={3}
                    ry={3}
                    width={city.name.length * 6.5 + 16}
                    height={20}
                    fill="#0f1b3d"
                  />
                  <text
                    x={18}
                    y={-8}
                    fill="#fff"
                    style={{
                      fontFamily: "ui-sans-serif, system-ui, sans-serif",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {city.name}, {city.state}
                  </text>
                </g>
              )}
            </Marker>
          );
        })}
      </ComposableMap>

      <div className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-background/90 px-3 py-2 text-xs text-muted-foreground shadow-sm backdrop-blur">
        {CITIES.length} cities · click a marker for details
      </div>
    </div>
  );
}
