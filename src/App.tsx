import { useEffect, useState } from 'react';
import { AccountSignInView } from './components/AccountSignInView';
import { HeaderShell } from './components/HeaderShell';
import { ProductCatalogView } from './components/ProductCatalogView';
import { QuotationBuilderView } from './components/QuotationBuilderView';
import { SummaryDashboardView } from './components/SummaryDashboardView';
import { PRODUCTS } from './data/products';
import { CartItem, Language, PageRoute, Transaction, UserProfile } from './types';
import {
  calculateCartTotals,
  formatBaht,
  getInitialTransactions,
  Store,
} from './utils/storage';

const DEFAULT_CART: CartItem[] = [
  { id: '02', qty: 60 },
  { id: '09', qty: 50 },
];

export default function App() {
  const [lang, setLangState] = useState<Language>(() => Store.get<Language>('sff_lang', 'th'));
  const [activeRoute, setActiveRoute] = useState<PageRoute>('products');
  const [cart, setCart] = useState<CartItem[]>(() => Store.get<CartItem[]>('sff_cart', DEFAULT_CART));
  const [quoteItems, setQuoteItems] = useState<CartItem[]>(() =>
    Store.get<CartItem[]>('sff_quote_draft', DEFAULT_CART)
  );
  const [transactions, setTransactions] = useState<Transaction[]>(() => getInitialTransactions());
  const [user, setUser] = useState<UserProfile | null>(() =>
    Store.get<UserProfile | null>('sff_user', null)
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleSetLang = (nextLang: Language) => {
    setLangState(nextLang);
    Store.set('sff_lang', nextLang);
  };

  const handleAddToCart = (id: string, delta: number) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === id);
      let next: CartItem[];
      if (existing) {
        const nextQty = Math.max(0, existing.qty + delta);
        next = nextQty === 0 ? prev.filter((c) => c.id !== id) : prev.map((c) => (c.id === id ? { ...c, qty: nextQty } : c));
      } else if (delta > 0) {
        next = [...prev, { id, qty: delta }];
      } else {
        next = prev;
      }
      Store.set('sff_cart', next);
      return next;
    });
  };

  const handleClearCart = () => {
    setCart([]);
    Store.set('sff_cart', []);
  };

  const handleAddTransaction = (tx: Omit<Transaction, 'id'>) => {
    setTransactions((prev) => {
      const next: Transaction[] = [{ id: 'tx-' + Date.now(), ...tx }, ...prev];
      Store.set('sff_transactions', next);
      return next;
    });
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => {
      const next = prev.filter((t) => t.id !== id);
      Store.set('sff_transactions', next);
      return next;
    });
  };

  const handleRecordCartAsIncome = (): string => {
    const { totalKg, discountRate, grandTotal } = calculateCartTotals(cart);
    const summary = cart
      .map((c) => {
        const p = PRODUCTS.find((x) => x.id === c.id);
        return `${p ? p.th : c.id} ${c.qty}kg`;
      })
      .join(', ');

    const roundedNet = Math.round(grandTotal * 100) / 100;
    handleAddTransaction({
      type: 'income',
      desc: `ขายส่ง (${totalKg} กก. ลด ${Math.round(discountRate * 100)}%): ${summary}`,
      amount: roundedNet,
      date: new Date().toISOString().slice(0, 10),
      category: 'chicken_sales',
      totalKg,
    });

    return lang === 'th'
      ? `บันทึกรายรับ ${formatBaht(roundedNet)} ลงสมุดบัญชีแล้ว!`
      : `Recorded ${formatBaht(roundedNet)} to ledger!`;
  };

  const handleSendCartToQuotation = () => {
    const nextQuote = [...cart];
    setQuoteItems(nextQuote);
    Store.set('sff_quote_draft', nextQuote);
    setActiveRoute('quotation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuoteItems = (items: CartItem[]) => {
    setQuoteItems(items);
    Store.set('sff_quote_draft', items);
  };

  const handleSyncQuoteFromCart = () => {
    const nextQuote = [...cart];
    setQuoteItems(nextQuote);
    Store.set('sff_quote_draft', nextQuote);
  };

  const handleSignIn = (profile: UserProfile) => {
    setUser(profile);
    Store.set('sff_user', profile);
  };

  const handleSignOut = () => {
    setUser(null);
    Store.remove('sff_user');
  };

  return (
    <div className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-20 md:pb-0">
      <HeaderShell
        lang={lang}
        onSetLang={handleSetLang}
        activeRoute={activeRoute}
        onNavigate={(route) => {
          setActiveRoute(route);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        user={user}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md py-gutter-lg">
        {activeRoute === 'products' && (
          <ProductCatalogView
            lang={lang}
            cart={cart}
            onAddToCart={handleAddToCart}
            onClearCart={handleClearCart}
            onRecordIncome={handleRecordCartAsIncome}
            onSendToQuotation={handleSendCartToQuotation}
          />
        )}

        {activeRoute === 'summary' && (
          <SummaryDashboardView
            lang={lang}
            transactions={transactions}
            onAddTransaction={handleAddTransaction}
            onDeleteTransaction={handleDeleteTransaction}
          />
        )}

        {activeRoute === 'quotation' && (
          <QuotationBuilderView
            lang={lang}
            quoteItems={quoteItems}
            onUpdateQuoteItems={handleUpdateQuoteItems}
            onSyncFromCart={handleSyncQuoteFromCart}
            onRecordOrder={(summary, totalAmount, totalKg) =>
              handleAddTransaction({
                type: 'income',
                desc: summary,
                amount: totalAmount,
                date: new Date().toISOString().slice(0, 10),
                category: 'chicken_sales',
                totalKg,
              })
            }
            user={user}
          />
        )}

        {activeRoute === 'auth' && (
          <AccountSignInView
            lang={lang}
            user={user}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
          />
        )}
      </main>
    </div>
  );
}
