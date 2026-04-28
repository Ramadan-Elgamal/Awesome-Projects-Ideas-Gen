import Link from "next/link";

const links = {
  Product: [
    { label: "Generator", href: "/" },
    { label: "Library", href: "/library" },
    { label: "Community", href: "/community" },
    { label: "Changelog", href: "#" },
  ],
  Company: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Contact", href: "mailto:hello@ignite.dev" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-[#f6f5f4] dark:bg-[#202020]">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-14">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-[33px] h-[34px] bg-notion-blue rounded-sm flex items-center justify-center text-white font-bold text-lg leading-none">
                I
              </div>
              <span className="font-semibold text-notion-black dark:text-white/90 text-[15px]">
                Ignite
              </span>
            </div>
            <p className="text-[14px] text-notion-gray-500 dark:text-white/50 leading-relaxed max-w-[200px]">
              Spark your next build.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-4 mt-5">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-notion-gray-300 dark:text-white/30 hover:text-notion-black dark:hover:text-white/70 transition-colors font-medium"
              >
                GitHub
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-notion-gray-300 dark:text-white/30 hover:text-notion-black dark:hover:text-white/70 transition-colors font-medium"
              >
                Twitter / X
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <p className="text-[12px] font-semibold text-notion-gray-300 dark:text-white/30 tracking-[0.125px] uppercase mb-4">
                {title}
              </p>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-notion-gray-500 dark:text-white/50 hover:text-notion-blue transition-colors font-normal"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-black/10 dark:border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[13px] text-notion-gray-300 dark:text-white/30 font-normal">
            © 2025 Ignite. Built with ✦ by developers, for developers.
          </p>
          <p className="text-[13px] text-notion-gray-300 dark:text-white/30 font-normal">
            Free forever for the basics.
          </p>
        </div>
      </div>
    </footer>
  );
}
