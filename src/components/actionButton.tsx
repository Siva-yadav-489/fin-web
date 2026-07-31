import DottedBoxSvg from "./dottedBoxSvg";

export default function ActionButton({
  children,
  href,
  className = "",
  type = "dotted",
  hoverEnabled = true,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
  type?: "dotted" | "solid";
  hoverEnabled?: boolean;
}) {
  const hasTextColor = className.split(" ").some((c) => c.startsWith("text-"));
  const defaultTextClass =
    type === "dotted"
      ? hasTextColor
        ? ""
        : "text-light-primary"
      : "text-dark-primary";

  return (
    <a
      href={href}
      className={`flex relative items-center justify-center font-cirka-bold font-semibold text-[15px] ${
        type === "dotted"
          ? `${defaultTextClass} group hover:text-gold-light`
          : `${defaultTextClass} bg-gold-light hover:bg-gold`
      } ${className}`}
    >
      {children}
      {type === "dotted" && (
        <DottedBoxSvg
          className={`absolute w-full h-full inset-0 ${hoverEnabled ? "stroke-base-700 group-hover:stroke-gold-light" : "stroke-gold-light"}`}
        />
      )}
    </a>
  );
}
