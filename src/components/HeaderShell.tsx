import React from 'react';
import { BRAND_LOGO_URL } from '../data/products';
import { I18N } from '../data/i18n';
import { Language, PageRoute, UserProfile } from '../types';
import { SafeImage } from './SafeImage';

interface HeaderShellProps {
  lang: Language;
  onSetLang: (lang: Language) => void;
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  user: UserProfile | null;
}

export const HeaderShell: React.FC<HeaderShellProps> = ({
  lang,
  onSetLang,
  activeRoute,
  onNavigate,
  user,
}) => {
  const dict = I18N[lang];
  const authDisplay = user?.email ? user.email.split('@')[0] : dict.signInLabel;

  return (
    <>
      <header className="sticky top-0 z-30 bg-light-primary text-light-on-primary border-b border-light-primary-container shadow-sm">
        <div className="max-w-7xl mx-auto px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="flex items-center gap-gutter-sm text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-gold rounded"
          >
            <SafeImage
              src={BRAND_LOGO_URL}
              alt="โลโก้ไก่นำโชค สยามฟีดแอนด์ฟู้ด"
              className="w-10 h-10 rounded-full object-cover border-2 border-brand-gold bg-light-surface-bright shrink-0"
              fallbackIcon="storefront"
            />
            <div className="min-w-0">
              <p className="font-headline text-title-md text-light-on-primary leading-tight whitespace-nowrap">
                {dict.brandName}
              </p>
              <p className="text-label-sm text-brand-gold whitespace-nowrap">{dict.brandSub}</p>
            </div>
          </button>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-gutter-xs bg-light-primary-container px-gutter-xs py-gutter-xs rounded-md"
          >
            <button
              type="button"
              onClick={() => onNavigate('summary')}
              aria-current={activeRoute === 'summary' ? 'page' : undefined}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded font-label text-label-lg transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer ${
                activeRoute === 'summary'
                  ? 'bg-brand-gold text-light-on-secondary-container'
                  : 'text-light-on-primary hover:bg-light-primary'
              }`}
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                bar_chart
              </span>
              <span>{dict.navSummary}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('products')}
              aria-current={activeRoute === 'products' ? 'page' : undefined}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded font-label text-label-lg transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer ${
                activeRoute === 'products'
                  ? 'bg-brand-gold text-light-on-secondary-container'
                  : 'text-light-on-primary hover:bg-light-primary'
              }`}
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                storefront
              </span>
              <span>{dict.navProducts}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('quotation')}
              aria-current={activeRoute === 'quotation' ? 'page' : undefined}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded font-label text-label-lg transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer ${
                activeRoute === 'quotation'
                  ? 'bg-brand-gold text-light-on-secondary-container'
                  : 'text-light-on-primary hover:bg-light-primary'
              }`}
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                description
              </span>
              <span>{dict.navQuotation}</span>
            </button>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex items-center bg-light-primary-container rounded-full p-gutter-xs gap-gutter-xs"
            >
              {(['th', 'en', 'my'] as Language[]).map((code) => {
                const label = code === 'th' ? 'ไทย' : code === 'en' ? 'EN' : 'မြန်မာ';
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onSetLang(code)}
                    className={`px-gutter-sm py-gutter-xs rounded-full text-label-sm font-label transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-brand-gold text-light-on-secondary-container'
                        : 'text-light-on-primary hover:bg-light-primary'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('auth')}
              className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full border border-brand-gold text-label-sm font-label transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer ${
                activeRoute === 'auth'
                  ? 'bg-brand-gold text-light-on-secondary-container'
                  : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
                account_circle
              </span>
              <span className="max-w-28 truncate">{authDisplay}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant grid grid-cols-4 py-gutter-xs"
      >
        <button
          type="button"
          onClick={() => onNavigate('summary')}
          aria-current={activeRoute === 'summary' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs font-label text-label-sm cursor-pointer ${
            activeRoute === 'summary' ? 'text-light-primary' : 'text-light-on-surface-variant'
          }`}
        >
          <span
            className={`material-symbols-outlined text-headline-md ${
              activeRoute === 'summary' ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            bar_chart
          </span>
          <span>{dict.navSummaryShort}</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('products')}
          aria-current={activeRoute === 'products' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs font-label text-label-sm cursor-pointer ${
            activeRoute === 'products' ? 'text-light-primary' : 'text-light-on-surface-variant'
          }`}
        >
          <span
            className={`material-symbols-outlined text-headline-md ${
              activeRoute === 'products' ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            storefront
          </span>
          <span>{dict.navProductsShort}</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('quotation')}
          aria-current={activeRoute === 'quotation' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs font-label text-label-sm cursor-pointer ${
            activeRoute === 'quotation' ? 'text-light-primary' : 'text-light-on-surface-variant'
          }`}
        >
          <span
            className={`material-symbols-outlined text-headline-md ${
              activeRoute === 'quotation' ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            description
          </span>
          <span>{dict.navQuotationShort}</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('auth')}
          aria-current={activeRoute === 'auth' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs font-label text-label-sm cursor-pointer ${
            activeRoute === 'auth' ? 'text-light-primary' : 'text-light-on-surface-variant'
          }`}
        >
          <span
            className={`material-symbols-outlined text-headline-md ${
              activeRoute === 'auth' ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            account_circle
          </span>
          <span>{dict.navAuthShort}</span>
        </button>
      </nav>
    </>
  );
};
