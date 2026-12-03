import React, { useMemo, useState } from 'react';
import { I18N } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { CartItem, Language } from '../types';
import { calculateCartTotals, formatBaht } from '../utils/storage';
import { SafeImage } from './SafeImage';

interface ProductCatalogViewProps {
  lang: Language;
  cart: CartItem[];
  onAddToCart: (id: string, delta: number) => void;
  onClearCart: () => void;
  onRecordIncome: () => string;
  onSendToQuotation: () => void;
}

export const ProductCatalogView: React.FC<ProductCatalogViewProps> = ({
  lang,
  cart,
  onAddToCart,
  onClearCart,
  onRecordIncome,
  onSendToQuotation,
}) => {
  const dict = I18N[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [catFilter, setCatFilter] = useState<'all' | 'fresh' | 'grilled'>('all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat = catFilter === 'all' || p.cat === catFilter;
      const matchQ =
        !q ||
        p.th.toLowerCase().includes(q) ||
        p.en.toLowerCase().includes(q) ||
        p.my.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [searchQuery, catFilter]);

  const { totalKg, discountRate, subtotal, discountAmt, grandTotal } = useMemo(
    () => calculateCartTotals(cart),
    [cart]
  );

  const progressPct = Math.min(100, Math.round((totalKg / 200) * 100));

  let tierStatusText = '';
  let tierTargetText = '';
  if (totalKg >= 200) {
    tierStatusText =
      lang === 'th'
        ? 'ได้รับส่วนลดสูงสุด 7% แล้ว!'
        : lang === 'en'
          ? '7% Max Discount Applied!'
          : '7% အမြင့်ဆုံးလျှော့စျေး ရရှိပါပြီ!';
    tierTargetText = `${totalKg} / 200 kg`;
  } else if (totalKg >= 100) {
    tierStatusText =
      lang === 'th'
        ? `ได้รับส่วนลด 5% (อีก ${200 - totalKg} kg ลด 7%)`
        : lang === 'en'
          ? `5% Applied (+${200 - totalKg} kg for 7%)`
          : `5% ရရှိပြီး (7% အတွက် +${200 - totalKg} kg)`;
    tierTargetText = `${totalKg} / 200 kg`;
  } else {
    tierStatusText =
      lang === 'th'
        ? `เพิ่มอีก ${100 - totalKg} kg เพื่อลด 5%`
        : lang === 'en'
          ? `+${100 - totalKg} kg for 5% off`
          : `5% လျှော့စျေးအတွက် +${100 - totalKg} kg ထည့်ပါ`;
    tierTargetText = `${totalKg} / 100 kg`;
  }

  const handleRecordClick = () => {
    if (cart.length === 0) return;
    const msg = onRecordIncome();
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg(null);
    }, 3500);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Discount Tier Banner */}
      <section className="bg-light-secondary-container border border-brand-gold rounded-md p-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-secondary-container text-balance">
            {dict.pageTitle}
          </h1>
          <p className="text-body-md text-light-on-secondary-container">{dict.pageSubtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant text-label-lg font-label whitespace-nowrap">
            <span className="material-symbols-outlined text-body-md text-warning" aria-hidden="true">
              local_offer
            </span>
            <span>{dict.tier5}</span>
          </span>
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary text-label-lg font-label whitespace-nowrap">
            <span className="material-symbols-outlined text-body-md text-brand-gold" aria-hidden="true">
              workspace_premium
            </span>
            <span>{dict.tier7}</span>
          </span>
        </div>
      </section>

      {/* Main Grid: Catalog + Order Cart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Product Catalog */}
        <section className="lg:col-span-8 flex flex-col gap-gutter-md">
          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-gutter-sm items-stretch sm:items-center justify-between">
            <label className="relative flex-1 flex items-center">
              <span className="material-symbols-outlined absolute left-3 text-light-outline" aria-hidden="true">
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={dict.searchPlaceholder}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-gutter-md py-gutter-sm text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>
            <div className="flex items-center gap-gutter-xs shrink-0">
              {(
                [
                  { id: 'all', label: dict.catAll },
                  { id: 'fresh', label: dict.catFresh },
                  { id: 'grilled', label: dict.catGrilled },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCatFilter(tab.id)}
                  className={`px-gutter-md py-gutter-sm rounded text-label-sm font-label whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    catFilter === tab.id
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl text-center text-body-md text-light-on-surface-variant">
              {dict.noProductsMatch}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
              {filteredProducts.map((p) => {
                const inCart = cart.find((c) => c.id === p.id);
                const qty = inCart ? inCart.qty : 0;
                return (
                  <article
                    key={p.id}
                    className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-sm transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="relative overflow-hidden rounded border border-light-outline-variant bg-light-surface-container-low">
                        <SafeImage src={p.img} alt={p[lang]} className="w-full h-36 object-cover" />
                        <span className="absolute top-2 right-2 px-gutter-sm py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-mono text-label-sm tabular-nums shadow-sm">
                          ฿{p.price}/kg
                        </span>
                      </div>
                      <header className="flex items-start justify-between gap-gutter-sm">
                        <div>
                          <h3 className="font-title text-title-md text-light-on-surface">{p[lang]}</h3>
                          <p className="text-label-sm text-light-on-surface-variant">
                            {dict.proteinPrefix} {p.protein} {dict.per100g} • {p.pack}
                          </p>
                        </div>
                      </header>
                    </div>

                    <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                      <div className="flex items-center gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => onAddToCart(p.id, 10)}
                          className="px-gutter-sm py-gutter-xs rounded bg-light-secondary-container text-light-on-secondary-container text-label-sm font-label hover:bg-brand-gold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          +10 kg
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToCart(p.id, 50)}
                          className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container text-light-on-surface text-label-sm font-label hover:bg-light-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          +50 kg
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddToCart(p.id, 5)}
                        className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          add_shopping_cart
                        </span>
                        <span className="tabular-nums">{qty > 0 ? `${qty} kg` : `${dict.addBtn} 5kg`}</span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Order Summary & Tier Calculator */}
        <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col gap-gutter-md lg:sticky lg:top-20">
          <header className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">{dict.cartTitle}</h2>
            <div className="flex items-center gap-gutter-xs">
              {cart.length > 0 && (
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-label-sm font-label text-light-on-surface-variant hover:text-light-primary px-gutter-xs py-0.5 rounded cursor-pointer"
                >
                  {dict.clearCart}
                </button>
              )}
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-md tabular-nums">
                {totalKg} kg
              </span>
            </div>
          </header>

          {/* Discount Progress Bar */}
          <div className="bg-light-surface-container-low rounded p-gutter-sm flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-2 text-label-sm font-label">
              <span className="text-light-primary">{tierStatusText}</span>
              <span className="text-light-on-surface-variant tabular-nums shrink-0">{tierTargetText}</span>
            </div>
            <div className="w-full h-2.5 bg-light-surface-container-highest rounded-full overflow-hidden">
              <div
                className="h-full bg-light-primary transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex flex-col gap-gutter-sm max-h-64 overflow-y-auto">
            {cart.length === 0 ? (
              <p className="text-body-md text-light-on-surface-variant py-gutter-md text-center">
                {dict.emptyCart}
              </p>
            ) : (
              cart.map((c) => {
                const p = PRODUCTS.find((x) => x.id === c.id);
                if (!p) return null;
                return (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-gutter-sm p-gutter-xs rounded bg-light-surface-container-low"
                  >
                    <SafeImage
                      src={p.img}
                      alt={p[lang]}
                      className="w-10 h-10 rounded object-cover border border-light-outline-variant shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-label-lg text-light-on-surface truncate">{p[lang]}</p>
                      <p className="text-label-sm text-light-on-surface-variant font-mono tabular-nums">
                        {c.qty} kg × ฿{p.price}
                      </p>
                    </div>
                    <div className="flex items-center gap-gutter-xs shrink-0">
                      <button
                        type="button"
                        aria-label={`Decrease ${p[lang]} by 5kg`}
                        onClick={() => onAddToCart(c.id, -5)}
                        className="w-7 h-7 rounded bg-light-surface-container-lowest border border-light-outline-variant text-label-lg hover:bg-light-surface-container cursor-pointer"
                      >
                        -
                      </button>
                      <button
                        type="button"
                        aria-label={`Increase ${p[lang]} by 5kg`}
                        onClick={() => onAddToCart(c.id, 5)}
                        className="w-7 h-7 rounded bg-light-surface-container-lowest border border-light-outline-variant text-label-lg hover:bg-light-surface-container cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Totals */}
          <div className="border-t border-light-outline-variant pt-gutter-sm flex flex-col gap-gutter-xs text-body-md">
            <div className="flex justify-between">
              <span className="text-light-on-surface-variant">{dict.lblSubtotal}</span>
              <span className="font-mono tabular-nums">{formatBaht(subtotal)}</span>
            </div>
            <div className="flex justify-between text-success font-label">
              <span>
                {dict.lblDiscount} ({Math.round(discountRate * 100)}%)
              </span>
              <span className="font-mono tabular-nums">-{formatBaht(discountAmt)}</span>
            </div>
            <div className="flex justify-between items-baseline pt-gutter-xs border-t border-light-outline-variant">
              <span className="font-title text-title-md text-light-on-surface">{dict.lblGrandTotal}</span>
              <span className="font-headline text-headline-lg text-light-primary tabular-nums">
                {formatBaht(grandTotal)}
              </span>
            </div>
          </div>

          {/* Feedback Toast */}
          {toastMsg && (
            <div
              role="status"
              className="p-gutter-sm rounded bg-success-container text-on-success-container text-label-sm font-label"
            >
              {toastMsg}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              disabled={cart.length === 0}
              onClick={handleRecordClick}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container disabled:opacity-50 transition-colors duration-100 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                payments
              </span>
              <span>{dict.btnRecordIncome}</span>
            </button>
            <button
              type="button"
              onClick={onSendToQuotation}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-secondary-container text-light-on-secondary-container border border-brand-gold font-label text-label-lg hover:bg-brand-gold transition-colors duration-100 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                description
              </span>
              <span>{dict.btnSendQuote}</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
