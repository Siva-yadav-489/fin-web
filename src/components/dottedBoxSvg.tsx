export default function DottedBoxSvg({
  className,
  width = 27,
  height = 5,
}: {
  className?: string;
  width?: number;
  height?: number;
}) {
  return (
    <svg
      className={className}
      viewBox="-0.75 -0.75 166.031 34.398"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <line
        x1={0}
        y1={0}
        x2={164.53125}
        y2={0}
        pathLength={width}
        strokeDasharray="0.001 1"
        strokeLinecap="round"
        fill="none"
        strokeWidth="1.5px"
      />
      <line
        x1={164.53125}
        y1={0}
        x2={164.53125}
        y2={32.897727966308594}
        pathLength={height}
        strokeDasharray="0.001 1"
        strokeLinecap="round"
        fill="none"
        strokeWidth="1.5px"
      />
      <line
        x1={164.53125}
        y1={32.897727966308594}
        x2={0}
        y2={32.897727966308594}
        pathLength={width}
        strokeDasharray="0.001 1"
        strokeLinecap="round"
        fill="none"
        strokeWidth="1.5px"
      />
      <line
        x1={0}
        y1={32.897727966308594}
        x2={0}
        y2={0}
        pathLength={height}
        strokeDasharray="0.001 1"
        strokeLinecap="round"
        fill="none"
        strokeWidth="1.5px"
      />
    </svg>
  );
}

// "use client";

// import { useEffect, useRef, useState } from "react";

// const DOT_SPACING = 6;

// export default function DottedBoxSvg({ className }: { className?: string }) {
//   const svgRef = useRef<SVGSVGElement>(null);

//   const [dots, setDots] = useState({
//     horizontal: 27,
//     vertical: 5,
//   });

//   useEffect(() => {
//     if (!svgRef.current) return;

//     const observer = new ResizeObserver(([entry]) => {
//       const { width, height } = entry.contentRect;

//       setDots({
//         horizontal: Math.max(2, Math.round(width / DOT_SPACING)),
//         vertical: Math.max(2, Math.round(height / DOT_SPACING)),
//       });
//     });

//     observer.observe(svgRef.current);

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <svg
//       ref={svgRef}
//       className={className}
//       viewBox="-0.75 -0.75 166.031 34.398"
//       preserveAspectRatio="none"
//       aria-hidden
//       xmlns="http://www.w3.org/2000/svg"
//     >
//       {/* Top */}
//       <line
//         x1={0}
//         y1={0}
//         x2={164.53125}
//         y2={0}
//         pathLength={dots.horizontal}
//         strokeDasharray="0.001 1"
//         strokeLinecap="round"
//         fill="none"
//         strokeWidth="1.5"
//       />

//       {/* Right */}
//       <line
//         x1={164.53125}
//         y1={0}
//         x2={164.53125}
//         y2={32.897727966308594}
//         pathLength={dots.vertical}
//         strokeDasharray="0.001 1"
//         strokeLinecap="round"
//         fill="none"
//         strokeWidth="1.5"
//       />

//       {/* Bottom */}
//       <line
//         x1={164.53125}
//         y1={32.897727966308594}
//         x2={0}
//         y2={32.897727966308594}
//         pathLength={dots.horizontal}
//         strokeDasharray="0.001 1"
//         strokeLinecap="round"
//         fill="none"
//         strokeWidth="1.5"
//       />

//       {/* Left */}
//       <line
//         x1={0}
//         y1={32.897727966308594}
//         x2={0}
//         y2={0}
//         pathLength={dots.vertical}
//         strokeDasharray="0.001 1"
//         strokeLinecap="round"
//         fill="none"
//         strokeWidth="1.5"
//       />
//     </svg>
//   );
// }
