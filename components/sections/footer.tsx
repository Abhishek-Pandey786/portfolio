import { siteConfig } from "@/data/portfolio";

export function FooterSection() {
  return (
    <footer className="border-t border-line px-6 py-12 text-small text-fg-muted md:px-10 lg:px-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-sm">
          <p className="font-semibold text-fg">{siteConfig.name}</p>
          <p className="mt-1 text-fg-subtle">{siteConfig.footerTagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-2">
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center pr-3 hover:text-fg hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-fg-subtle">© {siteConfig.copyright}</p>
      </div>
    </footer>
  );
}
