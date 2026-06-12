import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { Container } from "@/components/layout/container";
import { SITE, SOCIAL, FOOTER_NAV } from "@/lib/content/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-soft">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm text-ink-muted">{SITE.tagline}.</p>
            <p className="mt-2 text-sm text-ink-muted">
              <Link
                href={`mailto:${SITE.email}`}
                className="text-ink underline-offset-4 hover:underline"
              >
                {SITE.email}
              </Link>
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              <Link
                href={`tel:${SITE.phone.replace(/[^+\d]/g, "")}`}
                className="text-ink underline-offset-4 hover:underline"
              >
                {SITE.phone}
              </Link>
            </p>
          </div>

          {FOOTER_NAV.map((column) => (
            <div key={column.heading}>
              <h3 className="text-sm font-semibold text-ink">
                {column.heading}
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {column.links.map((link) => (
                  <li key={link.label + link.href}>
                    <Link
                      href={link.href}
                      className="text-ink-muted underline-offset-4 hover:text-ink hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-6 border-t border-border pt-8 md:flex-row md:items-center">
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-4">
            {SOCIAL.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
