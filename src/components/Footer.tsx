import React from 'react';
import { Github, Instagram, Linkedin, Youtube } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolio';
import { MonogramLogo } from './MonogramLogo';

interface FooterProps {
  onNotifyPlaceholder: (message: string) => void;
}

const FOOTER_ICONS = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  youtube: Youtube,
} as const;

export const Footer: React.FC<FooterProps> = ({ onNotifyPlaceholder }) => {
  return (
    <footer
      id="footer"
      className="border-t border-[#1E3A5F] bg-[#102A43] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand Identity */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <div className="flex items-center gap-3">
              <MonogramLogo inverted className="h-9 w-9" />
              <span className="font-['Plus_Jakarta_Sans'] text-lg font-bold tracking-[0.08em] text-white">
                ARAVIND R
              </span>
            </div>
            <p className="mt-3 text-sm text-[#9FB3C8]">
              Building Ideas. Engineering the Future.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3" aria-label="Social Media Links">
            {SOCIAL_LINKS.map((social) => {
              const Icon = FOOTER_ICONS[social.id];
              const hasUrl = 'url' in social && Boolean(social.url);
              if (hasUrl && 'url' in social) {
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#60A5FA] hover:bg-[#2563EB] hover:text-white"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              }
              return (
                <a
                  key={social.id}
                  href={`#${social.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    if ('placeholderNote' in social) {
                      onNotifyPlaceholder(social.placeholderNote);
                    }
                  }}
                  aria-label={`${social.label} (Placeholder Link)`}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#60A5FA] hover:bg-[#2563EB] hover:text-white"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#829AB1] sm:flex-row">
          <p>&copy; 2026 ARAVIND R. All Rights Reserved.</p>
          <p className="font-mono text-[11px] text-[#60A5FA]/80">
            Crafted with precision • Blue &amp; White Design System
          </p>
        </div>
      </div>
    </footer>
  );
};
