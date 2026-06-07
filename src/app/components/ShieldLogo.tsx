import Image from "next/image";

export function ShieldLogo({ size = 50 }: { size?: number }) {
  return (
    <Image
      src="/images/logo.jpeg"
      alt="L&V Areal — Logo"
      width={size}
      height={size}
      className="rounded-full object-cover"
      priority
    />
  );
}
