import logoImg from '../assets/images/logo.png';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

import { SiteContent, WHATSAPP_URL } from '../data/content';

interface HeaderProps {
  content: SiteContent['nav'];
}

export function Header({ content }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1F36]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-6 px-6 lg:px-8">
     <a
          href="#top"
          className="flex items-center gap-2 text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C15B]"
        >
          <img
            src={logoImg}
            alt="EduOldPro 精专教育"
            className="h-8 w-auto shrink-0 object-contain"
          />
          <span>{content.brand}</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 lg:flex"
        >
          {content.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-200 transition-colors duration-150 hover:text-[#E2C15B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C15B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
<<<<<<< HEAD
            className="hidden min-h-[40px] items-center justify-center rounded-md bg-[#25D366] px-5 py-2 text-sm font-semibold text-[#0B1F36] transition-colors duration-150 hover:bg-[#1ebe5d] whitespace-nowrap shrink-0 sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
=======
            className="hidden min-h-[40px] items-center justify-center rounded-md bg-[#C9A227] px-5 py-2 text-sm font-semibold text-[#0B1F36] transition-colors duration-150 hover:bg-[#25D366] whitespace-nowrap shrink-0 sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C15B]"
>>>>>>> 8e998a6db8d92c49312f4bd6407a05831474a8a5
          >
            {content.cta}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-100 transition-colors hover:bg-white/10 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C15B]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-white/10 bg-[#0B1F36] px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {content.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-slate-100 transition-colors hover:text-[#E2C15B]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-[#0B1F36] transition-colors duration-150 hover:bg-[#1ebe5d]"
            >
              {content.cta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}