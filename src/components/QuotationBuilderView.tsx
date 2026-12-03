import React, { useMemo, useState } from 'react';
import { I18N } from '../data/i18n';
import { BRAND_LOGO_URL, PRODUCTS } from '../data/products';
import { CartItem, Language, QuotationCustomer, UserProfile } from '../types';
import { calculateCartTotals, formatBaht } from '../utils/storage';
import { SafeImage } from './SafeImage';

interface QuotationBuilderViewProps {
  lang: Language;
  quoteItems: CartItem[];
  onUpdateQuoteItems: (items: CartItem[]) => void;
  onSyncFromCart: () => void;
  onRecordOrder: (summary: string, totalAmount: number, totalKg: number) => void;
  user: UserProfile | null;
}

export const QuotationBuilderView: React.FC<QuotationBuilderViewProps> = ({
  lang,
  quoteItems,
  onUpdateQuoteItems,
  onSyncFromCart,
  onRecordOrder,
  user,
}) => {
  const dict = I18N[lang];
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);
  const [recordedToast, setRecordedToast] = useState<string | null>(null);
  const [quoteNumber] = useState(
    () => `QT-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-01`
  );

  const [customer, setCustomer] = useState<QuotationCustomer>({
    companyName: 'ร้านครัวทองหล่อ โภชนา',
    contactName: 'คุณสมชาย วัฒนา',
    phone: '081-234-5678',
    address: '88/12 ถนนตลาดไท ต.คลองหนึ่ง อ.คลองหลวง จ.ปทุมธานี',
    deliveryDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    paymentTerms: 'โอนชำระก่อนส่ง / เงินสดหน้างาน',
    notes: 'แพ็คถุงละ 5 กิโลกรัม จัดส่งด้วยรถควบคุมอุณหภูมิ 0-4°C',
    includeVat: false,
  });

  const { totalKg, discountRate, subtotal, discountAmt, grandTotal } = useMemo(
    () => calculateCartTotals(quoteItems),
    [quoteItems]
  );

  const vatAmount = customer.includeVat ? grandTotal * 0.07 : 0;
  const finalNetTotal = grandTotal + vatAmount;

  const updateItemQty = (id: string, delta: number) => {
    const existing = quoteItems.find((i) => i.id === id);
    if (existing) {
      const nextQty = Math.max(0, existing.qty + delta);
      if (nextQty === 0) {
        onUpdateQuoteItems(quoteItems.filter((i) => i.id !== id));
      } else {
        onUpdateQuoteItems(quoteItems.map((i) => (i.id === id ? { ...i, qty: nextQty } : i)));
      }
    } else if (delta > 0) {
      onUpdateQuoteItems([...quoteItems, { id, qty: delta }]);
    }
  };

  const handleConfirmRecord = () => {
    if (quoteItems.length === 0) return;
    const summary = quoteItems
      .map((c) => {
        const p = PRODUCTS.find((x) => x.id === c.id);
        return `${p ? p.th : c.id} ${c.qty}kg`;
      })
      .join(', ');

    const fullDesc = `ใบเสนอราคา ${quoteNumber} (${customer.companyName} • ${totalKg} กก. ลด ${Math.round(
      discountRate * 100
    )}%): ${summary}`;

    onRecordOrder(fullDesc, Math.round(finalNetTotal * 100) / 100, totalKg);
    setRecordedToast(
      lang === 'th'
        ? `บันทึกออเดอร์ ${formatBaht(finalNetTotal)} ลงสมุดบัญชีแล้ว!`
        : `Recorded order ${formatBaht(finalNetTotal)} to ledger!`
    );
    setTimeout(() => setRecordedToast(null), 4000);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Banner */}
      <section className="no-print bg-light-secondary-container border border-brand-gold rounded-md p-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-secondary-container text-balance">
            {dict.quoteTitle}
          </h1>
          <p className="text-body-md text-light-on-secondary-container">{dict.quoteSubtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onSyncFromCart}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant text-label-lg font-label hover:bg-light-surface-container cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              sync
            </span>
            <span>{dict.quoteSyncCartBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary text-label-lg font-label hover:bg-light-primary-container cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              print
            </span>
            <span>{dict.quotePrintBtn}</span>
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left Editor Panel */}
        <section className="no-print lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface border-b border-light-outline-variant pb-gutter-sm">
            {dict.quoteCustomerSection}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="text-label-sm font-label text-light-on-surface-variant">
                {dict.quoteCompanyLabel}
              </span>
              <input
                type="text"
                value={customer.companyName}
                onChange={(e) => setCustomer({ ...customer, companyName: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs text-body-md focus:outline-none focus:border-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-label-sm font-label text-light-on-surface-variant">
                {dict.quoteContactLabel}
              </span>
              <input
                type="text"
                value={customer.contactName}
                onChange={(e) => setCustomer({ ...customer, contactName: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs text-body-md focus:outline-none focus:border-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-label-sm font-label text-light-on-surface-variant">
                {dict.quotePhoneLabel}
              </span>
              <input
                type="text"
                value={customer.phone}
                onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs text-body-md font-mono focus:outline-none focus:border-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="text-label-sm font-label text-light-on-surface-variant">
                {dict.quoteAddressLabel}
              </span>
              <input
                type="text"
                value={customer.address}
                onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs text-body-md focus:outline-none focus:border-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-label-sm font-label text-light-on-surface-variant">
                {dict.quoteDeliveryLabel}
              </span>
              <input
                type="date"
                value={customer.deliveryDate}
                onChange={(e) => setCustomer({ ...customer, deliveryDate: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs text-body-md font-mono focus:outline-none focus:border-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-label-sm font-label text-light-on-surface-variant">
                {dict.quoteTermsLabel}
              </span>
              <input
                type="text"
                value={customer.paymentTerms}
                onChange={(e) => setCustomer({ ...customer, paymentTerms: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs text-body-md focus:outline-none focus:border-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="text-label-sm font-label text-light-on-surface-variant">
                {dict.quoteNotesLabel}
              </span>
              <textarea
                rows={2}
                value={customer.notes}
                onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs text-body-md focus:outline-none focus:border-light-primary"
              />
            </label>
          </div>

          <label className="inline-flex items-center gap-gutter-sm cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={customer.includeVat}
              onChange={(e) => setCustomer({ ...customer, includeVat: e.target.checked })}
              className="w-4 h-4 accent-light-primary rounded"
            />
            <span className="text-label-lg font-label text-light-on-surface">{dict.quoteVatToggle}</span>
          </label>

          {/* Add Product Selector */}
          <div className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
            <span className="text-label-sm font-label text-light-on-surface-variant">
              {dict.quoteAddProductLabel}
            </span>
            <div className="flex gap-gutter-xs">
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="flex-1 min-w-0 rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs text-body-md focus:outline-none focus:border-light-primary"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p[lang]} (฿{p.price}/kg)
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => updateItemQty(selectedProductId, 10)}
                className="px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary text-label-lg font-label hover:bg-light-primary-container whitespace-nowrap shrink-0 cursor-pointer"
              >
                +10 kg
              </button>
            </div>
          </div>

          {recordedToast && (
            <div
              role="status"
              className="p-gutter-sm rounded bg-success-container text-on-success-container text-label-sm font-label"
            >
              {recordedToast}
            </div>
          )}

          <button
            type="button"
            disabled={quoteItems.length === 0}
            onClick={handleConfirmRecord}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-secondary-container text-light-on-secondary-container border border-brand-gold font-label text-label-lg hover:bg-brand-gold disabled:opacity-50 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              check_circle
            </span>
            <span>{dict.quoteRecordBtn}</span>
          </button>
        </section>

        {/* Right Printable Quotation Document */}
        <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-lg">
          {/* Document Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-gutter-md border-b-2 border-light-primary pb-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <SafeImage
                src={BRAND_LOGO_URL}
                alt="Kai Num Chok Logo"
                className="w-14 h-14 rounded-full object-cover border-2 border-brand-gold shrink-0"
              />
              <div>
                <h2 className="font-headline text-headline-md text-light-primary">
                  {dict.quoteSellerName}
                </h2>
                <p className="text-label-sm text-light-on-surface-variant">{dict.quoteSellerSub}</p>
                {user?.name && (
                  <p className="text-label-sm text-light-on-surface-variant mt-0.5">
                    {user.name} ({user.email})
                  </p>
                )}
              </div>
            </div>
            <div className="text-left sm:text-right shrink-0">
              <p className="font-headline text-headline-md text-light-on-surface">{dict.quoteDocHeading}</p>
              <p className="text-label-sm font-mono text-light-on-surface-variant tabular-nums">
                {dict.quoteNo}: {quoteNumber}
              </p>
              <p className="text-label-sm font-mono text-light-on-surface-variant tabular-nums">
                {dict.quoteDate}: {new Date().toISOString().slice(0, 10)}
              </p>
            </div>
          </div>

          {/* Buyer Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md bg-light-surface-container-low rounded p-gutter-md text-body-md">
            <div>
              <p className="text-label-sm font-label text-light-on-surface-variant">{dict.quoteCompanyLabel}</p>
              <p className="font-title text-title-md text-light-on-surface">{customer.companyName || '-'}</p>
              <p className="text-body-md text-light-on-surface-variant mt-1">{customer.address}</p>
            </div>
            <div className="flex flex-col gap-1">
              <p>
                <span className="text-light-on-surface-variant">{dict.quoteContactLabel}: </span>
                <span className="font-label">{customer.contactName}</span>
              </p>
              <p>
                <span className="text-light-on-surface-variant">{dict.quotePhoneLabel}: </span>
                <span className="font-mono tabular-nums">{customer.phone}</span>
              </p>
              <p>
                <span className="text-light-on-surface-variant">{dict.quoteDeliveryLabel}: </span>
                <span className="font-mono tabular-nums">{customer.deliveryDate}</span>
              </p>
              <p>
                <span className="text-light-on-surface-variant">{dict.quoteTermsLabel}: </span>
                <span>{customer.paymentTerms}</span>
              </p>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant text-label-sm font-label text-light-on-surface-variant">
                  <th className="py-gutter-sm pr-gutter-sm">{dict.quoteColItem}</th>
                  <th className="py-gutter-sm px-gutter-sm text-right">{dict.quoteColQty}</th>
                  <th className="py-gutter-sm px-gutter-sm text-right">{dict.quoteColUnit}</th>
                  <th className="py-gutter-sm pl-gutter-sm text-right">{dict.quoteColTotal}</th>
                  <th className="no-print py-gutter-sm pl-gutter-sm text-right" />
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/60 text-body-md">
                {quoteItems.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-gutter-lg text-center text-light-on-surface-variant">
                      {dict.emptyCart}
                    </td>
                  </tr>
                ) : (
                  quoteItems.map((item) => {
                    const p = PRODUCTS.find((x) => x.id === item.id);
                    if (!p) return null;
                    return (
                      <tr key={item.id}>
                        <td className="py-gutter-sm pr-gutter-sm font-label text-light-on-surface">
                          {p[lang]}
                        </td>
                        <td className="py-gutter-sm px-gutter-sm text-right font-mono tabular-nums">
                          <div className="inline-flex items-center gap-1 justify-end">
                            <button
                              type="button"
                              onClick={() => updateItemQty(item.id, -5)}
                              className="no-print w-6 h-6 rounded border border-light-outline-variant bg-light-surface-container-low text-xs cursor-pointer"
                            >
                              -
                            </button>
                            <span className="min-w-10 text-right">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateItemQty(item.id, 5)}
                              className="no-print w-6 h-6 rounded border border-light-outline-variant bg-light-surface-container-low text-xs cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="py-gutter-sm px-gutter-sm text-right font-mono tabular-nums">
                          ฿{p.price}
                        </td>
                        <td className="py-gutter-sm pl-gutter-sm text-right font-mono tabular-nums font-label">
                          {formatBaht(p.price * item.qty)}
                        </td>
                        <td className="no-print py-gutter-sm pl-gutter-sm text-right">
                          <button
                            type="button"
                            aria-label={`Remove ${p[lang]}`}
                            onClick={() => updateItemQty(item.id, -item.qty)}
                            className="text-light-outline hover:text-light-error cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              close
                            </span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Totals Breakdown */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
            <div className="text-label-sm text-light-on-surface-variant max-w-sm">
              <p className="font-label text-light-on-surface">{dict.quoteNotesLabel}:</p>
              <p>{customer.notes}</p>
            </div>

            <div className="w-full sm:w-72 flex flex-col gap-gutter-xs text-body-md">
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">{dict.lblSubtotal} ({totalKg} kg)</span>
                <span className="font-mono tabular-nums">{formatBaht(subtotal)}</span>
              </div>
              <div className="flex justify-between text-success font-label">
                <span>
                  {dict.lblDiscount} ({Math.round(discountRate * 100)}%)
                </span>
                <span className="font-mono tabular-nums">-{formatBaht(discountAmt)}</span>
              </div>
              {customer.includeVat && (
                <div className="flex justify-between text-light-on-surface-variant">
                  <span>{dict.quoteVatLabel}</span>
                  <span className="font-mono tabular-nums">{formatBaht(vatAmount)}</span>
                </div>
              )}
              <div className="flex justify-between items-baseline pt-gutter-xs border-t border-light-outline-variant">
                <span className="font-title text-title-md text-light-on-surface">{dict.lblGrandTotal}</span>
                <span className="font-headline text-headline-lg text-light-primary tabular-nums">
                  {formatBaht(finalNetTotal)}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
