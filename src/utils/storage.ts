import { CartItem, Transaction } from '../types';
import { PRODUCTS } from '../data/products';

export const Store = {
  get<T>(key: string, fallback: T): T {
    try {
      const v = localStorage.getItem(key);
      return v ? (JSON.parse(v) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  set<T>(key: string, val: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  },
  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore
    }
  },
};

export function formatBaht(n: number): string {
  return (
    '฿' +
    Number(n || 0).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export function calculateCartTotals(items: CartItem[]) {
  const totalKg = items.reduce((s, c) => s + c.qty, 0);
  let discountRate = 0;
  if (totalKg >= 200) discountRate = 0.07;
  else if (totalKg >= 100) discountRate = 0.05;

  const subtotal = items.reduce((s, c) => {
    const p = PRODUCTS.find((x) => x.id === c.id);
    return s + (p ? p.price * c.qty : 0);
  }, 0);

  const discountAmt = subtotal * discountRate;
  const grandTotal = subtotal - discountAmt;

  return {
    totalKg,
    discountRate,
    subtotal,
    discountAmt,
    grandTotal,
  };
}

function getRelativeDateISO(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

export function getInitialTransactions(): Transaction[] {
  const stored = Store.get<Transaction[] | null>('sff_transactions', null);
  if (stored && Array.isArray(stored) && stored.length > 0) {
    return stored;
  }

  const seeded: Transaction[] = [
    {
      id: 'tx-seed-1',
      type: 'income',
      desc: 'ขายส่ง (220 กก. ลด 7%): 02 อกลอกหนัง 120kg, 06 ปีกกลาง 100kg',
      amount: 20813.4,
      date: getRelativeDateISO(0),
      category: 'chicken_sales',
      totalKg: 220,
    },
    {
      id: 'tx-seed-2',
      type: 'expense',
      desc: 'ค่าน้ำมันรถห้องเย็นจัดส่งโซนตลาดไท - รังสิต',
      amount: 2450,
      date: getRelativeDateISO(0),
      category: 'logistics',
    },
    {
      id: 'tx-seed-3',
      type: 'income',
      desc: 'ขายส่ง (140 กก. ลด 5%): 09 น่องติดสะโพก 80kg, 11 สะโพก 60kg',
      amount: 11913,
      date: getRelativeDateISO(1),
      category: 'chicken_sales',
      totalKg: 140,
    },
    {
      id: 'tx-seed-4',
      type: 'income',
      desc: 'ขายส่ง (250 กก. ลด 7%): 16 ไก่ย่างเขาสวนกวาง 150kg, 05 ปีกบน 100kg',
      amount: 22692,
      date: getRelativeDateISO(2),
      category: 'chicken_sales',
      totalKg: 250,
    },
    {
      id: 'tx-seed-5',
      type: 'expense',
      desc: 'ค่าบำรุงรักษาห้องเย็นและถุงบรรจุสุญญากาศ 5 KG',
      amount: 5800,
      date: getRelativeDateISO(3),
      category: 'operations',
    },
    {
      id: 'tx-seed-6',
      type: 'income',
      desc: 'ขายส่ง (115 กก. ลด 5%): 03 สันใน 65kg, 10 น่อง 50kg',
      amount: 9390.75,
      date: getRelativeDateISO(4),
      category: 'chicken_sales',
      totalKg: 115,
    },
    {
      id: 'tx-seed-7',
      type: 'income',
      desc: 'ขายส่ง (180 กก. ลด 5%): 01 อกติดหนัง 100kg, 18 น่องติดสะโพกหมัก 80kg',
      amount: 14250,
      date: getRelativeDateISO(5),
      category: 'chicken_sales',
      totalKg: 180,
    },
    {
      id: 'tx-seed-8',
      type: 'expense',
      desc: 'ค่าจัดซื้อวัตถุดิบเครื่องหมักสมุนไพร (รอบสัปดาห์)',
      amount: 4200,
      date: getRelativeDateISO(6),
      category: 'supplies',
    },
    {
      id: 'tx-seed-9',
      type: 'income',
      desc: 'ขายส่ง (95 กก. ปกติ): 13 ขาซี (A/AA) 55kg, 17 เครื่องในผ่าคัดใหญ่ 40kg',
      amount: 4825,
      date: getRelativeDateISO(6),
      category: 'chicken_sales',
      totalKg: 95,
    },
  ];
  Store.set('sff_transactions', seeded);
  return seeded;
}
