import { GithubLogo, LinkedinLogo, XLogo } from "@phosphor-icons/react/dist/ssr";
import Button from "@/components/ui/Button";
import LineReveal from "@/components/motion/LineReveal";
import { contact } from "@/lib/profile";

const PROFILES = [
  { name: "GitHub", href: contact.github, Logo: GithubLogo },
  { name: "LinkedIn", href: contact.linkedin, Logo: LinkedinLogo },
  { name: "X", href: contact.x, Logo: XLogo },
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-rule">
      <div className="wrap flex min-h-[78vh] flex-col justify-between gap-20 pb-8 pt-20 lg:pt-28">
        <div>
          <LineReveal
            lines={["Let\u2019s build", "something hard"]}
            className="display text-[clamp(3rem,11vw,11.5rem)] leading-[0.92]!"
          />
          <p className="lede mt-10 max-w-[46ch]">
            I&rsquo;m open to research, internships, and anything that needs someone comfortable moving between
            hardware, theory and production code.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Button href={`mailto:${contact.email}`}>Email me</Button>
            {PROFILES.map(({ name, href, Logo }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener"
                className="group inline-flex min-h-12 min-w-12 items-center gap-2.5 text-[17px] font-medium transition-colors duration-200 hover:text-green"
              >
                <Logo size={24} aria-hidden="true" />
                <span className="link">{name}</span>
              </a>
            ))}
          </div>
        </div>
        <p className="flex flex-wrap justify-between gap-x-8 gap-y-2 text-[15px] text-soft">
          <span>{contact.email}</span>
          <span>&copy; {new Date().getFullYear()} Shivanshu Aryan</span>
        </p>
      </div>
    </footer>
  );
}
