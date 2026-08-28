import Image from "next/image";
import Link from "next/link";

import logo from "#/assets/logo.svg";

export default function Logo({ className }) {
  return (
    <Link href="/" prefetch={false} className={className}>
      <Image src={logo} alt="logo" />
    </Link>
  );
}
