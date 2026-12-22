import Image from 'next/image';
import Link from 'next/link';

/** The Sysmind wordmark, linking to the home page. */
export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center">
      <Image
        src="/brand/sysmind-logo-dark.svg"
        alt="Sysmind home"
        width={187}
        height={45}
        className="h-7.5 w-auto"
        preload
      />
    </Link>
  );
}
