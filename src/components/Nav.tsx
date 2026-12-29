import Link from "next/link";
import { Z } from "@/lib/z";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

// Three links fit on every screen, so there is no menu to open.
export default function Nav() {
  return (
    <header className="sticky top-0 bg-page" style={{ zIndex: Z.nav }}>
      <nav aria-label="Primary" className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="title inline-flex min-h-11 items-center text-[21px]">
          Shivanshu<span className="hidden sm:inline">&nbsp;Aryan</span>
        </Link>
        <ul className="-mr-3 flex items-center">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center px-3 text-[16px] font-medium">
                <span className="link-quiet">{l.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
