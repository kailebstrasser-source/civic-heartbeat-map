import { useEffect, useMemo, useRef, useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { CITIES, type City } from "@/lib/cities";

const GEO_URL =
  "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";

type Props = {
  selectedId: string | null;
  onSelect: (city: City) => void;
};

type Position = { coordinates: [number, number]; zoom: number };

const DEFAULT_POSITION: Position = { coordinates: [-96, 38], zoom: 1 };
const MIN_ZOOM = 1;
const MAX_ZOOM = 8;

export function USMap({ selectedId, onSelect }: Props) {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [position, setPosition] = useState<Position>(DEFAULT_POSITION);
  const containerRef = useRef<HTMLDivElement>(null);

  const markers = useMemo(() => CITIES, []);

  // Block page scroll/zoom while interacting with the map.
  // Wheel listeners must be attached non-passively to call preventDefault().
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const stopWheel = (e: WheelEvent) => {
      e.preventDefault();
    };
    const stopTouch = (e: TouchEvent) => {
      // Prevent page pinch-zoom & rubber-band scroll while touching the map.
      if (e.touches.length > 1 || e.cancelable) e.preventDefault();
    };

    el.addEventListener("wheel", stopWheel, { passive: false });
    el.addEventListener("touchmove", stopTouch, { passive: false });
    return () => {
      el.removeEventListener("wheel", stopWheel);
      el.removeEventListener("touchmove", stopTouch);
    };
  }, []);

  const clampZoom = (z: number) => Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, z));

  const handleMoveEnd = (pos: Position) => setPosition(pos);

  const zoomBy = (factor: number) =>
    setPosition((p) => ({ ...p, zoom: clampZoom(p.zoom * factor) }));
  const reset = () => setPosition(DEFAULT_POSITION);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-lg border bg-card touch-none select-none"
      style={{ touchAction: "none", overscrollBehavior: "contain" }}
      role="region"
      aria-label="Interactive map of United States cities"
    >
      <ComposableMap
        projection="geoAlbersUsa"
        projectionConfig={{ scale: 1000 }}
        width={900}
        height={560}
        style={{
          width: "100%",
          height: "auto",
          transition: "transform 200ms ease-out",
        }}
      >
        <ZoomableGroup
          center={position.coordinates}
          zoom={position.zoom}
          minZoom={MIN_ZOOM}
          maxZoom={MAX_ZOOM}
          onMoveEnd={handleMoveEnd}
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
            const baseR = isSelected ? 9 : isHover ? 7 : 5;
            const r = baseR / Math.sqrt(position.zoom);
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
                  r={r + 4 / position.zoom}
                  fill="#0f1b3d"
                  opacity={isSelected ? 0.18 : 0}
                />
                <circle
                  r={r}
                  fill={isSelected ? "#0f1b3d" : "#1e3a5f"}
                  stroke="#fff"
                  strokeWidth={1.5 / position.zoom}
                />
                {(isHover || isSelected) && (
                  <g pointerEvents="none">
                    <rect
                      x={10 / position.zoom}
                      y={-22 / position.zoom}
                      rx={3 / position.zoom}
                      ry={3 / position.zoom}
                      width={(city.name.length * 6.5 + 16) / position.zoom}
                      height={20 / position.zoom}
                      fill="#0f1b3d"
                    />
                    <text
                      x={18 / position.zoom}
                      y={-8 / position.zoom}
                      fill="#fff"
                      style={{
                        fontFamily: "ui-sans-serif, system-ui, sans-serif",
                        fontSize: 11 / position.zoom,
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
        </ZoomableGroup>
      </ComposableMap>

      {/* Zoom controls */}
      <div className="absolute right-3 top-3 flex flex-col gap-1 rounded-md border bg-background/90 p-1 shadow-sm backdrop-blur">
        <button
          type="button"
          onClick={() => zoomBy(1.5)}
          aria-label="Zoom in"
          className="flex h-8 w-8 items-center justify-center rounded hover:bg-muted transition-colors"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => zoomBy(1 / 1.5)}
          aria-label="Zoom out"
          className="flex h-8 w-8 items-center justify-center rounded hover:bg-muted transition-colors"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={reset}
          aria-label="Reset view"
          className="flex h-8 w-8 items-center justify-center rounded hover:bg-muted transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-background/90 px-3 py-2 text-xs text-muted-foreground shadow-sm backdrop-blur">
        {CITIES.length} cities · scroll to zoom · drag to pan
      </div>
    </div>
  );
}
