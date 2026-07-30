export default function LogoSvg({
  className = "fill-gold-light",
}: {
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={55}
      height={64}
      viewBox="0 0 55 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M54.3359 25.465H25.4951C11.4301 25.465 0.03125 36.8639 0.03125 50.929V63.9987H18.3382V43.7602H54.3478V25.4531L54.3359 25.465Z"
        // fill={color}
      />
      <path
        d="M0.0118607 25.464H28.8527C42.9177 25.464 54.3165 14.0651 54.3165 0V0.0474071H36.0096V7.1688H0V25.4759L0.0118607 25.464Z"
        // fill={color}
      />
    </svg>
  );
}
