type Side = "top" | "right" | "bottom" | "left";

interface DottedBorderProps {
  children: React.ReactNode;
  className?: string;
  sides?: Side[];
}

export default function DottedBorder({
  children,
  className,
  sides = ["top", "right", "bottom", "left"],
}: DottedBorderProps) {
  return (
    <div
      className={`relative text-base-700 hover:text-light-primary transition-opacity duration-300 ${className}`}
    >
      {children}

      {/* <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1="0"
          x2="100%"
          y2="0"
          vectorEffect="non-scaling-stroke"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="0.001 6"
        />

        <line
          x1="100%"
          y1="0"
          x2="100%"
          y2="100%"
          vectorEffect="non-scaling-stroke"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="0.001 6"
        />

        <line
          x1="100%"
          y1="100%"
          x2="0"
          y2="100%"
          vectorEffect="non-scaling-stroke"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="0.001 6"
        />

        <line
          x1="0"
          y1="100%"
          x2="0"
          y2="0"
          vectorEffect="non-scaling-stroke"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="0.001 6"
        />
      </svg> */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        preserveAspectRatio="none"
      >
        {sides.includes("top") && (
          <line
            x1="0"
            y1="0"
            x2="100%"
            y2="0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="0.001 6"
            vectorEffect="non-scaling-stroke"
          />
        )}

        {sides.includes("right") && (
          <line
            x1="100%"
            y1="0"
            x2="100%"
            y2="100%"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="0.001 6"
            vectorEffect="non-scaling-stroke"
          />
        )}

        {sides.includes("bottom") && (
          <line
            x1="100%"
            y1="100%"
            x2="0"
            y2="100%"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="0.001 6"
            vectorEffect="non-scaling-stroke"
          />
        )}

        {sides.includes("left") && (
          <line
            x1="0"
            y1="100%"
            x2="0"
            y2="0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="0.001 6"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    </div>
  );
}
