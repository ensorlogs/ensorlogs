export type PixelIconName =
  | "web"
  | "ia"
  | "iot"
  | "infra"
  | "eventos"
  | "book"
  | "phone";

export default function PixelIcon({
  name,
  className = "h-5 w-5",
}: {
  name: PixelIconName;
  className?: string;
}) {
  switch (name) {
    case "web":
      // 8-bit retro browser window + code brackets
      return (
        <svg
          viewBox="0 0 16 16"
          fill="currentColor"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <path d="M1 2h14v12H1V2zm1 1v2h12V3H2zm0 3v7h12V6H2z" />
          <rect x="3" y="3.5" width="1" height="1" />
          <rect x="5" y="3.5" width="1" height="1" />
          {/* < /> */}
          <path d="M5 8h1v1H5V8zm-1 1h1v1H4V9zm1 1h1v1H5v-1zm5-2h1v1h-1V8zm1 1h1v1h-1V9zm-1 1h1v1h-1v-1zM8 7h1v2H8V7zm-1 2h1v2H7V9z" />
        </svg>
      );

    case "ia":
      // 8-bit microchip / CPU processor
      return (
        <svg
          viewBox="0 0 16 16"
          fill="currentColor"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          {/* pins */}
          <rect x="5" y="1" width="1" height="2" />
          <rect x="8" y="1" width="1" height="2" />
          <rect x="10" y="1" width="1" height="2" />
          <rect x="5" y="13" width="1" height="2" />
          <rect x="8" y="13" width="1" height="2" />
          <rect x="10" y="13" width="1" height="2" />
          <rect x="1" y="5" width="2" height="1" />
          <rect x="1" y="8" width="2" height="1" />
          <rect x="1" y="10" width="2" height="1" />
          <rect x="13" y="5" width="2" height="1" />
          <rect x="13" y="8" width="2" height="1" />
          <rect x="13" y="10" width="2" height="1" />
          {/* body */}
          <path d="M3 3h10v10H3V3zm2 2v6h6V5H5z" />
          {/* core */}
          <rect x="6" y="6" width="4" height="4" />
        </svg>
      );

    case "iot":
      // 8-bit smart home + wireless signal
      return (
        <svg
          viewBox="0 0 16 16"
          fill="currentColor"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          {/* roof */}
          <path d="M7 2h2v1H7V2zM5 3h2v1H5V3zm4 0h2v1H9V3zM3 4h2v1H3V4zm8 0h2v1h-2V4zM2 5h2v1H2V5zm10 0h2v1h-2V5z" />
          {/* walls + door */}
          <path d="M3 6h1v8H3V6zm9 0h1v8h-1V6zM3 13h10v1H3v-1z" />
          <rect x="7" y="10" width="2" height="3" />
          {/* wifi dot inside */}
          <rect x="6" y="7" width="4" height="1" />
          <rect x="7" y="8.5" width="2" height="1" />
        </svg>
      );

    case "infra":
      // 8-bit stacked server rack blades with status LEDs
      return (
        <svg
          viewBox="0 0 16 16"
          fill="currentColor"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <path d="M2 2h12v4H2V2zm1 1v2h10V3H3z" />
          <rect x="4" y="3.5" width="1.5" height="1" />
          <rect x="10" y="3.5" width="2" height="1" />

          <path d="M2 6.5h12v4H2v-4zm1 1v2h10v-2H3z" />
          <rect x="4" y="8" width="1.5" height="1" />
          <rect x="10" y="8" width="2" height="1" />

          <path d="M2 11h12v4H2v-4zm1 1v2h10v-2H3z" />
          <rect x="4" y="12.5" width="1.5" height="1" />
          <rect x="10" y="12.5" width="2" height="1" />
        </svg>
      );

    case "eventos":
      // 8-bit stage microphone
      return (
        <svg
          viewBox="0 0 16 16"
          fill="currentColor"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <rect x="6" y="2" width="4" height="6" />
          <path d="M4 6h1v3h6V6h1v4H4V6z" />
          <rect x="7.5" y="10" width="1" height="3" />
          <rect x="5" y="13" width="6" height="1.5" />
        </svg>
      );

    case "book":
      // 8-bit open logbook
      return (
        <svg
          viewBox="0 0 16 16"
          fill="currentColor"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <path d="M1 3h6v10H1V3zm1 1v8h4V4H2zM9 3h6v10H9V3zm1 1v8h4V4h-4z" />
          <rect x="7" y="4" width="2" height="9" />
          <rect x="3" y="6" width="2" height="1" />
          <rect x="3" y="8" width="2" height="1" />
          <rect x="11" y="6" width="2" height="1" />
          <rect x="11" y="8" width="2" height="1" />
        </svg>
      );

    case "phone":
      // 8-bit smartphone
      return (
        <svg
          viewBox="0 0 16 16"
          fill="currentColor"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className={className}
        >
          <path d="M4 1h8v14H4V1zm1 2v9h6V3H5z" />
          <rect x="7" y="13" width="2" height="1" />
          <rect x="6" y="5" width="4" height="1" />
          <rect x="6" y="7" width="3" height="1" />
        </svg>
      );
  }
}
