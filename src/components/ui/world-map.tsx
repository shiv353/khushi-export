"use client";

import Image from "next/image";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

type MapMarker = {
  lat: number;
  lng: number;
  label?: string;
  detail?: string;
};

interface MapProps {
  dots?: Array<{
    start: MapMarker;
    end: MapMarker;
  }>;
  lineColor?: string;
  backgroundColor?: string;
}

const mapBounds = {
  latitude: { min: -56, max: 71 },
  longitude: { min: -168, max: 168 },
};

const wgs84Radius = 6_378_137;
const wgs84Eccentricity = Math.sqrt(6.6943799901413165e-3);
const minMercatorY = mercatorY(mapBounds.latitude.min);
const maxMercatorY = mercatorY(mapBounds.latitude.max);

function mercatorY(latitude: number) {
  const radians = (latitude * Math.PI) / 180;
  const sinLatitude = Math.sin(radians);

  return (
    wgs84Radius *
    Math.log(
      Math.tan(Math.PI / 4 + radians / 2) *
        ((1 - wgs84Eccentricity * sinLatitude) /
          (1 + wgs84Eccentricity * sinLatitude)) **
          (wgs84Eccentricity / 2),
    )
  );
}

export default function WorldMap({
  dots = [],
  lineColor = "#28633D",
  backgroundColor = "#FFFFFF",
}: MapProps) {
  const reduceMotion = useHydratedReducedMotion();

  const projectPoint = (lat: number, lng: number) => {
    const x =
      ((lng - mapBounds.longitude.min) /
        (mapBounds.longitude.max - mapBounds.longitude.min)) *
      800;
    const y =
      ((maxMercatorY - mercatorY(lat)) /
        (maxMercatorY - minMercatorY)) *
      400;

    return { x, y };
  };

  const createCurvedPath = (
    start: { x: number; y: number },
    end: { x: number; y: number }
  ) => {
    const midX = (start.x + end.x) / 2;
    const midY = Math.min(start.y, end.y) - 50;
    return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
  };

  const renderMarker = (
    marker: MapMarker,
    markerId: string,
    isOrigin = false,
  ) => {
    const point = projectPoint(marker.lat, marker.lng);
    const markerColor = isOrigin ? "#173D2B" : lineColor;
    const labelLayout: Record<string, { x: number; y: number; anchor: "start" | "end" }> = {
      "United States": { x: point.x + 9, y: point.y - 8, anchor: "start" },
      "United Kingdom": { x: point.x - 9, y: point.y - 10, anchor: "end" },
      Germany: { x: point.x + 9, y: point.y + 17, anchor: "start" },
      "United Arab Emirates": { x: point.x - 9, y: point.y - 7, anchor: "end" },
      India: { x: point.x + 10, y: point.y + 19, anchor: "start" },
      Singapore: { x: point.x + 9, y: point.y + 3, anchor: "start" },
      Japan: { x: point.x - 9, y: point.y - 7, anchor: "end" },
    };
    const label = marker.label ?? "Map marker";
    const labelPosition = labelLayout[label] ?? {
      x: point.x + 9,
      y: point.y - 8,
      anchor: "start" as const,
    };

    return (
      <g
        key={markerId}
        className="pointer-events-none"
        aria-label={`${label}${marker.detail ? `, ${marker.detail}` : ""}`}
      >
        <circle
          cx={point.x}
          cy={point.y}
          r="4"
          fill={markerColor}
          stroke={backgroundColor}
          strokeWidth="2"
        />
        {!reduceMotion && (
          <circle
            cx={point.x}
            cy={point.y}
            r="3"
            fill={markerColor}
            opacity="0.5"
            pointerEvents="none"
          >
            <animate
              attributeName="r"
              from="3"
              to="10"
              dur="1.5s"
              begin="0s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              from="0.5"
              to="0"
              dur="1.5s"
              begin="0s"
              repeatCount="indefinite"
            />
          </circle>
        )}
        <text
          x={labelPosition.x}
          y={labelPosition.y}
          textAnchor={labelPosition.anchor}
          fill="#0D281D"
          fontSize="12"
          fontWeight="700"
          paintOrder="stroke"
          stroke={backgroundColor}
          strokeWidth="3"
          strokeLinejoin="round"
        >
          {label}
        </text>
        {marker.detail && (
          <text
            x={labelPosition.x}
            y={labelPosition.y + 12}
            textAnchor={labelPosition.anchor}
            fill="#28633D"
            fontSize="10"
            fontWeight="500"
            paintOrder="stroke"
            stroke={backgroundColor}
            strokeWidth="3"
            strokeLinejoin="round"
          >
            {marker.detail}
          </text>
        )}
      </g>
    );
  };

  return (
    <div className="relative aspect-[1.45/1] w-full overflow-hidden font-sans sm:aspect-[1.8/1] lg:aspect-[2/1]">
      <Image
        src="/images/world-dots.svg"
        className="pointer-events-none h-full w-full select-none [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]"
        alt=""
        aria-hidden="true"
        height="400"
        width="800"
        draggable={false}
        unoptimized
      />
      <svg
        viewBox="0 0 800 400"
        role="group"
        aria-label="Illustrative export connections from Unjha, India. Country and city labels are always visible."
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      >
        {dots.map((dot, i) => {
          const startPoint = projectPoint(dot.start.lat, dot.start.lng);
          const endPoint = projectPoint(dot.end.lat, dot.end.lng);
          return (
            <g key={`path-group-${i}`}>
              <path
                d={createCurvedPath(startPoint, endPoint)}
                fill="none"
                stroke="url(#path-gradient)"
                strokeWidth="1"
              />
            </g>
          );
        })}

        <defs>
          <linearGradient id="path-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={backgroundColor} stopOpacity="0" />
            <stop offset="5%" stopColor={lineColor} stopOpacity=".35" />
            <stop offset="95%" stopColor={lineColor} stopOpacity=".9" />
            <stop offset="100%" stopColor={backgroundColor} stopOpacity="0" />
          </linearGradient>
        </defs>

        {dots[0] &&
          renderMarker(
            { ...dots[0].start, label: dots[0].start.label ?? "India", detail: dots[0].start.detail ?? "Origin" },
            "origin",
            true,
          )}
        {dots.map((dot, i) =>
          renderMarker(dot.end, `destination-${i}`),
        )}
      </svg>
    </div>
  );
}
