export default function ActionButton({
  children,
  href,
  className = "",
  type = "dotted",
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
  type?: "dotted" | "solid";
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
    </a>
  );
}
